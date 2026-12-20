import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import ExamOnboarding from "./pages/ExamOnboarding";
import DemoDone from "./pages/DemoDone";

// HashRouter keeps the demo working on any static host without server rewrites.
export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/sign-up" replace />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/exam" element={<ExamOnboarding />} />
        <Route path="/done" element={<DemoDone />} />
        <Route path="*" element={<Navigate to="/sign-up" replace />} />
      </Routes>
    </HashRouter>
  );
}
