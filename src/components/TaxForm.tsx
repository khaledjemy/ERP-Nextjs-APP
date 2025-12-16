"use client";
import React, { useState, useEffect } from "react";

interface TaxFormProps {
  initialData?: any;
  onSave: (data: any) => void;
}

const TaxForm: React.FC<TaxFormProps> = ({ initialData = {}, onSave }) => {
  const [formData, setFormData] = useState({
    NameAR: initialData.Breif || "",
    NameEN: initialData.BreifEn || "",
    TaxType: initialData.TaxType || "",
    ParantTaxType: initialData.ParentTaxType || "",
    isTaxable: initialData.IsTaxable ?? false,
    Active: initialData.Active ?? false,
    Serial: initialData.id || "",
  });

  // 🔹 إبلاغ المكون الأب عند أي تغيير
  useEffect(() => {
    onSave(formData);
    console.log("formData", formData);
  }, [formData]);

  // 🔹 تحديث الحقول النصية
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 🔹 تحديث التبديل (Switch)
  const handleToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  return (

                <div className="card card-flush py-4">


                  <div className="card-body pt-0">
                    {/* 🔹 الاسم بالعربية */}
                    <div className="row m-2">
                      <div className="col-md-12">
                        <label htmlFor="NameAR" className="form-label fontstylecustom">
                          الاسم بالعربية
                        </label>
                        <input
                          type="text"
                          id="NameAR"
                          name="NameAR"
                          className="form-control"
                          placeholder="ادخل الاسم بالعربية"
                          value={formData.NameAR}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    {/* 🔹 الاسم بالإنجليزية */}
                    <div className="row m-2">
                      <div className="col-md-12">
                        <label htmlFor="NameEN" className="form-label fontstylecustom">
                          الاسم بالإنجليزية
                        </label>
                        <input
                          type="text"
                          id="NameEN"
                          name="NameEN"
                          className="form-control"
                          placeholder="ادخل الاسم بالإنجليزية"
                          value={formData.NameEN}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    {/* 🔹 نوع الضريبة */}
                    <div className="row m-2">
                      <div className="col-md-12">
                        <label htmlFor="TaxType" className="form-label fontstylecustom">
                          نوع الضريبة
                        </label>
                        <input
                          type="text"
                          id="TaxType"
                          name="TaxType"
                          className="form-control"
                          placeholder="ادخل نوع الضريبة"
                          value={formData.TaxType}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    {/* 🔹 نوع الضريبة الأب */}
                    <div className="row m-2">
                      <div className="col-md-12">
                        <label htmlFor="ParantTaxType" className="form-label fontstylecustom">
                          نوع الضريبة الأب
                        </label>
                        <input
                          type="text"
                          id="ParantTaxType"
                          name="ParantTaxType"
                          className="form-control"
                          placeholder="ادخل نوع الضريبة الأب"
                          value={formData.ParantTaxType}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    {/* 🔹 التبديلات */}
                    <div className="row m-2">
                      <div className="col-md-6">
                        <div className="form-check form-switch">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id="isTaxable"
                            name="isTaxable"
                            checked={formData.isTaxable}
                            onChange={handleToggle}
                          />
                          <label htmlFor="isTaxable" className="form-label fontstylecustom ms-2">
                            خاضع للضريبة
                          </label>
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="form-check form-switch">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id="Active"
                            name="Active"
                            checked={formData.Active}
                            onChange={handleToggle}
                          />
                          <label htmlFor="Active" className="form-label fontstylecustom ms-2">
                            فعال
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

  );
};

export default TaxForm;
