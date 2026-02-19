import express from "express";
import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import generateToken from "../utils/generateToken.js";

const router = express.Router();

const registerUser = function (req, res) {
  try {
    let { fullname, password, email } = req.body;

    bcrypt.genSalt(10, function (err, salt) {
      bcrypt.hash(password, salt, async function (err, hash) {
        if (err) return res.send(err.message);
        else {
          // Delete existing user with same email
          //await User.deleteOne({ email });

          let userExist = await User.findOne({
            email: email,
          });

          if (userExist) {
            req.flash("error", "You already have an account");
            return res.redirect("/");
          }

          let user = await User.create({
            fullname,
            password: hash,
            email,
          });

          let token = generateToken(user);
          res.cookie("token", token);

          res.redirect("/shop");
        }
      });
    });
  } catch (error) {
    console.log(error.message);
  }
};

const loginUser = async function (req, res) {
  let { email, password } = req.body;

  let user = await User.findOne({
    email: email,
  });

  if (!user) {
    req.flash("error", "Email or Password incorrect");
    return res.redirect("/");
  }

  bcrypt.compare(password, user.password, function (err, result) {
    if (result) {
      let token = generateToken(user);
      res.cookie("token", token);
      res.redirect("/shop");
    } else {
      req.flash("error", "Email or Password incorrect");
      return res.redirect("/");
    }
  });
};

const logoutUser = (req, res) => {
  res.clearCookie("token");

  req.flash("success", "Logged out successfully");
  console.log("logout babay");

  res.redirect("/");
};

export { registerUser, loginUser, logoutUser };

/*
alternate work
router.post("/register", async (req, res) => {
  try {
    let { fullname, password, email } = req.body;

    const hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullname,
      password: hash,
      email,
    });

    res.status(201).json(user);
  } catch (error) {
    res.status(500).send(error.message);
  }
});
*/
