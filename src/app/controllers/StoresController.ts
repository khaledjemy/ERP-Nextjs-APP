import { ApiController } from "@/lib/apiController";
import { CookieManager } from "@/lib/helpers/cookieManager";

export default class storesController {
 public  sessionParsed = CookieManager.get();
async  list(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "StorCode/StoreCodeList",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        ...data},
        ...data,
        "action":  4,},
  });

   return result;
}
async  Storeid(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "StorCode/StoreCodeByCode",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        ...data},
        ...data,
        "action"        :  4,
        "code"     : data.id,
        
    },
  });

   return result;
}

async update(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "StorCode/StoreCodeEdit",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  2,
        "storeCode1"       : Number(data["StoreCode"]),
        "storeName"        : data["StoreName"],
        "branchId"         : data["BranchCode"],
        "stcAccountSerial" : data["FatherCode"],
        "stcSalesCost"     : data["StcSalesCost"],
        "addressSerial"    : 0,
        "etaStoreCode"     : 0,
        "posflag"          : false,
    },
  });

  return result;
 
}
async Add(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "StorCode/StoreCodeAdd",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  1,
        "storeCode1"       : 0,
        "storeName"        : data["StoreName"],
        "branchId"         : data["BranchCode"],
        "stcAccountSerial" : data["FatherCode"],
        "stcSalesCost"     : data["StcSalesCost"],
        "addressSerial"    : 0,
        "etaStoreCode"     : 0,
        "posflag"          : false,},
  });

  return result;
 
}

}






