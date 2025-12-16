"use client";

import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchSections } from "@/store/slices/SectionsSlice";
import DataTable, { TableColumn } from "react-data-table-component";
import ActionMenu from "@/components/ActionMenu";
import Loader from "@/components/Loader";
import Toolbar from "@/components/Toolbar";
import { useRouter } from "next/navigation";

type SectionRow = {
  SectionNo: number;
  SectionName: string;
  GovernorateNo: number | null;
  Result: string;
};


const UsersTable: React.FC = () => {
   const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const { Sections, loading, error } = useSelector(
    (state: RootState) => state.Sections
  );

  useEffect(() => {
      if (!Sections || (Array.isArray(Sections) && Sections.length === 0 && !loading)) {
    dispatch(fetchSections());
  }
      if (!Sections || Sections.length === 0) {
      dispatch(fetchSections());
    }
  }, [dispatch, Sections, loading]);

 const handleEdit = (Section: any) => {
  router.push(`/pages/Sections/${Section.SectionNo}`);
     // setSelectedUser(user);
   // setShowModal(true);
  // const newName = prompt("اكتب الاسم الجديد:", row.name);
  // if (newName && newName !== row.name) {
  //   const updatedUser = { ...row, name: newName };
  //   dispatch(updateUser(updatedUser))
  //     .unwrap()
  //     .then((result) => {
  //       alert("✅ تم التحديث بنجاح!");
  //     })
  //     .catch((err) => {
  //       alert("❌ حدث خطأ أثناء التحديث");
  //       console.error(err);
  //     });
  // }
};
  const handleDelete = (row: SectionRow) => {
    if (confirm(`🗑️ حذف ${row.SectionName}?`)) alert("✅ تم الحذف");
  };
  const handleOpen = (row: SectionRow) => alert(`📂 فتح: ${row.SectionName}`);
  const handleAction= () => router.push(`/pages/Sections/add`);
const columns: TableColumn<SectionRow>[] = [
  { 
    name: "الكود", 
    selector: (row) => row.SectionNo, 
    sortable: true, 
    width: "90px" 
  },
  { 
    name: "اسم القسم", 
    selector: (row) => row.SectionName, 
    sortable: true, 
    grow: 2 
  },
  { 
    name: "رقم المنطقة", 
    selector: (row) => row.GovernorateNo ?? "—", 
    sortable: true, 
    width: "150px" 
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
          title="إدارة الاحياء"
          breadcrumbs={[
            { label: "الرئيسية", href: "/dashboard" },
            { label: "الاحياء",  },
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
          data={Sections}
          pagination
          highlightOnHover
          responsive
          className="position-relative rounded"
          noDataComponent="لا توجد بيانات متاحة حاليًا"
          customStyles={{
            rows: {
              style: {
                minHeight: '80px',
                borderBottom: '1px dashed #f0ededff !important', 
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

export default UsersTable;
