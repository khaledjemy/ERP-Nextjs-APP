"use client";
import React, { useState, useEffect } from "react";

interface CurrencyFormProps {
  initialData?: any;
  onSave: (data: any) => void;
}

const CurrencyForm: React.FC<CurrencyFormProps> = ({
  initialData = {},
  onSave,
}) => {
  const [formData, setFormData] = useState({
    curCode: initialData.id || "",
    curName: initialData.CurName || "",
    curChrc: initialData.CurChrc || "",
    curRatio: initialData.CurRatio || "",
  });
 // console.log("formData", formData);    

  useEffect(() => {
    onSave(formData);
  }, [formData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({...prev,[name]: value,}));
  };

  return (
      <div className="card card-flush py-4">
        <div className="card-body pt-0" id="cardforpopup">
          <div className="row ">
            <div className="col-md-12">
              <label className="form-label fontstylecustom">اسم العملة</label>
              <input className="form-control" name="curName" type="text"
                placeholder="ادخل اسم العملة" value={formData.curName} onChange={handleChange}/>
            </div>
          </div>

          {/* 🔹 رمز العملة */}
          <div className="row ">
            <div className="col-md-12">
              <label className="form-label fontstylecustom">رمز العملة</label>
              <input className="form-control"
                name="curChrc" type="text" placeholder="ادخل رمز العملة (مثل EGP, USD)"
                value={formData.curChrc}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* 🔹 معدل التحويل */}
          <div className="row ">
            <div className="col-md-12">
              <label className="form-label fontstylecustom">معدل التحويل</label>
              <input
                className="form-control"
                name="curRatio"
                type="text"
                placeholder="ادخل معدل التحويل"
                value={formData.curRatio}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
      </div>
  );
};

export default CurrencyForm;
