"use client";

import { useEffect, useState, ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";


// الخطوط الافتراضية
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {


  return (   
        <div className="d-flex flex-column flex-root">
          <div className="page d-flex flex-row flex-column-fluid bg-white">
            <Sidebar />
            <div className="wrapper d-flex flex-column flex-row-fluid" id="kt_wrapper">
              <Header />
              <div className="content d-flex flex-column flex-column-fluid radius bg-light" id="kt_content">
                {children}
              </div>
              <Footer />
            </div>
          </div>
        </div>
  );
}
