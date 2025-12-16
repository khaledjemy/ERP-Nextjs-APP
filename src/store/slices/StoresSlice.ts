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

export const fetchStores = createAsyncThunk("Stores/fetchStores", async () => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Stores",
      action: "list",
      payload: {},
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  return parsed.map((s: any) => ({
    Id: s.StoreCode, 
    Name: s.StoreName, 
    BranchId: s.BranchId, 
    StcAccountSerial: s.StcAccountSerial, 
    StcSalesCost: s.StcSalesCost, 
    StcAccountSerialName: s.StcAccountSerialName, 
    StcSalesCostNo: s.StcSalesCostNo, 
    Result: s.Result ?? "", 
  }));
});

export const fetchStore = createAsyncThunk("Stores/fetchStore", async (Id: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Stores",
      action: "Storeid",
      payload: { id:Id },
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);
  const u = parsed[0];

  if (!u) {
    throw new Error("لم يتم العثور على المستخدم");
  }

  return {
    Id: u.StoreCode, 
    Name: u.StoreName, 
    BranchId: u.BranchId, 
    StcAccountSerial: u.StcAccountSerial, 
    StcSalesCost: u.StcSalesCost, 
    StcAccountSerialName: u.StcAccountSerialName, 
    StcSalesCostNo: u.StcSalesCostNo, 
    StcSalesCostName: u.StcSalesCostName,
    Result: u.Result ?? "", 
  };
});

// ✏️ تحديث مستخدم
export const updateStore = createAsyncThunk("Stores/updateStore", async (StoreData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Stores",
      action: "update",
      payload: StoreData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Updated") {
    return { ...StoreData, id: parsed[0].StoreID,res:parsed[0]?.Result };
  } else {
    throw new Error("فشل تحديث المستخدم في السيرفر");
  }
});

export const AddStore = createAsyncThunk("Stores/AddStore", async (StoreData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Stores",
      action: "Add",
      payload: StoreData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Inserted") {
    return { ...StoreData, id: parsed[0].StoreCode,res:parsed[0]?.Result  };
  } else {
    throw new Error("فشل اضافة المستخدم في السيرفر");
  }
});

// 🗑 حذف مستخدم
export const deleteStore = createAsyncThunk("Stores/deleteStore", async (id: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Stores",
      action: "delete",
      payload: { id },
    }),
  });
  await response.json();
  return id;
});

interface StoresState {
  Stores: any[];
  selectedStore: any | null;
  loading: boolean;
  error: string | null;
}

const initialState: StoresState = {
  Stores: [],
  selectedStore: null,
  loading: false,
  error: null,
};

const StoresSlice = createSlice({
  name: "Stores",
  initialState,
  reducers: {
    clearSelectedStore: (state) => {
      state.selectedStore = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🟢 جلب جميع المستخدمين
      .addCase(fetchStores.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStores.fulfilled, (state, action) => {
        state.loading = false;
        state.Stores = action.payload;
      })
      .addCase(fetchStores.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "حدث خطأ في تحميل البيانات";
      })
      .addCase(fetchStore.fulfilled, (state, action) => {
        state.selectedStore = action.payload;
      })
      .addCase(AddStore.fulfilled, (state, action) => {
        state.Stores.push(action.payload); 
      })
      .addCase(updateStore.fulfilled, (state, action) => {
        const updatedStore = action.payload;
        const index = state.Stores.findIndex((u) => u.Id === updatedStore.Id);
        if (index !== -1) {
          state.Stores[index] = { ...state.Stores[index], ...updatedStore };
        }
      })

      // 🗑 حذف مستخدم
      .addCase(deleteStore.fulfilled, (state, action) => {
        state.Stores = state.Stores.filter((u) => u.id !== action.payload);
      });
  },
});

export const { clearSelectedStore } = StoresSlice.actions;
export default StoresSlice.reducer;
