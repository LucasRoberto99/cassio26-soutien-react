const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
// import des router et de leurs routes :
const userRoutes = require("./routes/user.routes");

const app = express();

app.use(cors()); // activer cors pour ouvrir le serveur à n'importe qui
app.use(express.json()); // pour lire les body json

mongoose.connect(process.env.MONGO_URI);

app.get("/", (req, res) => {
  res.send("Welcome on my server.");
});

// utilisation du/des routers :
app.use(userRoutes);

app.listen(process.env.PORT, () => {
  console.log("Server has started");
});
