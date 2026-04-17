const express = require('express');
const router = express.Router();
const User = require('../models/User');


// REGISTER
router.post('/register', async (req, res) => {
  try {
    const newUser = new User(req.body);
    const savedUser = await newUser.save();
    res.json(savedUser);
  } catch (err) {
    res.status(500).json(err);
  }
});


// LOGIN
router.post('/login', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.body.username });

    if (!user) return res.status(404).json("Usuario no encontrado");

    if (user.password !== req.body.password) {
      return res.status(400).json("Contraseña incorrecta");
    }

    res.json("Login exitoso");
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;

// LOGIN PARA NAVEGADOR (GET)
router.get('/login', async (req, res) => {
  const { username, password } = req.query;

  try {
    const user = await User.findOne({ username });

    if (!user) return res.send("Usuario no encontrado");

    if (user.password !== password) {
      return res.send("Contraseña incorrecta");
    }

    res.send("Login exitoso");
  } catch (err) {
    res.send("Error en login");
  }
});

// REGISTER PARA NAVEGADOR (GET)
router.get('/register', async (req, res) => {
  const { username, password } = req.query;

  try {
    const newUser = new User({ username, password });
    await newUser.save();
    res.send("Usuario registrado");
  } catch (err) {
    res.send("Error al registrar");
  }
});