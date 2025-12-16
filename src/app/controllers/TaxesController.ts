import { ApiController } from "@/lib/apiController";
import { CookieManager } from "@/lib/helpers/cookieManager";

export default class taxesController {
 public  sessionParsed = CookieManager.get();
async  list(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "TaxType/EtaTaxTypeSearch",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        ...data},
        ...data,
        "action":  4,
},
  });

   return result;
}
async  Taxeid(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "TaxType/EtaTaxTypeSearch",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        ...data},
        ...data,
        "action"        :  4,
        "taxSerial"     : data.id,
        
    },
  });

   return result;
}

async update(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "TaxType/EtaTaxTypeEdit",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  2,
        "taxSerial": data["Serial"],
        "taxType": data["TaxType"],
        "brief": data["NameAR"],
        "briefEn": data["NameEN"],
        "parentTaxType": data["ParantTaxType"],
        "isTaxable": data["isTaxable"]=== true ? true : false,
        "active": data["Active"]=== true ? true : false,

    ...data,},
  });

  return result;
 
}
async Add(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "TaxType/EtaTaxTypeAdd",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  1,
        "TaxeName": data['TaxeName'],
    ...data,},
  });

  return result;
 
}

}






