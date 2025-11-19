import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function ForgotPassword() {
  const location = useLocation();
  const initialEmail = location.state?.email || "";
  const [email, setEmail] = useState(initialEmail);
  const [loading, setLoading] = useState(false);
  const { resetPassword } = useAuth();

  const handleReset = async (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email");
      return;
    }

    setLoading(true);

    try {
      await resetPassword(email);

     
      toast.success("📩 Password reset email sent successfully!");

     
      setTimeout(() => {
        const open = confirm("Open Gmail to check your reset link?");
        if (open) {
          window.open("https://mail.google.com", "_blank");
        }
      }, 1000);
    } catch (err) {
      
      if (err.code === "auth/user-not-found") {
        toast.error("❌ No account found with this email address");
        return;
      } else if (err.code === "auth/invalid-email") {
        toast.error("⚠️ Invalid email format");
        return;
      } else {
        toast.error("Something went wrong. Please try again later.");
        console.error(err);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-md">
      <h2 className="text-2xl font-bold mb-4 text-center">Reset Password</h2>
      <form onSubmit={handleReset} className="space-y-4">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="input input-bordered w-full"
        />

        <button
          type="submit"
          disabled={loading}
          className={`btn w-full ${
            loading ? "opacity-70 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Sending..." : "Reset Password"}
        </button>
      </form>
    </div>
  );
}
