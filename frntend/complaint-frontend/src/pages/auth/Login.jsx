import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";

import Label from "../../components/form/Label";
import Input from "../../components/form/input/InputField";
import Checkbox from "../../components/form/input/Checkbox";

import {
  ChevronLeftIcon,
  EyeCloseIcon,
  EyeIcon,
} from "../../icons";
import toast from "react-hot-toast";

export const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

const handleLogin = async (e) => {
  e.preventDefault();

  let newErrors = {};

  if (!email.trim()) {
    newErrors.email = "Email is required";
  }

  if (!password.trim()) {
    newErrors.password = "Password is required";
  }

  setErrors(newErrors);

  if (Object.keys(newErrors).length > 0) return;

  setLoading(true);

  try {
    const res = await api.post("/auth/login", {
      email,
      password
    });

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    if (res.data.user.role.name === "admin") {
      navigate("/");
    } else {
      navigate("/");
    }

  } catch (err) {
    toast.error(err.response?.data?.error || "Login Failed");
  } finally {
    setLoading(false);
  }
};



  return (
    /* MAIN WRAPPER: fixed inset-0 ensures it covers the ENTIRE screen */
    <div className="fixed inset-0 flex items-center justify-center overflow-y-auto bg-gray-50 dark:bg-[#0b0f19] font-sans">

      {/* --- BACKGROUND ANIMATED GRADIENT --- */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Animated Circle 1 */}
        <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-100/50 dark:bg-blue-900/20 blur-[120px] animate-pulse"></div>
        {/* Animated Circle 2 */}
        <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-indigo-100/50 dark:bg-indigo-900/20 blur-[120px] animate-pulse delay-700"></div>
      </div>

      {/* --- BACK BUTTON (TOP LEFT) --- */}
      <div className="absolute top-6 left-6 z-50 lg:top-10 lg:left-10">
        <Link
          to="/"
          className="group flex items-center gap-3 px-4 py-2 rounded-full bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all duration-300"
        >
          <ChevronLeftIcon className="size-5 text-gray-600 dark:text-gray-300 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">Back to Dashboard</span>
        </Link>
      </div>

      {/* --- LOGIN CARD CONTAINER --- */}
      <div className="relative z-10 w-full max-w-[450px] p-4">
        <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-2xl rounded-[2rem] border border-white dark:border-gray-800 shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.3)] overflow-hidden">

          <div className="p-8 sm:p-12">
            {/* BRANDING / LOGO */}
            <div className="flex flex-col items-center mb-10">
              <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/20 mb-4 animate-bounce-subtle">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">CMS Login</h1>
              <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium">Access your complaint portal</p>
            </div>

            {/* LOGIN FORM */}
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <Label className="text-gray-700 dark:text-gray-300 ml-1 mb-2 block font-bold text-xs uppercase tracking-widest">Email Address</Label>
                <Input
                  type="email"
                  placeholder="admin@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full !h-14 !rounded-2xl border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 focus:ring-2 focus:ring-blue-500 transition-all text-base"
                  required
                />
                {errors.email && (
            <p className="text-red-500 text-sm mt-1">
                {errors.email}
            </p>
            )}
              </div>

              <div>
                <div className="flex justify-between mb-2 ml-1">
                  <Label className="text-gray-700 dark:text-gray-300 font-bold text-xs uppercase tracking-widest">Password</Label>
                  <Link to="/reset-password" size="sm" className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline">
                    Forgot?
                  </Link>
                </div>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full !h-14 !rounded-2xl border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 focus:ring-2 focus:ring-blue-500 transition-all text-base"
                    required
                  />

                {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                    {errors.password}
                </p>
                )}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500 transition-colors"
                  >
                    {showPassword ? <EyeIcon className="size-6" /> : <EyeCloseIcon className="size-6" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center ml-1">
                <Checkbox id="remember" checked={isChecked} onChange={setIsChecked} />
                <label htmlFor="remember" className="ml-3 text-sm font-semibold text-gray-600 dark:text-gray-400 cursor-pointer">
                  Remember this session
                </label>
              </div>

              {/* SIGN IN BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="group relative w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg shadow-blue-600/30 active:scale-[0.98] disabled:opacity-70 flex items-center justify-center overflow-hidden"
              >
                {loading ? (
                  <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                ) : (
                  <span className="flex items-center gap-2">
                    Sign In
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                )}
                {/* Shine effect on button */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
              </button>
            </form>

            <div className="mt-10 text-center">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                New to CMS? <Link to="/signup" className="text-blue-600 dark:text-blue-400 font-bold hover:underline">Create Account</Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* --- STYLES FOR ANIMATIONS --- */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 1.5s infinite;
        }
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-subtle {
          animation: bounce-subtle 3s infinite ease-in-out;
        }
      `}} />
    </div>
  );
};

export default Login;
