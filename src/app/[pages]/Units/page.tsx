"use client";

import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchUnits } from "@/store/slices/UnitsSlice";
import DataTable, { TableColumn } from "react-data-table-component";
import ActionMenu from "@/components/ActionMenu";
import Toolbar from "@/components/Toolbar";
import { useRouter } from "next/navigation";

type UnitRow = {
  UnitCode: number;
  UnitName: string;
  WeightUnit: boolean;
  Result: string;
};

const UnitsTable: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { Units, loading, error } = useSelector(
    (state: RootState) => state.Units
  );

  useEffect(() => {
    if (!Units || (Array.isArray(Units) && Units.length === 0 && !loading)) {
      dispatch(fetchUnits());
    }
      if (!Units || Units.length === 0) {
    dispatch(fetchUnits());
  }
  }, [dispatch, Units, loading]);

  const handleEdit = (row: UnitRow) => {
    router.push(`/pages/Units/${row.UnitCode}`);
  };

  const handleDelete = (row: UnitRow) => {
    if (confirm(`🗑️ حذف المنطقة "${row.UnitCode}"؟`)) {
      alert("✅ تم الحذف بنجاح");
    }
  };

  const handleOpen = (row: UnitRow) => {
    alert(`📂 فتح: ${row.UnitCode}`);
  };

  const handleAction = () => router.push(`/pages/Units/add`);

  // ✅ تعريف الأعمدة
  const columns: TableColumn<UnitRow>[] = [
    {
      name: "الكود",
      selector: (row) => row.UnitCode,
      sortable: true,
      width: "90px",
    },
    {
      name: "اسم الحزمة",
      selector: (row) => row.UnitName,
      sortable: true,
      grow: 2,
    },
    {
      name: " وحدة وزن",
      cell: (row) => (
        <span
          className={`fw-bold p-1 rounded fs-8 ${
            row.WeightUnit ? "bg-primary text-white" : "bg-info text-white"
          }`}
        >
          {row.WeightUnit ? " وزن" : "  اخرى"}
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
        title="إدارة الوحدات"
        breadcrumbs={[
          { label: "الرئيسية", href: "/dashboard" },
          { label: "الوحدات" },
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
            data={Units}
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

export default UnitsTable;
