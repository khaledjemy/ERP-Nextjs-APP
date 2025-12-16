"use client";

import React, { useState, useEffect } from "react";
import TreeComponent, { TreeNode } from "@/components/TreeView";
import { useDispatch, useSelector } from "react-redux";
import { fetchTrees } from "@/store/slices/TreesSlice";
import { AppDispatch, RootState } from "@/store/store";

interface StoreFormProps {
  initialData?: any;
  Branches?: any[];
  onSave: (data: any) => void;
}

const StoreForm: React.FC<StoreFormProps> = ({
  initialData = {},
  Branches = [],
  onSave,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { Trees, loading, error } = useSelector(
    (state: RootState) => state.Trees
  );

  const [formData, setFormData] = useState({
    StoreCode: initialData.Id || "",
    StoreName: initialData.Name || "",
    BranchCode: initialData.BranchId || "",
    InventoryTreeAccount: initialData.StcAccountSerial || "",
    SalesCostTreeAccount: initialData.StcSalesCostNo || "",
    FatherCode: initialData.StcAccountSerial || "",
    StcSalesCost: initialData.StcSalesCost || "",
    StcAccountSerialName: initialData.StcAccountSerialName || "",
    StcSalesCostName: initialData.StcSalesCostName || "",
    

  });

  const [showInventoryTree, setShowInventoryTree] = useState(false);
  const [showSalesTree, setShowSalesTree] = useState(false);

  useEffect(() => {
    dispatch(fetchTrees());
  }, [dispatch]);

  useEffect(() => {
    onSave(formData);
  }, [formData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const inventoryTreeData: TreeNode[] = Trees || [];
  const salesTreeData: TreeNode[] = Trees || [];

  return (
    <>
      <div className="row m-2">
        <div className="col-md-4">
          <label className="form-label fontstylecustom">كود المخزن</label>
          <input type="text" name="StoreCode" className="form-control"
            value={formData.StoreCode} onChange={handleChange}  disabled />
        </div>

        <div className="col-md-4">
          <label className="form-label fontstylecustom">اسم المخزن</label>
          <input type="text" name="StoreName" className="form-control" value={formData.StoreName}
            onChange={handleChange} />
        </div>

        <div className="col-md-4">
          <label className="form-label fontstylecustom">الفرع</label>
          <select name="BranchCode" className="form-select" value={formData.BranchCode}
            onChange={handleChange} >
            <option value="">اختر الفرع</option>
            {Branches.map((Brn) => (
              <option key={Brn.Code} value={Brn.Code}>
                {Brn.Name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="row m-2 position-relative">
        <div className="col-md-12">
          <label className="form-label fontstylecustom">حساب المخزون</label>
          <div className="input-group">
            <input type="text" name="InventoryTreeAccount" className="form-control"
              value={formData.StcAccountSerialName} onChange={handleChange} />
            <button type="button"  className="btn btn-primary"
              onClick={() => setShowInventoryTree(!showInventoryTree)} >
              {showInventoryTree ? "إخفاء الشجرة" : "عرض الشجرة"}
            </button>
          </div>

          {showInventoryTree && (
            <div
              className="border p-2 mt-2 bg-light position-absolute"
              style={{ zIndex: 1000, width: "100%" }}
            >
              {loading ? (
                <div>جاري التحميل...</div>
              ) : error ? (
                <div className="text-danger">❌ {error}</div>
              ) : (
                <TreeComponent data={inventoryTreeData} onSelect={(node) =>{
                    setFormData((prev) => ({
                      ...prev, StcAccountSerialName: node.text,FatherCode:node.id}))
 
                    }
                    }
                    enableRename={false} enableAdd={false} enableDelete={false}
                    enableSearch={true}  enableIcons={true} height={400} />
              )}
              <input type="hidden"  name="FatherCode" value={formData.FatherCode} />
            </div>
          )}
        </div>
      </div>

      {/* شجرة تكلفة المبيعات */}
      <div className="row m-2 position-relative">
        <div className="col-md-12">
          <label className="form-label fontstylecustom">حساب تكلفة المبيعات</label>
          <div className="input-group">
            <input
              type="text"
              name="SalesCostTreeAccount"
              className="form-control"
              value={formData.StcSalesCostName}
              onChange={handleChange}
            />
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setShowSalesTree(!showSalesTree)}
            >
              {showSalesTree ? "إخفاء الشجرة" : "عرض الشجرة"}
            </button>
          </div>

          {showSalesTree && (
            <div
              className="border p-2 mt-2 bg-light position-absolute"
              style={{ zIndex: 1000, width: "100%" }}
            >
              {loading ? (
                <div>جاري التحميل...</div>
              ) : error ? (
                <div className="text-danger">❌ {error}</div>
              ) : (
                <TreeComponent  data={salesTreeData} onSelect={(node) =>{
                    setFormData((prev) => ({
                      ...prev,
                      StcSalesCostName: node.text,StcSalesCost:node.id
                    }))
 
                }} 
  enableRename={false}  enableAdd={false}  enableDelete={false}  enableSearch={true}
  enableIcons={true} height={400} childOnly={false} />
              )}
              <input type="hidden"  name="StcSalesCost" value={formData.StcSalesCost} />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default StoreForm;
