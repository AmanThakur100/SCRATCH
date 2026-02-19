import express from "express";
import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import generateToken from "../utils/generateToken.js";
import {
  registerUser,
  loginUser,
  logoutUser,
} from "../controllers/authController.js";
import { isLoggedIn } from "../middlewares/isLoggedIn.js";
const router = express.Router();

// router.get("/", (req, res) => {
//   res.send("hey");
// });

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/logout", isLoggedIn, logoutUser);

export default router;
