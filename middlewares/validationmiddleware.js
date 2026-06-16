import { body } from "express-validator";

const validation = [
    
    body('name')
    .trim()
    .notEmpty()
    .withMessage("please enter your name"),

    body('email')
    .trim()
    .notEmpty()
    .withMessage("please enter your email"),

    body('password')
    .trim()
    .notEmpty()
    .withMessage("please enter password")
]

export default validation;