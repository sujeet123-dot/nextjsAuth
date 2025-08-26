"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import axios from "axios";

export default function SignupPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
    username: "",
  });

  const [buttonDisabled, setButtonDisabled] = React.useState(false);

  const [loading, setLoading] = React.useState(false);

  const onSignUp = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/signup", user);
      console.log("Signup success", response.data);
      router.push("/login");
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (
      user.email.length > 0 &&
      user.password.length > 0 &&
      user.username.length > 0
    ) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-green-300 via-blue-400 to-purple-500">
      <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-80 flex flex-col items-center">
        <h1 className="text-center text-3xl font-bold text-white mb-6">
          {loading ? "Processing..." : "Signup"}
        </h1>
        <hr className="w-full border-white/40 mb-6" />

        <label htmlFor="username" className="mb-2 text-white font-medium">
          Username
        </label>
        <input
          className="w-full p-2 border border-white/30 rounded-lg mb-4 focus:outline-none focus:border-white/70 bg-white/10 text-white placeholder-gray-200"
          type="text"
          id="username"
          value={user.username}
          onChange={(e) => setUser({ ...user, username: e.target.value })}
          placeholder="Username"
        />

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
          onClick={onSignUp}
          className="w-full py-2 px-4 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transition-transform"
        >
          {buttonDisabled ? "No Signup" : "Sign Up"}
        </button>

        <Link
          href="/login"
          className="mt-4 text-white underline hover:text-gray-200"
        >
          Visit login page
        </Link>
      </div>
    </div>
  );
}
