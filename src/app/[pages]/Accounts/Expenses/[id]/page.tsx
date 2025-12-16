"use client";

import React, { lazy, use, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { fetchAccount,clearSelectedAccount,updateAccount,AddAccount} from "@/store/slices/AccountsSlice";
import { AppDispatch, RootState } from "@/store/store";
import ExpensesForm from "@/components/ExpensesForm";
// import ContactForm from "@/components/ContactForm";
import Toolbar from "@/components/Toolbar";
import Loader from "@/components/Loader";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function ClintAcounts  ()  {

 const [activeTab, setActiveTab]=useState("general");
  const [formstate, setFormstate] = useState({});
  const { id } = useParams();
  const router = useRouter();
  
  const dispatch = useDispatch<AppDispatch>();


  const { selectedAccount: Account, loadingAccount, error } = useSelector(
    (state: RootState) => state.Accounts
  );



  const newAccountTemplate = {  };

useEffect(() => {
  if (!id) return;

  dispatch(clearSelectedAccount());

  if (id === "add") {
    dispatch({
      type: "Accounts/fetchAccount/fulfilled",
      payload: newAccountTemplate,
    });
  } else {
    dispatch(fetchAccount(Number(id)));
    
  }
}, [id]);

useEffect(() => {
  if (id == "add" && activeTab === "advanced") {

      toast.error("❌ لا يمكن إضافة بيانات الاتصالات قبل إدخال البيانات الأساسية");
    setActiveTab("general");
  
  }
}, [activeTab]);

if (loadingAccount) return <Loader />;
if (error) return <div className="text-danger">❌ {error}</div>;
if (!Account) return <Loader />;

//console.log("formstate",Account);

 async function  handleAction() {
    if(id === "add"){
 const   AccountID=  await dispatch(AddAccount(formstate)) || {};
 if(AccountID.payload.Result=="Inserted"){
      router.push("/pages/Accounts/Suppliers/" + AccountID.payload.id + "");
      toast.success("تم الحفظ بنجاح");
 }

    }else{
     const AccountID=  await dispatch(updateAccount(formstate)) || {};
     //console.log("AccountID",formstate);
       if(AccountID.payload.Result==="Updated"){
       toast.success("تم الحفظ بنجاح");
       }
    }
   
  }

  return (
    <>
          <div
        className="content fs-6 d-flex flex-column flex-column-fluid"
        id="kt_content" >
        <Toolbar title="إدارة الموردون"
          breadcrumbs={[
            { label: "الرئيسية", href: "/dashboard" },
            { label: "الحسابات", href: "/pages/Accounts" },
            { label: "الموردين", href: "/pages/Accounts/Suppliers" },
            { label: id === "add" ? "إضافة مورد جديد" : "تعديل العميل", },
          ]}
          buttonType="save" onButtonClick={handleAction}  />
        </div>
      <div className="post fs-6 d-flex flex-column-fluid mt-5 p-3">
          <div className="row m-5 w-100">
            <div className="fv-row ">
              <div className="d-flex flex-column flex-row-fluid gap-7 gap-lg-10">
                <ul
                  className="nav nav-custom nav-tabs nav-line-tabs nav-line-tabs-2x border-0 fontstylecustom fw-semibold mb-n2"
                  role="tablist">
                  <li className="nav-item mx-3" role="presentation">
                    <button className={`nav-link text-active-primary pb-4 `} onClick={() => setActiveTab("general")} type="button" role="tab" >
                      بيانات العميل
                    </button>
                  </li>
                  <li className="nav-item mx-3" role="presentation">
                    <button className={`nav-link text-active-primary pb-4 ${
                        activeTab === "advanced" ? "active" : ""  }`}
                       onClick={() => setActiveTab("advanced")}  type="button"
                      role="tab" >
                        بيانات الاتصال
                     </button>
                  </li>
                </ul>

                <div className="tab-content mt-2  rounded ">
                    <div className={`tab-pane fade ${ (activeTab === "general")?`active show`:""}`} role="tabpanel">
                      <div className="d-flex flex-column gap-7 gap-lg-10">
                        <div className="card card-flush p-0 m-0">
                          <div className="card-header">
                            <h2>البيانات الأساسية</h2>
                          </div>
                          <div className="card-body p-0 m-0">
                            <ExpensesForm
                                initialData={{...Account,id:id}}   onSave={(data) => setFormstate({ ...Account, ...data })}  />
                          </div>
                        </div>
                      </div>
                    </div>
                  
                    <div className={`tab-pane fade ${(activeTab === "advanced")?"active show":""}`} role="tabpanel">
                      <div className="d-flex flex-column gap-7 bg-transparent gap-lg-10">
                        <div className="card card-flush bg-transparent p-0 m-0">
                          <div className="card-body p-0 m-0 ">
                            {/* <ContactForm  Id={Number(id)}  onSave={(data) => setFormstate({ ...Account, ...data })} /> */}
                        </div>
                      </div>
                      </div>
                    </div>
                 
                </div>
              </div>
            </div>
          </div>
        </div>
        </>
      
  )
}
