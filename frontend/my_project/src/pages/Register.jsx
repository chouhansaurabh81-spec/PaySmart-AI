import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaWallet,
  FaUser,
  FaEnvelope,
  FaLock,
  FaArrowRight,
  FaShieldAlt,
} from "react-icons/fa";

import api from "../services/api";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // =====================================
  // Input Change
  // =====================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  // =====================================
  // Register
  // =====================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("REGISTER BUTTON CLICKED");

    setError("");
    setSuccess("");

    const fullname = formData.fullname.trim();
    const email = formData.email.trim();
    const password = formData.password;
    const confirmPassword = formData.confirmPassword;

    // -------------------------------
    // Validation
    // -------------------------------

    if (!fullname) {
      setError("Please enter your full name.");
      return;
    }

    if (!email) {
      setError("Please enter your email.");
      return;
    }

    if (!password) {
      setError("Please enter a password.");
      return;
    }

    if (password.length < 8) {
      setError(
        "Password must be at least 8 characters."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // -------------------------------
    // API Request
    // -------------------------------

    setLoading(true);

    try {
      console.log("Sending registration request...");

      const response = await api.post("/register", {
        fullname,
        email,
        password,
      });

      console.log(
        "REGISTER SUCCESS:",
        response.data
      );

      setSuccess(
        "Account created successfully! Redirecting to login..."
      );

      // Clear form

      setFormData({
        fullname: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      // Redirect after short delay

      setTimeout(() => {
        navigate("/login", {
          replace: true,
        });
      }, 1200);

    } catch (err) {
      console.error(
        "REGISTER ERROR:",
        err
      );

      console.error(
        "STATUS:",
        err.response?.status
      );

      console.error(
        "DATA:",
        err.response?.data
      );

      if (err.response?.data?.detail) {
        setError(
          typeof err.response.data.detail ===
            "string"
            ? err.response.data.detail
            : "Registration failed."
        );
      } else if (err.response) {
        setError(
          `Registration failed (${err.response.status}).`
        );
      } else if (err.request) {
        setError(
          "Unable to connect to server. Please make sure FastAPI backend is running."
        );
      } else {
        setError(
          "Registration failed. Please try again."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">

      {/* Background */}

      <div className="absolute top-10 right-10 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl" />

      <div className="absolute bottom-10 left-10 w-56 h-56 bg-purple-500/20 rounded-full blur-3xl" />


      {/* Main Card */}

      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">


        {/* =====================================
            LEFT SIDE
        ===================================== */}

        <div className="hidden md:flex bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white p-10 flex-col justify-between">

          <div>

            {/* Logo */}

            <div className="flex items-center gap-3">

              <div className="bg-white/20 p-3 rounded-xl">

                <FaWallet className="text-2xl" />

              </div>

              <span className="text-2xl font-bold">
                PaySmart AI
              </span>

            </div>


            {/* Heading */}

            <div className="mt-20">

              <h2 className="text-4xl font-bold leading-tight">
                Take Control
                <br />
                of Your Money.
              </h2>

              <p className="text-blue-100 mt-5 leading-relaxed">
                Create your account and start managing
                your income, expenses, bills and
                transactions from one powerful dashboard.
              </p>

            </div>


            {/* Features */}

            <div className="mt-10 space-y-4">

              <div className="flex items-center gap-3">

                <div className="bg-white/20 p-2 rounded-lg">
                  <FaWallet />
                </div>

                <span>
                  Track income and expenses
                </span>

              </div>


              <div className="flex items-center gap-3">

                <div className="bg-white/20 p-2 rounded-lg">
                  <FaShieldAlt />
                </div>

                <span>
                  Secure account management
                </span>

              </div>


              <div className="flex items-center gap-3">

                <div className="bg-white/20 p-2 rounded-lg">
                  <FaArrowRight />
                </div>

                <span>
                  Smart financial insights
                </span>

              </div>

            </div>

          </div>


          <p className="text-blue-200 text-sm">
            © 2026 PaySmart AI
          </p>

        </div>


        {/* =====================================
            RIGHT SIDE
        ===================================== */}

        <div className="p-7 sm:p-10 md:p-12">

          {/* Mobile Logo */}

          <div className="flex md:hidden items-center justify-center gap-3 mb-7">

            <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">

              <FaWallet className="text-xl" />

            </div>

            <span className="text-2xl font-bold text-slate-800">
              PaySmart AI
            </span>

          </div>


          {/* Heading */}

          <div className="mb-7">

            <p className="text-blue-600 font-semibold text-sm">
              GET STARTED
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-2">
              Create your account
            </h1>

            <p className="text-slate-500 mt-2">
              Start managing your finances smarter.
            </p>

          </div>


          {/* Error */}

          {error && (

            <div className="mb-5 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm">

              <p className="font-semibold mb-1">
                Registration failed
              </p>

              <p>{error}</p>

            </div>

          )}


          {/* Success */}

          {success && (

            <div className="mb-5 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 text-sm">

              <p className="font-semibold">
                ✓ {success}
              </p>

            </div>

          )}


          {/* =====================================
              FORM
          ===================================== */}

          <form onSubmit={handleSubmit}>

            {/* Full Name */}

            <div className="mb-4">

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Full Name
              </label>

              <div className="relative">

                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  name="fullname"
                  placeholder="Enter your full name"
                  value={formData.fullname}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-xl p-3.5 pl-11 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                  required
                />

              </div>

            </div>


            {/* Email */}

            <div className="mb-4">

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <div className="relative">

                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-xl p-3.5 pl-11 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                  required
                />

              </div>

            </div>


            {/* Password */}

            <div className="mb-4">

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>

              <div className="relative">

                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="password"
                  name="password"
                  placeholder="At least 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-xl p-3.5 pl-11 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition"
                  required
                  minLength={8}
                />

              </div>

              <p className="text-xs text-slate-400 mt-1">
                Minimum 8 characters.
              </p>

            </div>


            {/* Confirm Password */}

            <div className="mb-6">

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Confirm Password
              </label>

              <div className="relative">

                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Re-enter your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className={`w-full border rounded-xl p-3.5 pl-11 outline-none transition ${
                    formData.confirmPassword &&
                    formData.password !==
                      formData.confirmPassword
                      ? "border-red-400 focus:ring-2 focus:ring-red-100"
                      : "border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  }`}
                  required
                />

              </div>

              {formData.confirmPassword && (

                <p
                  className={`text-xs mt-1 ${
                    formData.password ===
                    formData.confirmPassword
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >

                  {formData.password ===
                  formData.confirmPassword
                    ? "✓ Passwords match"
                    : "✕ Passwords do not match"}

                </p>

              )}

            </div>


            {/* Submit */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-3 transition shadow-lg shadow-blue-500/20"
            >

              {loading ? (

                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />

                  Creating Account...
                </>

              ) : (

                <>
                  Create Account

                  <FaArrowRight />

                </>

              )}

            </button>

          </form>


          {/* Divider */}

          <div className="flex items-center gap-3 my-6">

            <div className="flex-1 h-px bg-slate-200" />

            <span className="text-xs text-slate-400">
              OR
            </span>

            <div className="flex-1 h-px bg-slate-200" />

          </div>


          {/* Login */}

          <p className="text-center text-slate-500">

            Already have an account?{" "}

            <Link
              to="/login"
              className="text-blue-600 font-semibold hover:text-blue-700"
            >
              Login
            </Link>

          </p>


          {/* Security */}

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">

            <FaShieldAlt />

            <span>
              Your information is securely protected
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;