import React, { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";

export default function Login() {
  const { login, loginWithGoogle } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  const getErrorMessage = (code) => {
    switch (code) {
      case "auth/invalid-email":
        return "Invalid email address. Please check your email format.";
      case "auth/user-disabled":
        return "Your account has been disabled. Contact support for help.";
      case "auth/user-not-found":
        return "No account found with this email.";
      case "auth/wrong-password":
        return "Incorrect password. Please try again.";
      case "auth/popup-closed-by-user":
        return "Google sign-in was cancelled.";
      default:
        return "Something went wrong. Please try again later.";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      await login(email, password);
      toast.success("✅ Login successful! Welcome back!");
      navigate(from, { replace: true });
    } catch (err) {
      const message = getErrorMessage(err.code);
      toast.error(message);
    }
  };

  const handleGoogle = async () => {
    try {
      await loginWithGoogle();
      toast.success("🎉 Logged in successfully with Google!");
      navigate(from, { replace: true });
    } catch (err) {
      const message = getErrorMessage(err.code);
      toast.error(message);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-md">
      <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="input w-full"
        />

        <div className="relative">
          <input
            type={showPass ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="input w-full"
          />
          <button
            type="button"
            onClick={() => setShowPass((s) => !s)}
            className="absolute right-3 top-3 text-gray-500"
          >
            {showPass ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        <div className="flex justify-between items-center">
          <Link
            to="/forgot-password"
            state={{ email }}
            className="text-blue-600 text-sm"
          >
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          className="btn w-full bg-blue-600 text-white hover:bg-blue-700"
        >
          Login
        </button>

        <button
          type="button"
          onClick={handleGoogle}
          className="btn w-full mt-2 flex items-center justify-center bg-red-500 text-white hover:bg-red-600"
        >
          <FaGoogle className="mr-2" /> Continue with Google
        </button>

        <p className="text-sm text-center mt-2">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-semibold">
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
}
