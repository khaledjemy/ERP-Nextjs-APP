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

// 🟢 جلب الحسابات حسب النوع
export const fetchAccounts = createAsyncThunk(
  "Accounts/fetchAccounts",
  async (type: string, { getState }) => {
    const state: any = getState();

    // لو التاب متحمّل قبل كده ارجع البيانات المخزّنة
    if (state.Accounts.loadedTabs[type]) {
      return {
        type,
        data: state.Accounts.Accounts.filter((a: any) => a.Type === type)
      };
    }

    const response = await fetch("/api/route", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        controller: "Accounts",
        action: type,
        payload: {},
      }),
    });

    const data = await response.json();
    const parsed = safeParseJSON(data);

    const rows = parsed.map((s: any) => ({
      Serial: s.Serial,
      AccountCode: s.AccountCode,
      AccountName: s.AccountName,
      TaxNo: s.TaxNo,
      Acc_No: s.Acc_No,
      BranchId: s.BranchId,
      BankAccNo: s.BankAccNo,
      BankBranchName: s.BankBranchName,
      AccRepresent: s.AccRepresent,
      Notes: s.Notes,
      RowNo: s.RowNo,
      FlatNo: s.FlatNo,
      BuildingNo: s.BuildingNo,
      Street: s.Street,
      AreaName: s.AreaName,
      Dbt: s.Dbt,
      Crdt: s.Crdt,
      Tel: s.Tel,
      Father_Code: s.Father_Code,
      FatherAccNo: s.FatherAccNo,
      FatherAccName: s.FatherAccName,
      DefaultCurrency: s.DefaultCurrency,
      Type: type,
      Result: s.Result ?? "",
    }));

    return { type, data: rows };
  }
);



// 🟢 جلب حساب واحد
export const fetchAccount = createAsyncThunk(
  "Accounts/fetchAccount",
  async (id: number) => {
    const response = await fetch("/api/route", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        controller: "Accounts",
        action: "Accountid",
        payload: { id },
      }),
    });

    const data = await response.json();
    const parsed = safeParseJSON(data);

    const s = parsed[0];
    if (!s) throw new Error("لم يتم العثور على الحساب");

    return {
  Serial: s.Serial,
  AccountCode: s.AccountCode,
  AccountType: s.AccountType,
  AccountName: s.AccountName,
  FDate: s.FDate,
  LDate: s.LDate,
  TaxNo: s.TaxNo,
  Acc_No: s.Acc_No,
  BranchId: s.BranchId,
  CrdtLimits: s.CrdtLimits,
  RpresentCode: s.RpresentCode,
  BankAccNo: s.BankAccNo,
  BankBranchName: s.BankBranchName,
  AccRepresent: s.AccRepresent,
  UsePrintBalance: s.UsePrintBalance,
  UseClientPoints: s.UseClientPoints,
  Notes: s.Notes,
  Dbt: s.Dbt,
  Crdt: s.Crdt,
  Tel: s.Tel,
  Father_Code: s.Father_Code,
  FatherAccNo: s.FatherAccNo,
  FatherAccName: s.FatherAccName,
  DefaultCurrency: s.DefaultCurrency,
  Result: s.Result ?? "",
    };
  }
);

// ✏️ تحديث حساب
export const updateAccount = createAsyncThunk(
  "Accounts/updateAccount",
  async (AccountData: any) => {
    const response = await fetch("/api/route", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        controller: "Accounts",
        action: "update",
        payload: AccountData,
      }),
    });

    const data = await response.json();
    const parsed = safeParseJSON(data);

    if (parsed[0]?.Result === "Updated") {
      return { ...AccountData, Serial: parsed[0].AccountID, Result: "Updated" };
    }

    throw new Error("فشل تحديث الحساب");
  }
);

// ➕ إضافة حساب
export const AddAccount = createAsyncThunk(
  "Accounts/AddAccount",
  async (AccountData: any) => {
    const response = await fetch("/api/route", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        controller: "Accounts",
        action: "Add",
        payload: AccountData,
      }),
    });

    const data = await response.json();
    const parsed = safeParseJSON(data);

    if (parsed[0]?.Result === "Inserted") {
      return { ...AccountData, id: parsed[0].Serial, Result: "Inserted" };
    }

    throw new Error("فشل الإضافة");
  }
);

// 🗑 حذف حساب
export const deleteAccount = createAsyncThunk(
  "Accounts/deleteAccount",
  async ({ id, type }: { id: number; type: string }) => {
    await fetch("/api/route", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        controller: "Accounts",
        action: "delete",
        payload: { id },
      }),
    });

    return { id, type };
  }
);
interface Account {
  Serial: number;
  AccountCode: number;
  AccountType: number;
  AccountName: string;
  FDate: string;
  LDate: string;
  TaxNo: string;
  Acc_No: string;
  BranchId: number;
  CrdtLimits: number;
  RpresentCode: number;
  BankAccNo: string;
  BankBranchName: string;
  AccRepresent: string;
  UsePrintBalance: boolean;
  UseClientPoints: boolean;
  Notes: string;
  Dbt: number;
  Crdt: number;
  Tel: string;
  Father_Code: number;
  FatherAccNo: string;
  FatherAccName: string;
  DefaultCurrency: string;
  Type: string;
  Result?: string;
}




interface AccountsState {
  Accounts: Account[];
  selectedAccount: Account | any;
  loading: boolean;
  loadingAccount: boolean;
  error: string | null;
  loadedTabs: Record<string, boolean>;
}

const initialState: AccountsState = {
  Accounts: [],
  selectedAccount: null,
  loading: false,
  loadingAccount: false,
  error: null,
  loadedTabs: {
    Customers: false,
    Suppliers: false,
    Expenses: false,
    Banks: false,
    Safes: false,
    Others: false,
  },
};

const AccountsSlice = createSlice({
  name: "Accounts",
  initialState,
  reducers: {
    clearSelectedAccount: (state) => {
      state.selectedAccount = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAccounts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAccounts.fulfilled, (state, action) => {
        state.loading = false;
        const { type, data } = action.payload;
        state.Accounts = state.Accounts.filter((a) => a.Type !== type).concat(data);
        state.loadedTabs[type] = true;
      })
      .addCase(fetchAccount.pending, (state) => {
        state.loadingAccount = true;
      })
      .addCase(fetchAccount.fulfilled, (state, action) => {
        state.loadingAccount = false;
        state.selectedAccount = action.payload;
      })
      .addCase(updateAccount.fulfilled, (state, action) => {
        const updated = action.payload;

        const idx = state.Accounts.findIndex((u) => u.Serial === updated.Serial);
        if (idx !== -1) {
          state.Accounts[idx] = { ...state.Accounts[idx], ...updated };
        }

        // إعادة تحميل بيانات التاب الخاص
        if (updated.Type) state.loadedTabs[updated.Type] = false;
      })
      .addCase(AddAccount.fulfilled, (state, action) => {
        const added = action.payload;

        state.Accounts.push(added);

        if (added.Type) state.loadedTabs[added.Type] = false;
      })
      .addCase(deleteAccount.fulfilled, (state, action) => {
        const { id, type } = action.payload;

        state.Accounts = state.Accounts.filter((u) => u.Serial !== id);

        state.loadedTabs[type] = false;
      });
  },
});

export const { clearSelectedAccount } = AccountsSlice.actions;
export default AccountsSlice.reducer;
