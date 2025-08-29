const {body} = require("express-validator");

const validateRegister = [
 body('name')
      .notEmpty().withMessage('Le nom est obligatoire !')
      .isLength({min : 2}).withMessage('Le nom doit contenir au moins 2 caractères'),
 body('email')
          .notEmpty().withMessage('Le courriel est obligatoire !')
          .isEmail().withMessage('Le courriel doit être valide !'),
  body('password')
  .notEmpty().withMessage('Le mot de passe est obligatoire !')
  .isLength({min : 6}).withMessage('Le mot de passe doit contenir au moins 6 caractères')
];
const validateLogin = [
          body('email')
          .notEmpty().withMessage('Le courriel est obligatoire !')
          .isEmail().withMessage('Le courriel doit être valide !'),
       body('password')
       .notEmpty().withMessage('Le mot de passe est obligatoire !')
]

module.exports = {validateRegister, validateLogin}