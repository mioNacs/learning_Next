import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <div className="text-center space-y-4">
        <h1 className="text-4xl sm:text-6xl font-bold">Welcome to My Next.js App</h1>
        <p className="text-lg sm:text-xl text-gray-600">
          Building my first experience of NextJS.
        </p>
        <div className="space-x-4 mt-8">
          <Link href={"/login"} className="bg-black text-white font-bold text-xl p-4 rounded-2xl shadow-lg">Login</Link>
          <Link href={"/signup"} className="bg-black text-white font-bold text-xl p-4 rounded-2xl shadow-lg">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}
