"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/store/store";
import { fetchStore, updateStore, clearSelectedStore, AddStore } from "@/store/slices/StoresSlice";
import { fetchSections } from "@/store/slices/SectionsSlice";
import Toolbar from "@/components/Toolbar";
import Loader from "@/components/Loader";
import { toast } from "react-toastify";
import StoreForm from "@/components/StoreForm";

export default function StorePage() {
  const [activeTab, setActiveTab] = useState("general");
  const [formstate, setFormstate] = useState({});
  const [Branches, setBranches] = useState<any[]>([]); 

  const { id } = useParams();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();



  const { selectedStore: Store, loading, error } = useSelector((state: RootState) => state.Stores);


  const newStoreTemplate = {
    id: 0,
    StoreCode: "",
    StoreName: "",
    BranchCode: "",
    InventoryTreeAccount: "",
    SalesCostTreeAccount: "",
  };
useEffect(() => {
    const getBranches = async () => {
      try {
        const response = await fetch("/api/route", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            controller: "Branches",
            action: "list",
            payload: {},
          }),
        });

        const data = await response.json();
        if (Array.isArray(data)) {
            const formatted = data.map((item: any[]) => ({
        Name: item[0],
        Code: item[1],
      }));
          setBranches(formatted);

        } else {
          console.warn("⚠️ لم يتم العثور على بيانات صحيحة للفروع");
        }
      } catch (error) {
        console.error("❌ خطأ أثناء تحميل الفروع:", error);
      }
    };

    getBranches();
  }, []); 
  useEffect(() => {
    
    dispatch(fetchSections());
    if (!id) return;
    dispatch(clearSelectedStore());

    if (id === "add") {
      dispatch({
        type: "Stores/fetchStore/fulfilled",
        payload: newStoreTemplate,
      });
    } else {
      dispatch(fetchStore(Number(id)));
    }
  }, [id, dispatch]);

  if (loading) return <Loader />;
  if (error) return <div className="text-danger">❌ {error}</div>;
  if (!Store) return <Loader />;

  async function handleAction() {
    if (id === "add") {
      const StoreID = await dispatch(AddStore(formstate)) || {};
      if (StoreID.payload.res === "Inserted") {
        router.push("/pages/Stores/" + StoreID.payload.id);
        toast.success("تم الحفظ بنجاح");
      }
    } else {
      const StoreID = await dispatch(updateStore(formstate)) || {};
      if (StoreID.payload.res === "Updated") {
        toast.success("تم الحفظ بنجاح");
      }
    }
  }

  return (
    <div className="content fs-6 d-flex flex-column flex-column-fluid" id="kt_content">
      <Toolbar
        title="إدارة المخازن"
        breadcrumbs={[
          { label: "الرئيسية", href: "/dashboard" },
          { label: "المخازن", href: "/pages/Stores" },
          { label: id === "add" ? "إضافة مخزن جديد" : "تعديل المخزن" },
        ]}
        buttonType="save"
        onButtonClick={handleAction}
      />

      <div className="post fs-6 d-flex flex-column-fluid mt-5 p-3">
        <div className="row m-5 w-100">
          <div className="d-flex flex-column flex-row-fluid gap-7 gap-lg-10">
            {/* الألسنة */}
            <ul className="nav nav-custom nav-tabs nav-line-tabs nav-line-tabs-2x border-0 fontstylecustom fw-semibold mb-n2" role="tablist">
              <li className="nav-item mx-3" role="presentation">
                <button
                  className={`nav-link text-active-primary pb-4 ${activeTab === "general" ? "active" : ""}`}
                  onClick={() => setActiveTab("general")}
                  type="button"
                >
                  بيانات المخزن
                </button>
              </li>
              <li className="nav-item mx-3" role="presentation">
                <button
                  className={`nav-link text-active-primary pb-4 ${activeTab === "tree" ? "active" : ""}`}
                  onClick={() => setActiveTab("tree")}
                  type="button"
                >
                  شجرة الحسابات
                </button>
              </li>
            </ul>

            <div className="tab-content mt-2 bg-white rounded">
              {activeTab === "general" && (
                <div className="tab-pane fade active show" role="tabpanel">
                  <div className="card card-flush py-4">
                    <div className="card-header">
                      <h1>البيانات الأساسية</h1>
                    </div>
                    <div className="card-body pt-0">
                      <StoreForm
                        initialData={{ ...Store, id: id }}
                        Branches={Branches || []}
                        onSave={(data) => setFormstate({ ...Store, ...data })}
                      />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "tree" && (
                <div className="tab-pane fade active show" role="tabpanel">
                  <div className="card card-flush py-4">
                    <div className="card-header">
                      <h1>شجرة الحسابات</h1>
                    </div>
                    <div className="card-body">
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
