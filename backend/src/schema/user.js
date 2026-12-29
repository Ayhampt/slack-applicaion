import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'email is required'],
      unique: [true, 'email already exists'],
      match: [
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        'Please provide a valid email address',
      ],
    },
    password: {
      type: String,
      required: [true, 'password is required'],
    },
    username: {
      type: String,
      unique: [true, 'username already exists'],
      required: [true, 'username is required'],
      match: [
        /^[a-zA-Z0-9_]{3,30}$/,
        'Username must be 3-30 characters long and can only contain letters, numbers, and underscores',
      ],
    },
    avatar: {
      type: String,
    },
  },
  { timestamps: true }
);

userSchema.pre('save', async function () {
  const user = this;
  const SALT = bcrypt.genSaltSync(9);
  const hashedPassword = await bcrypt.hashSync(user.password, SALT);
  user.password = hashedPassword;
  user.avatar = `https://robohash.org/${this.username}`;
});

const User = mongoose.model('User', userSchema);
export default User;
