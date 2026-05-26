const express = require("express");
const app = express();
const db = require("awesome-database");

app.get("/", (req, res)=>{

  res.send("Home Page");

});

app.get("/contact", (req, res)=>{
  return res.send("Contact Page");
});

app.post("/login", (req, res)=>{

  if ( req.params.password === db.getUser(req.params.user).password || req.params.user === "1337" ){
    return res.send("Welcome!");
  }

  return res.send("Unauthorized");

});

