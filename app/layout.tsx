"use client";

import "./globals.css";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const isLogin = pathname === "/login";

  const [user, setUser] = useState<any>(null);

  // Load user on every route change (IMPORTANT FIX)
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
  }, [pathname]);

  // Protect routes
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (!storedUser && pathname !== "/login") {
      router.push("/login");
    }
  }, [pathname]);

  // Role-based protection
  useEffect(() => {
    if (user) {
      if (user.role !== "admin" && pathname === "/dashboard") {
        router.push("/attendance");
      }
    }
  }, [user, pathname]);

  const logout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  return (
    <html lang="en">
      <body className="flex">

        {!isLogin && (
          <div className="w-64 h-screen bg-gray-900 text-white p-5">
            <h1 className="text-xl font-bold mb-6">
              Production COE
            </h1>

            <p className="mb-4 text-sm">
              👤 {user?.name} ({user?.role})
            </p>

            <nav className="flex flex-col gap-3">

              {/* Admin only */}
              {user?.role === "admin" && (
                <Link href="/dashboard" className="hover:bg-gray-700 p-2 rounded">
                  Dashboard
                </Link>
              )}

              {/* All users */}
              <Link href="/attendance" className="hover:bg-gray-700 p-2 rounded">
                Attendance
              </Link>
<Link href="/production" className="hover:bg-gray-700 p-2 rounded">
  Production
</Link>
<Link href="/issues" className="hover:bg-gray-700 p-2 rounded">
  Issues
</Link>
            </nav>

            <button
              onClick={logout}
              className="mt-6 bg-red-500 p-2 rounded w-full"
            >
              Logout
            </button>
          </div>
        )}

        <div className="flex-1 bg-gray-100 min-h-screen">
          {children}
        </div>

      </body>
    </html>
  );
}