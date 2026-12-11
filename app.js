if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
const connectMongo = require("connect-mongo");
const createMongoStore = connectMongo.create || connectMongo.default?.create;
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const listingRouter = require("./Routes/listing.js");
const reviewRouter = require("./Routes/review.js");
const userRouter = require("./Routes/user.js");

const dbUrl = process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/wanderlust";
const isAtlas = dbUrl.startsWith("mongodb+srv://") || dbUrl.includes("mongodb.net");
const isProd = process.env.NODE_ENV === "production";

const mongoOptions = {
  family: 4,
  ...(isAtlas ? { tls: true } : {}),
};

// Required for Render HTTPS cookies & mobile login sessions
if (isProd) {
  app.set("trust proxy", 1);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "public")));

// Handle browser background requests BEFORE session/flash so they never steal flash popups
app.get("/favicon.ico", (req, res) => res.status(204).end());
app.use((req, res, next) => {
  if (req.path.startsWith("/.well-known")) {
    return res.status(204).end();
  }
  next();
});

const secretKey = process.env.SECRET || "wanderlustFallbackSecret";

const store = createMongoStore({
  mongoUrl: dbUrl,
  mongoOptions,
  crypto: {
    secret: secretKey,
  },
  touchAfter: 24 * 3600,
});

store.on("error", (err) => {
  console.log("ERROR in MONGO SESSION STORE", err);
});

const sessionOptions = {
  store,
  secret: secretKey,
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true,
    sameSite: "lax",
    secure: isProd,
  },
};

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currUser = req.user;
  next();
});

// Root route opens listings directly on Render & Localhost
app.get("/", (req, res) => {
  res.redirect("/listings");
});

app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/", userRouter);

// Page Not Found Route
app.all(/.*/, (req, res, next) => {
  console.log("404 URL:", req.originalUrl);
  next(new ExpressError(404, "Page Not Found!"));
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.log("ERROR ===>", err);
  let { statusCode = 500, message = "Something went wrong!" } = err;
  res.status(statusCode).render("error.ejs", { err });
});

const PORT = process.env.PORT || 8080;

async function main() {
  await mongoose.connect(dbUrl, mongoOptions);
  console.log("connected to DB");

  app.listen(PORT, () => {
    console.log(`server is listening to port ${PORT}`);
  });
}

main().catch((err) => {
  console.log("DB Connection Error:", err);
});