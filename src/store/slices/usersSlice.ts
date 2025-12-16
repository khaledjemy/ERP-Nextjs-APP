import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

function safeParseJSON(data: any) {
  try {
    if (!data || typeof data.data !== "string" || data.data.trim() === "") return [];
    return JSON.parse(data.data);
  } catch (e) {
    console.warn("⚠️ خطأ أثناء تحليل JSON:", e);
    return [];
  }
}

export const fetchUsers = createAsyncThunk("users/fetchUsers", async () => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Users",
      action: "list",
      payload: {},
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  return parsed.map((u: any) => ({
    id: u.EmpCode,
    name: u.EmpName,
    username: u.UserName,
    email: u.Email || "—",
    job: u.JobName || "—",
    active: u.Active,
    barcode: u.EmpBarCode,
    pinCode: u.EmpPinCode,
    role: u.JobName || "غير محدد",
    logged: u.Logged,
  }));
});

export const FetchMandoubs  = createAsyncThunk("users/mandoubs", async () => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Users",
      action: "mandoubs",
      payload: {},
    }),
  });
  

  const data = await response.json();
  const parsed = safeParseJSON(data);

  return parsed.map((u: any) => ({
    id: u.EmpCode,
    name: u.EmpName,
    username: u.UserName,
    email: u.Email || "—",
    job: u.JobName || "—",
    active: u.Active,
    barcode: u.EmpBarCode,
    pinCode: u.EmpPinCode,
    role: u.JobName || "غير محدد",
    logged: u.Logged,
  }));
});


// ✅ جلب مستخدم واحد
export const fetchUser = createAsyncThunk("users/fetchUser", async (empcode: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Users",
      action: "user",
      payload: { empcode },
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);
  const u = parsed[0];

  if (!u) {
    throw new Error("لم يتم العثور على المستخدم");
  }

  return {
    id: u.EmpCode ?? 0,
    name: u.EmpName?.trim() || "—",
    username: u.UserName?.trim() || "—",
    email: u.Email?.trim() || "—",
    job: u.JobName?.trim() || "غير محدد",
    barcode: u.EmpBarCode?.trim() || "—",
    password: u.EmpPassword || "",
    pinCode: u.EmpPinCode ?? 0,
    active: !!u.Active,
    logged: !!u.Logged,
    casher: !!u.Casher,
    account: !!u.Account,
    driver: !!u.Driver,
    mandoub: !!u.Mandoub,
    collector: !!u.Collector,
    waiter: !!u.Waiter,
    trukDriver: !!u.TrukDriver,
    fixEmpStore: u.FixEmpStore ?? 0,
    result: u.Result?.trim() || "",
  };
});

// ✏️ تحديث مستخدم
export const updateUser = createAsyncThunk("users/updateUser", async (userData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Users",
      action: "update",
      payload: userData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Updated") {
    return { ...userData, id: parsed[0].EmpCode,res:parsed[0]?.Result };
  } else {
    throw new Error("فشل تحديث المستخدم في السيرفر");
  }
});

export const AddUser = createAsyncThunk("users/AddUser", async (userData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Users",
      action: "Add",
      payload: userData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Inserted") {
    return { ...userData, id: parsed[0].EmpCode,res:parsed[0]?.Result  };
  } else {
    throw new Error("فشل اضافة المستخدم في السيرفر");
  }
});

// 🗑 حذف مستخدم
export const deleteUser = createAsyncThunk("users/deleteUser", async (id: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Users",
      action: "delete",
      payload: { id },
    }),
  });
  await response.json();
  return id;
});

interface UsersState {
  users: any[];
  mandoubs: any[],
  selectedUser: any | null;
  loading: boolean;
  error: string | null;
}

const initialState: UsersState = {
  users: [],
  mandoubs: [],
  selectedUser: null,
  loading: false,
  error: null,
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    clearSelectedUser: (state) => {
      state.selectedUser = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🟢 جلب جميع المستخدمين
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
         // MANDOUBS LIST
      .addCase(FetchMandoubs.pending, (state) => {
        state.loading = true;
      })
      .addCase(FetchMandoubs.fulfilled, (state, action) => {
        state.loading = false;
        state.mandoubs = action.payload;
      })
      .addCase(FetchMandoubs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "خطأ تحميل المندوبين";
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.selectedUser = action.payload;
      })
      .addCase(AddUser.fulfilled, (state, action) => {
        state.users.push(action.payload); 
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        const updatedUser = action.payload;
        const index = state.users.findIndex((u) => u.id === updatedUser.id);
        if (index !== -1) {
          state.users[index] = { ...state.users[index], ...updatedUser };
        }
      })

      // 🗑 حذف مستخدم
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter((u) => u.id !== action.payload);
      });
  },
});

export const { clearSelectedUser } = usersSlice.actions;
export default usersSlice.reducer;
