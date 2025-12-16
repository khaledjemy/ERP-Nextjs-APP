"use client";
import React, { useState } from "react";

interface UserFormProps {
  initialData?: any;
  onSave: (data: any) => void;
}

const UserForm: React.FC<UserFormProps> = ({ initialData = {}, onSave }) => {
  const [formData, setFormData] = useState({
    empName: initialData.name || "",
    jobName: initialData.job || "",
    userName: initialData.username || "",
    empPassword: initialData.password || "",
    email: initialData.email || "",
    empBarCode: initialData.barcode || "",
    cashier: initialData.casher || false,
    accountant: initialData.account || false,
    collector: initialData.collector || false,
    waiter: initialData.waiter || false,
    mandoub: initialData.mandoub || false,
    trukDriver: initialData.trukDriver || false,
    driver: initialData.driver || false,
    active: initialData.active || false,
    id: initialData.id || 0,
  });
React.useEffect(() => {
  onSave(formData);
}, [formData]);
  // 🔹 لتغيير القيم
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, type, value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const togglePassword = () => {
    const input = document.getElementById("empPassword") as HTMLInputElement;
    if (input) {
      input.type = input.type === "password" ? "text" : "password";
    }
  };

  // 🔹 حفظ البيانات
  const handleSave = () => {
    onSave(formData);
  };

  return (
    <>
      {/* 🔸 اسم الموظف */}
      <div className="row m-2">
        <div className="col-md-12">
          <label className="form-label fontstylecustom">اسم الموظف</label>
          <input
            type="text"
            name="empName"
            className="form-control"
            placeholder="ادخل اسم الموظف"
            value={formData.empName}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* 🔸 المسمى الوظيفي */}
      <div className="row m-2">
        <div className="col-md-12">
          <label className="form-label fontstylecustom">المسمى الوظيفي</label>
          <input
            type="text"
            name="jobName"
            className="form-control"
            placeholder="ادخل المسمى الوظيفي"
            value={formData.jobName}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* 🔸 اسم المستخدم */}
      <div className="row m-2">
        <div className="col-md-12">
          <label className="form-label fontstylecustom">اسم المستخدم</label>
          <input
            type="text"
            name="userName"
            className="form-control"
            placeholder="ادخل اسم المستخدم"
            value={formData.userName}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* 🔸 كلمة المرور */}
      <div className="row m-2">
        <div className="col-md-12">
          <label className="form-label fontstylecustom">كلمة المرور</label>
          <div className="input-group">
            <input
              type="password"
              id="empPassword"
              name="empPassword"
              className="form-control"
              placeholder="ادخل كلمة المرور"
              value={formData.empPassword}
              onChange={handleChange}
            />
            <button
              type="button"
              onClick={togglePassword}
              className="btn btn-sm btn-primary"
            >
              <i className="fas fa-eye"></i>
            </button>
          </div>
        </div>
      </div>

      {/* 🔸 البريد الإلكتروني */}
      <div className="row m-2">
        <div className="col-md-12">
          <label className="form-label fontstylecustom">البريد الإلكتروني</label>
          <input
            type="text"
            name="email"
            className="form-control"
            placeholder="example@domain.com"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* 🔸 كود الكارت */}
      <div className="row m-2">
        <div className="col-md-12">
          <label className="form-label fontstylecustom">كود الكارت</label>
          <div className="input-group">
            <input
              type="text"
              name="empBarCode"
              className="form-control"
              placeholder="ادخل كود الكارت"
              value={formData.empBarCode}
              onChange={handleChange}
            />
            <button type="button" className="btn btn-primary">
              <i className="fa fa-print"></i> طباعة
            </button>
          </div>
        </div>
      </div>

      {/* 🔸 المهام */}
      <div className="row m-2">
        <div className="col-md-12">
          <label className="form-label fontstylecustom">المهام</label>
          <div className="row border border-light rounded m-2 p-2">
            <div className="col-md-5">
              {[
                { key: "cashier", label: "كاشير" },
                { key: "accountant", label: "محاسب" },
                { key: "collector", label: "محصل" },
                { key: "waiter", label: "ويتر" },
              ].map(({ key, label }) => (
                <div className="form-check form-switch p-5 m-5" key={key}>
                  <label
                    className="form-check-label fontstylecustom"
                    htmlFor={key}
                  >
                    {label}
                  </label>
                  <input
                    className="form-check-input mt-10px"
                    type="checkbox"
                    id={key}
                    name={key}
                    checked={
                      formData[key as keyof typeof formData] as boolean
                    }
                    onChange={handleChange}
                  />
                </div>
              ))}
            </div>

            <div className="col-md-2"></div>

            <div className="col-md-5">
              {[
                { key: "mandoub", label: "مندوب" },
                { key: "trukDriver", label: "سائق شاحنة" },
                { key: "driver", label: "سائق" },
              ].map(({ key, label }) => (
                <div className="form-check form-switch p-5 m-5" key={key}>
                  <label
                    className="form-check-label fontstylecustom"
                    htmlFor={key}
                  >
                    {label}
                  </label>
                  <input
                    className="form-check-input mt-10px"
                    type="checkbox"
                    id={key}
                    name={key}
                    checked={
                      formData[key as keyof typeof formData] as boolean
                    }
                    onChange={handleChange}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 🔸 الحالة */}
      <div className="row m-2">
        <div className="col-md-12">
          <label className="form-label fontstylecustom">الحالة</label>
          <div className="row p-5">
            <div className="col-md-3">
              <div className="form-check form-switch p-5 m-5">
                <label
                  className="form-check-label fontstylecustom"
                  htmlFor="active"
                >
                  نشط
                </label>
                <input
                  className="form-check-input mt-10px"
                  type="checkbox"
                  id="active"
                  name="active"
                  checked={formData.active}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

  
    </>
  );
};

export default UserForm;
