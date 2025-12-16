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

export const fetchTaxes = createAsyncThunk("Taxes/fetchTaxes", async () => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Taxes",
      action: "list",
      payload: {},
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  return parsed.map((s: any) => ({
    TaxSerial: s.TaxSerial, 
    TaxType: s.TaxType, 
    Breif: s.Breif, 
    BreifEn: s.BreifEn, 
    ParentTaxType: s.ParentTaxType, 
    IsTaxable: s.IsTaxable, 
    Active: s.Active, 
    Result: s.Result ?? "",
  }));
});

export const fetchTaxe = createAsyncThunk("Taxes/fetchTaxe", async (Taxeid: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Taxes",
      action: "Taxeid",
      payload: { id:Taxeid },
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);
  const u = parsed[0];

  if (!u) {
    throw new Error("لم يتم العثور على ضريبة");
  }

  return {
    TaxSerial: u.TaxSerial, 
    TaxType: u.TaxType, 
    Breif: u.Breif, 
    BreifEn: u.BreifEn, 
    ParentTaxType: u.ParentTaxType, 
    IsTaxable: u.IsTaxable, 
    Active: u.Active, 
    Result: u.Result ?? "",
  };
});

// ✏️ تحديث مستخدم
export const updateTaxe = createAsyncThunk("Taxes/updateTaxe", async (TaxeData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Taxes",
      action: "update",
      payload: TaxeData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Record Updated") {
    return { ...TaxeData,res:parsed[0]?.Result };
  } else {
    throw new Error("فشل تحديث المستخدم في السيرفر");
  }
});

export const AddTaxe = createAsyncThunk("Taxes/AddTaxe", async (TaxeData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Taxes",
      action: "Add",
      payload: TaxeData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Record Inserted") {
    return { ...TaxeData, id: parsed[0].NewTaxSerial,res:parsed[0]?.Result  };
  } else {
    throw new Error("فشل اضافة المستخدم في السيرفر");
  }
});

// 🗑 حذف مستخدم
export const deleteTaxe = createAsyncThunk("Taxes/deleteTaxe", async (id: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Taxes",
      action: "delete",
      payload: { id },
    }),
  });
  await response.json();
  return id;
});

interface TaxesState {
  Taxes: any[];
  selectedTaxe: any | null;
  loading: boolean;
  error: string | null;
}

const initialState: TaxesState = {
  Taxes: [],
  selectedTaxe: null,
  loading: false,
  error: null,
};

const TaxesSlice = createSlice({
  name: "Taxes",
  initialState,
  reducers: {
    clearSelectedTaxe: (state) => {
      state.selectedTaxe = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🟢 جلب جميع المستخدمين
      .addCase(fetchTaxes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTaxes.fulfilled, (state, action) => {
        state.loading = false;
        state.Taxes = action.payload;
      })
      .addCase(fetchTaxes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "حدث خطأ في تحميل البيانات";
      })
      .addCase(fetchTaxe.fulfilled, (state, action) => {
        state.selectedTaxe = action.payload;
      })
      .addCase(AddTaxe.fulfilled, (state, action) => {
        state.Taxes.push(action.payload); 
      })
      .addCase(updateTaxe.fulfilled, (state, action) => {
        const updatedTaxe = action.payload;
        const index = state.Taxes.findIndex((u) => u.id === updatedTaxe.id);
        if (index !== -1) {
          state.Taxes[index] = { ...state.Taxes[index], ...updatedTaxe };
        }
      })

      // 🗑 حذف مستخدم
      .addCase(deleteTaxe.fulfilled, (state, action) => {
        state.Taxes = state.Taxes.filter((u) => u.id !== action.payload);
      });
  },
});

export const { clearSelectedTaxe } = TaxesSlice.actions;
export default TaxesSlice.reducer;
