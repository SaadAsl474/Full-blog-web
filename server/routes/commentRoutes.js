const express = require('express');
const Comment = require('../middleware/modelcomment');
const { optionalAuth, requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET /api/comments/post/:postId
router.get('/post/:postId', async (req, res) => {
  try {
    const comments = await Comment.find({ postId: req.params.postId }).sort({ createdAt: 1 });
    return res.json(comments);
  } catch (err) {
    console.error('Error fetching comments:', err);
    return res.status(500).json({ message: 'Error retrieving comments.' });
  }
});

// POST /api/comments/post/:postId
router.post('/post/:postId', requireAuth, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Comment text is required.' });
    }

    const newComment = await Comment.create({
      postId: req.params.postId,
      text: text.trim(),
      author: { _id: req.user.id, username: req.user.username },
    });

    return res.status(201).json(newComment);
  } catch (err) {
    console.error('Error creating comment:', err);
    return res.status(500).json({ message: 'Error creating comment.' });
  }
});

// PATCH /api/comments/:id
router.patch('/:id', requireAuth, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ message: 'Updated comment text is required.' });
    }

    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found.' });
    }

    if (comment.author._id !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to edit this comment.' });
    }

    const updated = await Comment.findByIdAndUpdate(
      req.params.id,
      { text: text.trim() },
      { new: true }
    );

    return res.json(updated);
  } catch (err) {
    console.error('Error updating comment:', err);
    return res.status(500).json({ message: 'Error updating comment.' });
  }
});

// DELETE /api/comments/:id
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment) {
      return res.status(404).json({ message: 'Comment not found.' });
    }

    if (comment.author._id !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this comment.' });
    }

    await Comment.findByIdAndDelete(req.params.id);
    return res.json({ success: true, message: 'Comment deleted successfully.' });
  } catch (err) {
    console.error('Error deleting comment:', err);
    return res.status(500).json({ message: 'Error deleting comment.' });
  }
});

module.exports = router;
