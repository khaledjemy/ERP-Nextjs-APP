"use client";

import { useState, useEffect, useRef } from "react";
import logo from "@/app/assets/img/logo.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";

const menus = [
  {
    title: " البيانات الاساسية",
    icon: "bi bi-speedometer2", // <- أيقونة القسم
    items: [
      { key: "dashboard/home", title: "نظرة عامة", icon: "bi bi-graph-up" },
      { key: "pages/Sections",    title: "الأحياء",    icon: "bi bi-diagram-3",  },
      { key: "pages/Areas",    title: "المناطق",    icon: "bi bi-geo-alt",  },
      { key: "pages/Taxes",        title: "الضرائب",        icon: "bi bi-cash-coin",    },
      { key: "pages/Stores",        title: "المخازن",        icon: "bi bi-building",    },
      { key: "pages/Users",  title: " المستخدمين", icon: "bi bi-person-lines-fill" },
      { key: "pages/Units",  title: " الوحدات", icon: "bi bi-shield-lock-fill" },
    ],
  },
  {
    title: "الحسابات",
    icon: "bi bi-people-fill",
    items: [
      { key: "pages/Accounts", title: "الحسابات ", icon: "bi bi-shield-lock-fill" },
    ],
  },
    {
    title: "كنالوج",
    icon: "bi bi-people-fill",
    items: [
      { key: "pages/Currencys", title: "العملات ", icon: "bi bi-cash-coin" },

    ],
  },
  {
    title: "الإعدادات",
    icon: "bi bi-gear-fill",
    items: [
      { key: "dashboard/settings", title: "إعدادات النظام", icon: "bi bi-gear-wide-connected" },
      { key: "dashboard/profile", title: "الملف الشخصي", icon: "bi bi-person-circle" },
    ],
  },
];

export default function Sidebar() {
  const [active, setActive] = useState("dashboard/home");
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);

  const router = useRouter();

  useEffect(() => {
    const isCollapsed = localStorage.getItem("asideCollapsed") === "true";
    setCollapsed(isCollapsed);
    document.body.classList.toggle("aside-collapsed", isCollapsed);
  }, []);

  const handleClick = (key: string) => {
    setActive(key);
    
   // router.push(`/${key}`);
  };

  const toggleAccordion = (title: string) => {
    setOpen(open === title ? null : title);
  };

  useEffect(() => {
    const toggleHandler = () => {
      setCollapsed((prev) => {
        const newState = !prev;
        document.body.classList.toggle("aside-collapsed", newState);
        localStorage.setItem("asideCollapsed", newState.toString());
        return newState;
      });
    };
    window.addEventListener("toggleSidebar", toggleHandler);
    return () => window.removeEventListener("toggleSidebar", toggleHandler);
  }, []);

  return (
    <aside
      id="kt_aside"
      className="mx-2 sidebar aside aside-default aside-hoverable position-relative"
      style={{
        minHeight: "100vh",
        width: collapsed && !hovered ? "50px" : "250px",
        transition: "width 0.25s ease-in-out",
        overflow: "hidden",
      }}
      onMouseEnter={() => collapsed && setHovered(true)}
      onMouseLeave={() => collapsed && setHovered(false)}
    >
      <div className="text-center mb-4 mt-4">
        <Image alt="Logo" src={logo} height={30} />
      </div>

      <div className="mx-2 accordion my-10 bg-white" id="sidebarAccordion">
        {menus.map((menu, index) => (
          <AccordionSection  key={index}  menu={menu} open={open} toggleAccordion={toggleAccordion}
            handleClick={handleClick}
            active={active}
            collapsed={collapsed && !hovered}
          />
        ))}
      </div>
    </aside>
  );
}

function AccordionSection({menu,open,toggleAccordion,handleClick,active,collapsed,}: any) {
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div className="ms-3 accordion-item border-0 my-2 bg-white">
      <h2 className="accordion-header bg-white">
        <button
          className={`accordion-button py-3 ${open === menu.title ? "" : "collapsed"} bg-white fw-semibold`}
            type="button" onClick={() => !collapsed && toggleAccordion(menu.title)}
            style={{ fontSize: collapsed ? "18px" : "15px",
            justifyContent: collapsed ? "center" : "flex-start",
            gap: collapsed ? 0 : 12,
            transition: "all 0.25s ease",
            padding: collapsed ? "10px 0" : "10px 16px",display: "flex",alignItems: "center",}}>

          <i className={`${menu.icon}`} style={{fontSize: collapsed ? 20 : 18,
              marginInlineEnd: collapsed ? 0 : 8,width: collapsed ? "auto" : 22,
              textAlign: "center",}}></i>

          {!collapsed && (
            
              <span>{menu.title}</span>
            
          )}
        </button>
      </h2>
      <div
        ref={contentRef}
        className="accordion-collapse overflow-hidden"
        style={{
          maxHeight: open === menu.title && !collapsed ? contentRef.current?.scrollHeight : 0,
          transition: "max-height 0.45s ease-in-out",}}>
        <div className="accordion-body p-0">
          <ul className="list-unstyled m-0">
            {menu.items.map((item: any) => (
              <Link key={item.key} className={"text-decoration-none text-dark"} href={`/${item.key}`}>
              <li key={item.key}
                className={`d-flex align-items-center px-3 py-2 mt-1 ${active === item.key ? "bg-primary text-white rounded" : ""}`}
                style={{
                  cursor: "pointer",
                  justifyContent: collapsed ? "center" : "flex-start",
                  transition: "all 0.2s ease",
                }} onClick={() => handleClick(item.key)} >
                <i className={`${item.icon} me-2`} style={{ fontSize: collapsed ? 20 : 16 }}></i>
                {!collapsed && <span>{item.title}</span>}
              </li>
              </Link>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
