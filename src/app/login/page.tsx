"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import img from "@/app/assets/img/logo-white.png";
import image from "@/app/assets/media/illustrations/sigma-1/17.png";
import eg from "@/app/assets/media/flags/egypt.svg";
import en from "@/app/assets/media/flags/united-kingdom.svg";

export default function Login() {
  const router = useRouter();
  const [clientCode, setClientCode] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedCode = localStorage.getItem("ClientCode");
      if (storedCode) {
        setClientCode(storedCode);
        router.push("/login/signin");
      }
    }
  }, [router]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const code = e.target.ClientCode.value;

    if (code && code.trim() !== "") {
      localStorage.setItem("ClientCode", code);
      document.cookie = `ClientCode=${code}; path=/; max-age=${365 * 24 * 60 * 60}`;
      router.push("/login/signin");
    }
  };

  const SwitchLang = ( lang) => {
    localStorage.setItem("lang", lang);
    window.location.reload();
  };

  const ResetClientCode = () => {
    localStorage.removeItem("ClientCode");
    setClientCode("");
  };

  return (
    <div className="d-flex flex-column flex-root h-100">
      <div className="d-flex flex-column flex-lg-row flex-column-fluid h-100">
        {/* الجزء الأزرق على الشمال */}
        <div className="d-flex flex-column flex-lg-row-auto bg-primary w-xl-600px positon-xl-relative">
          <div className="d-flex flex-column position-xl-fixed top-0 bottom-0 w-xl-600px scroll-y">
            <div className="d-flex flex-row-fluid flex-column text-center p-5 p-lg-10 pt-lg-20">
              <a href="/" className="py-2 py-lg-20">
                <Image alt="Logo" src={img} className=" h-30px h-lg-35px w-25 w-lg-50" />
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
          <div className="text-end pe-10">
            <a href="#" onClick={() => SwitchLang("ar")}>
              <span className="symbol symbol-20px me-2 ms-2">
                <img className="rounded-1" src={eg.src} alt="AR" />
              </span>
            </a>
            <a href="#" onClick={() => SwitchLang("en")}>
              <span className="symbol symbol-20px me-2 ms-2">
                <img className="rounded-1" src={en.src} alt="EN" />
              </span>
            </a>

            {clientCode && (
              <span style={{ fontSize: "12pt" }}>
                <i
                  className="far fa-user me-2 ms-2"
                  style={{ fontSize: "12px" }}
                ></i>{" "}
                <a
                  href="#"
                  onClick={ResetClientCode}
                  className="text-decoration-underline text-muted"
                >
                  {clientCode}
                </a>
              </span>
            )}
          </div>

          <div className="d-flex flex-center flex-column flex-column-fluid">
            <div className="w-lg-500px p-10 p-lg-15 mx-auto">
              <form
                onSubmit={handleSubmit}
                className="form w-100"
                id="kt_sign_in_form"
              >
                <div className="text-left mb-5">
                  <h1 className="text-dark mb-3">Hello Again!</h1>
                  <div className="fw-semibold fs-4">
                    Please enter your account number
                  </div>
                </div>

                <div className="fv-row mb-10">
                  <div className="position-relative">
                    <input
                      className="form-control form-control-lg form-control-solid px-15 rounded-start-5 rounded-end-5"
                      type="text"
                      name="ClientCode"
                      id="ClientCode"
                      autoComplete="off"
                      placeholder="Account Number"
                    />
                    <div className="position-absolute translate-middle-y top-50 start-0 mx-3">
                      <i className="far fa-user fs-2x text-secondary "></i>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    id="kt_sign_in_submit"
                    className="btn btn-lg btn-primary w-100 mb-5 rounded-end-5 rounded-start-5"
                  >
                    <span className="indicator-label">Next</span>
                    <span className="indicator-progress">
                      Please wait...
                      <span className="spinner-border spinner-border-sm align-middle ms-2"></span>
                    </span>
                  </button>
                  <div className="text-center text-muted fw-bold mb-5">
                    Forget Account Number?
                  </div>
                </div>
              </form>
            </div>
          </div>

          <div className="d-flex flex-center flex-wrap fs-6 p-5 pb-0">
            <div className="d-flex flex-center fw-semibold fs-6">
              <span className="text-gray-400">Don’t have NZ account?</span>
              <a href="#" className="text-primary text-hover-primary px-2">
                Try for free
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
