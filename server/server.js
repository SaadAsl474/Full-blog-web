const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./db/configdb');
const authRoutes = require('./routes/authRoutes');
const postRoutes = require('./routes/postRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const commentRoutes = require('./routes/commentRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB connect karo
connectDB();

// CORS
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use((req, res, next) => {
  const timestamp = new Date().toLocaleTimeString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/comments', commentRoutes);

// Health check
app.get('/api', (req, res) => {
  res.json({
    status: 'online',
    message: 'Blog Express REST API Server is running successfully.',
    version: '2.0.0',
    database: 'MongoDB (Mongoose)',
    endpoints: {
      auth: ['POST /api/auth/signup', 'POST /api/auth/login', 'GET /api/auth/me', 'PATCH /api/auth/profile'],
      posts: ['GET /api/posts', 'GET /api/posts/:id', 'POST /api/posts', 'PATCH /api/posts/:id', 'DELETE /api/posts/:id', 'POST /api/posts/:id/like'],
      categories: ['GET /api/categories', 'POST /api/categories', 'PATCH /api/categories/:id', 'DELETE /api/categories/:id'],
      comments: ['GET /api/comments/post/:postId', 'POST /api/comments/post/:postId', 'PATCH /api/comments/:id', 'DELETE /api/comments/:id']
    }
  });
});

app.get('/', (req, res) => {
  res.send('<h1>Blog Express API Server is Active</h1><p>Visit <a href="/api">/api</a> for available endpoints.</p>');
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: `Cannot ${req.method} ${req.originalUrl}` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err);
  res.status(500).json({
    message: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

app.listen(PORT, () => {
  console.log(`========================================`);
  console.log(`Blog Express Server running on: http://localhost:${PORT}`);
  console.log(`API Endpoints available at:    http://localhost:${PORT}/api`);
  console.log(`========================================`);
});
