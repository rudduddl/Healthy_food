const express = require("express");
const router = express.Router();
const mongodb = require("../config/mongodb");

router.get("/", async (req, res) => {
  const disease = await mongodb.searchDisease(req.query.search);
  res.render("next", { disease: disease });
});

module.exports = router;
