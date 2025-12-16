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

export const fetchAreas = createAsyncThunk("Areas/fetchAreas", async () => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Areas",
      action: "list",
      payload: {},
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  return parsed.map((s: any) => ({
    AreaID: s.AreaID, 
    AreaName: s.AreaName, 
    SectionNo: s.SectionNo, 
    DeliveryServiceToStore: s.DeliveryServiceToStore, 
    DeliveryServiceToDistributor: s.DeliveryServiceToDistributor, 
    DeliveryServiceTotal: s.DeliveryServiceTotal, 
    Apply: s.Apply, 
    Result: s.Result ?? "", 
  }));
});

export const fetchArea = createAsyncThunk("Areas/fetchArea", async (Areaid: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Areas",
      action: "Areaid",
      payload: { id:Areaid },
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);
  const u = parsed[0];

  if (!u) {
    throw new Error("لم يتم العثور على المستخدم");
  }

  return {
    AreaID: u.AreaID, 
    AreaName: u.AreaName, 
    SectionNo: u.SectionNo, 
    DeliveryServiceToStore: u.DeliveryServiceToStore, 
    DeliveryServiceToDistributor: u.DeliveryServiceToDistributor, 
    DeliveryServiceTotal: u.DeliveryServiceTotal, 
    Apply: u.Apply, 
    Result: u.Result ?? "", 
  };
});

// ✏️ تحديث مستخدم
export const updateArea = createAsyncThunk("Areas/updateArea", async (AreaData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Areas",
      action: "update",
      payload: AreaData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Updated") {
    return { ...AreaData, id: parsed[0].AreaID,res:parsed[0]?.Result };
  } else {
    throw new Error("فشل تحديث المستخدم في السيرفر");
  }
});

export const AddArea = createAsyncThunk("Areas/AddArea", async (AreaData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Areas",
      action: "Add",
      payload: AreaData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Inserted") {
    return { ...AreaData, id: parsed[0].AreaID,res:parsed[0]?.Result  };
  } else {
    throw new Error("فشل اضافة المستخدم في السيرفر");
  }
});

// 🗑 حذف مستخدم
export const deleteArea = createAsyncThunk("Areas/deleteArea", async (id: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Areas",
      action: "delete",
      payload: { id },
    }),
  });
  await response.json();
  return id;
});

interface AreasState {
  Areas: any[];
  selectedArea: any | null;
  loading: boolean;
  error: string | null;
}

const initialState: AreasState = {
  Areas: [],
  selectedArea: null,
  loading: false,
  error: null,
};

const AreasSlice = createSlice({
  name: "Areas",
  initialState,
  reducers: {
    clearSelectedArea: (state) => {
      state.selectedArea = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🟢 جلب جميع المستخدمين
      .addCase(fetchAreas.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAreas.fulfilled, (state, action) => {
        state.loading = false;
        state.Areas = action.payload;
      })
      .addCase(fetchAreas.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "حدث خطأ في تحميل البيانات";
      })
      .addCase(fetchArea.fulfilled, (state, action) => {
        state.selectedArea = action.payload;
      })
      .addCase(AddArea.fulfilled, (state, action) => {
        state.Areas.push(action.payload); 
      })
      .addCase(updateArea.fulfilled, (state, action) => {
        const updatedArea = action.payload;
        const index = state.Areas.findIndex((u) => u.id === updatedArea.id);
        if (index !== -1) {
          state.Areas[index] = { ...state.Areas[index], ...updatedArea };
        }
      })

      // 🗑 حذف مستخدم
      .addCase(deleteArea.fulfilled, (state, action) => {
        state.Areas = state.Areas.filter((u) => u.id !== action.payload);
      });
  },
});

export const { clearSelectedArea } = AreasSlice.actions;
export default AreasSlice.reducer;
