import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";

export default function Signup() {
  const { signup, loginWithGoogle } = useAuth();
  const [name, setName] = useState("");
  const [photo, setPhoto] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  const validatePassword = (pw) => /(?=.*[a-z])(?=.*[A-Z]).{6,}/.test(pw);

  const getErrorMessage = (code) => {
    switch (code) {
      case "auth/email-already-in-use":
        return "This email is already registered. Please login instead.";
      case "auth/invalid-email":
        return "Invalid email address. Please check and try again.";
      case "auth/weak-password":
        return "Password is too weak. Use a stronger one.";
      case "auth/popup-closed-by-user":
        return "Google signup was cancelled.";
      default:
        return "Something went wrong. Please try again later.";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!validatePassword(password)) {
      toast.error(
        "Password must contain uppercase, lowercase & be at least 6 characters long"
      );
      return;
    }

    try {
      await signup(name, email, password, photo);
      toast.success("🎉 Registration successful! Welcome aboard!");
      navigate("/");
    } catch (err) {
      const message = getErrorMessage(err.code);
      toast.error(message);
    }
  };

  const handleGoogle = async () => {
    try {
      await loginWithGoogle();
      toast.success("✅ Signed up successfully with Google!");
      navigate("/");
    } catch (err) {
      const message = getErrorMessage(err.code);
      toast.error(message);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-md">
      <h2 className="text-2xl font-bold mb-4 text-center">Create an Account</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Full Name"
          className="input w-full"
        />
        <input
          value={photo}
          onChange={(e) => setPhoto(e.target.value)}
          placeholder="Photo URL (optional)"
          className="input w-full"
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="input w-full"
        />

        <div className="relative">
          <input
            type={show ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="input w-full"
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            className="absolute right-3 top-3 text-gray-500 z-10"
          >
            {show ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        <button
          type="submit"
          className="btn w-full bg-blue-600 text-white hover:bg-blue-700"
        >
          Register
        </button>

        <button
          type="button"
          onClick={handleGoogle}
          className="btn w-full mt-2 flex items-center justify-center bg-red-500 text-white hover:bg-red-600"
        >
          <FaGoogle className="mr-2" /> Continue with Google
        </button>
      </form>
    </div>
  );
}
