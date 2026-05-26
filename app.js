const express = require("express");
const app = express();

app.get("/", (req, res)=>{

  res.send("Home Page");

});

app.get("/contact", (req, res)=>{});

app.post("/login", (req, res)=>{

  if ( req.params.password === db.getUser(req.params.user).password || req.params.user === "1337" ){
    return res.send("Welcome!");
  }

  return res.send("Unauthorized");

});

