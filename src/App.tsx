import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import Dashboard from "@/pages/Dashboard";
import Courses from "@/pages/Courses";
import CourseDetail from "@/pages/CourseDetail";
import Lesson from "@/pages/Lesson";
import PracticeRouter from "@/pages/PracticeRouter";
import Community from "@/pages/Community";
import Recommend from "@/pages/Recommend";
import Profile from "@/pages/Profile";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/course/:courseId" element={<CourseDetail />} />
        <Route path="/lesson/:lessonId" element={<Lesson />} />
        <Route path="/practice/:type/:lessonId" element={<PracticeRouter />} />
        <Route path="/community" element={<Community />} />
        <Route path="/recommend" element={<Recommend />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<div className="p-12 text-center font-display text-2xl text-ink">页面不存在</div>} />
      </Routes>
    </Router>
  );
}
