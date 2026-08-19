import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaSave,
  FaShieldAlt,
  FaKey,
} from "react-icons/fa";

import api from "../services/api";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    fullname: "",
    email: "",
  });

  const [passwordData, setPasswordData] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });

  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  // =====================================
  // Fetch Profile
  // =====================================

  useEffect(() => {
    fetchProfile();
  }, []);

  async function fetchProfile() {
    try {
      setLoading(true);

      const { data } = await api.get("/profile");

      setUser(data);
    } catch (error) {
      console.log(error);
      alert("Unable to load profile.");
    } finally {
      setLoading(false);
    }
  }

  // =====================================
  // Update Profile
  // =====================================

  async function handleUpdate(e) {
    e.preventDefault();

    try {
      setSavingProfile(true);

      const { data } = await api.put(
        "/profile",
        user
      );

      alert(data.message);

      await fetchProfile();
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.detail ||
          "Profile update failed."
      );
    } finally {
      setSavingProfile(false);
    }
  }

  // =====================================
  // Change Password
  // =====================================

  async function handleChangePassword(e) {
    e.preventDefault();

    if (
      !passwordData.current_password ||
      !passwordData.new_password ||
      !passwordData.confirm_password
    ) {
      alert("Please fill all password fields.");
      return;
    }

    if (
      passwordData.new_password !==
      passwordData.confirm_password
    ) {
      alert(
        "New Password and Confirm Password must match."
      );
      return;
    }

    if (passwordData.new_password.length < 6) {
      alert(
        "New password must contain at least 6 characters."
      );
      return;
    }

    try {
      setChangingPassword(true);

      const { data } = await api.put(
        "/change-password",
        passwordData
      );

      alert(data.message);

      localStorage.removeItem("token");

      navigate("/login", {
        replace: true,
      });

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.detail ||
          "Password change failed."
      );
    } finally {
      setChangingPassword(false);
    }
  }

  // =====================================
  // Loading
  // =====================================

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">

        <div className="text-center">

          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <h2 className="text-xl font-semibold text-slate-700">
            Loading Profile...
          </h2>

          <p className="text-sm text-slate-400 mt-1">
            Please wait
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">

      {/* =====================================
          Profile Header
      ===================================== */}

      <div className="bg-gradient-to-r from-slate-800 via-blue-800 to-indigo-800 rounded-2xl p-7 text-white shadow-xl mb-8">

        <div className="flex flex-col md:flex-row md:items-center gap-5">

          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center border border-white/30">

            <FaUser className="text-4xl" />

          </div>

          <div>

            <p className="text-blue-200 text-sm font-medium">
              Account Settings
            </p>

            <h1 className="text-3xl md:text-4xl font-bold mt-1">
              My Profile
            </h1>

            <p className="text-blue-100 mt-2">
              Manage your personal information and account security.
            </p>

          </div>

        </div>

      </div>


      {/* =====================================
          Main Grid
      ===================================== */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">

        {/* ===================================
            Profile Information
        =================================== */}

        <div className="xl:col-span-2">

          <form
            onSubmit={handleUpdate}
            className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
          >

            {/* Card Header */}

            <div className="p-6 border-b border-slate-200">

              <div className="flex items-center gap-3">

                <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                  <FaUser />
                </div>

                <div>

                  <h2 className="text-xl font-bold text-slate-800">
                    Personal Information
                  </h2>

                  <p className="text-sm text-slate-500">
                    Update your basic account information.
                  </p>

                </div>

              </div>

            </div>


            {/* Form */}

            <div className="p-6 space-y-6">

              {/* Full Name */}

              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Full Name
                </label>

                <div className="relative">

                  <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    type="text"
                    className="w-full border border-slate-300 rounded-xl p-3 pl-11 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    value={user.fullname}
                    onChange={(e) =>
                      setUser({
                        ...user,
                        fullname: e.target.value,
                      })
                    }
                    required
                  />

                </div>

              </div>


              {/* Email */}

              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>

                <div className="relative">

                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    type="email"
                    className="w-full border border-slate-300 rounded-xl p-3 pl-11 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    value={user.email}
                    onChange={(e) =>
                      setUser({
                        ...user,
                        email: e.target.value,
                      })
                    }
                    required
                  />

                </div>

              </div>


              {/* Save */}

              <button
                type="submit"
                disabled={savingProfile}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 rounded-xl font-semibold transition shadow-md"
              >

                <FaSave />

                {savingProfile
                  ? "Saving..."
                  : "Save Changes"}

              </button>

            </div>

          </form>

        </div>


        {/* ===================================
            Account Security
        =================================== */}

        <div>

          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-2xl p-6 shadow-xl">

            <div className="bg-white/20 w-14 h-14 rounded-xl flex items-center justify-center mb-5">

              <FaShieldAlt className="text-2xl" />

            </div>

            <h2 className="text-2xl font-bold">
              Account Security
            </h2>

            <p className="text-blue-100 text-sm mt-2">
              Keep your account secure by using a strong password and updating it regularly.
            </p>


            <div className="mt-6 space-y-3">

              <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">

                <FaLock />

                <span className="text-sm">
                  Password Protected
                </span>

              </div>

              <div className="flex items-center gap-3 bg-white/10 rounded-xl p-3">

                <FaShieldAlt />

                <span className="text-sm">
                  Secure Account
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================
          Change Password
      ===================================== */}

      <div className="mt-8">

        <form
          onSubmit={handleChangePassword}
          className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
        >

          {/* Header */}

          <div className="p-6 border-b border-slate-200">

            <div className="flex items-center gap-3">

              <div className="bg-green-100 text-green-600 p-3 rounded-xl">
                <FaKey />
              </div>

              <div>

                <h2 className="text-xl font-bold text-slate-800">
                  Change Password
                </h2>

                <p className="text-sm text-slate-500">
                  Update your password to keep your account secure.
                </p>

              </div>

            </div>

          </div>


          {/* Password Form */}

          <div className="p-6">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              {/* Current Password */}

              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Current Password
                </label>

                <div className="relative">

                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    type="password"
                    placeholder="Current Password"
                    className="w-full border border-slate-300 rounded-xl p-3 pl-11 outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    value={
                      passwordData.current_password
                    }
                    onChange={(e) =>
                      setPasswordData({
                        ...passwordData,
                        current_password:
                          e.target.value,
                      })
                    }
                  />

                </div>

              </div>


              {/* New Password */}

              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  New Password
                </label>

                <div className="relative">

                  <FaKey className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    type="password"
                    placeholder="New Password"
                    className="w-full border border-slate-300 rounded-xl p-3 pl-11 outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    value={
                      passwordData.new_password
                    }
                    onChange={(e) =>
                      setPasswordData({
                        ...passwordData,
                        new_password:
                          e.target.value,
                      })
                    }
                  />

                </div>

              </div>


              {/* Confirm Password */}

              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Confirm Password
                </label>

                <div className="relative">

                  <FaKey className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                  <input
                    type="password"
                    placeholder="Confirm Password"
                    className="w-full border border-slate-300 rounded-xl p-3 pl-11 outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    value={
                      passwordData.confirm_password
                    }
                    onChange={(e) =>
                      setPasswordData({
                        ...passwordData,
                        confirm_password:
                          e.target.value,
                      })
                    }
                  />

                </div>

              </div>

            </div>


            {/* Password Note */}

            <div className="mt-5 bg-green-50 border border-green-100 rounded-xl p-4">

              <p className="text-sm text-green-700">
                <span className="font-semibold">
                  Security tip:
                </span>{" "}
                Use a strong password with a combination of letters, numbers and special characters.
              </p>

            </div>


            {/* Button */}

            <button
              type="submit"
              disabled={changingPassword}
              className="mt-6 w-full md:w-auto px-8 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white py-3 rounded-xl font-semibold transition shadow-md"
            >

              <FaLock />

              {changingPassword
                ? "Changing Password..."
                : "Change Password"}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default Profile;