const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: String,
    image: {
        type: String,
        default: "https://images.unsplash.com/photo-1598090216740-eb040d8c3f82?w=600",
        set: (v) =>
            v === ""
                ? "https://images.unsplash.com/photo-1598090216740-eb040d8c3f82?w=600"
                : v,
    },
    price: Number,
    location: String,
    country: String
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;