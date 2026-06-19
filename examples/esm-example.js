import express from "express";
import response from "../src/index.js";

const app = express();

app.get("/", (req, res) => {
  response.success(res, {
    name: "Piyush",
  });
});

app.listen(5000);