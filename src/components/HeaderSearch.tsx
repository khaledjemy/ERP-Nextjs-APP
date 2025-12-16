"use client";

import { useState, useEffect } from "react";
import { Spinner } from "react-bootstrap";

export default function HeaderSearch() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      setShowDropdown(false);
      return;
    }

    setLoading(true);

    const timeout = setTimeout(() => {
      const mockResults = ["المبيعات", "العملاء", "الفواتير", "الإعدادات"].filter((item) =>
        item.includes(query)
      );
      setResults(mockResults);
      setLoading(false);
      setShowDropdown(true);
    }, 600);

    return () => clearTimeout(timeout);
  }, [query]);

  return (
    <div className="position-relative w-100" style={{ maxWidth: "300px" }}>
      <i
        className="ki-duotone ki-magnifier fs-3 text-muted position-absolute top-50 translate-middle-y ms-3"
        style={{ zIndex: 5 }}
      >
        <span className="path1"></span>
        <span className="path2"></span>
      </i>
      <input
        type="text" className="form-control form-control-solid ps-10" placeholder="بحث..." value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => query.length >= 2 && setShowDropdown(true)}
        onBlur={() => setTimeout(() => setShowDropdown(false), 200)} />

      {query && !loading && (
        <button type="button"
          className="btn btn-flush btn-sm position-absolute top-50 end-0 translate-middle-y me-3"
          onClick={() => setQuery("")}>
          <i className="ki-duotone ki-cross fs-3 text-muted">
            <span className="path1"></span>
            <span className="path2"></span>
          </i>
        </button>
      )}

      {loading && (
        <div className="position-absolute top-50 end-0 translate-middle-y me-3">
          <Spinner animation="border" size="sm" variant="secondary" />
        </div>
      )}

      {showDropdown && (
        <div className="position-absolute bg-white shadow-sm border rounded w-100 mt-2 zindex-dropdown p-2">
          {results.length > 0 ? (
            results.map((item, idx) => (
              <div
                key={idx}
                className="p-2 rounded hover-bg-light cursor-pointer"
                style={{ cursor: "pointer" }}
                onClick={() => {
                  alert(`تم اختيار: ${item}`);
                  setShowDropdown(false);
                }}
              >
                {item}
              </div>
            ))
          ) : (
            <div className="text-center py-3 text-muted">لا توجد نتائج</div>
          )}
        </div>
      )}
    </div>
  );
}
