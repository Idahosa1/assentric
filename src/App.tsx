import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";
import ExamOnboarding from "./pages/ExamOnboarding";
import DemoDone from "./pages/DemoDone";
import { AppStateProvider } from "./state/AppState";
import { AppShell } from "./app/AppShell";
import Dashboard from "./pages/app/Dashboard";
import Courses from "./pages/app/Courses";
import CourseDetails from "./pages/app/CourseDetails";
import Schedule from "./pages/app/Schedule";
import Groups from "./pages/app/Groups";

// HashRouter keeps the demo working on any static host without server rewrites.
export default function App() {
  return (
    <AppStateProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/sign-up" replace />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/exam" element={<ExamOnboarding />} />
          <Route path="/done" element={<DemoDone />} />
          <Route element={<AppShell />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/groups" element={<Groups />} />
          </Route>
          <Route path="/practice" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/sign-up" replace />} />
        </Routes>
      </HashRouter>
    </AppStateProvider>
  );
}
