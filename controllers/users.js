const User = require("../models/user");

module.exports.renderSignupForm = (req, res) => {
  res.render("users/signup.ejs");
};

module.exports.signup = async (req, res, next) => {
  try {
    let { username, email, password } = req.body;
    const newUser = new User({
      email: (email || "").trim().toLowerCase(),
      username: (username || "").trim(),
    });

    const registeredUser = await User.register(newUser, password);
    console.log("New User Signed Up:", {
      id: registeredUser._id,
      username: registeredUser.username,
      email: registeredUser.email,
    });

    req.login(registeredUser, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", "Welcome to WanderLust!!");
      req.session.save((saveErr) => {
        if (saveErr) return next(saveErr);
        res.redirect("/listings");
      });
    });
  } catch (e) {
    req.flash("error", e.message);
    req.session.save(() => {
      res.redirect("/signup");
    });
  }
};

module.exports.renderLoginForm = (req, res) => {
  res.render("users/login.ejs");
};

module.exports.login = async (req, res, next) => {
  if (req.user) {
    console.log("User Logged In:", {
      id: req.user._id,
      username: req.user.username,
      email: req.user.email,
    });
  }
  req.flash("success", "Welcome back to WanderLust!!");
  let redirectUrl = res.locals.redirectUrl || "/listings";
  req.session.save((err) => {
    if (err) return next(err);
    res.redirect(redirectUrl);
  });
};

module.exports.renderForgotForm = (req, res) => {
  res.render("users/forgot.ejs");
};

module.exports.resetPassword = async (req, res) => {
  try {
    const { username, email, newPassword } = req.body;

    if (!username || !email || !newPassword || newPassword.length < 6) {
      req.flash("error", "Please enter valid details and at least 6 characters.");
      return req.session.save(() => res.redirect("/forgot"));
    }

    const user = await User.findOne({
      username: username.trim(),
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      req.flash("error", "No account found matching that username and email.");
      return req.session.save(() => res.redirect("/forgot"));
    }

    await user.setPassword(newPassword);
    await user.save();
    console.log("Password Reset For User:", {
      id: user._id,
      username: user.username,
    });

    req.flash("success", "Password updated! Please log in.");
    req.session.save(() => {
      res.redirect("/login");
    });
  } catch (e) {
    req.flash("error", e.message || "Could not reset password.");
    req.session.save(() => {
      res.redirect("/forgot");
    });
  }
};

module.exports.logout = (req, res, next) => {
  const loggedOutUser = req.user;
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    if (loggedOutUser) {
      console.log("User Logged Out:", {
        id: loggedOutUser._id,
        username: loggedOutUser.username,
      });
    }
    req.flash("success", "You are logged out!");
    req.session.save((saveErr) => {
      if (saveErr) return next(saveErr);
      res.redirect("/listings");
    });
  });
};