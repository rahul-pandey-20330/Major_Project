const mongoose = require("mongoose");
const initData = require("./data.js");   // path fix
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/Rent_Rout";

async function main() {
  await mongoose.connect(MONGO_URL);
}

main()
  .then(() => {
    console.log("connected to DB");
    initDB();
  })
  .catch((err) => {
    console.log(err);
  });

const initDB = async () => {
  await Listing.deleteMany({});

  const updatedData = initData.data.map((obj) => ({
    ...obj,
    image: obj.image.url   // 🔥 OBJECT → STRING conversion
  }));

  await Listing.insertMany(updatedData);
  console.log("data was initialized");
};