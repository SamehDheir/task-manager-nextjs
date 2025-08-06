"use client";
import Image from "next/image";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-indigo-200 flex flex-col items-center justify-center text-center px-4">
      {/* Logo */}
      <div className="mb-6">
        <Image src="/task.png" alt="Logo" width={80} height={80} />
      </div>

      {/* Title */}
      <h1 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-4">
        TaskFlow — إدارة المهام بسهولة
      </h1>

      {/* Description */}
      <p className="text-gray-600 text-lg sm:text-xl max-w-2xl mb-8">
        أنشئ مهامك، نظم يومك، وابقَ على اطلاع بكل ما هو مهم. واجهة سهلة، وسير
        عمل فعال.
      </p>

      {/* Call to Action */}
      <Link href="/signin">
        <button className="bg-indigo-600 text-white px-6 py-3 rounded-full text-lg font-medium shadow hover:bg-indigo-700 transition">
          ابدأ الآن
        </button>
      </Link>
    </div>
  );
}
