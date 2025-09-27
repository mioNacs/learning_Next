"use client";
import Link from "next/link";
import React, { use, useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function Login() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    username: "",
    password: "",
  });
  const [buttonDisabled, setButtonDisabled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const onLogin = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/login", user);
      toast.success("Login successful");
      console.log("Login success", response.data);
      router.push(`/profile`);
    } catch (error:any) {
      toast.error("Login failed! Please try again later.");
      console.log("Login error", error.message);
    }finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.username && user.password) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  return (
    <div className="font-sans items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <div className="text-center space-y-4">
        <h1 className="text-4xl sm:text-6xl font-bold">Login Page</h1>
        <p className="text-lg sm:text-xl text-gray-600">
          Please enter your credentials to log in.
        </p>
        <div>
          <input
            type="text"
            placeholder="Username"
            value={user.username}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
            className="border p-2 rounded w-full max-w-md mb-4"
          />
          <input
            type="password"
            placeholder="Password"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            className="border p-2 rounded w-full max-w-md mb-4"
          />
          <button
            onClick={onLogin}
            className={`${
              !loading && !buttonDisabled
                ? "bg-black"
                : "bg-gray-700 cursor-not-allowed"
            } text-white font-bold text-xl p-4 rounded-2xl shadow-lg w-full max-w-md`}
          >
            {loading ? "Loading..." : buttonDisabled ? "Not Ready" : "Login"}
          </button>
        </div>
        <p>
          don't have an account?{" "}
          <Link href={"/signup"} className="underline">
            Sign Up
          </Link>
        </p>
        <div className="space-x-4 mt-8">
          <Link
            href={"/"}
            className="border-2 border-dashed text-black font-bold text-xl p-4 rounded-2xl"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
