import { ApiController } from "@/lib/apiController";
import { Encryption } from "@/lib/encryption";
import { CookieManager } from "@/lib/helpers/cookieManager";

export default class loginController {
  async login(data: any) {
    const result = await ApiController.sendRequest({
      endpoint: "Clients/Login",
      payload: {
        ...data,
        EmpBarCode: "",
        empPinCode: 0,
        deviceID: 0,
      },
    });

    const data1 = Encryption.decrypt(result.data);
    const data2 = Encryption.decrypt(result.cLicenses);

    const userInfo = JSON.parse(data1)[0];
    const licenseInfo = JSON.parse(data2);

    const sessionData = {
      sessionId: userInfo.SessionId,
      userName: userInfo.UserName,
      password: data.password,
      branches: JSON.parse(licenseInfo.Branchpos),
    };

if(sessionData.sessionId){
CookieManager.set(sessionData);
  return {status: result.status, message: result.message,login:userInfo.Logged,result:userInfo.Result};

}else{
   // console.log(result);
  return {status: result.status, message: result.message,login:userInfo.Logged,result:userInfo.Result};
}
   
    return result;
  }


}
