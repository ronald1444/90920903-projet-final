const express = require('express');
const { body } = require('express-validator');
const controller = require('../controllers/post.controller');
const validate = require('../middlewares/validate');

const router = express.Router();

router.get('/', controller.getAll);
router.get('/:id', controller.getOne);
router.post(
  '/',
  body('title').isLength({ min: 3 }).withMessage('Le titre doit contenir au moins 3 caractères'),
  body('content').notEmpty().withMessage('Le contenu est obligatoire'),
  body('author').isMongoId().withMessage('ID auteur invalide'),
  validate,
  controller.create
);
router.put('/:id', controller.updateFull);
router.patch('/:id', controller.updatePartial);
router.delete('/:id', controller.remove);

module.exports = router;
