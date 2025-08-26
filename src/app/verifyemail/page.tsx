"use client"

import axios from "axios"
import Link from "next/link"
import React, {useEffect, useState} from "react"

export default function VerifyEmailPage() {
  const [token, setToken] = useState("");
  const[verified, setVerified] = useState(false);
  const [error, setError] = useState(false);

  const verifyUserEmail = async () => {
    
    try {
      await axios.post('/api/users/verifyemail', {token})
      setVerified(true);
    } catch (error:any) {
      setError(true);
      console.log(error.response.data);
    }
  }

  useEffect(() => {
    const urlToken = window.location.search.split("=")[1];
    setToken(urlToken || "");
  }, []);

  useEffect(() => {
    if(token.length > 0) {
      verifyUserEmail();
    }
  }, [token]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-sky-400 via-cyan-500 to-blue-600">
      <div className="bg-white/20 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-96 flex flex-col items-center text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Verify Email</h1>
        <hr className="w-full border-white/40 mb-4" />

        <h2 className="text-white/80 text-sm mb-6">
          {token ? `Your token: ${token}` : "No token provided"}
        </h2>

        {verified && (
          <div className="bg-green-500/20 p-4 rounded-lg w-full">
            <h2 className="text-lg font-semibold text-green-300">
              ✅ Email Verified
            </h2>
            <Link
              href="/login"
              className="inline-block mt-4 py-2 px-6 bg-gradient-to-r from-green-400 to-emerald-600 text-white font-semibold rounded-lg shadow-lg hover:scale-105 transition-transform"
            >
              Go to Login
            </Link>
          </div>
        )}

        {error && (
          <div className="bg-red-500/20 p-4 rounded-lg w-full">
            <h2 className="text-lg font-semibold text-red-300">❌ Error</h2>
            <p className="text-white/80 text-sm mt-2">
              Something went wrong. Please try again.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}