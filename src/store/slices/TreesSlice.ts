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
function buildTree(items: any[]) {
  const map: Record<string, any> = {};
  const roots: any[] = [];

  items.forEach((item) => {
    map[item.id] = { ...item, children: [] };
  });

  items.forEach((item) => {
    if (!map[item.parent]) {
      roots.push(map[item.id]);
    } else {
      map[item.parent].children.push(map[item.id]);
    }
  });
  return roots;
}
export const fetchTrees = createAsyncThunk("Trees/fetchTrees", async () => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Trees",
      action: "list",
      payload: {},
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

const flat = parsed.map((s: any) => ({
  id      : s.Serial.toString(),
  parent  : s.Father_Code === 0 ? '#' : s.Father_Code.toString(),
  text    : `${s.Acc_No} — ${s.AccountName}`,
  isChild : s.IsChild,
  type    : s.IsChild ? 'lastChild' : 'default'
}));
return buildTree(flat);
});

export const fetchTree = createAsyncThunk("Trees/fetchTree", async (Treeid: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Trees",
      action: "Treeid",
      payload: { id:Treeid },
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);
  const u = parsed[0];

  if (!u) {
    throw new Error("لم يتم العثور على المستخدم");
  }

  return {
    TreeID: u.TreeID, 
    TreeName: u.TreeName, 
    SectionNo: u.SectionNo, 
    DeliveryServiceToStore: u.DeliveryServiceToStore, 
    DeliveryServiceToDistributor: u.DeliveryServiceToDistributor, 
    DeliveryServiceTotal: u.DeliveryServiceTotal, 
    Apply: u.Apply, 
    Result: u.Result ?? "", 
  };
});

// ✏️ تحديث مستخدم
export const updateTree = createAsyncThunk("Trees/updateTree", async (TreeData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Trees",
      action: "update",
      payload: TreeData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Updated") {
    return { ...TreeData, id: parsed[0].TreeID,res:parsed[0]?.Result };
  } else {
    throw new Error("فشل تحديث المستخدم في السيرفر");
  }
});

export const AddTree = createAsyncThunk("Trees/AddTree", async (TreeData: any) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Trees",
      action: "Add",
      payload: TreeData,
    }),
  });

  const data = await response.json();
  const parsed = safeParseJSON(data);

  if (Array.isArray(parsed) && parsed[0]?.Result === "Inserted") {
    return { ...TreeData, id: parsed[0].TreeID,res:parsed[0]?.Result  };
  } else {
    throw new Error("فشل اضافة المستخدم في السيرفر");
  }
});

// 🗑 حذف مستخدم
export const deleteTree = createAsyncThunk("Trees/deleteTree", async (id: number) => {
  const response = await fetch("/api/route", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      controller: "Trees",
      action: "delete",
      payload: { id },
    }),
  });
  await response.json();
  return id;
});

interface TreesState {
  Trees: any[];
  selectedTree: any | null;
  loading: boolean;
  error: string | null;
}

const initialState: TreesState = {
  Trees: [],
  selectedTree: null,
  loading: false,
  error: null,
};

const TreesSlice = createSlice({
  name: "Trees",
  initialState,
  reducers: {
    clearSelectedTree: (state) => {
      state.selectedTree = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 🟢 جلب جميع المستخدمين
      .addCase(fetchTrees.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTrees.fulfilled, (state, action) => {
        state.loading = false;
        state.Trees = action.payload;
      })
      .addCase(fetchTrees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "حدث خطأ في تحميل البيانات";
      })
      .addCase(fetchTree.fulfilled, (state, action) => {
        state.selectedTree = action.payload;
      })
      .addCase(AddTree.fulfilled, (state, action) => {
        state.Trees.push(action.payload); 
      })
      .addCase(updateTree.fulfilled, (state, action) => {
        const updatedTree = action.payload;
        const index = state.Trees.findIndex((u) => u.id === updatedTree.id);
        if (index !== -1) {
          state.Trees[index] = { ...state.Trees[index], ...updatedTree };
        }
      })

      // 🗑 حذف مستخدم
      .addCase(deleteTree.fulfilled, (state, action) => {
        state.Trees = state.Trees.filter((u) => u.id !== action.payload);
      });
  },
});

export const { clearSelectedTree } = TreesSlice.actions;
export default TreesSlice.reducer;
