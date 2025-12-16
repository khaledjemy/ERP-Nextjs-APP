import { ApiController } from "@/lib/apiController";
import { CookieManager } from "@/lib/helpers/cookieManager";

export default class unitsController {
 public  sessionParsed = CookieManager.get();
async  list(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Units/UnitsSearch",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        },
        "action":  4,

        },
  });

   return result;
}
async  Unitid(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Units/UnitsSearch",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        ...data},
        ...data,
        "action"        :  4,
        "unitCode"     : data.id,
        
    },
  });

   return result;
}

async update(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Units/UnitsEdit",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action": 2,
    ...data,},
  });

  return result;
 
}
async Add(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Units/UnitsAdd",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  1,
        "UnitCode": Number( data['UnitCode']),
        "UnitName": String( data['UnitName']),
        "WeightUnit": Boolean(data['WeightUnit']),
    },
  });

  return result;
 
}

}






