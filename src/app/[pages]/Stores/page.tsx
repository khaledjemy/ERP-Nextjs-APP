"use client";

import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchStores } from "@/store/slices/StoresSlice";
import DataTable, { TableColumn } from "react-data-table-component";
import ActionMenu from "@/components/ActionMenu";
import Toolbar from "@/components/Toolbar";
import { useRouter } from "next/navigation";

type StoreRow = {
    Id: number, 
    Name: string, 
    BranchId: number, 
    StcAccountSerial: number, 
    StcSalesCost: number, 
    StcAccountSerialName: string, 
    StcSalesCostNo: number, 
    Result: string, 
};

const StoresTable: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { Stores, loading, error } = useSelector(
    (state: RootState) => state.Stores
  );

  useEffect(() => {
    if (!Stores || (Array.isArray(Stores) && Stores.length === 0 && !loading)) {
      dispatch(fetchStores());
    }
      if (!Stores || Stores.length === 0) {
    dispatch(fetchStores());
  }
  }, [dispatch, Stores, loading]);

  const handleEdit = (row: StoreRow) => {
    router.push(`/pages/Stores/${row.Id}`);
  };

  const handleDelete = (row: StoreRow) => {
    if (confirm(`🗑️ حذف المنطقة "${row.Name}"؟`)) {
      alert("✅ تم الحذف بنجاح");
    }
  };

  const handleOpen = (row: StoreRow) => {
    alert(`📂 فتح: ${row.Id}`);
  };

  const handleAction = () => router.push(`/pages/Stores/add`);

  const columns: TableColumn<StoreRow>[] = [
    {
      name: "الكود",
      selector: (row) => row.Id,
      sortable: true,
      width: "90px",
    },
    {
      name: "اسم المخزن",
      selector: (row) => row.Name,
      sortable: true,
      grow: 2,
    },
    {
      name: "رقم الفرع",
      selector: (row) => row.BranchId,
      sortable: true,
      width: "120px",
    },

    {
      name: " رقم الحساب",
      selector: (row) => row.StcSalesCost,
      sortable: true,
      width: "150px",
    },
    {
      name: " اسم الحساب",
      selector: (row) => row.StcAccountSerialName,
      sortable: true,
      width: "150px",
    },
    {
      name: "رقم الحساب",
      selector: (row) => row.StcSalesCostNo,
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
            data={Stores}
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
                  backgroundColor: "#f8f9fa",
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

export default StoresTable;
