const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const session = require("express-session");
const bcrypt = require("bcrypt");
const User = require("./models/user");

const MONGO_URL = "mongodb://127.0.0.1:27017/Rent_Rout";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine('ejs',ejsMate);
app.use(express.static(path.join(__dirname,"/public")));
app.get("/", (req, res) => {
  res.render("listings/Home.ejs");
});

app.get("/listings/about", (req, res) => {
    res.render("listings/about");
});


//Index Route
app.get("/listings", async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
});

//New Route
app.get("/listings/new", (req, res) => {
  res.render("listings/new.ejs");
});

//Show Route
app.get("/listings/:id", async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/show.ejs", { listing });
});

//Create Route
app.post("/listings", async (req, res) => {
  const newListing = new Listing(req.body.listing);
  await newListing.save();
  res.redirect("/listings");
});

//Edit Route
app.get("/listings/:id/edit", async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/edit.ejs", { listing });
});

//Update Route
app.put("/listings/:id", async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  res.redirect(`/listings/${id}`);
});

//Delete Route
app.delete("/listings/:id", async (req, res) => {
  let { id } = req.params;
  let deletedListing = await Listing.findByIdAndDelete(id);
  console.log(deletedListing);
  res.redirect("/listings");
});

// Session setup
app.use(session({
    secret: "mysupersecret",
    resave: false,
    saveUninitialized: true
}));

// SignUp Route
// SIGNUP PAGE (GET)
app.get("/signup", (req, res) => {
    res.render("listings/signup", { error: null });
});

// SIGNUP (POST)
app.post("/signup", async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;

        // Password match check
        if (password !== confirmPassword) {
            return res.render("listings/signup", { error: "Passwords do not match" });
        }

        // Duplicate email check
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.render("listings/signup", { error: "Email already registered" });
        }

        const newUser = new User({ name, email, password });
        await newUser.save();

        res.redirect("/login");

    } catch (err) {
        console.log(err);
        res.render("listings/signup", { error: "Something went wrong" });
    }
});
// Login rout
app.get("/login", (req, res) => {
    res.render("listings/login", { error: null });
});

app.get("/login", (req, res) => {
    res.render("listings/login", { error: null });
});

app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        return res.render("listings/login", { error: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.render("listings/login", { error: "Wrong password" });
    }

    req.session.userId = user._id;

    res.redirect("/listings");
});
// get rout
// Signup page open
app.get("/signup", (req, res) => {
    res.render("listings/signup");
});

// Login page open
app.get("/login", (req, res) => {
    res.render("listings/login");
});
// logout Rout
app.get("/logout", (req, res) => {
    req.session.destroy();
    res.redirect("/");
});
//middalware
function isLoggedIn(req, res, next) {
    if (!req.session.userId) {
        return res.redirect("/login");
    }
    next();
}


app.listen(8080, () => {
  console.log("server is listening to port 8080");
});