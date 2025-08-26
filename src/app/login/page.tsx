"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import axios from "axios";

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
    username: "",
  });

  const [buttonDisabled, setButtonDisabled] = React.useState(false);

  const [loading, setLoading] = React.useState(false);

  const onLoginUp = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/login", user);
      console.log("Login success", response.data);
      toast.success("Login success");
      router.push("/profile");
    } catch (error: any) {
      console.log("Login failed", error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-pink-300 via-purple-400 to-blue-400">
      <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-80 flex flex-col items-center">
        <h1 className="text-center text-3xl font-bold text-white mb-6">
          {loading ? "Processing" : "Login"}
        </h1>
        <hr className="w-full border-white/40 mb-6" />

        <label htmlFor="email" className="mb-2 text-white font-medium">
          Email
        </label>
        <input
          className="w-full p-2 border border-white/30 rounded-lg mb-4 focus:outline-none focus:border-white/70 bg-white/10 text-white placeholder-gray-200"
          type="email"
          id="email"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          placeholder="Email"
        />

        <label htmlFor="password" className="mb-2 text-white font-medium">
          Password
        </label>
        <input
          className="w-full p-2 border border-white/30 rounded-lg mb-4 focus:outline-none focus:border-white/70 bg-white/10 text-white placeholder-gray-200"
          type="password"
          id="password"
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          placeholder="Password"
        />

        <button
          onClick={onLoginUp}
          className="w-full py-2 px-4 bg-gradient-to-r from-pink-400 via-purple-500 to-blue-500 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transition-transform"
        >
          Login
        </button>

        <Link
          href="/signup"
          className="mt-4 text-white underline hover:text-gray-200"
        >
          Visit signup page
        </Link>
      </div>
    </div>
  );
}
