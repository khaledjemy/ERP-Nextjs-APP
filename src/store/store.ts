import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";
import {
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import authReducer from "./slices/authSlice";
import usersReducer from "./slices/usersSlice";
import SectionsReducer  from "./slices/SectionsSlice";
import AreasReducer  from "./slices/AreasSlice";
import TaxesReducer  from "./slices/TaxesSlice";
import StoresReduser from "./slices/StoresSlice";
import TreesReduser  from "./slices/TreesSlice";
import UnitsReducer  from "./slices/UnitsSlice";
import CurrencysReducer  from "./slices/CurrencysSlice";
import AccountsReducer  from "./slices/AccountsSlice";
import PhonesReducer from "./slices/PhoneSlice";
import AddresssReducer from "./slices/AddressSlice";
import ContactsReducer from "./slices/ContactSlice";


const rootReducer = combineReducers({
  auth: authReducer,
  users: usersReducer,
  Sections:SectionsReducer,
  Areas:AreasReducer,
  Taxes:TaxesReducer,
  Stores:StoresReduser,
  Trees:TreesReduser,
  Units:UnitsReducer,
  Currencys:CurrencysReducer,
  Accounts:AccountsReducer,
  Phones:PhonesReducer,
  Addresses:AddresssReducer,
  Contacts:ContactsReducer

});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "users","Sections","Areas","Taxes","Stores","Trees","Units","Currencys","Accounts","Phones","Addresses","Contacts"],
  migrate: async (state) => {
    try {
      return state;
    } catch (error) {
      console.error("❌ Persist state corrupted, resetting...", error);
      return {}; 
    }
  },
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  devTools: process.env.NODE_ENV !== "production",
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
