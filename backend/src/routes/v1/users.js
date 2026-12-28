import express from 'express';
import { signUp, signIn } from '../../controllers/userController.js';
import { validate } from '../../validator/zodValidator.js';
import { userSignupSchema, userSignInSchema} from '../../validator/userSchema.js'

const router = express.Router();

router.post('/signup', validate(userSignupSchema), signUp);
router.post('/signin', validate(userSignInSchema), signIn);
export default router;
