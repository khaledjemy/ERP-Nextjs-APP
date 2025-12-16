"use client";

import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "@/store/store";
import { fetchUsers } from "@/store/slices/usersSlice";
import DataTable, { TableColumn } from "react-data-table-component";
import ActionMenu from "@/components/ActionMenu";
import Loader from "@/components/Loader";
import Toolbar from "@/components/Toolbar";
import { useRouter } from "next/navigation";

type UserRow = {
  id: number;
  name: string;
  email: string;
  role: string;
  username: string;
  job: string;
  active: boolean;
  logged: boolean;
};

const UsersTable: React.FC = () => {
   const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const { users, loading, error } = useSelector(
    (state: RootState) => state.users
  );

  useEffect(() => {
      if (!users || (Array.isArray(users) && users.length === 0 && !loading)) {
    dispatch(fetchUsers());
  }
      if (!users || users.length === 0) {
      dispatch(fetchUsers());
    } 
  }, [dispatch, users, loading]);

 const handleEdit = (user: any) => {
  router.push(`/pages/Users/${user.id}`);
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
  const handleDelete = (row: UserRow) => {
    if (confirm(`🗑️ حذف ${row.name}?`)) alert("✅ تم الحذف");
  };
  const handleOpen = (row: UserRow) => alert(`📂 فتح: ${row.name}`);
  const handleAction= () => router.push(`/pages/Users/add`);
const columns: TableColumn<UserRow>[] = [
  { name: "كود", selector: (row) => row.id, sortable: true, width: "80px" },
  { name: "الاسم", selector: (row) => row.name, sortable: true, grow: 2 },
  { name: "اسم المستخدم", selector: (row) => row.username, grow: 2 },
  { name: "البريد الإلكتروني", selector: (row) => row.email, grow: 3 },
  { name: "الوظيفة", selector: (row) => row.job, grow: 2 },
  {
  name: "الحالة",
  cell: (row) => (
    <span className={row.active ? "bg-success rounded p-2  fw-bold" : "bg-danger rounded p-2 fw-bold"}>
      {row.active ? " نشط" : " غير نشط"}
    </span>
  ),
  grow: 1,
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
          title="إدارة المستخدمين"
          breadcrumbs={[
            { label: "الرئيسية", href: "/dashboard" },
            { label: "المستخدمين",  },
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
          data={users}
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
