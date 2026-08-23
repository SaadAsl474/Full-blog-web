import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/Home";
import FeedPage from "./pages/Feed";
import CreatePostPage from "./pages/Createpost";
import SearchPage from "./pages/Search";
import PostDetailPage from "./pages/Postdetails";
import SignupPage from "./pages/Signup";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/feed" element={<FeedPage />} />
        <Route path="/posts" element={<FeedPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/posts/:id" element={<PostDetailPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<SignupPage />} />
        <Route path="/create" element={<CreatePostPage />} />
        <Route path="/createpost" element={<CreatePostPage />} />
        <Route path="/new" element={<CreatePostPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
