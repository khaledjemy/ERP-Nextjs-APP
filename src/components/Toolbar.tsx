"use client";

import React from "react";
import Link from "next/link";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type ToolbarProps = {
  title: string;
  breadcrumbs?: BreadcrumbItem[];
  buttonType?: "add" | "save" | "edit" | "none";
  text?: string;
  onButtonClick?: () => void;
};

const Toolbar: React.FC<ToolbarProps> = ({
  title,
  breadcrumbs = [],
  buttonType = "none",
  text="",
  onButtonClick,
}) => {
  // لتحديد نص الزر حسب النوع
  const getButtonText = () => {
    switch (buttonType) {
      case "add":
        return "  إضافة"+" "+text;
      case "save":
        return "حفظ";
      case "edit":
        return "تعديل";
      default:
        return "";
    }
  };

  return (
    <div className="toolbar" id="kt_toolbar">
      <div className="container-fluid d-flex flex-stack flex-wrap  flex-sm-nowrap">
        {/* القسم الأيسر: العنوان والمسار */}
        <div className="d-flex flex-column align-items-start justify-content-center flex-wrap me-2">
          <h1 className="text-dark fw-bold my-1 fs-2">{title}</h1>

          {breadcrumbs.length > 0 && (
            <ol className="breadcrumb breadcrumb-dot text-muted fs-6 fw-semibold">
              {breadcrumbs.map((item, index) => (
                <li
                  key={index}
                  className={`breadcrumb-item ${
                    item.href ? "text-muted" : "text-dark"
                  }`}
                >
                  {item.href ? (
                    <Link href={item.href} className="text-decoration-none">
                      {item.label}
                    </Link>
                  ) : (
                    item.label
                  )}
                </li>
              ))}
            </ol>
          )}
        </div>

        {buttonType !== "none" && (
          <div className="d-flex align-items-center flex-nowrap text-nowrap py-1">
            <div className="row m-2">
              <div className="col-md-12 py-3 m-3 text-end text-lg">
                <button className="btn btn-primary" onClick={onButtonClick}>
                  {getButtonText()}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Toolbar;
