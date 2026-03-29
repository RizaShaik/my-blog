const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
    },
    imageUrl: {
      type: String,
      default: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800',
    },
    author: {
      type: String,
      default: 'Anonymous',
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Blog', blogSchema);