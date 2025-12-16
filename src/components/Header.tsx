"use client";

import { useState, useRef, useEffect } from "react";
import { BsChevronLeft, BsPerson, BsPersonCircle, BsGear, BsBoxArrowRight } from "react-icons/bs";
import { FiMenu } from "react-icons/fi";
import Image from "next/image";
import logo from "@/app/assets/img/logo.png";
import HeaderSearch from "./HeaderSearch";
import { Dropdown } from "react-bootstrap";


export default function Header() {
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const toggleSidebar = () => {
    const event = new Event("toggleSidebar");
    window.dispatchEvent(event);
    setCollapsed((c) => !c);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (menuRef.current && !menuRef.current.contains(target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="header bg-white">
      <div className="container-fluid d-flex align-items-center justify-content-between py-2">
        <div className="d-flex align-items-center">
          <button
            className="btn btn-light me-2 d-lg-none"
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
          >
            <FiMenu size={22} />
          </button>
          <div className="d-flex align-items-center d-lg-none">
            <Image src={logo} alt="Logo" width={120} height={36} />
          </div>
          <button
            className="btn btn-light d-none d-lg-inline-flex ms-3"
            onClick={toggleSidebar}
            aria-label="Collapse sidebar"
          >
            <BsChevronLeft size={20} className={`transition ${collapsed ? "" : "rotate-180"}`} />
          </button>
        </div>

        <div className="flex-grow-1 d-none d-lg-flex justify-content-start">
          <HeaderSearch />
        </div>

        <div className="d-flex align-items-center">


          <div className="position-relative" ref={menuRef}>

                <Dropdown className="my-3">
      <Dropdown.Toggle variant="light" id="dropdown-basic">
      
        <BsPerson size={20}  />
      </Dropdown.Toggle>

      <Dropdown.Menu className="fade p-3 fs-4">
        <Dropdown.Item href="#/action-1">
              <BsPersonCircle className="mx-2 fs-3" />
                الملف الشخصي
        </Dropdown.Item>
        <Dropdown.Item href="#/action-2">
                <BsGear className="mx-2 fs-3" />
                الإعدادات
        </Dropdown.Item>
        <Dropdown.Item className="text-danger p-3" href="#/action-3">
                <BsBoxArrowRight className="mx-2 fs-3" />
                تسجيل الخروج
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  
          </div>
        </div>
      </div>
    </header>
  );
}
