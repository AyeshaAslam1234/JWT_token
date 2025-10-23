const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const authRoutes = require("./routes/auth");

const app = express();
dotenv.config();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("mongodb connected"))
    .catch(err => console.error("mongodb connection failed"));

app.use("/api/auth", authRoutes);

app.listen(process.env.PORT, () => {
    console.log(`server is running at http://localhost:${process.env.PORT}`);
});

