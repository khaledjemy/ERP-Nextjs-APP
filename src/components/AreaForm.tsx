"use client";
import React, { useState, useEffect } from "react";

interface AreaFormProps {
  initialData?: any;
  sections?: any[]; // ← لعرض الأحياء
  onSave: (data: any) => void;
}

const AreaForm: React.FC<AreaFormProps> = ({
  initialData = {},
  sections = [],
  onSave,
}) => {
  const [formData, setFormData] = useState({
    AreaNo: initialData.id || "",
    AreaName: initialData.AreaName || "",
    SectionNo: initialData.SectionNo || "",
    DeliveryServiceToStore: Number( initialData.DeliveryServiceToStore) || 0,
    DeliveryServiceToDistributor: initialData.DeliveryServiceToDistributor || "",
    DeliveryServiceTotal: initialData.DeliveryServiceTotal || "",
    Apply: initialData.Apply || false,
  });
  // 🔹 تحديث البيانات للأب عند أي تعديل
  useEffect(() => {

    onSave(formData);
    //  console.log("formData", formData);

  }, [formData]);

  // 🔹 تحديث القيم في النموذج
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <>
      {/* 🔹 كود المنطقة */}
      <div className="row m-2">
        <div className="col-md-12">
          <label htmlFor="AreaNo" className="form-label fontstylecustom">
            كود المنطقة
          </label>
          <input
            type="text"
            id="AreaNo"
            name="AreaNo"
            className="form-control"
            placeholder="ادخل كود المنطقة"
            value={formData.AreaNo}
            onChange={handleChange}
            disabled
          />
        </div>
      </div>

      {/* 🔹 اسم المنطقة */}
      <div className="row m-2">
        <div className="col-md-12">
          <label htmlFor="AreaName" className="form-label fontstylecustom">
            اسم المنطقة
          </label>
          <input
            type="text"
            id="AreaName"
            name="AreaName"
            className="form-control"
            placeholder="ادخل اسم المنطقة"
            value={formData.AreaName}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* 🔹 الأحياء (Sections) */}
      <div className="row m-2">
        <div className="col-md-12">
          <label htmlFor="SectionNo" className="form-label fontstylecustom">
            الحي
          </label>
          <div className="input-group">
            <select
              id="SectionNo"
              name="SectionNo"
              className="form-select"
              value={formData.SectionNo}
              onChange={handleChange}
            >
              <option value="">اختر الحي</option>
              {sections.map((sec) => (
                <option key={sec.SectionNo} value={sec.SectionNo}>
                  {sec.SectionName}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 🔹 التوصيل للمتجر */}
      <div className="row m-2">
        <div className="col-md-12">
          <label
            htmlFor="DeliveryServiceToStore"
            className="form-label fontstylecustom"
          >
            خدمة التوصيل للمتجر
          </label>
          <input
            type="text"
            id="DeliveryServiceToStore"
            name="DeliveryServiceToStore"
            className="form-control"
            placeholder="ادخل قيمة التوصيل للمتجر"
            value={formData.DeliveryServiceToStore}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* 🔹 التوصيل للموزع */}
      <div className="row m-2">
        <div className="col-md-12">
          <label
            htmlFor="DeliveryServiceToDistributor"
            className="form-label fontstylecustom"
          >
            خدمة التوصيل للموزع
          </label>
          <input
            type="text"
            id="DeliveryServiceToDistributor"
            name="DeliveryServiceToDistributor"
            className="form-control"
            placeholder="ادخل قيمة التوصيل للموزع"
            value={formData.DeliveryServiceToDistributor}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* 🔹 الإجمالي */}
      <div className="row m-2">
        <div className="col-md-12">
          <label
            htmlFor="DeliveryServiceTotal"
            className="form-label fontstylecustom"
          >
            الإجمالي
          </label>
          <input
            type="text"
            id="DeliveryServiceTotal"
            name="DeliveryServiceTotal"
            className="form-control"
            placeholder="ادخل الإجمالي"
            value={formData.DeliveryServiceTotal}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* 🔹 تطبيق خدمة التوصيل */}
      <div className="row m-2">
        <div className="col-md-12">
          <div className="form-check form-switch">
            <input
              className="form-check-input mt-10px"
              type="checkbox"
              id="Apply"
              name="Apply"
              checked={formData.Apply}
              onChange={handleChange}
            />
            <label htmlFor="Apply" className="form-check-label fontstylecustom">
              تطبيق خدمة التوصيل
            </label>
          </div>
        </div>
      </div>
    </>
  );
};

export default AreaForm;
