import express from "express";
import { isLoggedIn } from "../middlewares/isLoggedIn.js";
import { Product } from "../models/product.model.js";
import { User } from "../models/user.model.js";

const router = express.Router();

router.get("/", function (req, res) {
  let error = req.flash("error");
  res.render("index", { error, isLoggedIn: false });
});

router.get("/shop", isLoggedIn, async function (req, res) {
  const products = await Product.find();

  res.render("shop", { products });
});

router.get("/addtocart/:id", isLoggedIn, async function (req, res) {
  let user = await User.findOne({ email: req.user.email });
  user.cart.push(req.params.id);
  await user.save();
  req.flash("success", "Added to cart");
  res.redirect("/shop");
});

router.get("/cart", isLoggedIn, async function (req, res) {
  let user = await User.findOne({ email: req.user.email }).populate("cart");

  // Calculate bill breakdown
  let totalMrp = 0;
  let totalDiscount = 0;
  let platformFee = 20;

  user.cart.forEach(item => {
    totalMrp += Number(item.price);
    totalDiscount += Number(item.discount || 0);
  });

  let netTotal = totalMrp - totalDiscount + platformFee;

  let bill = {
    totalMrp,
    totalDiscount,
    platformFee,
    netTotal
  };

  res.render("cart", { user, bill });
});

export default router;
