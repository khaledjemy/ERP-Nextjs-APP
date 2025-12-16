"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrency, updateCurrency, clearSelectedCurrency ,AddCurrency} from "@/store/slices/CurrencysSlice";
import { AppDispatch, RootState } from "@/store/store";
import CurrencyForm from "@/components/CurrencyForm";
import Toolbar from "@/components/Toolbar";
import Loader from "@/components/Loader";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function UserFormPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [formstate, setFormstate] = useState({});
  const { id } = useParams();
  const router = useRouter();
  
  const dispatch = useDispatch<AppDispatch>();


  const { selectedCurrency: Currency, loading, error } = useSelector(
    (state: RootState) => state.Currencys
  );

  const newCurrencyTemplate = {
    id: 0,
    name: "",
    username: "",
    email: "",
    job: "غير محدد",
    active: false,
    logged: false,
    barcode: "",
    pinCode: 0,
    password: "",
    cashier: false,
    accountant: false,
    collector: false,
    waiter: false,
    mandoub: false,
    driver: false,
    trukDriver: false,
  };

  useEffect(() => {
    if (!id) return;
    dispatch(clearSelectedCurrency());
    if (id === "add") {
      setFormstate({});
      dispatch({
        type: "Currencys/fetchCurrency/fulfilled",
        payload: newCurrencyTemplate,
      });
    } else {
      dispatch(fetchCurrency(Number(id)));
    //  console.log(Currency);
     // console.log(id);
    }
  }, [id, dispatch]);

  if (loading) return <Loader  />;
  if (error) return <div className="text-danger">❌ {error}</div>;
  if (!Currency) return <Loader/>;

 async function  handleAction() {
    if(id === "add"){
 const   CurrencyID=  await dispatch(AddCurrency(formstate)) || {};
 if(CurrencyID.payload.res=="Inserted"){
      router.push("/pages/Currencys/" + CurrencyID.payload.id + "");
      toast.success("تم الحفظ بنجاح");
 }

    }else{
      const CurrencyID=  await dispatch(updateCurrency(formstate)) || {};
       if(CurrencyID.payload.res==="Updated"){
       toast.success("تم الحفظ بنجاح");
       }
    }
   
  }

  return (
    <>
      <div
        className="content fs-6 d-flex flex-column flex-column-fluid"
        id="kt_content" >
        <Toolbar title="إدارة لعملات"
          breadcrumbs={[
            { label: "الرئيسية", href: "/dashboard" },
            { label: "العمله", href: "/pages/Currencys" },
            { label: id === "add" ? "إضافة عمله جديدة" : "تعديل العمله",},
          ]}
          buttonType="save" onButtonClick={handleAction}/>

        <div className="post fs-6 d-flex flex-column-fluid mt-5 p-3">
          <div className="row m-5 w-100">
            <div className="fv-row ">
              <div className="d-flex flex-column flex-row-fluid gap-7 gap-lg-10">
                <ul className="nav nav-custom nav-tabs nav-line-tabs nav-line-tabs-2x border-0 fontstylecustom fw-semibold mb-n2"
                  role="tablist">
                  <li className="nav-item mx-3" role="presentation">
                    <button className={`nav-link text-active-primary pb-4 ${
                        activeTab === "general" ? "active" : "" }`} onClick={() => setActiveTab("general")}
                      type="button" role="tab" >
                      بيانات المنطقة
                    </button>
                  </li>
                  <li className="nav-item mx-3" role="presentation">
                    <button className={`nav-link text-active-primary pb-4 ${
                        activeTab === "advanced" ? "active" : ""  }`}
                      onClick={() => setActiveTab("advanced")}  type="button"
                      role="tab" >
                      إعدادات متقدمة
                    </button>
                  </li>
                </ul>

                <div className="tab-content mt-2 bg-white rounded ">
                  {activeTab === "general" && (
                    <div className="tab-pane fade active show" role="tabpanel">
                      <div className="d-flex flex-column gap-7 gap-lg-10">
                        <div className="card card-flush py-4">
                          <div className="card-header">
                            <h1>البيانات الأساسية</h1>
                          </div>
                          <div className="card-body pt-0">
                            <CurrencyForm
                              initialData={{...Currency,id:id}}   onSave={(data) => setFormstate({ ...Currency, ...data })}  />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "advanced" && (
                    <div className="tab-pane fade active show" role="tabpanel">
                      <div className="d-flex flex-column gap-7 gap-lg-10">
                        إعدادات إضافية قادمة لاحقاً...
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
