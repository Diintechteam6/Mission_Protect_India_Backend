const mongoose = require('mongoose');

const joinEnquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
      maxlength: [120, 'Full name cannot exceed 120 characters'],
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
      maxlength: [80, 'City cannot exceed 80 characters'],
    },
    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true,
      maxlength: [80, 'State cannot exceed 80 characters'],
    },
    mobile: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
      match: [/^[+]?[0-9\s-]{10,15}$/, 'Please provide a valid mobile number'],
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address'],
    },
    profession: {
      type: String,
      trim: true,
      maxlength: [120, 'Profession cannot exceed 120 characters'],
      default: '',
    },
    interestType: {
      type: String,
      required: [true, 'Interest/Contribution type is required'],
      enum: {
        values: ['Volunteer', 'Member', 'Event Support', 'Research/Ideas'],
        message: 'Invalid interest or contribution type',
      },
    },
    message: {
      type: String,
      trim: true,
      maxlength: [2000, 'Message cannot exceed 2000 characters'],
      default: '',
    },
    consentGiven: {
      type: Boolean,
      required: [true, 'Explicit consent is required'],
      validate: {
        validator: (value) => value === true,
        message: 'You must agree to the privacy notice and consent terms',
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('JoinEnquiry', joinEnquirySchema);
