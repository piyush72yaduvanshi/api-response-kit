const express = require("express");
const response = require("../src");

const app = express();

app.get("/", (req, res) => {
  response.success(res, {
    name: "Piyush",
    role: "Developer",
  });
});

app.listen(5000);