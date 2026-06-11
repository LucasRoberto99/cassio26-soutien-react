const express = require("express");
const router = express.Router();

// packages pour cryptage et génération de token/salt :
const SHA256 = require("crypto-js/sha256");
const encBase64 = require("crypto-js/enc-base64");
const uid2 = require("uid2");

const User = require("../models/User");

//route de création de compte
router.post("/user/signup", async (req, res) => {
  try {
    // body type : { username, password, email, description }

    const { username, password, email, description } = req.body;

    if (!username || !password || !email || !description) {
      return res.status(400).json({
        error: "missing fields",
        message: "you must send all user info",
      });
    }

    // vérifier que le mail/username ne sont pas déjà pris
    // je vais chercher en DB si un user existe déjà avec cet email/username !
    // EMAIL :
    const verifEmail = await User.findOne({ email: email }); // réponse : {...} ou null
    // USERNAME :
    const verifUsername = await User.findOne({ username: username });

    // conditons -> si verifEmail a trouvé un utilisateur on coupe la route directement et pareil pour verifUsername
    if (verifEmail) {
      return res.status(409).json({
        error: "email already taken",
        message: "please use another email or connect ...",
      });
    }

    if (verifUsername) {
      return res.status(409).json({
        error: "username already taken",
        message: "please use another username or connect ...",
      });
    }

    const token = uid2(64);
    const salt = uid2(16);
    const hash = SHA256(password + salt).toString(encBase64);

    const newUser = new User({
      email,
      username,
      description,
      salt,
      hash,
      token,
    });

    await newUser.save();

    res.status(201).json({
      message: "User created",
      data: {
        _id: newUser._id,
        email: newUser.email,
        description: newUser.description,
        username: newUser.username,
        token: newUser.token,
      },
    });
  } catch (error) {
    res.status(500).json({ error: "server error", message: error.message });
  }
});

module.exports = router;
