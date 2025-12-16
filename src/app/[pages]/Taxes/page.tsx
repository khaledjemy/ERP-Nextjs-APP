"use client";

import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchTaxes } from "@/store/slices/TaxesSlice";
import DataTable, { TableColumn } from "react-data-table-component";
import ActionMenu from "@/components/ActionMenu";
import Toolbar from "@/components/Toolbar";
import { useRouter } from "next/navigation";

type TaxeRow = {
  TaxSerial: number;
  TaxType: string;
  Breif: string;
  BreifEn: string;
  ParentTaxType: string;
  IsTaxable: boolean;
  Active: boolean;
  Result: string;
};

const TaxesTable: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { Taxes, loading, error } = useSelector(
    (state: RootState) => state.Taxes
  );

  useEffect(() => {
    if (!Taxes || (Array.isArray(Taxes) && Taxes.length === 0 && !loading)) {
      dispatch(fetchTaxes());
    }
    if (!Taxes || Taxes.length === 0) {
        dispatch(fetchTaxes());
    }
  }, [dispatch, Taxes, loading]);

  const handleEdit = (row: TaxeRow) => {
    router.push(`/pages/Taxes/${row.TaxSerial}`);
  };

  const handleDelete = (row: TaxeRow) => {
    if (confirm(`🗑️ حذف المنطقة "${row.TaxType}"؟`)) {
      alert("✅ تم الحذف بنجاح");
    }
  };

  const handleOpen = (row: TaxeRow) => {
    alert(`📂 فتح: ${row.TaxSerial}`);
  };

  const handleAction = () => router.push(`/pages/Taxes/add`);

  // ✅ تعريف الأعمدة
  const columns: TableColumn<TaxeRow>[] = [
    {
      name: "الكود",
      selector: (row) => row.TaxSerial,
      sortable: true,
      width: "90px",
    },
    {
      name: "النوع ",
      selector: (row) => row.TaxType,
      sortable: true,
      grow: 2,
      width: "90px",
    },
    {
      name: "الاسم عربي ",
      selector: (row) => row.Breif,
      sortable: true,

    },
    {
      name: " الاسم بالانجليزية",
      selector: (row) => row.BreifEn,
      sortable: true,

    },
    {
      name: " ParentTaxType",
      selector: (row) => row.ParentTaxType,
      sortable: true,
      width: "130px",    },
    {
      name: "IsTaxable",
       cell: (row) => (
        <span
          className={`fw-bold p-1 rounded fs-8 ${
            row.IsTaxable===true ? "bg-success text-white" : "bg-danger text-white"
          }`}
        >
          {row.IsTaxable===true ? "نشط" : "غير نشط"}
        </span>
      ),
      sortable: true,
       width: "100px",
    },
    {
      name: "التفعيل",
      cell: (row) => (
        <span
          className={`fw-bold p-1 rounded fs-8 ${
            row.Active ? "bg-success text-white" : "bg-danger text-white"
          }`}
        >
          {row.Active ? "نشط" : "غير نشط"}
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
        title="إدارة الضرائب"
        breadcrumbs={[
          { label: "الرئيسية", href: "/dashboard" },
          { label: "الضرائب" },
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
            data={Taxes}
            pagination
            highlightOnHover
            responsive
            className="position-relative rounded "
            noDataComponent="لا توجد بيانات متاحة حاليًا"
            customStyles={{
              rows: {
                style: {
                  minHeight: "80px",
                  borderBottom: "1px dashed #f0ededff !important",
                  boxShadow: 'none',
                },
              },
              cells: {
                style: {
                paddingTop: '15px',
                paddingBottom: '15px',
                borderBottom: 'none !important', 
                },
              },
              headCells: {
                style: {
                borderBottom: '1px solid #faf8f8ff', 

                },
              },
            }}
          />
        )}
      </div>
    </>
  );
};

export default TaxesTable;
