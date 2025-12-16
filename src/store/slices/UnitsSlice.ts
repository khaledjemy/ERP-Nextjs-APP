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

export const fetchUnits = createAsyncThunk("Units/fetchUnits", async () => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Units",
      action: "list",
      payload: {},
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  return parsed.map((s: any) => ({
    UnitCode: s.UnitCode, 
    UnitName: s.UnitName, 
    WeightUnit: s.WeightUnit, 
    Result: s.Result ?? "", 
  }));
});

export const fetchUnit = createAsyncThunk("Units/fetchUnit", async (Unitid: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Units",
      action: "Unitid",
      payload: { id:Unitid },
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);
  const u = parsed[0];

  if (!u) {
    throw new Error("لم يتم العثور على المستخدم");
  }

  return {
    UnitCode: u.UnitCode, 
    UnitName: u.UnitName, 
    WeightUnit: u.WeightUnit, 
    Result: u.Result ?? "", 
  };
});

// ✏️ تحديث مستخدم
export const updateUnit = createAsyncThunk("Units/updateUnit", async (UnitData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Units",
      action: "update",
      payload: UnitData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Record Updated") {
    return { ...UnitData, id: parsed[0].UnitID,res:parsed[0]?.Result };
  } else {
    throw new Error("فشل تحديث المستخدم في السيرفر");
  }
});

export const AddUnit = createAsyncThunk("Units/AddUnit", async (UnitData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Units",
      action: "Add",
      payload: UnitData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Inserted") {
    return { ...UnitData, id: parsed[0].NewUnitCode,res:parsed[0]?.Result  };
  } else {
    throw new Error("فشل اضافة المستخدم في السيرفر");
  }
});

// 🗑 حذف مستخدم
export const deleteUnit = createAsyncThunk("Units/deleteUnit", async (id: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Units",
      action: "delete",
      payload: { id },
    }),
  });
  await response.json();
  return id;
});

interface UnitsState {
  Units: any[];
  selectedUnit: any | null;
  loading: boolean;
  error: string | null;
}

const initialState: UnitsState = {
  Units: [],
  selectedUnit: null,
  loading: false,
  error: null,
};

const UnitsSlice = createSlice({
  name: "Units",
  initialState,
  reducers: {
    clearSelectedUnit: (state) => {
      state.selectedUnit = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🟢 جلب جميع المستخدمين
      .addCase(fetchUnits.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUnits.fulfilled, (state, action) => {
        state.loading = false;
        state.Units = action.payload;
      })
      .addCase(fetchUnits.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "حدث خطأ في تحميل البيانات";
      })
      .addCase(fetchUnit.fulfilled, (state, action) => {
        state.selectedUnit = action.payload;
      })
      .addCase(AddUnit.fulfilled, (state, action) => {
        state.Units.push(action.payload); 
      })
      .addCase(updateUnit.fulfilled, (state, action) => {
        const updatedUnit = action.payload;
        const index = state.Units.findIndex((u) => u.id === updatedUnit.id);
        if (index !== -1) {
          state.Units[index] = { ...state.Units[index], ...updatedUnit };
        }
      })

      // 🗑 حذف مستخدم
      .addCase(deleteUnit.fulfilled, (state, action) => {
        state.Units = state.Units.filter((u) => u.id !== action.payload);
      });
  },
});

export const { clearSelectedUnit } = UnitsSlice.actions;
export default UnitsSlice.reducer;
