import { ApiController } from "@/lib/apiController";
import { CookieManager } from "@/lib/helpers/cookieManager";

export default class CurrencysController {
 public  sessionParsed = CookieManager.get();
async  list(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Currencies/CurrencieSearch",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        ...data},
        ...data,
        "action":  4,
        "curCode": 0,
        "curName": "",
        "curChrc": "",
        "curRatio": 0 },
  });

   return result;
}
async  Currencyid(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Currencies/CurrencieSearch",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        ...data},
        ...data,
        "action"        :  4,
        "curCode": data.id,
        "curName": "",
        "curChrc": "",
        "curRatio": 0
    },
  });

   return result;
}

async update(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Currencies/CurrencieEdit",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  2,
        "curCode": data['curCode'],
        "curName": data['curName'],
        "curChrc": data['curChrc'],
        "curRatio": data['curRatio']
    },
  });

  return result;
 
}
async Add(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Currencies/CurrencieAdd",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  1,
        "curCode": 0,
        "curName": data['curName'],
        "curChrc": data['curChrc'],
        "curRatio": data['curRatio']
},
  });

  return result;
 
}

}






