"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { logout } from "@/lib/api/auth";
import { toast } from "react-toastify";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  // محاكاة مستخدم (خليها null لو ما في تسجيل دخول)
  const user = {
    name: "Sameh",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
  };

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Login out successful");
      router.push("/signin");
    } catch (error: any) {
      toast.error(error.message || "Logout failed");
    }
  };

  return (
    <nav className="bg-gray-100 border-b border-blue-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo + Links */}
          <div className="flex items-center">
            <Image src="/task.png" alt="Logo" width={32} height={32} />
            <span className="text-gray-800 font-bold ml-3">Task Manager</span>

            <div className="hidden sm:ml-6 sm:flex space-x-4 ml-8">
              <a
                href="#"
                className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white"
              >
                Dashboard
              </a>
              <a
                href="#"
                className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200"
              >
                Team
              </a>
              <a
                href="#"
                className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200"
              >
                Projects
              </a>
              <a
                href="#"
                className="rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-200"
              >
                Calendar
              </a>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center focus:outline-none"
              >
                <img
                  src={user.image}
                  alt="User Avatar"
                  className="h-9 w-9 rounded-full border-2 border-indigo-600"
                />
              </button>

              {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50">
                  <a
                    href="/profile"
                    className="block px-4 py-2 text-center text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Profile
                  </a>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
