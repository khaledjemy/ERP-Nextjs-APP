"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, FormEvent } from "react";
import Image from "next/image";
import logo from "@/app/assets/img/logo-white.png";
import image from "@/app/assets/media/illustrations/sigma-1/17.png";
import eg from "@/app/assets/media/flags/egypt.svg";
import en from "@/app/assets/media/flags/united-kingdom.svg";



import AlertService from "@/services/utils/AlertService";

export default function Credentials() {
  const router = useRouter();
  const [clientCode, setClientCode] = useState<string | null>(null);

useEffect(() => {
  const storedCode = localStorage.getItem("ClientCode");
  const userData = sessionStorage.getItem("user");
  const user = userData ? JSON.parse(userData) : null;

  if (storedCode) {
    setClientCode(storedCode);
    if (user) {
     //  router.push("/dashboard");
    }
  } else {
    router.push("/login");
  }
}, [router]);


  const SwitchLang = (lang: string) => {
    localStorage.setItem("lang", lang);
    window.location.reload();
  };

  const ResetClientCode = () => {
    localStorage.removeItem("ClientCode");
    document.cookie = "ClientCode=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    router.push("/login");
  };

 const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const form = e.currentTarget;
  const username = (form as any).Username.value.trim();
  const password = (form as any).Password.value.trim();

  try {
    const response = await fetch("/api/route", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        controller: "login",
            action: "login",
        payload: {
          clientCode: clientCode,
          userName: username,
          password: password,
        },
      }),
    });

    const result = await response.json();
    ///console.log(result);
    if (!response.ok) {
      throw new Error(result.error || "حدث خطأ في الاتصال بالسيرفر");
    }
    if (result.login === false) {
      AlertService.error(`${result.message}<br> ، يرجى التحقق من البيانات.`);
    } else if (result.login === true) {
      
      router.push("/dashboard");
    }
  } catch (err) {
    console.error("❌ خطأ في تسجيل الدخول:", err);
    AlertService.error("فشل تسجيل الدخول، تحقق من الاتصال أو البيانات.");
  }
};

  return (
    <div className="h-100">
      <div className="d-flex flex-column flex-root h-100">
        <div className="d-flex flex-column flex-lg-row flex-column-fluid">
          <div className="d-flex flex-column flex-lg-row-auto bg-primary w-xl-600px positon-xl-relative">
            <div className="d-flex flex-column position-xl-fixed top-0 bottom-0 w-xl-600px scroll-y">
              <div className="d-flex flex-row-fluid flex-column text-center p-5 p-lg-10 pt-lg-20">
                <a href="#" className="py-2 py-lg-20">
                  <Image src={logo} alt="Logo" className="h-30px h-lg-35px w-25 w-lg-50" />
                </a>
                <h1 className="d-none d-lg-block fw-bold text-white fs-2qx pb-5 pb-md-10">
                  Welcome to NZstudio
                </h1>
                <p className="d-none d-lg-block fw-semibold fs-2 text-white">
                  Observe, then make your move.
                </p>
              </div>
              <div
                className="d-none d-lg-block d-flex flex-row-auto bgi-no-repeat bgi-position-x-center bgi-size-contain bgi-position-y-bottom min-h-100px min-h-lg-350px"
                style={{ backgroundImage: `url(${image.src})` }}
              ></div>
            </div>
          </div>
          <div className="d-flex flex-column flex-lg-row-fluid py-10">
            <div className="text-end">
              <span className="text-end text-muted pe-10">
                <a href="#" onClick={() => SwitchLang("ar")}>
                  <span className="symbol symbol-20px me-2 ms-2">
                    <Image className="rounded-1" src={eg} alt="Arabic" />
                  </span>
                </a>
                <a href="#" onClick={() => SwitchLang("en")}>
                  <span className="symbol symbol-20px me-2 ms-2">
                    <Image className="rounded-1" src={en} alt="English" />
                  </span>
                </a>
                <span style={{ fontSize: "12pt" }}>
                  <i className="far fa-user me-2 ms-2" style={{ fontSize: "12px" }}></i>{" "}
                  <a
                    href="#"
                    onClick={ResetClientCode}
                    className="text-decoration-underline text-muted"
                  >
                    {clientCode}
                  </a>
                </span>
              </span>
            </div>

            <div className="d-flex flex-center flex-column flex-column-fluid">
              <div className="w-lg-500px p-10 p-lg-15 mx-auto">
                <form
                  className="form w-100"
                  onSubmit={handleSubmit}
                  noValidate
                  method="post"
                  id="kt_sign_in_form"
                >
                  <div className="text-center mb-10">
                    <h1 className="text-dark mb-3">Sign In to Craft</h1>
                    <div className="text-gray-400 fw-semibold fs-4">
                      New Here?
                      <a href="#" className="link-primary fw-bold">
                        Create an Account
                      </a>
                    </div>
                  </div>

                  <div className="fv-row mb-10">
                    <label className="form-label fs-6 fw-bold text-dark">Email</label>
                    <input
                      className="form-control form-control-lg form-control-solid"
                      type="text"
                      name="Username"
                      id="Username"
                      autoComplete="off"
                      placeholder="Username"
                    />
                  </div>

                  <div className="fv-row mb-10">
                    <div className="d-flex flex-stack mb-2">
                      <label className="form-label fw-bold text-dark fs-6 mb-0">
                        Password
                      </label>
                      <a href="#" className="link-primary fs-6 fw-bold">
                        Forgot Password ?
                      </a>
                    </div>
                    <input
                      className="form-control form-control-lg form-control-solid"
                      type="password"
                      name="Password"
                      id="Password"
                      autoComplete="off"
                      placeholder="Password"
                    />
                  </div>

                  <div className="text-center">
                    <button
                      type="submit"
                      id="kt_sign_in_submit"
                      className="btn btn-lg btn-primary w-100 mb-5"
                    >
                      <span className="indicator-label">Continue</span>
                      <span className="indicator-progress">
                        Please wait...
                        <span className="spinner-border spinner-border-sm align-middle ms-2"></span>
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <div className="d-flex flex-center flex-wrap fs-6 p-5 pb-0">
              <div className="d-flex flex-center fw-semibold fs-6">
                <a
                  href="https://elnozom.com/"
                  className="text-muted text-hover-primary px-2"
                  target="_blank"
                >
                  About
                </a>
                <a
                  href="https://elnozom.com/"
                  className="text-muted text-hover-primary px-2"
                  target="_blank"
                >
                  Support
                </a>
                <a
                  href="https://elnozom.com/"
                  className="text-muted text-hover-primary px-2"
                  target="_blank"
                >
                  Purchase
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
