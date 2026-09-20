const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const Medicine = require("./models/med.js");
const methodOverride = require("method-override");
const port = 3000;
const app = express();
main()
  .then((res) => {
    console.log("connected to db");
  })
  .catch((err) => console.log(err));
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/medical_db");
}
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.get("/", async (req, res) => {
  let allMed = await Medicine.find();
  console.log(allMed);
  res.render("home.ejs", { allMed });
});
//read route or show route
app.get("/medicines", async (req, res) => {
  let allMed = await Medicine.find({});
  res.render("show.ejs", { allMed });
});
app.get("/medicines/new", (req, res) => {
  res.render("new.ejs");
});
//create route
app.post("/medicines", async (req, res) => {
  //iska error ko apne se handle karna hai aur ejs page show karana hai error aane per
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
app.get("/medicines/:id", async (req, res) => {
  let { id } = req.params;
  let indMed = await Medicine.findById(id);
  res.render("individual.ejs", { indMed });
});
app.get("/medicines/:id/edit", async (req, res) => {
  let { id } = req.params;
  let med = await Medicine.findById(id);
  res.render("edit.ejs", { med });
});
//update route
app.put("/medicines/:id", async (req, res) => {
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
app.delete("/medicines/:id", async (req, res) => {
  let { id } = req.params;
  await Medicine.findByIdAndDelete(id);
  res.redirect("/medicines");
});
app.listen(port, () => {
  console.log("connection successful");
});
