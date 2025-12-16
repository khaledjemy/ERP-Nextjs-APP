"use client";
import React, { useState, useEffect } from "react";

interface UnitFormProps {
  initialData?: any;
  onSave: (data: any) => void;
}

const UnitForm: React.FC<UnitFormProps> = ({ initialData = {}, onSave }) => {
  const [formData, setFormData] = useState({
    UnitCode: initialData.UnitCode || "",
    UnitName: initialData.UnitName || "",
    WeightUnit: initialData.WeightUnit || false,
  });
  // 📌 إرسال التغييرات للأب (مثل PHP form submit)
  useEffect(() => {
    onSave(formData);
  }, [formData]);

  // 📌 تحديث البيانات عند الكتابة أو تغيير checkbox
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, type, value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
      <div className="card card-flush py-4">
        <div className="card-body pt-0">
          {/* 🔹 كود الوحدة */}
          <div className="row m-2">
            <div className="col-md-12">
              <label htmlFor="UnitCode" className="form-label fontstylecustom">
                كود الوحدة
              </label>
              <input
                type="text"
                id="UnitCode"
                name="UnitCode"
                className="form-control"
                placeholder="ادخل كود الوحدة"
                value={formData.UnitCode}
                onChange={handleChange}
                disabled
              />
            </div>
          </div>

          {/* 🔹 اسم الوحدة */}
          <div className="row m-2">
            <div className="col-md-12">
              <label htmlFor="UnitName" className="form-label fontstylecustom">
                اسم الوحدة
              </label>
              <input
                type="text"
                id="UnitName"
                name="UnitName"
                className="form-control"
                placeholder="ادخل اسم الوحدة"
                value={formData.UnitName}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* 🔹 وحدة وزن (WeightUnit) */}
          <div className="row m-2">
            <div className="col-md-12">
              <label htmlFor="WeightUnit" className="form-label fontstylecustom">
                وحدة وزن
              </label>
              <div className="form-check form-switch">
                <input
                  className="form-check-input mt-10px"
                  type="checkbox"
                  id="WeightUnit"
                  name="WeightUnit"
                  checked={formData.WeightUnit}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

export default UnitForm;
