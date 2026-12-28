import express from 'express';
import { signUp } from '../../controllers/userController.js';
import { validate } from '../../validator/zodValidator.js';
import { userSignupSchema} from '../../validator/userSchema.js'

const router = express.Router();

router.post('/signup', validate(userSignupSchema), signUp);

export default router;
