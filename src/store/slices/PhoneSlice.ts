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

export const fetchPhones = createAsyncThunk("Phones/fetchPhones", async (id: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Contacts",
      action: "listPhone",
      payload: { id },
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  return parsed.map((s: any) => ({
      Serial: s.Serial,
      AccountSerial: s.AccountSerial,
      Tel: s.Tel,
      MainPhone: s.MainPhone,
      Result: s.Result ?? "", 
  }));
});

export const fetchPhone = createAsyncThunk("Phones/fetchPhone", async (Phoneid: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Phones",
      action: "Phoneid",
      payload: { id:Phoneid },
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);
  const u = parsed[0];

  if (!u) {
    throw new Error("لم يتم العثور على المستخدم");
  }

  return {
      Serial: u.Serial,
      AccountSerial: u.AccountSerial,
      Tel: u.Tel,
      MainPhone: u.MainPhone,
      Result: u.Result ?? "",
  };
});

// ✏️ تحديث مستخدم
export const updatePhone = createAsyncThunk("Phones/updatePhone", async (PhoneData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Contacts",
      action: "updatePhone",
      payload: PhoneData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Updated") {
    return { ...PhoneData, id: parsed[0].PhoneID,res:parsed[0]?.Result };
  } else {
    throw new Error("فشل تحديث المستخدم في السيرفر");
  }
});

export const AddPhone = createAsyncThunk("Phones/AddPhone", async (PhoneData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Contacts",
      action: "AddPhone",
      payload: PhoneData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Inserted") {
    return { ...PhoneData, id: parsed[0].PhoneSerial,res:parsed[0]?.Result  };
  } else {
    throw new Error("فشل اضافة المستخدم في السيرفر");
  }
});

// 🗑 حذف مستخدم
export const deletePhone = createAsyncThunk("Phones/deletePhone", async (data :{}) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Contacts",
      action: "deletePhone",
      payload: data ,
    }),
  });
  const result=  await response.json();
  const parsed = safeParseJSON(result);
  return {...parsed[0],Serial:data.Serial};
});

interface PhonesState {
  Phones: any[];
  selectedPhone: any | null;
  loading: boolean;
  error: string | null;
}

const initialState: PhonesState = {
  Phones: [],
  selectedPhone: null,
  loading: false,
  error: null,
};

const PhonesSlice = createSlice({
  name: "Phones",
  initialState,
  reducers: {
    clearSelectedPhone: (state) => {
      state.selectedPhone = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🟢 جلب جميع المستخدمين
      .addCase(fetchPhones.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPhones.fulfilled, (state, action) => {
        state.loading = false;
        state.Phones = action.payload;
      })
      .addCase(fetchPhones.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "حدث خطأ في تحميل البيانات";
      })
      .addCase(fetchPhone.fulfilled, (state, action) => {
        state.selectedPhone = action.payload;
      })
      .addCase(AddPhone.fulfilled, (state, action) => {
        state.Phones.push({...action.payload,Serial:action.payload.id,Tel:action.payload.tel}); 
      })
      .addCase(updatePhone.fulfilled, (state, action) => {
        const updatedPhone = action.payload;
        const index = state.Phones.findIndex((u) => u.id === updatedPhone.id);
        if (index !== -1) {
          state.Phones[index] = { ...state.Phones[index], ...updatedPhone };
        }
      })

      // 🗑 حذف مستخدم
      .addCase(deletePhone.fulfilled, (state, action) => {
        state.Phones = state.Phones.filter((u) => u.Serial !== action.payload.Serial);
      });
  },
});

export const { clearSelectedPhone } = PhonesSlice.actions;
export default PhonesSlice.reducer;
