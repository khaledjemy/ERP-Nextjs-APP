import { ApiController } from "@/lib/apiController";
import { CookieManager } from "@/lib/helpers/cookieManager";
import { cookies } from "next/headers";
import { Encryption } from "@/lib/encryption";

export default class branchesController {
 public  sessionParsed = CookieManager.get();
async  list(data: any){
    const cookieStore = cookies();
    const savedCookie = cookieStore.get("erp_session");

    if (!savedCookie) {
        throw new Error("⚠️ لا يوجد كوكي مسجل باسم erp_session");
    }

    const decrypted = Encryption.decrypt(savedCookie.value);
    const sessionData = JSON.parse(decrypted);

 const result = sessionData.branches;

   return result;
}
async  Brancheid(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Branche/BrancheSearch",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        ...data},
        ...data,
        "action"        :  4,
        "BrancheID"     : data.id,
        
    },
  });

   return result;
}

async update(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Branche/BrancheEdit",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  2,
        "BrancheID": data['BrancheNo'],
        "BrancheName": data['BrancheName'],
        "sectionNo": data['SectionNo'],
        "deliveryServiceToStore": Number( data['DeliveryServiceToStore']),
        "deliveryServiceToDistributor": data['DeliveryServiceToDistributor'],
        "deliveryServiceTotal": data['DeliveryServiceTotal'],
        "apply": data["Apply"] === true ? true : false,
    ...data,},
  });

  return result;
 
}
async Add(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Branche/BrancheAdd",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  1,
        "BrancheName": data['BrancheName'],
        "sectionNo": data['SectionNo'],
        "deliveryServiceToStore": Number( data['DeliveryServiceToStore']),
        "deliveryServiceToDistributor": data['DeliveryServiceToDistributor'],
        "deliveryServiceTotal": data['DeliveryServiceTotal'],
        "apply": data["Apply"] === true ? true : false,
    ...data,},
  });

  return result;
 
}

}






