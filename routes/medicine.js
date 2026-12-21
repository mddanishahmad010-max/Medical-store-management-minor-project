const express = require("express");
const Medicine = require("../models/med.js");
const router = express.Router();
// show route
router.get("/", async (req, res) => {
  let allMed = await Medicine.find({});
  res.render("show.ejs", { allMed });
});
router.get("/new", (req, res) => {
  res.render("new.ejs");
});
//create route
router.post("/", async (req, res) => {
  try {
    let { name, price, quantity, category } = req.body;
    await Medicine.create({
      name,
      price: Number(price),
      quantity: Number(quantity),
      category,
    });
    res.redirect("/medicines");
  } catch (err) {
    console.log(err);
    if (err.code === 11000) {
      return res.status(400).send("Medicine already exists!");
    }
    res.status(500).send("Something went wrong!");
  }
});
router.get("/:id", async (req, res) => {
  let { id } = req.params;
  let indMed = await Medicine.findById(id);
  res.render("individual.ejs", { indMed });
});
router.get("/:id/edit", async (req, res) => {
  let { id } = req.params;
  let med = await Medicine.findById(id);
  res.render("edit.ejs", { med });
});
//update route
router.put("/:id", async (req, res) => {
  try {
    let { id } = req.params;
    let {
      name: newName,
      price: newPrice,
      quantity: newQua,
      category: newCate,
    } = req.body;
    await Medicine.findByIdAndUpdate(
      id,
      {
        name: newName,
        price: newPrice,
        quantity: newQua,
        category: newCate,
      },
      { runValidators: true, returnDocument: "after" }, //new: true //new true bhi updated value ko show karta hai and returnDocument bhi updated value return karta hai dono same work karta hai
    );
    res.redirect("/medicines");
  } catch (err) {
    console.log(err);
    return res
      .status(400)
      .send("price at least 1 and quantity cannot be negative");
  }
});
//DELETE ROUTE
router.delete("/:id", async (req, res) => {
  let { id } = req.params;
  await Medicine.findByIdAndDelete(id);
  res.redirect("/medicines");
});
module.exports = router;
