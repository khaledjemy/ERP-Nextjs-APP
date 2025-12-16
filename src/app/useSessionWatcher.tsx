"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function useSessionWatcher() {
  const pathname = usePathname();
  const router = useRouter();
  const notifiedRef = useRef(false);
  const [loading, setLoading] = useState(false);

  const excludedPages = ["/login", "/register", "/login/signin"];

  const checkSession = () => {
    const cookie = document.cookie
      .split("; ")
      .find((row) => row.startsWith("login="));
    if (!cookie) return;

    const value = cookie.split("=")[1];
    try {
      const parsed = JSON.parse(decodeURIComponent(value));
      if (parsed.sessionId === "expired" && !notifiedRef.current) {
        notifiedRef.current = true;

        if (excludedPages.includes(pathname)) return;

    setTimeout(() =>    toast.info(
          <div className="fs-6 text-light">
            {" انتهت الجلسة، يرجى "}
            <a
              href="/login"
              className="text-warning fw-bolder text-hover-light"
            >
              تسجيل الدخول
            </a>{" "}
            مرة أخرى.
          </div>,
          {
            position: "bottom-left",
            autoClose: false,
            closeOnClick: true,
            theme: "colored",
          }
        ), 1000);

useEffect(() => {
    if (loading) {

      if(notifiedRef.current===false && !excludedPages.includes(pathname)){
      router.push("/login");
      }

    } else {
      
    }
  }, [loading])
      }
    } catch (e) {}
  };

  useEffect(() => {
    checkSession();
    const interval = setInterval(checkSession, 3000);
    return () => clearInterval(interval);
  }, [pathname]);

  useEffect(() => {
    const handleStart = () => setLoading(true);
    const handleStop = () => setLoading(false);

    setLoading(true);
    const timeout = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timeout);
  }, [pathname]);


}
