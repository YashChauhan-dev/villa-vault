import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import "dotenv/config";
import Listing from "./models/listings.js";

const app = express();
const { PORT, MONGO_URL } = process.env;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose
  .connect(MONGO_URL)
  .then(() => console.log("connection with mongo is successful"))
  .catch((err) => console.error(err));

app.get("/listings", (req, res) => {
  Listing.find({})
    .then((lists) => res.json(lists))
    .catch((err) => res.json(err.message));
});

app.post("/listings", (req, res) => {
  Listing.create(req.body)
    .then((newListing) => res.json(newListing))
    .catch((err) => res.json(err));
});

app.get("/listings/:id", (req, res) => {
  const { id } = req.params;
  Listing.findById(id)
    .then((list) => res.json(list))
    .catch((err) => res.json(err));
});

app.patch("/listings/:id", (req, res) => {
  const { id } = req.params;
  const { title, description, image, price, country, location } = req.body;
  Listing.findByIdAndUpdate(id, {
    title,
    description,
    image,
    price,
    country,
    location,
  })
    .then((updatedList) => res.json(updatedList))
    .catch((err) => res.json(err));
});

app.delete("/listings/:id", (req, res) => {
    const {id} = req.params;
    Listing.findByIdAndDelete(id)
    .then((deletedList) => res.json(deletedList))
    .catch((err) => res.json(err));
});

app.listen(PORT, () => {
  console.log(`listening on port = ${PORT}`);
});
