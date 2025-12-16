"use client";
import React, { useState, useEffect } from "react";

interface SectionFormProps {
  initialData?: any;
  onSave: (data: any) => void;
}

const SectionForm: React.FC<SectionFormProps> = ({
  initialData = {},
  onSave,
}) => {
  const [formData, setFormData] = useState({
    SectionCode: initialData.SectionNo || "",
    SectionName: initialData.SectionName || "",

  });

  // 🔹 إرسال البيانات للأب في كل تغيير
  useEffect(() => {
    onSave(formData);
  }, [formData]);

  // 🔹 تغيير القيم
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>
      {/* 🔹 كود القسم */}
      <div className="row m-2">
        <div className="col-md-12">
          <label htmlFor="Code" className="form-label fontstylecustom">
            كود القسم
          </label>
          <input
            type="text"
            id="Code"
            name="SectionCode"
            className="form-control"
            placeholder="ادخل كود القسم"
            value={formData.SectionCode}
            onChange={handleChange}
            disabled
          />
        </div>
      </div>

      {/* 🔹 اسم القسم */}
      <div className="row m-2">
        <div className="col-md-12">
          <label htmlFor="SectionName" className="form-label fontstylecustom">
            اسم القسم
          </label>
          <input
            type="text"
            id="SectionName"
            name="SectionName"
            className="form-control"
            placeholder="ادخل اسم القسم"
            value={formData.SectionName}
            onChange={handleChange}
          />
        </div>
      </div>


    </>
  );
};

export default SectionForm;
