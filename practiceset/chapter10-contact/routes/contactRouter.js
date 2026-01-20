// Core Module
const path = require("path");
// External Module
const express = require("express");
// Local Module
const rootDir = require("../utils/pathUtil");

const contactRouter = express.Router();

contactRouter.get("/contactus", (req, res, next) => {
  res.sendFile(path.join(rootDir, "views", "contactus.html"));
});

contactRouter.post("/contactus", (req, res, next) => {
  console.log("hello from us");
  console.log(req.body);
  res.sendFile(path.join(rootDir, "views", "contactsucess.html"));
});

module.exports = contactRouter;
