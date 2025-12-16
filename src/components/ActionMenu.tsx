"use client";

import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

type ExtraAction = {
  label: string;
  icon?: React.ReactNode;
  onClick: (row: any) => void;
};

interface ActionMenuProps {
  row: any;
  onEdit?: (row: any) => void;
  onDelete?: (row: any) => void;
  onOpen?: (row: any) => void;
  extraActions?: ExtraAction[];
  canEdit?: boolean;
  canDelete?: boolean;
  canOpen?: boolean;
  toggleLabel?: React.ReactNode;
}

export default function ActionMenu({
  row,
  onEdit,
  onDelete,
  onOpen,
  extraActions = [],
  canEdit = true,
  canDelete = true,
  canOpen = true,
  toggleLabel = "الاجراء",
}: ActionMenuProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>({ left: 0, top: 0 });

  const toggleMenu = () => setOpen((v) => !v);

  const updatePosition = () => {
    if (!btnRef.current || !menuRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const scrollX = window.scrollX || window.pageXOffset;
    const scrollY = window.scrollY || window.pageYOffset;
    const menu = menuRef.current;

    let left = rect.right + scrollX - Math.max(menu.offsetWidth, 160);
    let top = rect.bottom + scrollY + 6;

    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;

    if (left + menu.offsetWidth > vw + scrollX - 8) left = vw + scrollX - menu.offsetWidth - 8;
    if (left < 8 + scrollX) left = 8 + scrollX;
    if (top - scrollY + menu.offsetHeight > vh - 8) top = rect.top + scrollY - menu.offsetHeight - 6;

    setMenuStyle({ left, top });
  };

  useEffect(() => {
    if (open) {
      updatePosition();
      // تأخير بسيط ليعمل الانتقال
      requestAnimationFrame(() => setVisible(true));
    } else {
      setVisible(false);
      // نغلق بعد انتهاء الحركة
      setTimeout(() => setOpen(false), 200);
    }
  }, [open]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        open &&
        btnRef.current &&
        menuRef.current &&
        !btnRef.current.contains(target) &&
        !menuRef.current.contains(target)
      ) {
        setVisible(false);
        setTimeout(() => setOpen(false), 200);
      }
    };

    const handleScrollResize = () => open && updatePosition();

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("resize", handleScrollResize);
    window.addEventListener("scroll", handleScrollResize, true);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("resize", handleScrollResize);
      window.removeEventListener("scroll", handleScrollResize, true);
    };
  }, [open]);

  const menu = open && (
    <div
      ref={menuRef}
      className="dropdown-menu shadow-sm show rounded"
      style={{
        position: "absolute",
        zIndex: 99999,
        left: menuStyle.left,
        top: menuStyle.top,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(-20px)",
        transition: "opacity 0.60s ease, transform 0.60s ease",
      }}
    >
      {canEdit && onEdit && (
        <button className="dropdown-item" onClick={() => { onEdit(row); setOpen(false); }}>تعديل</button>
      )}
      {canDelete && onDelete && (
        <button className="dropdown-item" onClick={() => { onDelete(row); setOpen(false); }}>حذف</button>
      )}
      {canOpen && onOpen && (
        <button className="dropdown-item" onClick={() => { onOpen(row); setOpen(false); }}>فتح</button>
      )}

      {extraActions.map((act, idx) => (
        <button  key={idx} className="dropdown-item"
          onClick={() => { act.onClick(row); setOpen(false);}} >
          {act.icon && <span style={{ marginInlineEnd: 8 }}>{act.icon}</span>}
          {act.label}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        className="btn btn-light dropdown-toggle"
        onClick={() => setOpen(!open)}
        aria-haspopup="true"
        aria-expanded={open}
      >
        {toggleLabel}
      </button>
      {typeof document !== "undefined" && createPortal(menu, document.body)}
    </>
  );
}
