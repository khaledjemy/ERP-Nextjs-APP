"use client";

import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchAccounts } from "@/store/slices/AccountsSlice";
import DataTable, { TableColumn } from "react-data-table-component";
import ActionMenu from "@/components/ActionMenu";
import Toolbar from "@/components/Toolbar";
import { useRouter } from "next/navigation";
import Loader from "@/components/Loader";


const tabs = [
  { key: "Customers", label: "العملاء", icon: "bi bi-people" },          
  { key: "Suppliers", label: "الموردين", icon: "bi bi-truck" },           
  { key: "Expenses", label: "المصروفات", icon: "bi bi-cash-stack" },     
  { key: "Banks", label: "البنوك", icon: "bi bi-bank" },                  
  { key: "Safes", label: "الخزائن", icon: "bi bi-safe" },                 
  { key: "Others", label: "أخرى", icon: "bi bi-three-dots" }  
] as const;

type AccountRow = {
  Serial: number;
  AccountCode: number;
  AccountName: string;
  TaxNo: string;
  Acc_No: number;
  BranchId: number;
  BankAccNo: number;
  BankBranchName: string;
  AccRepresent: any;
  Notes: string;
  RowNo: string;
  FlatNo: string;
  BuildingNo: string;
  Street: string;
  AreaName: string;
  Dbt: string;
  Crdt: string;
  Tel: string;
  Father_Code: number;
  FatherAccNo: number;
  FatherAccName: string;
  DefaultCurrency: string;
  Result: string;
  Type: string;
};

const AccountsTabsPage: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { Accounts, loading, error, loadedTabs } = useSelector((state: RootState) => state.Accounts);
  const [activeTab, setActiveTab] = useState<typeof tabs[number]["key"]>("Customers");

  useEffect(() => {
    if (!loadedTabs[activeTab]) {
      dispatch(fetchAccounts(activeTab));
    }
  }, [activeTab, dispatch, loadedTabs]);

  const filteredAccounts = Accounts.filter((a) => a.Type === activeTab);

  const handleEdit = (row: AccountRow) => router.push(`/pages/Accounts/${activeTab}/${row.Serial}`);
  const handleDelete = (row: AccountRow) => {
    if (confirm(`🗑️ حذف الحساب "${row.AccountName}"؟`)) {
      alert("✅ تم الحذف بنجاح");
    }
  };
  const handleOpen = (row: AccountRow) => alert(`📂 فتح: ${row.AccountName}`);
  const handleAdd = () => router.push(`/pages/Accounts/${activeTab}/add`);

  const columns: TableColumn<AccountRow>[] = [
    { name: "الكود", selector: (row) => row.Serial, sortable: true, width: "90px" },
    { name: "اسم الحساب", selector: (row) => row.AccountName, sortable: true, grow: 2 },
    { name: "رقم القسم", selector: (row) => row.BranchId, sortable: true, width: "120px" },
    { name: "توصيل للمخزن", selector: (row) => row.Dbt, sortable: true, width: "150px" },
    { name: "توصيل للموزع", selector: (row) => row.Crdt, sortable: true, width: "150px" },
    { name: "الإجمالي", selector: (row) => row.Result, sortable: true, width: "130px" },
    { name: "الإجراءات",
      cell: (row) => (
        <ActionMenu
          row={row}
          onEdit={() => handleEdit(row)}
          onDelete={() => handleDelete(row)}
          onOpen={() => handleOpen(row)}
          canEdit canDelete  canOpen />
      ),
      width: "140px",
      ignoreRowClick: true,
    },
  ];

  return (
    <>
      <Toolbar title="إدارة الحسابات"
        breadcrumbs={[{ label: "الرئيسية", href: "/dashboard" }, { label: "الحسابات" }]}
        buttonType="add"  text={ String( tabs.find(t => t.key === activeTab)?.label) } onButtonClick={handleAdd} />

      <ul className="nav nav-tabs px-3 mt-3 mx-10">
        {tabs.map((tab) => (
          <li key={tab.key} className="nav-item">
            <button
              className={`nav-link ${activeTab === tab.key ? "active fw-bold" : ""}`}
              onClick={() => setActiveTab(tab.key)} >
              <i className={tab.icon + " mx-3 text-primary" }></i>
             <span className="text-muted fs-4">{tab.label}</span> 
            </button>
          </li>
        ))}
      </ul>

      {/* محتوى التبويب */}
      <div className="bg-white rounded-bottom py-3 px-3 mx-10">
        {loading && <div className="text-center p-3"><Loader /></div>}
        {error && <div className="alert alert-danger text-center">{error}</div>}

        {!loading && !error && (
          <DataTable columns={columns} data={filteredAccounts} pagination highlightOnHover responsive
            noDataComponent="لا توجد بيانات متاحة في هذا التبويب حالياً"
            customStyles={{
              rows: { style: { minHeight: "70px", borderBottom: "1px dashed #efefef" } },
              cells: { style: { paddingTop: "10px", paddingBottom: "10px" } },
              headCells: { style: { fontWeight: "bold", } }, }} />
        )}
      </div>
    </>
  );
};

export default AccountsTabsPage;
