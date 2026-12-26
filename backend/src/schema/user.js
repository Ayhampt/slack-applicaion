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
  },
  { timestamps: true }
);

userSchema.pre('save', async function (next) {
  const user = this;
  user.avatar = `https://robohash.org/${username}`;
  next();
});

const User = mongoose.model('User', userSchema);
export default User;
