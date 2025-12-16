"use client";

import { Suspense, lazy, useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Loader from "@/components/Loader";

const Home = lazy(() => import("@/app/[pages]/HomePage"));
const Users = lazy(() => import("@/app/[pages]/Users/page"));
const Settings = lazy(() => import("@/app/[pages]/Settings"));

const pageMap: Record<string, React.LazyExoticComponent<any>> = {
  "/dashboard/home": Home,
  "/dashboard/users": Users,
  "/dashboard/settings": Settings,
};

export default function DashboardPage() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  const ActiveComponent = pageMap[pathname] || Home;

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500); 
    return () => clearTimeout(timer);
  }, [pathname]);

  return (

      <main
        style={{
          flex: 1,
          padding: "20px",
          background: "#f9f9f9",
          overflowY: "auto",
          position: "relative",
        }}
      >
        {loading ? (
          <Loader />
        ) : (
          <Suspense fallback={<Loader />}>
            <ActiveComponent />
          </Suspense>
        )}
      </main>
  );
}
