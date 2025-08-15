const express = require('express');
const { body } = require('express-validator');
const userController = require('../controllers/user.controller');

const router = express.Router();

// Routes RESTful
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.post('/',
  body('name').notEmpty(),
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  body('role').optional().isIn(['voyageur', 'operateur', 'analyste', 'admin']),
  userController.createUser
);
router.put('/:id', userController.updateUser);
router.patch('/:id', userController.patchUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
