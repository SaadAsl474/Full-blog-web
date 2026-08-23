const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'db.json');

const INITIAL_DATA = {
  users: [
    {
      id: "u_mountain",
      username: "MountainSeeker",
      email: "seeker@blog.com",
      password: "$2a$10$abcdefghijklmnopqrstuuEXAMPLEHASHEDPW", // demo hash
      createdAt: new Date(Date.now() - 86400000 * 30).toISOString()
    },
    {
      id: "u_wanderlust",
      username: "Wanderlust",
      email: "wander@blog.com",
      password: "$2a$10$abcdefghijklmnopqrstuuEXAMPLEHASHEDPW",
      createdAt: new Date(Date.now() - 86400000 * 20).toISOString()
    }
  ],
  categories: [
    { _id: "cat-1", name: "Nature & Outdoors" },
    { _id: "cat-2", name: "Travel & Exploration" },
    { _id: "cat-3", name: "Photography" },
    { _id: "cat-4", name: "Lifestyle & Rituals" },
    { _id: "cat-5", name: "Technology" }
  ],
  posts: [
    {
      _id: "post-1",
      title: "Chasing Horizons: Solitude on the Mountain Ridge",
      content: `Perched on the weathered limestone overlooking endless emerald valleys, time seems to stand completely still. The whispering breeze carrying the pine scent through the mountain range reminds us of our primal connection to the wild. 

Every step along these rugged trails offers a fresh perspective. When the world feels overwhelmed by noise and speed, stepping into the elevation of nature brings back clarity and purpose. Here, where raw elements meet human curiosity, true tranquility is found.`,
      author: { _id: "u_mountain", username: "MountainSeeker" },
      category: { _id: "cat-1", name: "Nature & Outdoors" },
      likes: ["u_mountain", "u_wanderlust"],
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      updatedAt: new Date(Date.now() - 86400000 * 2).toISOString()
    },
    {
      _id: "post-2",
      title: "Misty Valleys & The Hillside Sanctuary",
      content: `Clinging to the cliffs, traditional hillside houses emerge through the morning veil of blue mist. The distant clouds paint shadows against towering peaks, crafting a landscape that feels like poetry in stone.

Traveling beyond the urban borders teaches us patience and reverence. Sitting quietly while dawn light filters across the mountains is an experience that stays etched in memory forever.`,
      author: { _id: "u_wanderlust", username: "Wanderlust" },
      category: { _id: "cat-2", name: "Travel & Exploration" },
      likes: ["u_mountain"],
      createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
      updatedAt: new Date(Date.now() - 86400000 * 5).toISOString()
    },
    {
      _id: "post-3",
      title: "Mastering Natural Light in Mountain Photography",
      content: `Landscape photography is essentially painting with photons. The contrast between jagged foreground rocks and soft atmospheric haze creates an instant sense of three-dimensional depth.

Pro tip: Use the golden hour before dusk to capture warm highlights on mountain peaks while keeping the valleys rich with cool ambient shadows. Don't fear overcast days—they provide natural softboxes for textures and colors.`,
      author: { _id: "u_mountain", username: "ApertureVision" },
      category: { _id: "cat-3", name: "Photography" },
      likes: ["u_mountain", "u_wanderlust"],
      createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
      updatedAt: new Date(Date.now() - 86400000 * 7).toISOString()
    },
    {
      _id: "post-4",
      title: "Daily Rituals: Crafting Space for Creativity",
      content: `Where raw elements become ritual—our daily habits shape the boundaries of what we can create. Taking intentional moments each morning to write, observe, and reflect fuels creative breakthroughs throughout the week.`,
      author: { _id: "u_wanderlust", username: "RawElements" },
      category: { _id: "cat-4", name: "Lifestyle & Rituals" },
      likes: ["u_wanderlust"],
      createdAt: new Date(Date.now() - 86400000 * 9).toISOString(),
      updatedAt: new Date(Date.now() - 86400000 * 9).toISOString()
    }
  ],
  comments: [
    {
      _id: "comment-1",
      postId: "post-1",
      text: "The mountain view is truly breathtaking! Beautiful writeup.",
      author: { _id: "u_wanderlust", username: "Wanderlust" },
      createdAt: new Date(Date.now() - 86400000).toISOString()
    },
    {
      _id: "comment-2",
      postId: "post-1",
      text: "Nature really does bring unmatched peace. Great shot as well!",
      author: { _id: "u_mountain", username: "MountainSeeker" },
      createdAt: new Date(Date.now() - 43200000).toISOString()
    }
  ]
};

function readDb() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(INITIAL_DATA, null, 2), 'utf-8');
      return INITIAL_DATA;
    }
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error("Error reading database file:", err);
    return INITIAL_DATA;
  }
}

function writeDb(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error("Error writing database file:", err);
  }
}

module.exports = {
  getUsers: () => readDb().users,
  saveUser: (user) => {
    const db = readDb();
    db.users.push(user);
    writeDb(db);
    return user;
  },
  findUserById: (id) => readDb().users.find(u => u.id === id),
  findUserByUsername: (username) => readDb().users.find(u => u.username.toLowerCase() === username.toLowerCase()),
  findUserByEmail: (email) => readDb().users.find(u => u.email.toLowerCase() === email.toLowerCase()),
  updateUser: (id, updates) => {
    const db = readDb();
    const idx = db.users.findIndex(u => u.id === id);
    if (idx === -1) return null;
    db.users[idx] = { ...db.users[idx], ...updates };
    writeDb(db);
    return db.users[idx];
  },

  getCategories: () => readDb().categories,
  findCategoryById: (id) => readDb().categories.find(c => c._id === id),
  createCategory: (name) => {
    const db = readDb();
    const newCat = { _id: `cat_${Date.now()}`, name };
    db.categories.push(newCat);
    writeDb(db);
    return newCat;
  },
  updateCategory: (id, name) => {
    const db = readDb();
    const idx = db.categories.findIndex(c => c._id === id);
    if (idx === -1) return null;
    db.categories[idx].name = name;
    writeDb(db);
    return db.categories[idx];
  },
  deleteCategory: (id) => {
    const db = readDb();
    db.categories = db.categories.filter(c => c._id !== id);
    writeDb(db);
    return true;
  },

  getPosts: () => readDb().posts,
  findPostById: (id) => readDb().posts.find(p => p._id === id),
  createPost: (postData) => {
    const db = readDb();
    const newPost = {
      _id: `post_${Date.now()}`,
      title: postData.title,
      content: postData.content,
      author: postData.author,
      category: postData.category || null,
      likes: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db.posts.unshift(newPost);
    writeDb(db);
    return newPost;
  },
  patchPost: (id, updates) => {
    const db = readDb();
    const idx = db.posts.findIndex(p => p._id === id);
    if (idx === -1) return null;
    db.posts[idx] = {
      ...db.posts[idx],
      ...updates,
      updatedAt: new Date().toISOString()
    };
    writeDb(db);
    return db.posts[idx];
  },
  deletePost: (id) => {
    const db = readDb();
    db.posts = db.posts.filter(p => p._id !== id);
    db.comments = db.comments.filter(c => c.postId !== id);
    writeDb(db);
    return true;
  },
  toggleLikePost: (id, userId) => {
    const db = readDb();
    const post = db.posts.find(p => p._id === id);
    if (!post) return null;
    const hasLiked = post.likes.includes(userId);
    if (hasLiked) {
      post.likes = post.likes.filter(uid => uid !== userId);
    } else {
      post.likes.push(userId);
    }
    writeDb(db);
    return { likes: post.likes.length, liked: !hasLiked };
  },

  getCommentsByPost: (postId) => readDb().comments.filter(c => c.postId === postId),
  createComment: (postId, commentData) => {
    const db = readDb();
    const newComment = {
      _id: `comment_${Date.now()}`,
      postId,
      text: commentData.text,
      author: commentData.author,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    db.comments.push(newComment);
    writeDb(db);
    return newComment;
  },
  patchComment: (id, text) => {
    const db = readDb();
    const idx = db.comments.findIndex(c => c._id === id);
    if (idx === -1) return null;
    db.comments[idx].text = text;
    db.comments[idx].updatedAt = new Date().toISOString();
    writeDb(db);
    return db.comments[idx];
  },
  deleteComment: (id) => {
    const db = readDb();
    db.comments = db.comments.filter(c => c._id !== id);
    writeDb(db);
    return true;
  }
};
