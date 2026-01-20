// const { log } = require("console");
const fs = require("fs");

fs.writeFile("output.txt", "writngf", (err) => {
  if (err) console.log("error");
  else console.log("file");
});
