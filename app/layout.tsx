
"use client";

import "./globals.css";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Sidebar from "./sidebar/page";
import { GoogleOAuthProvider } from "@react-oauth/google";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const [token, setToken] = useState<string | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // AUTH TOKEN
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    setToken(storedToken);
  }, [pathname]);

  // AUTH PAGES
  const isAuthPage =
    pathname === "/" ||
    pathname.startsWith("/reset-password");

  // ROUTE GUARD
  useEffect(() => {
    const storedToken = localStorage.getItem("token");

    if (storedToken && pathname === "/") {
      router.replace("/sidebar");
      return;
    }

    if (!storedToken && !isAuthPage) {
      router.replace("/");
    }
  }, [pathname, router, isAuthPage]);

  return (
    <html lang="en">
      <body className="min-h-screen w-full overflow-x-hidden bg-[#020b0a] text-white">

        <GoogleOAuthProvider
          clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID!}
        >
          {isAuthPage ? (
            children
          ) : (
            <div className="min-h-screen w-full">

              {/* FIXED SIDEBAR */}
             {token && (
  <Sidebar
    collapsed={sidebarCollapsed}
    setCollapsed={setSidebarCollapsed}
  />
)} 

              {/* MAIN CONTENT */}
              <main
  className={`
    min-h-screen
    min-w-0
    overflow-x-hidden
    bg-[#020b0a]
    transition-all duration-300 ease-in-out
    pb-20 md:pb-0
    ${
      token
        ? sidebarCollapsed
          ? "md:ml-20 md:w-[calc(100%-5rem)]"
          : "md:ml-60 md:w-[calc(100%-15rem)] lg:ml-64 lg:w-[calc(100%-16rem)]"
        : "w-full"
    }
  `}
>
  {children}
</main>

            </div>
          )}
        </GoogleOAuthProvider>

      </body>
    </html>
  );
}
