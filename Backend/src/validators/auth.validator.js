import { validationResult, body } from "express-validator";

export function validate(req, res, next){
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({
            errors: errors.array()
        })
    }
    next();
}

export const registerValidator = [
    body("username")
        .trim()
        .notEmpty().withMessage("Username is required")
        .isLength({min: 3, max: 30}).withMessage("Username must be between 3 and 30 length")
        .matches(/^[a-zA-Z0-9]+$/).withMessage("Username can only contain letters and digits"),

    body("email")
        .trim()
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Please provide a vaild email"),

    body("password")
        .notEmpty().withMessage("Password is required")
        .isLength({min: 6}).withMessage("Password must be atleast 6 characters long"),

    validate
]


export const loginValidator = [
    body("email")
        .trim()
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Please provide a valid email"),

    body("password")
        .notEmpty().withMessage("Password is required"),
        
    validate
];