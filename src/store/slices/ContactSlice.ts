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

export const fetchContacts = createAsyncThunk("Contacts/fetchContacts", async (id: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Contacts",
      action: "listContact",
      payload: { id },
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  return parsed.map((s: any) => ({
      Serial: s.Serial,
      AccSerial: s.AccSerial,
      Email: s.Email,
      WhatsApp: s.WhatsApp,
      Facebook: s.Facebook,
      Telegram: s.Telegram,
      Instagram: s.Instagram,
      Twitter: s.Twitter,
      LinkedIn: s.LinkedIn,
      Result: s.Result ?? "", 
  }));
});

export const fetchContact = createAsyncThunk("Contacts/fetchContact", async (Contactid: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Contacts",
      action: "Contactid",
      payload: { id:Contactid },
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
      MainContact: u.MainContact,
      Result: u.Result ?? "",
  };
});

// ✏️ تحديث مستخدم
export const updateContact = createAsyncThunk("Contacts/updateContact", async (ContactData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Contacts",
      action: "updateContact",
      payload: ContactData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Updated" || parsed[0]?.Result === "Inserted") {
    return { ...ContactData, id: parsed[0].ContactID,res:parsed[0]?.Result };
  } else {
    throw new Error("فشل تحديث المستخدم في السيرفر");
  }
});

export const AddContact = createAsyncThunk("Contacts/AddContact", async (ContactData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Contacts",
      action: "Add",
      payload: ContactData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Inserted") {
    return { ...ContactData, id: parsed[0].ContactID,res:parsed[0]?.Result  };
  } else {
    throw new Error("فشل اضافة المستخدم في السيرفر");
  }
});

// 🗑 حذف مستخدم
export const deleteContact = createAsyncThunk("Contacts/deleteContact", async (id: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Contacts",
      action: "delete",
      payload: { id },
    }),
  });
  await response.json();
  return id;
});

interface ContactsState {
  Contacts: any[];
  selectedContact: any | null;
  loadingContact: boolean;
  errorContact: string | null;
}

const initialState: ContactsState = {
  Contacts: [],
  selectedContact: null,
  loadingContact: false,
  errorContact: null,
};

const ContactsSlice = createSlice({
  name: "Contacts",
  initialState,
  reducers: {
    clearSelectedContact: (state) => {
      state.selectedContact = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🟢 جلب جميع المستخدمين
      .addCase(fetchContacts.pending, (state) => {
        state.loadingContact = true;
        state.errorContact = null;
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        state.loadingContact = false;
        state.Contacts = action.payload;
      })
      .addCase(fetchContacts.rejected, (state, action) => {
        state.loadingContact = false;
        state.errorContact = action.error.message || "حدث خطأ في تحميل البيانات";
      })
      .addCase(fetchContact.fulfilled, (state, action) => {
        state.selectedContact = action.payload;
      })
      .addCase(AddContact.fulfilled, (state, action) => {
        state.Contacts.push(action.payload); 
      })
      .addCase(updateContact.fulfilled, (state, action) => {
        const updatedContact = action.payload;
        const index = state.Contacts.findIndex((u) => u.id === updatedContact.id);
        if (index !== -1) {
          state.Contacts[index] = { ...state.Contacts[index], ...updatedContact };
        }
      })

      // 🗑 حذف مستخدم
      .addCase(deleteContact.fulfilled, (state, action) => {
        state.Contacts = state.Contacts.filter((u) => u.id !== action.payload);
      });
  },
});

export const { clearSelectedContact } = ContactsSlice.actions;
export default ContactsSlice.reducer;
