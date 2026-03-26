const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    },
    phone: {
      type: String,
      trim: true,
      default: '',
      match: [/^[+]?[(]?[0-9]{1,4}[)]?[-s./0-9]*$/, 'Please enter a valid phone number'],
      minLength: [10, 'Phone number must be at least 10 digits'],
    },
    company: {
      type: String,
      trim: true,
      default: '',
    },
    address: {
      type: String,
      trim: true,
      default: '',
    },
    tags: {
      type: [String],
      enum: {
        values: ['Work', 'Family', 'Friend', 'Other'],
        message: '{VALUE} is not a valid tag',
      },
      default: [],
    },
    isFavorite: {
      type: Boolean,
      default: false,
    },
    avatarColor: {
      type: String,
      default: '#6366f1',
    },
    notes: {
      type: String,
      trim: true,
      default: '',
      maxlength: [500, 'Notes cannot exceed 500 characters'],
    },
  },
  {
    timestamps: true,
  }
);

contactSchema.index({ name: 'text', email: 'text', company: 'text' });

module.exports = mongoose.model('Contact', contactSchema);
