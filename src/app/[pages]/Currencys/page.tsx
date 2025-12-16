"use client";

import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchCurrencys } from "@/store/slices/CurrencysSlice";
import DataTable, { TableColumn } from "react-data-table-component";
import ActionMenu from "@/components/ActionMenu";
import Toolbar from "@/components/Toolbar";
import { useRouter } from "next/navigation";

type CurrencyRow = {
  CurCode: number;
  CurName: string;
  CurChrc: string;
  CurRatio: number;
  Result: string;
};

const CurrencysTable: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { Currencys, loading, error } = useSelector(
    (state: RootState) => state.Currencys
  );

  useEffect(() => {
    if (!Currencys || (Array.isArray(Currencys) && Currencys.length === 0 && !loading)) {
      dispatch(fetchCurrencys());
    }
      if (!Currencys || Currencys.length === 0) {
    dispatch(fetchCurrencys());
  }
  }, [dispatch, Currencys, loading]);

  const handleEdit = (row: CurrencyRow) => {
    router.push(`/pages/Currencys/${row.CurCode}`);
  };

  const handleDelete = (row: CurrencyRow) => {
    if (confirm(`🗑️ حذف المنطقة "${row.CurName}"؟`)) {
      alert("✅ تم الحذف بنجاح");
    }
  };

  const handleOpen = (row: CurrencyRow) => {
    alert(`📂 فتح: ${row.CurCode}`);
  };

  const handleAction = () => router.push(`/pages/Currencys/add`);

  // ✅ تعريف الأعمدة
  const columns: TableColumn<CurrencyRow>[] = [
    {
      name: "الكود",
      selector: (row) => row.CurCode,
      sortable: true,
      width: "90px",
    },
    {
      name: "العملة ",
      selector: (row) => row.CurName,
      sortable: true,
      grow: 2,
      width: "180px",
    },
    {
      name: "اختصار العملة ",
      selector: (row) => row.CurChrc,
      sortable: true,
      width: "180px",
    },
    {
      name: "سعر التحويل",
      selector: (row) => row.CurRatio,
      sortable: true,
    },
    {
      name: "الإجراءات",
      cell: (row) => (
        <ActionMenu
          row={row}
          onEdit={() => handleEdit(row)}
          onDelete={() => handleDelete(row)}
          onOpen={() => handleOpen(row)}
          canEdit
          canDelete
          canOpen
        />
      ),
      ignoreRowClick: true,
      width: "140px",
    },
  ];

  return (
    <>
      <Toolbar
        title="إدارة العملات"
        breadcrumbs={[
          { label: "الرئيسية", href: "/dashboard" },
          { label: "العملات" },
        ]}
        buttonType="add"
        onButtonClick={handleAction}
      />

      <div className="bg-white rounded py-3  position-relative text-light mx-10">
        {loading && <div className="text-center p-3">⏳ جاري تحميل البيانات...</div>}
        {error && <div className="alert alert-danger text-center">{error}</div>}

        {!loading && !error && (
          <DataTable
            columns={columns}
            data={Currencys}
            pagination
            highlightOnHover
            responsive
            noDataComponent="لا توجد بيانات متاحة حالياً"
            customStyles={{
              rows: {
                style: {
                  minHeight: "80px",
                  borderBottom: "1px dashed #f0ededff !important",
                },
              },
              cells: {
                style: {
                  paddingTop: "15px",
                  paddingBottom: "15px",
                },
              },
              headCells: {
                style: {
                  borderBottom: "1px solid #faf8f8ff",
                  fontWeight: "bold",
                },
              },
            }}
          />
        )}
      </div>
    </>
  );
};

export default CurrencysTable;
