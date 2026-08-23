const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    postId: {
      type: String,
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
    },
    author: {
      _id: { type: String, required: true },
      username: { type: String, required: true },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Comment', commentSchema);
