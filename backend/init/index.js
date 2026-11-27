import express from 'express';
import mongoose from 'mongoose';
import 'dotenv/config';
import initData from './data.js';
import Listing from '../models/listings.js';

const app = express();
const {PORT, MONGO_URL} = process.env;

mongoose
.connect(MONGO_URL)
.then(() => console.log("connection is successful"))
.catch((err) => console.error(err.message))

const intiDB = async () => {
    await Listing.deleteMany({});
    await Listing.insertMany(initData.data);
    console.log("DB was initialized");
}

intiDB();

app.listen(PORT, () => {
    console.log(`listening on port = ${PORT}`);
});