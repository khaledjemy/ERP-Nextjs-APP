import { cookies } from "next/headers";

const API_BASE_URL = process.env.API_BASE_URL;

interface RequestParams {
  endpoint: string;
  payload: any;
}

export class ApiController {
  static async sendRequest({ endpoint, payload }: RequestParams) {
    try {
      const requestBody = { ...payload };      
      const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });
      const cookieStore =await cookies();
      const result = await response.json();
      console.log("✅ API endpoint:", API_BASE_URL+"/"+endpoint);
      console.log("✅ API payload:", payload);
      console.log("✅ API Response:", result);
      if(result.message==="Session has expired."){
 
  cookieStore.set({
    name: "login",
    value: JSON.stringify({ sessionId: "expired" }),
    path: "/",
  });
      }else{
        (await cookieStore).delete("login");
      }
      return result;
    } catch (error) {
     console.error("❌ API Error:", error);
     throw new Error("فشل الاتصال بالسيرفر");
    }
  }
}

