"use client";

import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchAreas } from "@/store/slices/AreasSlice";
import DataTable, { TableColumn } from "react-data-table-component";
import ActionMenu from "@/components/ActionMenu";
import Toolbar from "@/components/Toolbar";
import { useRouter } from "next/navigation";

type AreaRow = {
  AreaID: number;
  AreaName: string;
  SectionNo: number;
  DeliveryServiceToStore: number;
  DeliveryServiceToDistributor: number;
  DeliveryServiceTotal: number;
  Apply: boolean;
  Result: string;
};

const AreasTable: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { Areas, loading, error } = useSelector(
    (state: RootState) => state.Areas
  );

  useEffect(() => {
    if (!Areas || (Array.isArray(Areas) && Areas.length === 0 && !loading)) {
      dispatch(fetchAreas());
    }
      if (!Areas || Areas.length === 0) {
    dispatch(fetchAreas());
  }
  }, [dispatch, Areas, loading]);

  const handleEdit = (row: AreaRow) => {
    router.push(`/pages/Areas/${row.AreaID}`);
  };

  const handleDelete = (row: AreaRow) => {
    if (confirm(`🗑️ حذف المنطقة "${row.AreaName}"؟`)) {
      alert("✅ تم الحذف بنجاح");
    }
  };

  const handleOpen = (row: AreaRow) => {
    alert(`📂 فتح: ${row.AreaName}`);
  };

  const handleAction = () => router.push(`/pages/Areas/add`);

  // ✅ تعريف الأعمدة
  const columns: TableColumn<AreaRow>[] = [
    {
      name: "الكود",
      selector: (row) => row.AreaID,
      sortable: true,
      width: "90px",
    },
    {
      name: "اسم المنطقة",
      selector: (row) => row.AreaName,
      sortable: true,
      grow: 2,
    },
    {
      name: "رقم القسم",
      selector: (row) => row.SectionNo,
      sortable: true,
      width: "120px",
    },
    {
      name: "توصيل للمخزن",
      selector: (row) => row.DeliveryServiceToStore,
      sortable: true,
      width: "150px",
    },
    {
      name: "توصيل للموزع",
      selector: (row) => row.DeliveryServiceToDistributor,
      sortable: true,
      width: "150px",
    },
    {
      name: "الإجمالي",
      selector: (row) => row.DeliveryServiceTotal,
      sortable: true,
      width: "130px",
    },
    {
      name: "التفعيل",
      cell: (row) => (
        <span
          className={`fw-bold p-1 rounded ${
            row.Apply ? "bg-success text-white" : "bg-danger text-white"
          }`}
        >
          {row.Apply ? "مفعّل" : "غير مفعّل"}
        </span>
      ),
      sortable: true,
      width: "130px",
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
        title="إدارة المناطق"
        breadcrumbs={[
          { label: "الرئيسية", href: "/dashboard" },
          { label: "المناطق" },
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
            data={Areas}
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

export default AreasTable;
