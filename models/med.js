const mongoose = require("mongoose");
let medSch = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    price: {
      type: Number,
      required: true,
      min: [1, "medicine price minimum 1"],
    },
    quantity: {
      type: Number,
      required: true,
      min: 0,
    },
    category: {
      type: String,
      required: true,
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }, //timestamps ko true per ek block me likh dene se schema banate time to ye apne se jab data insert hoga mondo db me to sath me createdAt and updatedAt do time create kar deta hai and jab bhi edit karte hai to updatedAt wala time bhi update ho jata hai jab bhi update karte hai
);
let Medicine = mongoose.model("Medicine", medSch);
module.exports = Medicine;
//yahan per time aur date nikalne ke liye
// toLocale...() wala method
// <p>Date: <%= med.updatedAt.toLocaleDateString() %></p>
// <p>Time: <%= med.updatedAt.toLocaleTimeString() %></p>

// Yahan updatedAt already JavaScript Date object hota hai.
// med.updatedAt.toLocaleDateString() → sirf date deta hai, jaise: 9/19/2026
// Aur:
// med.updatedAt.toLocaleTimeString() → sirf time deta hai, jaise: 12:30:45 PM
// Simple difference
// toString().split(" ")[4] - String ko todkar manually time nikalta hai
// toLocaleDateString() - Date directly format karta hai
// toLocaleTimeString() - Time directly format karta hai
