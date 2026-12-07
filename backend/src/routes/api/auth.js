const express = require('express');
const authController = require('../../controllers/auth-controller');

const router = express.Router();

function asyncRoute(handler) {
  return (req, res, next) => Promise.resolve()
    .then(() => handler(req, res))
    .catch(next);
}

router.post('/login', asyncRoute(authController.login));
router.post('/register', asyncRoute(authController.register));
router.get('/me', asyncRoute(authController.currentUser));
router.post('/logout', asyncRoute(authController.logout));

module.exports = router;