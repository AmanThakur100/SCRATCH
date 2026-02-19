import express from "express";
import { Owner } from "../models/owner.model.js";

const router = express.Router();

router.post("/create", async (req, res) => {
  try {
    let owners = await Owner.find();

    if (owners.length > 0) {
      return res
        .status(403)
        .send("You don't have permission to create a new owner.");
    }

    let { fullname, email, password } = req.body;

    const createdOwner = await Owner.create({
      fullname,
      email,
      password,
    });

    res.status(201).send(createdOwner);
  } catch (error) {
    res.status(500).send("Server Error");
  }
});

router.get("/admin", function (req, res) {
  let success = req.flash("success");
  res.render("createproducts", { success });
});

export default router;
