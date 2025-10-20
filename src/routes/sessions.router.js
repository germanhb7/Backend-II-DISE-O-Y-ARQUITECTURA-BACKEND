const { Router } = require('express');
const passport = require('../config/passport.config');
const sessionsCtrl = require('../controllers/sessions.controller');

const router = Router();

router.post('/register', sessionsCtrl.register);

router.post('/login', (req, res, next) => {
  passport.authenticate('local', { session: false }, (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.status(401).json({ message: info?.message || 'Credenciales inválidas' });
    req.user = user;
    return sessionsCtrl.login(req, res);
  })(req, res, next);
});

router.get('/current', passport.authenticate('current', { session: false }), sessionsCtrl.current);

module.exports = router;
