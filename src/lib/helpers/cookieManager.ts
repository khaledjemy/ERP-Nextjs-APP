import { cookies } from "next/headers";
import { Encryption } from "@/lib/encryption";

export class CookieManager {
  private static cookieName = "erp_session";

 
  static set(sessionData: any) {
    const cookieStore =  cookies();
    const encrypted = Encryption.encrypt(JSON.stringify(sessionData));

    cookieStore.set({
      name: this.cookieName,
      value: encrypted,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
    });
  }

  static get() {
    const cookieStore = cookies();
    const savedCookie = cookieStore.get(this.cookieName);

    if (!savedCookie) {
      throw new Error("⚠️ لا يوجد كوكي مسجل باسم "+this.cookieName);
    }

    const decrypted = Encryption.decrypt(savedCookie.value);
    return JSON.parse(decrypted);
  }


  static delete() {
    const cookieStore = cookies();
    cookieStore.delete(this.cookieName);
  }

  static update(newData: any) {
    this.set(newData);
  }
}
