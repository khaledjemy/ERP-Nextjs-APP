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

export const fetchCurrencys = createAsyncThunk("Currencys/fetchCurrencys", async () => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Currencys",
      action: "list",
      payload: {},
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  return parsed.map((s: any) => ({
    CurCode: s.CurCode, 
    CurName: s.CurName, 
    CurChrc: s.CurChrc, 
    CurRatio: s.CurRatio, 
    Result: s.Result ?? "", 
  }));
});

export const fetchCurrency = createAsyncThunk("Currencys/fetchCurrency", async (Currencyid: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Currencys",
      action: "Currencyid",
      payload: { id:Currencyid },
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);
  const u = parsed[0];

  if (!u) {
    throw new Error("لم يتم العثور على المستخدم");
  }

  return {
    CurCode: u.CurCode, 
    CurName: u.CurName, 
    CurChrc: u.CurChrc, 
    CurRatio: u.CurRatio, 
    Result: u.Result ?? "", 
  };
});

// ✏️ تحديث مستخدم
export const updateCurrency = createAsyncThunk("Currencys/updateCurrency", async (CurrencyData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Currencys",
      action: "update",
      payload: CurrencyData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Updated") {
    return { ...CurrencyData, id: parsed[0].CurrencyID,res:parsed[0]?.Result };
  } else {
    throw new Error("فشل تحديث المستخدم في السيرفر");
  }
});

export const AddCurrency = createAsyncThunk("Currencys/AddCurrency", async (CurrencyData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Currencys",
      action: "Add",
      payload: CurrencyData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Inserted") {
    return { ...CurrencyData, id: parsed[0].CurCode,res:parsed[0]?.Result  };
  } else {
    throw new Error("فشل اضافة المستخدم في السيرفر");
  }
});

// 🗑 حذف مستخدم
export const deleteCurrency = createAsyncThunk("Currencys/deleteCurrency", async (id: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Currencys",
      action: "delete",
      payload: { id },
    }),
  });
  await response.json();
  return id;
});

interface CurrencysState {
  Currencys: any[];
  selectedCurrency: any | null;
  loading: boolean;
  error: string | null;
}

const initialState: CurrencysState = {
  Currencys: [],
  selectedCurrency: null,
  loading: false,
  error: null,
};

const CurrencysSlice = createSlice({
  name: "Currencys",
  initialState,
  reducers: {
    clearSelectedCurrency: (state) => {
      state.selectedCurrency = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🟢 جلب جميع المستخدمين
      .addCase(fetchCurrencys.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCurrencys.fulfilled, (state, action) => {
        state.loading = false;
        state.Currencys = action.payload;
      })
      .addCase(fetchCurrencys.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "حدث خطأ في تحميل البيانات";
      })
      .addCase(fetchCurrency.fulfilled, (state, action) => {
        state.selectedCurrency = action.payload;
      })
      .addCase(AddCurrency.fulfilled, (state, action) => {
        state.Currencys.push(action.payload); 
      })
      .addCase(updateCurrency.fulfilled, (state, action) => {
        const updatedCurrency = action.payload;
        const index = state.Currencys.findIndex((u) => u.id === updatedCurrency.id);
        if (index !== -1) {
          state.Currencys[index] = { ...state.Currencys[index], ...updatedCurrency };
        }
      })

      .addCase(deleteCurrency.fulfilled, (state, action) => {
        state.Currencys = state.Currencys.filter((u) => u.id !== action.payload);
      });
  },
});

export const { clearSelectedCurrency } = CurrencysSlice.actions;
export default CurrencysSlice.reducer;
