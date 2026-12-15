const path = require("path");
if (process.env.NODE_ENV !== "production") {
  require("dotenv").config({ path: path.resolve(__dirname, "../.env") });
}

const mongoose = require("mongoose");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const VALID_CATEGORIES = [
  "Trending",
  "Rooms",
  "Iconic Cities",
  "Mountains",
  "Castles",
  "Amazing Pools",
  "Camping",
  "Farms",
  "Arctic",
  "Domes",
  "Boats",
];

const dbUrl = process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/wanderlust";
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mapToken ? mbxGeocoding({ accessToken: mapToken }) : null;

const mongoOptions = {
  family: 4,
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function detectCategory(obj, index) {
  if (typeof obj.category === "string") {
    const matched = VALID_CATEGORIES.find(
      (cat) => cat.toLowerCase() === obj.category.trim().toLowerCase()
    );
    if (matched) return matched;
  }

  const text = `${obj.title || ""} ${obj.description || ""} ${obj.location || ""}`.toLowerCase();

  if (
    text.includes("mountain") ||
    text.includes("alpine") ||
    text.includes("ski") ||
    text.includes("banff") ||
    text.includes("manali") ||
    text.includes("shimla") ||
    text.includes("lake tahoe")
  ) {
    return "Mountains";
  }
  if (text.includes("pool") || text.includes("lagoon") || text.includes("spa")) {
    return "Amazing Pools";
  }
  if (text.includes("castle") || text.includes("palace") || text.includes("heritage")) {
    return "Castles";
  }
  if (
    text.includes("camp") ||
    text.includes("safari") ||
    text.includes("desert") ||
    text.includes("treehouse")
  ) {
    return "Camping";
  }
  if (
    text.includes("farm") ||
    text.includes("olive") ||
    text.includes("botanical") ||
    text.includes("cotswolds") ||
    text.includes("villa")
  ) {
    return "Farms";
  }
  if (
    text.includes("arctic") ||
    text.includes("snow") ||
    text.includes("ice") ||
    text.includes("zurich") ||
    text.includes("new hampshire")
  ) {
    return "Arctic";
  }
  if (
    text.includes("dome") ||
    text.includes("glasshouse") ||
    text.includes("igloo") ||
    text.includes("pavilion")
  ) {
    return "Domes";
  }
  if (
    text.includes("boat") ||
    text.includes("island") ||
    text.includes("canal") ||
    text.includes("waterfront") ||
    text.includes("oceanfront") ||
    text.includes("beach") ||
    text.includes("maldives")
  ) {
    return "Boats";
  }
  if (
    text.includes("new york") ||
    text.includes("tokyo") ||
    text.includes("paris") ||
    text.includes("amsterdam") ||
    text.includes("singapore") ||
    text.includes("mumbai") ||
    text.includes("jaipur") ||
    text.includes("bhubaneswar") ||
    text.includes("kyoto") ||
    text.includes("barcelona") ||
    text.includes("dubai") ||
    text.includes("miami") ||
    text.includes("boston") ||
    text.includes("los angeles") ||
    text.includes("downtown") ||
    text.includes("skyline")
  ) {
    return "Iconic Cities";
  }
  if (
    text.includes("room") ||
    text.includes("suite") ||
    text.includes("loft") ||
    text.includes("apartment") ||
    text.includes("hotel") ||
    text.includes("cottage") ||
    text.includes("bistro")
  ) {
    return "Rooms";
  }

  return VALID_CATEGORIES[index % VALID_CATEGORIES.length];
}

const geoCache = new Map();

async function geocodeLocation(obj) {
  const queryText = [obj.location, obj.country].filter(Boolean).join(", ");
  if (geoCache.has(queryText)) {
    return geoCache.get(queryText);
  }

  if (geocodingClient && queryText) {
    try {
      const response = await geocodingClient
        .forwardGeocode({
          query: queryText,
          limit: 1,
        })
        .send();

      await sleep(120);

      if (response.body.features && response.body.features.length > 0) {
        const geometry = response.body.features[0].geometry;
        geoCache.set(queryText, geometry);
        return geometry;
      }
    } catch (err) {
      console.log(`Geocoding failed for "${queryText}":`, err.message);
    }
  }

  const fallback = {
    type: "Point",
    coordinates: [85.8245, 20.2961],
  };
  geoCache.set(queryText, fallback);
  return fallback;
}

const initDB = async () => {
  const ownerUser = await User.findOne({});
  if (!ownerUser) {
    console.log("No user found in DB. Sign up / create a user first before seeding.");
    return;
  }

  const listingsArray = Array.isArray(initData) ? initData : initData.data;
  if (!Array.isArray(listingsArray) || listingsArray.length === 0) {
    console.log("No listings found in data.js.");
    return;
  }

  const seededData = [];
  for (let idx = 0; idx < listingsArray.length; idx++) {
    const obj = listingsArray[idx];
    const geometry = await geocodeLocation(obj);
    const category = detectCategory(obj, idx);

    seededData.push({
      ...obj,
      category,
      owner: ownerUser._id,
      geometry,
    });
  }

  await Listing.deleteMany({});
  await Listing.insertMany(seededData);
  console.log(`Data initialized (${seededData.length} listings) for owner: ${ownerUser.username}`);
};

async function main() {
  try {
    await mongoose.connect(dbUrl, mongoOptions);
    console.log("connected to DB");
    await initDB();
  } catch (err) {
    console.log("Seed error:", err);
  } finally {
    await mongoose.connection.close();
  }
}

main();