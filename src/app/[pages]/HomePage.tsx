"use client";

import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

export default function DashboardPage() {
  const chartInstanceRef = useRef<Chart | null>(null);

  useEffect(() => {
    const ctx = document.getElementById("salesChart") as HTMLCanvasElement | null;

    // في حال وجود شارت سابق → دمره أولًا
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    if (ctx) {
      chartInstanceRef.current = new Chart(ctx, {
        type: "line",
        data: {
          labels: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو"],
          datasets: [
            {
              label: "المبيعات الشهرية",
              data: [120, 190, 300, 500, 200, 300],
              borderColor: "#0d6efd",
              backgroundColor: "rgba(13,110,253,0.15)",
              fill: true,
              tension: 0.4,
              pointBackgroundColor: "#0d6efd",
              pointBorderWidth: 2,
              pointRadius: 4,
              pointHoverRadius: 6,
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            legend: {
              display: false,
            },
          },
          scales: {
            x: {
              grid: {
                display: false,
              },
            },
            y: {
              beginAtZero: true,
              ticks: {
                stepSize: 100,
              },
            },
          },
        },
      });
    }

    // تنظيف عند الخروج من الصفحة
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, []);

  return (
    <div className="container-fluid py-4">
      {/* ======= العنوان ======= */}
      <div className="mb-4">
        <h3 className="fw-bold text-primary">لوحة التحكم</h3>
        <p className="text-muted">نظرة عامة على أداء النظام</p>
      </div>

      {/* ======= البطاقات ======= */}
      <div className="row g-3 mb-4">
        {[
          { title: "عدد العملاء", value: "1,230", icon: "bi-people-fill", color: "primary" },
          { title: "الإيرادات", value: "₤ 45,600", icon: "bi-cash-coin", color: "success" },
          { title: "الطلبات الجديدة", value: "342", icon: "bi-cart-fill", color: "warning" },
          { title: "الدعم الفني", value: "23", icon: "bi-headset", color: "danger" },
        ].map((item, i) => (
          <div key={i} className="col-sm-6 col-lg-3">
            <div
              className={`card shadow-sm border-0 border-start border-4 border-${item.color} transition-all hover-shadow`}
            >
              <div className="card-body d-flex align-items-center justify-content-between">
                <div>
                  <h6 className="text-muted mb-1">{item.title}</h6>
                  <h4 className="mb-0 fw-bold">{item.value}</h4>
                </div>
                <div className={`bg-${item.color}-subtle text-${item.color} rounded-circle p-3`}>
                  <i className={`bi ${item.icon} fs-4`}></i>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ======= الشارت ======= */}
      <div className="card mb-4 shadow-sm">
        <div className="card-header bg-white fw-bold">المبيعات الشهرية</div>
        <div className="card-body">
          <canvas id="salesChart" height="100"></canvas>
        </div>
      </div>

      {/* ======= جدول الطلبات ======= */}
      <div className="card shadow-sm">
        <div className="card-header bg-white fw-bold">أحدث الطلبات</div>
        <div className="table-responsive">
          <table className="table table-striped align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>اسم العميل</th>
                <th>المنتج</th>
                <th>السعر</th>
                <th>الحالة</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 1, name: "أحمد علي", product: "حاسوب محمول", price: "15000", status: "تم الشحن" },
                { id: 2, name: "سارة محمد", product: "هاتف ذكي", price: "8000", status: "قيد المعالجة" },
                { id: 3, name: "محمود سمير", product: "سماعات", price: "1200", status: "تم التسليم" },
              ].map((row) => (
                <tr key={row.id}>
                  <td>{row.id}</td>
                  <td>{row.name}</td>
                  <td>{row.product}</td>
                  <td>{row.price} ج.م</td>
                  <td>
                    <span
                      className={`badge bg-${
                        row.status === "تم التسليم"
                          ? "success"
                          : row.status === "قيد المعالجة"
                          ? "warning"
                          : "info"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
