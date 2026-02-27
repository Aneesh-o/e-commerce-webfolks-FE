import React, { useState } from "react";
import { loginApi, registerApi } from "../services/allApi";
import { useNavigate } from "react-router-dom";
import { useNotification } from "../context/NotificationContext";

const Auth = ({ insideRegister }) => {
  const [authForm, setAuthForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  let navigate = useNavigate();

  const { showNotification } = useNotification();

  const hadnleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await registerApi(authForm);

      if (response.status === 200) {
        showNotification("User registered successfully", "success");
        navigate("/");
        setErrors({});
        setAuthForm({
          name: "",
          phone: "",
          email: "",
          password: "",
        });
      }
    } catch (error) {
      if (error.response && error.response.status === 422) {
        setErrors(error.response.data.errors);

        showNotification("Validation error!", "error"); // ✅
      } else {
        showNotification("Something went wrong", "error"); // ✅
      }
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await loginApi(authForm);

      if (response.status === 200) {
        const { user, token } = response.data;

        //  Store in localStorage
        localStorage.setItem("token", token);

        showNotification("User logged in successfully", "success"); // ✅
        setErrors({});
        navigate("/home");

        setAuthForm({
          name: "",
          phone: "",
          email: "",
          password: "",
        });
      }
    } catch (error) {
      if (error.response && error.response.status === 422) {
        setErrors(error.response.data.errors);
        showNotification("Validation error!", "error"); // ✅
      } else {
        showNotification("Something went wrong", "error"); // ✅
      }
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden"
      style={{ fontFamily: "'Inter', 'Georgia', sans-serif" }}
    >
      <div className="absolute inset-0 bg-black"></div>

      {/* Main Card Container */}
      <div className="relative z-10 w-full max-w-lg mx-4 py-10">
        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl shadow-2xl overflow-hidden">
          {/* Header Section */}
          <div className="p-4 border-b border-white/10">
            <div className="flex items-center justify-center mb-2">
              <div className="w-12 h-12 rounded-full bg-[#d4af37]/20 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-[#d4af37]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
            </div>
            <h2 className="text-[#d4af37] font-bold text-center text-3xl tracking-wide">
              {insideRegister ? "Create Account" : "Welcome Back"}
            </h2>
            <p className="text-gray-400 text-center text-sm mt-2">
              {insideRegister
                ? "Join us today and start your journey"
                : "Sign in to continue to your account"}
            </p>
          </div>

          {/* Form Section */}
          <div className="p-8 space-y-5">
            {insideRegister && (
              <>
                {/* Full Name Field */}
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-gray-300 text-sm font-medium flex items-center gap-2"
                  >
                    <svg
                      className="w-4 h-4 text-[#d4af37]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#d4af37]/50 focus:bg-white/10 transition-all duration-300"
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={authForm.name}
                      onChange={(e) =>
                        setAuthForm({ ...authForm, name: e.target.value })
                      }
                    />
                  </div>
                  {errors.name && (
                    <p className="text-red-400 text-xs flex items-center gap-1 mt-1">
                      <svg
                        className="w-3 h-3"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.name[0]}
                    </p>
                  )}
                </div>

                {/* Phone Field */}
                <div className="space-y-2">
                  <label
                    htmlFor="phone"
                    className="text-gray-300 text-sm font-medium flex items-center gap-2"
                  >
                    <svg
                      className="w-4 h-4 text-[#d4af37]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    Phone Number
                  </label>
                  <div className="relative">
                    <input
                      className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#d4af37]/50 focus:bg-white/10 transition-all duration-300"
                      id="phone"
                      type="number"
                      placeholder="Enter your phone number"
                      value={authForm.phone}
                      onChange={(e) =>
                        setAuthForm({ ...authForm, phone: e.target.value })
                      }
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-red-400 text-xs flex items-center gap-1 mt-1">
                      <svg
                        className="w-3 h-3"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {errors.phone[0]}
                    </p>
                  )}
                </div>
              </>
            )}

            {/* Email Field */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-gray-300 text-sm font-medium flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4 text-[#d4af37]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                Email Address
              </label>
              <div className="relative">
                <input
                  className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#d4af37]/50 focus:bg-white/10 transition-all duration-300"
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={authForm.email}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, email: e.target.value })
                  }
                />
              </div>
              {errors.email && (
                <p className="text-red-400 text-xs flex items-center gap-1 mt-1">
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {errors.email[0]}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label
                htmlFor="password"
                className="text-gray-300 text-sm font-medium flex items-center gap-2"
              >
                <svg
                  className="w-4 h-4 text-[#d4af37]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                Password
              </label>
              <div className="relative">
                <input
                  className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#d4af37]/50 focus:bg-white/10 transition-all duration-300"
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={authForm.password}
                  onChange={(e) =>
                    setAuthForm({ ...authForm, password: e.target.value })
                  }
                />
              </div>
              {errors.password && (
                <p className="text-red-400 text-xs flex items-center gap-1 mt-1">
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {errors.password[0]}
                </p>
              )}
            </div>

            {/* Toggle Link */}
            <div className="flex justify-end pt-2">
              {insideRegister ? (
                <p className="text-gray-400 text-sm">
                  Already have an account?{" "}
                  <a
                    href="/"
                    className="text-[#d4af37] hover:text-[#e5c158] font-semibold transition-colors"
                  >
                    Sign In
                  </a>
                </p>
              ) : (
                <p className="text-gray-400 text-sm">
                  Don't have an account?{" "}
                  <a
                    href="/register"
                    className="text-[#d4af37] hover:text-[#e5c158] font-semibold transition-colors"
                  >
                    Sign Up
                  </a>
                </p>
              )}
            </div>

            {/* Submit Button */}
            {insideRegister ? (
              <div
                onClick={hadnleRegister}
                className="w-full  transition-opacity duration-300 flex items-center justify-center"
              >
                <button className="text-[#d4af37] text-xs tracking-[0.2em] border border-[#d4af37] px-6 py-3 hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-all duration-300 w-full cursor-pointer">
                  CREATE ACCOUNT
                </button>
              </div>
            ) : (
              <div
                onClick={handleLogin}
                className="w-full  transition-opacity duration-300 flex items-center justify-center"
              >
                <button className="text-[#d4af37] text-xs tracking-[0.2em] border border-[#d4af37] px-6 py-3 hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-all duration-300 w-full cursor-pointer">
                  SIGN IN
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
