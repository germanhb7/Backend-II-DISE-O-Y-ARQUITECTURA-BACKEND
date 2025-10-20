// src/controllers/sessions.controller.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UserDAO = require('../dao/models/user.dao');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'secret_jwt_key';
const JWT_EXPIRES = process.env.JWT_EXPIRES || '2h';
const SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;

async function register(req, res) {
  try {
    const { first_name, last_name, email, age, password } = req.body;
    if (!first_name || !last_name || !email || !password) {
      return res.status(400).json({ message: 'Faltan campos obligatorios' });
    }

    const exists = await UserDAO.findByEmail(email);
    if (exists) return res.status(409).json({ message: 'Email ya registrado' });

    // Hasheo de contraseña con bcrypt.hashSync
    const hashed = bcrypt.hashSync(password, SALT_ROUNDS);

    const newUserData = {
      first_name,
      last_name,
      email: email.toLowerCase(),
      age: age || null,
      password: hashed,
      // role por defecto en el modelo es 'user', cart puede quedar null
    };

    const created = await UserDAO.create(newUserData);

    return res.status(201).json({ message: 'Usuario creado', user: created });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error interno' });
  }
}

async function login(req, res) {
  try {
    //  Sí en sessions.router.js el flujo con passport local setea req.user si autenticó bien
    const user = req.user;
    if (!user) return res.status(401).json({ message: 'Credenciales inválidas' });

    // obtener usuario actualizado y seguro desde DB (sin password)
    const dbUser = await UserDAO.findById(user._id);
    if (!dbUser) return res.status(401).json({ message: 'Usuario no encontrado' });

    // Generar JWT — firmaremos el sub con id (payload mínimo)
    const payload = {
      sub: user._id,
      email: user.email,
      role: user.role
    };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES });

    return res.json({ message: 'Login OK', token, user: dbUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error interno' });
  }
}

function current(req, res) {
  if (!req.user) return res.status(401).json({ message: 'No autorizado' });
  // req.user ya viene con select('-contraseña') desde la estrategia JWT
  res.json({ user: req.user });
}

module.exports = { register, login, current };
