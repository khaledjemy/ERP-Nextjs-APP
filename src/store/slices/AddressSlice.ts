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

export const fetchAddresss = createAsyncThunk("Addresss/fetchAddresss", async (id: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Contacts",
      action: "listAddress",
      payload: { id },
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  return parsed.map((s: any) => ({
      Serial: s.AddSerial,
      AccountSerial: s.Acc_Serial,
      RowNo: s.RowNo,
      FlatNo: s.FlatNo,
      BuildingNo: s.BuildingNo,
      Street: s.Street,
      MainAddress: s.MainAddress,
      AreaID: s.AreaNo,
      AreaName: s.AreaName,
      SectionNo: s.SectionNo,
      SectionName: s.SectionName,
      Result: s.Result ?? "",
  }));
});

export const fetchAddress = createAsyncThunk("Addresss/fetchAddress", async (Addressid: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Contacts",
      action: "Addressid",
      payload: { id:Addressid },
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);
  const u = parsed[0];

  if (!u) {
    throw new Error("لم يتم العثور على المستخدم");
  }

  return {
      Serial: u.AddSerial,
      AccountSerial: u.Acc_Serial,
      RowNo: u.RowNo,
      FlatNo: u.FlatNo,
      BuildingNo: u.BuildingNo,
      Street: u.Street,
      MainAddress: u.MainAddress,
      AreaID: u.AreaNo,
      AreaName: u.AreaName,
      SectionNo: u.SectionNo,
      SectionName: u.SectionName,
      Result: u.Result ?? "",
  };
});

// ✏️ تحديث مستخدم
export const updateAddress = createAsyncThunk("Addresss/updateAddress", async (AddressData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Contacts",
      action: "EditAddress",
      payload: AddressData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Updated") {
    return { ...AddressData, id: parsed[0].AddressID,res:parsed[0]?.Result };
  } else {
    throw new Error("فشل تحديث المستخدم في السيرفر");
  }
});

export const AddAddress = createAsyncThunk("Addresss/AddAddress", async (AddressData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Contacts",
      action: "AddAddress",
      payload: AddressData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Inserted") {
    return { ...AddressData, id: parsed[0].AddSerial,res:parsed[0]?.Result  };
  } else {
    throw new Error("فشل اضافة المستخدم في السيرفر");
  }
});

// 🗑 حذف مستخدم
export const deleteAddress = createAsyncThunk("Addresss/deleteAddress", async (id: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Addresss",
      action: "delete",
      payload: { id },
    }),
  });
  await response.json();
  return id;
});

interface AddresssState {
  Addresss: any[];
  selectedAddress: any | null;
  loadingAddress: boolean;
  errorAddress: string | null;
}

const initialState: AddresssState = {
  Addresss: [],
  selectedAddress: null,
  loadingAddress: false,
  errorAddress: null,
};

const AddresssSlice = createSlice({
  name: "Addresss",
  initialState,
  reducers: {
    clearSelectedAddress: (state) => {
      state.selectedAddress = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🟢 جلب جميع المستخدمين
      .addCase(fetchAddresss.pending, (state) => {
        state.loadingAddress = true;
        state.errorAddress = null;
      })
      .addCase(fetchAddresss.fulfilled, (state, action) => {
        state.loadingAddress = false;
        state.Addresss = action.payload;
      })
      .addCase(fetchAddresss.rejected, (state, action) => {
        state.loadingAddress = false;
        state.errorAddress = action.error.message || "حدث خطأ في تحميل البيانات";
      })
      .addCase(fetchAddress.fulfilled, (state, action) => {
        state.selectedAddress = action.payload;
      })
      .addCase(AddAddress.fulfilled, (state, action) => {
        state.Addresss.push({...action.payload,Serial:action.payload.id}); 
      })
      .addCase(updateAddress.fulfilled, (state, action) => {
        const updatedAddress = action.payload;
        const index = state.Addresss.findIndex((u) => u.Serial === updatedAddress.Serial);
        if (index !== -1) {
          state.Addresss[index] = { ...state.Addresss[index], ...updatedAddress };
        }
      })

      // 🗑 حذف مستخدم
      .addCase(deleteAddress.fulfilled, (state, action) => {
        state.Addresss = state.Addresss.filter((u) => u.id !== action.payload);
      });
  },
});

export const { clearSelectedAddress } = AddresssSlice.actions;
export default AddresssSlice.reducer;
