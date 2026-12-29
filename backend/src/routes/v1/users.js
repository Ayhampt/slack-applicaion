import express from 'express';

import { signIn,signUp } from '../../controllers/userController.js';
import { userSignInSchema,userSignupSchema} from '../../validator/userSchema.js'
import { validate } from '../../validator/zodValidator.js';

const router = express.Router();

router.post('/signup', validate(userSignupSchema), signUp);
router.post('/signin', validate(userSignInSchema), signIn);
export default router;
