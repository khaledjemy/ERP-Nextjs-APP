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

export const fetchSections = createAsyncThunk("Sections/fetchSections", async () => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Sections",
      action: "list",
      payload: {},
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  return parsed.map((s: any) => ({
    SectionNo: s.SectionNo,
    SectionName: s.SectionName,
    GovernorateNo: s.GovernorateNo,
    Result: s.Result,
  }));
});

export const fetchSection = createAsyncThunk("Sections/fetchSection", async (Sectionid: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Sections",
      action: "Sectionid",
      payload: { id:Sectionid },
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);
  const u = parsed[0];

  if (!u) {
    throw new Error("لم يتم العثور على المستخدم");
  }

  return {
    SectionNo: u.SectionNo,
    SectionName: u.SectionName,
    GovernorateNo: u.GovernorateNo,
    Result: u.Result,
  };
});

// ✏️ تحديث مستخدم
export const updateSection = createAsyncThunk("Sections/updateSection", async (SectionData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Sections",
      action: "update",
      payload: SectionData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Updated") {
    return { ...SectionData, id: parsed[0].EmpCode,res:parsed[0]?.Result };
  } else {
    throw new Error("فشل تحديث المستخدم في السيرفر");
  }
});

export const AddSection = createAsyncThunk("Sections/AddSection", async (SectionData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Sections",
      action: "Add",
      payload: SectionData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Inserted") {
    return { ...SectionData, id: parsed[0].SectionNo,res:parsed[0]?.Result  };
  } else {
    throw new Error("فشل اضافة المستخدم في السيرفر");
  }
});

// 🗑 حذف مستخدم
export const deleteSection = createAsyncThunk("Sections/deleteSection", async (id: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Sections",
      action: "delete",
      payload: { id },
    }),
  });
  await response.json();
  return id;
});

interface SectionsState {
  Sections: any[];
  selectedSection: any | null;
  loading: boolean;
  error: string | null;
}

const initialState: SectionsState = {
  Sections: [],
  selectedSection: null,
  loading: false,
  error: null,
};

const SectionsSlice = createSlice({
  name: "Sections",
  initialState,
  reducers: {
    clearSelectedSection: (state) => {
      state.selectedSection = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🟢 جلب جميع المستخدمين
      .addCase(fetchSections.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSections.fulfilled, (state, action) => {
        state.loading = false;
        state.Sections = action.payload;
      })
      .addCase(fetchSections.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "حدث خطأ في تحميل البيانات";
      })
      .addCase(fetchSection.fulfilled, (state, action) => {
        state.selectedSection = action.payload;
      })
      .addCase(AddSection.fulfilled, (state, action) => {
        state.Sections.push(action.payload); 
      })
      .addCase(updateSection.fulfilled, (state, action) => {
        const updatedSection = action.payload;
        const index = state.Sections.findIndex((u) => u.id === updatedSection.id);
        if (index !== -1) {
          state.Sections[index] = { ...state.Sections[index], ...updatedSection };
        }
      })

      // 🗑 حذف مستخدم
      .addCase(deleteSection.fulfilled, (state, action) => {
        state.Sections = state.Sections.filter((u) => u.id !== action.payload);
      });
  },
});

export const { clearSelectedSection } = SectionsSlice.actions;
export default SectionsSlice.reducer;
