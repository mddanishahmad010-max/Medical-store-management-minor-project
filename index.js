const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const Medicine = require("./models/med.js");
const methodOverride = require("method-override");
const medicines = require("./routes/medicine.js");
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
  res.render("home.ejs", { allMed });
});
app.use("/medicines", medicines);
app.listen(port, () => {
  console.log("connection successful on port 3000");
});
