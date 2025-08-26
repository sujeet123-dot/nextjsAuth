"use client"
import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React,{ useState } from "react";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const router = useRouter();
  const [data, setData] = useState("nothing")

  const logout = () => {
    try {
      axios.get("/api/users/logout");
      toast.success("Logout successful");
      router.push("/login");
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message);
    }
  };

  const getUserDetails = async () => {
    const res = await axios.get('/api/users/me')
    console.log(res.data);
    setData(res.data.data._id)
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500">
      <div className="bg-white/20 backdrop-blur-lg p-10 rounded-2xl shadow-2xl w-96 flex flex-col items-center">
        <h1 className="text-4xl font-bold text-white mb-4">Profile</h1>
        <hr className="w-full border-white/40 mb-6" />

        <p className="text-white/90 text-lg mb-8">
          Welcome to your profile page ✨
        </p>
        <h2 className="text-4xl font-bold text-white mb-4">{data === 'nothing' ? "Nothing" : <Link href={`/profile/${data}`}>{data}</Link>}</h2>

        <button
          onClick={logout}
          className="w-full py-3 px-6 bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transition-transform"
        >
          Logout
        </button>
        <button
          onClick={getUserDetails}
          className="w-full py-3 px-6 bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transition-transform"
        >
          GetUserDetails
        </button>
      </div>
    </div>
  );
}
