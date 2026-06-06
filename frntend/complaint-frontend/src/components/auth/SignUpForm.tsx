import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";

import Label from "../../components/form/Label";
import Input from "../../components/form/input/InputField";
// Purane import ko comment kar dein agar niche wala use karna hai
// import Checkbox from "../../components/form/input/Checkbox";

import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "../../icons";
import toast from "react-hot-toast";

// --- YAHAN PASTE KAREIN CHECKBOX KA CODE ---
const Checkbox = ({ id, checked, onChange, className }) => {
    return (
        <input
            id={id}
            type="checkbox"
            checked={checked}
            onChange={onChange}
            className={`
        appearance-none cursor-pointer w-5 h-5 rounded-md border-2 transition-all duration-200
        checked:bg-blue-600 checked:border-blue-600
        focus:ring-2 focus:ring-blue-500/20
        ${className}
      `}
            style={{
                // Isse check hone par white tick mark dikhega
                backgroundImage: checked
                    ? `url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z'/%3e%3c/svg%3e")`
                    : "none",
                backgroundSize: "100% 100%",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
            }}
        />
    );
};

export const SignUpForm = () => {
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [isChecked, setIsChecked] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    const handleRegister = async (e) => {
        e.preventDefault();

        let newErrors = {};

        if (!name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!email.trim()) {
            newErrors.email = "Email is required";
        }

        if (!password.trim()) {
            newErrors.password = "Password is required";
        }

        if (!isChecked) {
            newErrors.terms = "Please accept Terms and Conditions";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) return;

        setLoading(true);

        try {
            const res = await api.post("/auth/register", {
                name,
                email,
                password,
            });

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));

        toast.success("Registration Successful");
            navigate("/login");
        } catch (err) {
            toast.error(err.response?.data?.message || "Registration Failed");
        } finally {
            setLoading(false);
        }
    };
    return (
        <div className="fixed inset-0 flex items-center justify-center overflow-y-auto bg-gray-50 dark:bg-[#0b0f19] font-sans">
            {/* BACKGROUND ANIMATION */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-100/50 dark:bg-blue-900/20 blur-[120px] animate-pulse"></div>
                <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-indigo-100/50 dark:bg-indigo-900/20 blur-[120px] animate-pulse delay-700"></div>
            </div>

            {/* BACK BUTTON */}
            <div className="absolute top-6 left-6 z-50 lg:top-10 lg:left-10">
                <Link
                    to="/"
                    className="group flex items-center gap-3 px-4 py-2 rounded-full bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700"
                >
                    <ChevronLeftIcon className="size-5 text-gray-600 dark:text-gray-300 group-hover:-translate-x-1 transition-transform" />
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                        Back to Dashboard
                    </span>
                </Link>
            </div>

            <div className="relative z-10 w-full max-w-[480px] p-4 my-8">
                <div className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-2xl rounded-[2rem] border border-white dark:border-gray-800 shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden">
                    <div className="p-8 sm:p-10">
                        {/* LOGO SECTION */}
                        <div className="flex flex-col items-center mb-8">
                            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-xl mb-4 animate-bounce-subtle">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-9 w-9 text-white"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                                    />
                                </svg>
                            </div>
                            <h1 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">
                                Create Account
                            </h1>
                        </div>

                        <form onSubmit={handleRegister} className="space-y-5">
                            {/* NAME */}
                            <div>
                                <Label className="text-gray-700 dark:text-gray-300 ml-1 mb-2 block font-bold text-xs uppercase tracking-widest">
                                    Full Name
                                </Label>
                                <Input
                                    type="text"
                                    placeholder="John Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full !h-14 !rounded-2xl border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50"
                                    required
                                />
                                {errors.name && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* EMAIL */}
                            <div>
                                <Label className="text-gray-700 dark:text-gray-300 ml-1 mb-2 block font-bold text-xs uppercase tracking-widest">
                                    Email Address
                                </Label>
                                <Input
                                    type="email"
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full !h-14 !rounded-2xl border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50"
                                    required
                                />
                                {errors.email && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* PASSWORD */}
                            <div>
                                <Label className="text-gray-700 dark:text-gray-300 ml-1 mb-2 block font-bold text-xs uppercase tracking-widest">
                                    Password
                                </Label>
                                <div className="relative">
                                    <Input
                                        type={
                                            showPassword ? "text" : "password"
                                        }
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }
                                        className="w-full !h-14 !rounded-2xl border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50"
                                        required
                                    />
                                    {errors.password && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors.password}
                                        </p>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(!showPassword)
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500"
                                    >
                                        {showPassword ? (
                                            <EyeIcon className="size-6" />
                                        ) : (
                                            <EyeCloseIcon className="size-6" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* TERMS CHECKBOX WITH BLUE FILL LOGIC */}
                            <div
                                className="flex items-start ml-1 group cursor-pointer"
                                onClick={() => setIsChecked(!isChecked)}
                            >
                                <div className="relative flex items-center">
                                    <Checkbox
                                        id="terms"
                                        checked={isChecked}
                                        onChange={() => {}} // onClick handle kar raha hai div par
                                        className={
                                            isChecked
                                                ? "bg-blue-600 border-blue-600"
                                                : "bg-white dark:bg-gray-800 border-gray-300"
                                        }
                                    />
                                </div>
                                <label className="ml-3 text-xs font-semibold text-gray-800 dark:text-gray-400 cursor-pointer select-none">
                                    By signing up, I agree to the{" "}
                                    <span className="text-blue-600">Terms</span>{" "}
                                    and{" "}
                                    <span className="text-blue-600">
                                        Privacy Policy
                                    </span>
                                </label>
                            </div>

                            {/* SUBMIT BUTTON */}
                            <button
                                disabled={loading}
                                type="submit"
                                className="group relative w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-lg shadow-lg active:scale-[0.98] flex items-center justify-center overflow-hidden"
                            >
                                {loading ? (
                                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                ) : (
                                    "Create Account"
                                )}
                                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
                            </button>
                        </form>

                        <div className="mt-8 text-center">
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                                Already have an account?{" "}
                                <Link
                                    to="/login"
                                    className="text-blue-600 font-bold hover:underline"
                                >
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <style
                dangerouslySetInnerHTML={{
                    __html: `
        @keyframes shimmer { 100% { transform: translateX(100%); } }
        .animate-shimmer { animation: shimmer 1.5s infinite; }
        @keyframes bounce-subtle { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        .animate-bounce-subtle { animation: bounce-subtle 3s infinite ease-in-out; }
      `,
                }}
            />
        </div>
    );
};

export default SignUpForm;
