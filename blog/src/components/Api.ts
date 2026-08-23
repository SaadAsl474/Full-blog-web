const BASE_URL = import.meta.env.VITE_API_URL || "/api";

export type Category = {
  _id: string;
  name: string;
};

export type Author = {
  _id: string;
  username: string;
};

export type Post = {
  _id: string;
  title: string;
  content: string;
  author: Author;
  category?: Category | null;
  likes: string[];
  createdAt: string;
  updatedAt?: string;
};

export type Comment = {
  _id: string;
  postId: string;
  text: string;
  author: Author;
  createdAt: string;
  updatedAt?: string;
};

export type User = {
  id: string;
  username: string;
  email: string;
};

// Universal Request Helper
async function request(path: string, options: RequestInit = {}) {
  const token = localStorage.getItem("token");

  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data;
}

export const api = {
  // ---------------- AUTH ----------------
  signup: (body: { username: string; email: string; password: string }) =>
    request("/auth/signup", { method: "POST", body: JSON.stringify(body) }),

  login: (body: { username: string; password: string }) =>
    request("/auth/login", { method: "POST", body: JSON.stringify(body) }),

  getProfile: () =>
    request("/auth/me", { method: "GET" }),

  updateProfile: (body: { username?: string; email?: string }) =>
    request("/auth/profile", { method: "PATCH", body: JSON.stringify(body) }),

  // ---------------- POSTS ----------------
  getPosts: (categoryId?: string, search?: string): Promise<Post[]> => {
    const params = new URLSearchParams();
    if (categoryId) params.append("category", categoryId);
    if (search) params.append("search", search);
    const query = params.toString() ? `?${params.toString()}` : "";
    return request(`/posts${query}`, { method: "GET" });
  },

  getPost: (id: string): Promise<Post> =>
    request(`/posts/${id}`, { method: "GET" }),

  createPost: (body: { title: string; content: string; category?: string }): Promise<Post> =>
    request("/posts", { method: "POST", body: JSON.stringify(body) }),

  updatePost: (id: string, body: { title?: string; content?: string; category?: string }): Promise<Post> =>
    request(`/posts/${id}`, { method: "PATCH", body: JSON.stringify(body) }),

  deletePost: (id: string): Promise<{ success: boolean }> =>
    request(`/posts/${id}`, { method: "DELETE" }),

  toggleLike: (id: string): Promise<{ likes: number; liked: boolean }> =>
    request(`/posts/${id}/like`, { method: "POST" }),

  // ---------------- CATEGORIES ----------------
  getCategories: (): Promise<Category[]> =>
    request("/categories", { method: "GET" }),

  createCategory: (name: string): Promise<Category> =>
    request("/categories", { method: "POST", body: JSON.stringify({ name }) }),

  updateCategory: (id: string, name: string): Promise<Category> =>
    request(`/categories/${id}`, { method: "PATCH", body: JSON.stringify({ name }) }),

  deleteCategory: (id: string): Promise<{ success: boolean }> =>
    request(`/categories/${id}`, { method: "DELETE" }),

  // ---------------- COMMENTS ----------------
  getComments: (postId: string): Promise<Comment[]> =>
    request(`/comments/post/${postId}`, { method: "GET" }),

  addComment: (postId: string, text: string): Promise<Comment> =>
    request(`/comments/post/${postId}`, { method: "POST", body: JSON.stringify({ text }) }),

  updateComment: (id: string, text: string): Promise<Comment> =>
    request(`/comments/${id}`, { method: "PATCH", body: JSON.stringify({ text }) }),

  deleteComment: (id: string): Promise<{ success: boolean }> =>
    request(`/comments/${id}`, { method: "DELETE" }),
};
