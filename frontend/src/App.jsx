import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";
import HomeRoute from "./landing/HomeRoute";
import ThemeToggle from "./components/ThemeToggle";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import SourcesPage from "./pages/SourcesPage";
import ReviewPage from "./pages/ReviewPage";
import PapersPage from "./pages/PapersPage";
import PaperBuilderPage from "./pages/PaperBuilderPage";
import StudentExamsPage from "./pages/StudentExamsPage";
import ExamPlayerPage from "./pages/ExamPlayerPage";
import ResultPage from "./pages/ResultPage";
import ExamResultsPage from "./pages/ExamResultsPage";
import AttemptReviewPage from "./pages/AttemptReviewPage";
import LiveDashboardPage from "./pages/LiveDashboardPage";
import ExamAnalyticsPage from "./pages/ExamAnalyticsPage";
import MyProgressPage from "./pages/MyProgressPage";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ThemeToggle />
        <Routes>
          {/* "/" = landing page for visitors, dashboard for signed-in users. /login and /register open the popup. */}
          <Route path="/" element={<HomeRoute />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/sources" element={<ProtectedRoute roles={["TEACHER", "ADMIN"]}><SourcesPage /></ProtectedRoute>} />
          <Route path="/sources/:sourceId/review" element={<ProtectedRoute roles={["TEACHER", "ADMIN"]}><ReviewPage /></ProtectedRoute>} />
          <Route path="/exams" element={<ProtectedRoute roles={["TEACHER", "ADMIN"]}><PapersPage /></ProtectedRoute>} />
          <Route path="/exams/:examId" element={<ProtectedRoute roles={["TEACHER", "ADMIN"]}><PaperBuilderPage /></ProtectedRoute>} />
          <Route path="/student/exams" element={<ProtectedRoute roles={["STUDENT"]}><StudentExamsPage /></ProtectedRoute>} />
          <Route path="/student/attempts/:attemptId" element={<ProtectedRoute roles={["STUDENT"]}><ExamPlayerPage /></ProtectedRoute>} />
          <Route path="/student/attempts/:attemptId/result" element={<ProtectedRoute roles={["STUDENT"]}><ResultPage /></ProtectedRoute>} />
          <Route path="/exams/:examId/results" element={<ProtectedRoute roles={["TEACHER", "ADMIN"]}><ExamResultsPage /></ProtectedRoute>} />
          <Route path="/exams/:examId/results/:attemptId" element={<ProtectedRoute roles={["TEACHER", "ADMIN"]}><AttemptReviewPage /></ProtectedRoute>} />
          <Route path="/exams/:examId/live" element={<ProtectedRoute roles={["TEACHER", "ADMIN"]}><LiveDashboardPage /></ProtectedRoute>} />
          <Route path="/exams/:examId/analytics" element={<ProtectedRoute roles={["TEACHER", "ADMIN"]}><ExamAnalyticsPage /></ProtectedRoute>} />
          <Route path="/student/progress" element={<ProtectedRoute roles={["STUDENT"]}><MyProgressPage /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
