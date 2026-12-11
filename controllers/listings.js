const Listing = require("../models/listing");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index = async (req, res) => {
  let { search, category } = req.query;
  let filter = {};
  const trimmedCategory = category ? category.trim() : "";
  const isAllCategory = trimmedCategory.toLowerCase() === "all";
  const isSpecificCategory = Boolean(trimmedCategory) && !isAllCategory;

  if (isSpecificCategory) {
    filter.category = trimmedCategory;
  }

  if (search && search.trim()) {
    filter.$or = [
      { location: { $regex: search.trim(), $options: "i" } },
      { country: { $regex: search.trim(), $options: "i" } },
      { title: { $regex: search.trim(), $options: "i" } },
    ];
  }

  const allListings = await Listing.find(filter).populate("owner");

  if ((search && search.trim()) || isSpecificCategory) {
    if (allListings.length === 0) {
      const label = isSpecificCategory ? trimmedCategory : search.trim();
      req.flash("error", `No listings found for "${label}"`);
      return res.redirect("/listings");
    }
  }

  res.render("listings/index.ejs", {
    allListings,
    searchQuery: search || "",
    activeCategory: trimmedCategory,
  });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
      },
    })
    .populate("owner");

  if (!listing) {
    req.flash("error", "Listing you requested for does not exist!");
    return res.redirect("/listings");
  }

  res.render("listings/show.ejs", { listing });
};

module.exports.createListing = async (req, res, next) => {
  const queryText = [req.body.listing?.location, req.body.listing?.country]
    .filter(Boolean)
    .join(", ");

  let response = await geocodingClient
    .forwardGeocode({
      query: queryText || req.body.listing.location,
      limit: 1,
    })
    .send();

  let newListing = new Listing(req.body.listing);
  newListing.owner = req.user._id;

  if (req.file) {
    newListing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
  }

  if (response.body.features && response.body.features.length > 0) {
    newListing.geometry = response.body.features[0].geometry;
  }

  await newListing.save();
  req.flash("success", "New Listing Created!");
  res.redirect("/listings");
};

module.exports.renderEditForm = async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);

  if (!listing) {
    req.flash("error", "Listing you requested for does not exist!");
    return res.redirect("/listings");
  }

  let originalImageUrl = listing.image?.url || "";
  if (originalImageUrl) {
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/h_300");
  }

  res.render("listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(
    id,
    { ...req.body.listing },
    { runValidators: true, new: true }
  );

  if (!listing) {
    req.flash("error", "Listing not found!");
    return res.redirect("/listings");
  }

  if (req.body.listing?.location) {
    const queryText = [req.body.listing.location, req.body.listing.country]
      .filter(Boolean)
      .join(", ");

    let response = await geocodingClient
      .forwardGeocode({
        query: queryText,
        limit: 1,
      })
      .send();

    if (response.body.features && response.body.features.length > 0) {
      listing.geometry = response.body.features[0].geometry;
    }
  }

  if (typeof req.file !== "undefined") {
    listing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
  }

  await listing.save();
  req.flash("success", "Listing Updated!!");
  res.redirect(`/listings/${id}`);
};

module.exports.destroyListing = async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);

  if (!deletedListing) {
    req.flash("error", "Listing not found!");
    return res.redirect("/listings");
  }

  req.flash("success", "Listing Deleted!!");
  res.redirect("/listings");
};