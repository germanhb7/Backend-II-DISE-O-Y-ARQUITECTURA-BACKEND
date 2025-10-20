const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const { Strategy: JwtStrategy, ExtractJwt } = require('passport-jwt');
const bcrypt = require('bcrypt');
const User = require('../models/user.model');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET || 'secret_jwt_key';

// Local strategy (login)
passport.use('local', new LocalStrategy(
  { usernameField: 'email', passwordField: 'password', session: false },
  async (email, password, done) => {
    try {
      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user) return done(null, false, { message: 'Usuario no encontrado' });

      const valid = bcrypt.compareSync(password, user.password);
      if (!valid) return done(null, false, { message: 'Contraseña inválida' });

      return done(null, user);
    } catch (err) {
      return done(err);
    }
  }
));

// JWT strategy ->  'current'
passport.use('current', new JwtStrategy({
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: JWT_SECRET
}, async (payload, done) => {
  try {
    // payload.sub es el id que firmaremos al generar token
    const id = payload.sub || payload.id;
    const user = await User.findById(id).select('-password');
    if (!user) return done(null, false, { message: 'Token inválido' });
    return done(null, user);
  } catch (err) {
    return done(err, false);
  }
}));

module.exports = passport;
