import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaWallet,
  FaEnvelope,
  FaLock,
  FaArrowRight,
  FaShieldAlt,
} from "react-icons/fa";

import api from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // =====================================
  // Login
  // =====================================

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await api.post("/login", {
        email,
        password,
      });

      localStorage.setItem(
        "token",
        response.data.access_token
      );

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">

      {/* Background decoration */}

      <div className="absolute top-10 left-10 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>

      <div className="absolute bottom-10 right-10 w-52 h-52 bg-purple-500/20 rounded-full blur-3xl"></div>


      {/* Main Container */}

      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">


        {/* =====================================
            Left Branding Section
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


            {/* Content */}

            <div className="mt-20">

              <h2 className="text-4xl font-bold leading-tight">
                Smart Money.
                <br />
                Better Decisions.
              </h2>

              <p className="text-blue-100 mt-5 leading-relaxed">
                Manage your income, expenses, bills and
                financial activities from one powerful
                dashboard.
              </p>

            </div>


            {/* Features */}

            <div className="mt-10 space-y-4">

              <div className="flex items-center gap-3">

                <div className="bg-white/20 p-2 rounded-lg">
                  <FaShieldAlt />
                </div>

                <span>
                  Secure financial management
                </span>

              </div>

              <div className="flex items-center gap-3">

                <div className="bg-white/20 p-2 rounded-lg">
                  <FaWallet />
                </div>

                <span>
                  Track income & expenses
                </span>

              </div>

            </div>

          </div>


          <p className="text-blue-200 text-sm">
            © 2026 PaySmart AI
          </p>

        </div>


        {/* =====================================
            Login Section
        ===================================== */}

        <div className="p-7 sm:p-10 md:p-12">

          {/* Mobile Logo */}

          <div className="flex md:hidden items-center justify-center gap-3 mb-8">

            <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">

              <FaWallet className="text-xl" />

            </div>

            <span className="text-2xl font-bold text-slate-800">
              PaySmart AI
            </span>

          </div>


          {/* Heading */}

          <div className="mb-8">

            <p className="text-blue-600 font-semibold text-sm">
              WELCOME BACK
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mt-2">
              Sign in to your account
            </h1>

            <p className="text-slate-500 mt-2">
              Continue managing your finances smartly.
            </p>

          </div>


          {/* Error */}

          {error && (

            <div className="mb-5 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm">

              <div className="font-semibold mb-1">
                Login failed
              </div>

              {error}

            </div>

          )}


          {/* Form */}

          <form onSubmit={handleSubmit}>

            {/* Email */}

            <div className="mb-5">

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <div className="relative">

                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border border-slate-300 rounded-xl p-3.5 pl-11 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  required
                />

              </div>

            </div>


            {/* Password */}

            <div className="mb-6">

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>

              <div className="relative">

                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full border border-slate-300 rounded-xl p-3.5 pl-11 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                />

              </div>

            </div>


            {/* Login Button */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-3 transition shadow-lg shadow-blue-500/20"
            >

              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>

                  Logging in...
                </>
              ) : (
                <>
                  Login

                  <FaArrowRight />
                </>
              )}

            </button>

          </form>


          {/* Divider */}

          <div className="flex items-center gap-3 my-7">

            <div className="flex-1 h-px bg-slate-200"></div>

            <span className="text-xs text-slate-400">
              OR
            </span>

            <div className="flex-1 h-px bg-slate-200"></div>

          </div>


          {/* Register */}

          <p className="text-center text-slate-500">

            Don't have an account?{" "}

            <Link
              to="/register"
              className="text-blue-600 font-semibold hover:text-blue-700"
            >
              Create Account
            </Link>

          </p>


          {/* Security */}

          <div className="mt-7 flex items-center justify-center gap-2 text-xs text-slate-400">

            <FaShieldAlt />

            <span>
              Your account information is protected
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;