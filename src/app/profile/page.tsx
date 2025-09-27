"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const router = useRouter();
  const [User, setUser] = useState('' as any);

  useEffect(() => {
    const fetchUser = async () => {
      const response = await axios.get("/api/users/me");
      console.log(response);
      setUser(response.data.user);
    };
    fetchUser();
  }, []);

  const logout = async () => {
    try {
      await axios.get("/api/users/logout");
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <div className="font-sans items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <div className="text-center space-y-4">
        <h1 className="text-4xl sm:text-6xl font-bold">Profile Page</h1>
        <hr className="text-orange-500" />
        {User && (
          <div className="text-left max-w-md mx-auto">
            <p><strong>Name:</strong> {User.username}</p>
            <p><strong>Email:</strong> {User.email}</p>
          </div>
        )}
        <hr className="text-orange-500" />
        <button
          onClick={logout}
          className="mt-4 px-6 py-3 bg-gray-600 cursor-pointer text-white rounded hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
