const express = require('express');
const Post = require('../middleware/modelpost');
const Category = require('../middleware/modelcatogary');
const { optionalAuth, requireAuth } = require('../middleware/auth');

const router = express.Router();

// GET /api/posts
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    const filter = {};

    if (category) {
      // MongoDB _id can be ObjectId or string — match both
      filter['category._id'] = category.toString();
    }

    if (search) {
      const q = search.trim();
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { content: { $regex: q, $options: 'i' } },
        { 'author.username': { $regex: q, $options: 'i' } },
        { 'category.name': { $regex: q, $options: 'i' } },
      ];
    }

    const posts = await Post.find(filter).sort({ createdAt: -1 });
    return res.json(posts);
  } catch (err) {
    console.error('Error fetching posts:', err);
    return res.status(500).json({ message: 'Error retrieving posts.' });
  }
});

// GET /api/posts/:id
router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found.' });
    }
    return res.json(post);
  } catch (err) {
    console.error('Error fetching post:', err);
    return res.status(500).json({ message: 'Error retrieving post.' });
  }
});

// POST /api/posts
router.post('/', requireAuth, async (req, res) => {
  try {
    const { title, content, category } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required.' });
    }

    let categoryObj = null;
    if (category) {
      const found = await Category.findById(category);
      if (found) {
        categoryObj = { _id: found._id.toString(), name: found.name };
      }
    }

    const newPost = await Post.create({
      title: title.trim(),
      content: content.trim(),
      category: categoryObj,
      author: { _id: req.user.id, username: req.user.username },
      likes: [],
    });

    return res.status(201).json(newPost);
  } catch (err) {
    console.error('Error creating post:', err);
    return res.status(500).json({ message: 'Error creating post.' });
  }
});

// PATCH /api/posts/:id
router.patch('/:id', requireAuth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found.' });
    }

    if (post.author._id !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to edit this post.' });
    }

    const { title, content, category } = req.body;
    const updates = {};

    if (title) updates.title = title.trim();
    if (content) updates.content = content.trim();
    if (category !== undefined) {
      if (category) {
        const found = await Category.findById(category);
        updates.category = found ? { _id: found._id.toString(), name: found.name } : null;
      } else {
        updates.category = null;
      }
    }

    const updatedPost = await Post.findByIdAndUpdate(req.params.id, updates, { new: true });
    return res.json(updatedPost);
  } catch (err) {
    console.error('Error updating post:', err);
    return res.status(500).json({ message: 'Error updating post.' });
  }
});

// DELETE /api/posts/:id
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found.' });
    }

    if (post.author._id !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this post.' });
    }

    await Post.findByIdAndDelete(req.params.id);
    return res.json({ success: true, message: 'Post deleted successfully.' });
  } catch (err) {
    console.error('Error deleting post:', err);
    return res.status(500).json({ message: 'Error deleting post.' });
  }
});

// POST /api/posts/:id/like
const handleToggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found.' });
    }

    const userId = req.user ? req.user.id : null;
    if (!userId) {
      return res.status(401).json({ message: 'Login karein like karne ke liye.' });
    }

    const hasLiked = post.likes.includes(userId);
    if (hasLiked) {
      post.likes = post.likes.filter((id) => id !== userId);
    } else {
      post.likes.push(userId);
    }

    await post.save();
    return res.json({ likes: post.likes.length, liked: !hasLiked });
  } catch (err) {
    console.error('Error liking post:', err);
    return res.status(500).json({ message: 'Error toggling like.' });
  }
};

router.post('/:id/like', optionalAuth, handleToggleLike);
router.patch('/:id/like', optionalAuth, handleToggleLike);

module.exports = router;
