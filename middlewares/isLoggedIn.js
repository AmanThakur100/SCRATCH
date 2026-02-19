import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";

const isLoggedIn = async (req, res, next) => {
  if (!req.cookies.token) {
    req.flash("error", "you need to login first");
    return res.redirect("/");
  }

  try {
    let decoded = jwt.verify(req.cookies.token, process.env.JWT_KEY);

    let user = await User.findOne({
      email: decoded.email,
    }).select("-password");

    if (!user) {
      req.flash("error", "User not found");
      return res.redirect("/");
    }

    req.user = user;

    next(); // ✅ VERY IMPORTANT
  } catch (err) {
    req.flash("error", "Invalid or expired token");
    return res.redirect("/");
  }
};

export { isLoggedIn };
