"use client";

import { Provider } from "react-redux";
import { store,persistor  } from "@/store/store";
import { useEffect, useState } from "react";
import { PersistGate } from "redux-persist/integration/react";
import { ToastContainer } from "react-toastify";
import useSessionWatcher from "@/app/useSessionWatcher";

export default function LangWrapper({ children }: { children: React.ReactNode }) {
   useSessionWatcher();
  const [lang, setLang] = useState("ar");
 

  useEffect(() => {
    const savedLang = localStorage.getItem("lang") || "ar";
    setLang(savedLang);
    
  }, []);

  return (
    <Provider store={store}>
            <PersistGate loading={null} persistor={persistor}>

            <div className=" h-100 " dir={lang === "ar" ? "rtl" : "ltr"}>{children}</div>
            <ToastContainer position="top-left" autoClose={3000} hideProgressBar={true} newestOnTop={false} closeOnClick  rtl={true} theme="colored" />
            </PersistGate>

    </Provider>
  );
}
