"use client";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { fetchCurrencys } from "@/store/slices/CurrencysSlice";
import { FetchMandoubs } from "@/store/slices/usersSlice";
import TreeComponent, { TreeNode } from "@/components/TreeView";
import { fetchTrees } from "@/store/slices/TreesSlice";


type CurrencyRow = {
  CurCode: number;
  CurName: string;
  CurChrc: string;
  CurRatio: number;
  Result: string;
};

interface CustomerGeneralFormProps {
  initialData?: any;
  mandoubs?: any[];
  currency?: any[];
  L?: any;
  onSave?: (data: any) => void;
}

const CustomerForm: React.FC<CustomerGeneralFormProps> = ({
  initialData = {},
  currency = [],
  L = {},
  onSave,
}) => {
      const dispatch = useDispatch<AppDispatch>();
  const { Currencys, loading, error } = useSelector(
    (state: RootState) => state.Currencys
  );
const {  mandoubs, loading: mandoubsLoading } = useSelector((s: RootState) => s.users);
const { Trees} = useSelector((s: RootState) => s.Trees);

    useEffect(() => {
        if (!Currencys || (Array.isArray(Currencys) && Currencys.length === 0 && !loading)) {
            dispatch(fetchCurrencys());
        }
        if (!mandoubs || (Array.isArray(mandoubs) && mandoubs.length === 0 && !mandoubsLoading)) {
            dispatch(FetchMandoubs());
        }
         if (!Trees || (Array.isArray(Trees) && Trees.length === 0 )) {
            dispatch(fetchTrees());
        }

    }, [dispatch, Currencys, loading,mandoubs,Trees]);
    //  console.log(mandoubs);

  const [showTree, setShowTree] = useState(false);
  const [formData, setFormData] = useState({    
    Serial: initialData.Serial || 0,
    CustomerCode: initialData.AccountCode || "",
    TreeCode: initialData.Acc_No || "",
    FatherCode: initialData.FatherAccNo || "",
    FatherCodeSerial: initialData.FatherAccNo || "",
    StcAccountSerialName: initialData.StcAccountSerialName || "",
    Type:  1,
    AccountName: initialData.AccountName || "",
    SalesTax: initialData.TaxNo || "",
    CreditLimit: initialData.CrdtLimits || 0,
    RepresentativeCode: initialData.RpresentCode || 0,
    PrintBalance: initialData.UsePrintBalance || false,
    CustomerPoints: initialData.UseClientPoints || false,
    CurChrc: initialData.DefaultCurrency || "",
    BankAccNo: initialData.BankAccNo || "", 
    BankBranchName: initialData.BankBranchName || "",
    Notes: initialData.Notes || "",
  });

  useEffect(() => {
    onSave?.(formData);
  }, [formData]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const quickAdd = (type: string, field: string, value: string) => {
    console.log(`Quick Add: ${type}, ${field}, ${value}`);
  };

  const reloadList = (type: string, field: string, value: string) => {
    console.log(`Reload List: ${type}, ${field}, ${value}`);
  };
    //  console.log(formData);

  return (
      <div className="card-body pt-5">
        {/* كود العميل */}
        <div className="row m-2 pt-4">
          <div className="col-md-4">
            <label className="form-label fontstylecustom">{L.CustomerCode || "كود العميل"}</label>
            <input type="text" name="CustomerCode" className="form-control" value={formData.CustomerCode} disabled  />
          </div>

          <div className="col-md-4">
            <label className="form-label fontstylecustom">{L.TreeCode || "كود الشجرة"}</label>
            <input type="text" name="TreeCode" className="form-control" value={formData.TreeCode} disabled />
          </div>

          <div className="col-md-4">
            <label className="form-label fontstylecustom">{L.FatherCode || "الكود الأب"}</label>
            <div className="input-group">
              <input type="text" name="FatherCode" className="form-control" value={formData.FatherCode}
                onChange={handleChange}  />
              <button type="button" className="btn btn-primary" onClick={() => setShowTree(!showTree)} >
                {L.ShowTree || "عرض الشجرة"}
              </button>
            </div>
          </div>
        </div>

        {showTree && (
          <div className="row m-2 ">
              <div className="col-md-12">
                <div  className="card border-0" >
                  <div className="card-body ">
                  <div className="row border p-2 w-100 mt-2 bg-light position-absolute">
                  <TreeComponent data={Trees} onSelect={(node) =>{
                    setFormData((prev) => ({
                      ...prev, FatherCode: node.text,FatherCodeSerial:node.id}))
                    //  console.log(node);
                    }
                    }
                    enableRename={false} enableAdd={false} enableDelete={false}
                    enableSearch={true}  enableIcons={true} height={400} childOnly={false} rootOnly={true} />  
                  <input type="hidden"  name="FatherCodeSerial" value={formData.FatherCodeSerial} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* باقي الحقول */}
        <div className="row m-2 pt-4">
          <div className="col-md-12">
            <label className="form-label required fontstylecustom">
              {L.CustomerName || "اسم العميل"}
            </label>
            <input type="text" name="AccountName" className="form-control" value={formData.AccountName} onChange={handleChange} />
          </div>
        </div>

        <div className="row m-2 pt-4">
          <label className="form-label fontstylecustom">{L.SalesTax || "الرقم الضريبي"}</label>
          <div className="col-md-12">
            <input type="text" name="SalesTax" className="form-control" value={formData.SalesTax} onChange={handleChange} />
          </div>
        </div>

        <div className="row m-2 pt-4">
          <label className="form-label required fontstylecustom">{L.CreditLimit || "حد الائتمان"}</label>
          <div className="col-md-12">
            <input type="number" name="CreditLimit"
              className="form-control" value={formData.CreditLimit}  onChange={handleChange} />
          </div>
        </div>

        <div className="row m-2 pt-4">
          <label className="form-label required fontstylecustom">{L.Representative || "المندوب"}</label>
          <div className="col-md-12">
              <select  name="RepresentativeCode" className="form-select" value={formData.RepresentativeCode}
                onChange={handleChange} >
                <option value="0">{L.without || "بدون"}</option>
                {mandoubs.map((rep) => (
                  <option key={rep.id} value={rep.id} >
                    {rep.job}
                  </option>
                ))}
              </select>
          </div>
        </div>

        <div className="row m-2 pt-5">
          <div className="col-md-6">
            <label className="form-label fontstylecustom">{L.PrintBalance || "طباعة الرصيد"}</label>
            <input type="checkbox" name="PrintBalance" checked={formData.PrintBalance} onChange={handleChange}
              className="form-check-input ms-2" />
          </div>
          <div className="col-md-6">
            <label className="form-label fontstylecustom">{L.CustomerPoints || "نقاط العميل"}</label>
            <input type="checkbox" name="CustomerPoints" checked={formData.CustomerPoints} onChange={handleChange}
              className="form-check-input ms-2" />
          </div>
        </div>

        <div className="row m-2 pt-4">
          <label className="form-label fontstylecustom">{L.currency || "العملة"}</label>
          <select name="CurChrc" className="form-select" value={formData.CurChrc} onChange={handleChange}>
            {Currencys.map((curr) => (
              <option key={curr.CurCode} value={curr.CurCode}>
                {curr.CurName} - ({curr.CurChrc})
              </option>
            ))}
          </select>
        </div>

        <div className="row m-2 pt-4">
          <label className="form-label fontstylecustom">{L.Notes || "الملاحظات"}</label>
          <textarea name="Notes" className="form-control" value={formData.Notes} onChange={handleChange} />
        </div>
      </div>

  );
};

export default CustomerForm;
