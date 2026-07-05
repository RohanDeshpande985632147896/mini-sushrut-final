import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AddPrescription from "./pages/AddPrescription";
import AutoLogout from "./components/AutoLogout";
import ProtectedRoute from "./components/ProtectedRoute";
import AddReview from "./pages/AddReview";
import Home from "./pages/Home";
import "./App.css";
import DoctorLogin from "./pages/DoctorLogin";
import DoctorRegister from "./pages/DoctorRegister";
import DoctorDashboard from "./pages/DoctorDashboard";
import DoctorAppointments from "./pages/DoctorAppointments";
import DoctorProfile from "./pages/DoctorProfile";
import DoctorHistory from "./pages/DoctorHistory";
import DoctorDetails from "./pages/DoctorDetails";
import DoctorForgotPassword from "./pages/DoctorForgotPassword";
import PatientForgotPassword from "./pages/PatientForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import PatientLogin from "./pages/PatientLogin";
import PatientRegister from "./pages/PatientRegister";
import PatientDashboard from "./pages/PatientDashboard";
import PatientProfile from "./pages/PatientProfile";
import PatientHistory from "./pages/PatientHistory";
import PatientPrescription from "./pages/PatientPrescription";
import SearchDoctor from "./pages/SearchDoctor";
import BookAppointment from "./pages/BookAppointment";
import AppointmentHistory from "./pages/AppointmentHistory";
import VerifyPrescription from "./pages/VerifyPrescription";
import CreateSlot from "./pages/CreateSlot";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>

      <AutoLogout />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />
<Route
path="/add-prescription"
element={<AddPrescription />}
/>
        {/* Doctor */}

        <Route
          path="/doctor/login"
          element={<DoctorLogin />}
        />
<Route
  path="/verify-prescription/:id"
  element={<VerifyPrescription />}
/>
        <Route
          path="/doctor/register"
          element={<DoctorRegister />}
        />
        <Route
  path="/prescription"
  element={<PatientPrescription />}
/>
<Route
path="/review"
element={<AddReview />}
/>
        <Route
          path="/doctor/dashboard"
          element={<DoctorDashboard />}
        />
<Route
  path="/doctor/forgot-password"
  element={<DoctorForgotPassword />}
/>

<Route
  path="/patient/forgot-password"
  element={<PatientForgotPassword />}
/>

<Route
  path="/reset-password/:token"
  element={<ResetPassword />}
/>
        <Route
          path="/doctor/appointments"
          element={
            <ProtectedRoute token="doctorToken">
              <DoctorAppointments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctor/profile"
          element={<DoctorProfile />}
        />

        <Route
          path="/doctor/history"
          element={<DoctorHistory />}
        />

        <Route
          path="/doctor-details"
          element={<DoctorDetails />}
        />

        {/* Patient */}

        <Route
          path="/patient/login"
          element={<PatientLogin />}
        />

        <Route
          path="/patient/register"
          element={<PatientRegister />}
        />

        <Route
          path="/patient/dashboard"
          element={<PatientDashboard />}
        />

        <Route
          path="/patient/profile"
          element={<PatientProfile />}
        />

        <Route
          path="/patient/history"
          element={<PatientHistory />}
        />

        {/* Common */}

        <Route
          path="/search-doctors"
          element={<SearchDoctor />}
        />

        <Route
  path="/book-appointment"
  element={<BookAppointment />}
/>
        <Route
          path="/history"
          element={<AppointmentHistory />}
        />

        <Route
          path="/create-slot"
          element={<CreateSlot />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={3000}
      />

    </BrowserRouter>
  );
}

export default App;