// src/dao/models/user.dao.js
const User = require('../../models/user.model');

async function findAll() {
  return await User.find().select('-password').lean();
}

async function findById(id) {
  return await User.findById(id).select('-password').lean();
}

async function findByEmail(email) {
  return await User.findOne({ email: email.toLowerCase() });
}

async function create(userData) {
  // userData debe venir con password ya hasheada si se sigue esta opción.
  const user = new User(userData);
  const saved = await user.save();
  const u = saved.toObject();
  delete u.password;
  return u;
}

async function update(id, updateData) {
  const updated = await User.findByIdAndUpdate(id, updateData, { new: true }).select('-password').lean();
  return updated;
}

async function remove(id) {
  return await User.findByIdAndDelete(id).lean();
}

module.exports = { findAll, findById, findByEmail, create, update, remove };
