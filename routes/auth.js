const express = require("express");
const router = express.Router();
const {login,signup,me}=require("../controller/setup");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/signup", signup);

router.post("/login", login);

router.get("/me", authMiddleware, me);

module.exports = router;
