import Swal, { SweetAlertIcon } from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

class AlertService {
  // ✅ تنبيه نجاح
  static success(message: string): void {
    Swal.fire({
      icon: "success" as SweetAlertIcon,
      title: "نجاح 🎉",
      html: message,
      confirmButtonText: "موافق",
      didOpen: () => {
        document.body.style.overflow = "auto";
        document.body.style.paddingRight = "0px";
      },
    });
  }

  // ❌ تنبيه خطأ
  static error(message: string): void {
    Swal.fire({
      icon: "error" as SweetAlertIcon,
      title: "خطأ ❌",
      html: message,
      confirmButtonText: "موافق",
      didOpen: () => {
        document.body.style.overflow = "auto";
        document.body.style.paddingRight = "0px";
      },
    });
  }

  // ⚠️ تأكيد قبل تنفيذ إجراء
  static confirm(message: string, onConfirm?: () => void): void {
    Swal.fire({
      title: "تأكيد",
      html: message,
      icon: "warning" as SweetAlertIcon,
      showCancelButton: true,
      confirmButtonText: "نعم",
      cancelButtonText: "إلغاء",
    }).then((result) => {
      if (result.isConfirmed && onConfirm) {
        onConfirm();
      }
    });
  }
}

export default AlertService;
