import mongoose from 'mongoose';

const AdminSchema = mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/\S+@\S+\.\S+/, 'Email format is invalid'],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [10, 'Minimum password length is 10 characters'],
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'admin',
  },
}, { timestamps: true });

export const Admin = mongoose.model('admin', AdminSchema);