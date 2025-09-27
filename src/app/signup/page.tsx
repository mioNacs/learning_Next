"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function SignUp() {
  const router = useRouter();

  const [user, setUser] = React.useState({
    username: "",
    email: "",
    password: "",
  });
  const [buttonDisabled, setButtonDisabled] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const onSignUp = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/signup", user)
      toast.success("User has been created");
      console.log("Signup success", response.data);
      router.push("/login");
    } catch (error: any) {
      console.log("Signup error", error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.username && user.email && user.password) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  return (
    <div className="font-sans items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <div className="text-center space-y-4">
        <h1 className="text-4xl sm:text-6xl font-bold">Sign Up Page</h1>
        <p className="text-lg sm:text-xl text-gray-600">
          Create an account to get started.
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
            type="email"
            placeholder="Email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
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
            onClick={onSignUp}
            className={`${
              !buttonDisabled && !loading
                ? "bg-black "
                : "bg-gray-700 cursor-not-allowed"
            } text-white font-bold text-xl p-4 rounded-2xl shadow-lg w-full max-w-md`}
          >
            {loading
              ? "Signing up..."
              : buttonDisabled
              ? "Not Ready"
              : "Sign Up"}
          </button>
        </div>
        <p>
          already have an account?{" "}
          <Link href={"/login"} className="underline">
            Login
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
