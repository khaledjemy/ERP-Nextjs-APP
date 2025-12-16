import { ApiController } from "@/lib/apiController";
import { CookieManager } from "@/lib/helpers/cookieManager";

export default class areasController {
 public  sessionParsed = CookieManager.get();
async  list(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Area/AreaSearch",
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
async  Areaid(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Area/AreaSearch",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        ...data},
        ...data,
        "action"        :  4,
        "areaID"     : data.id,
        
    },
  });

   return result;
}

async update(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Area/AreaEdit",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  2,
        "areaID": data['AreaNo'],
        "areaName": data['AreaName'],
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
    endpoint: "Area/AreaAdd",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  1,
        "areaName": data['AreaName'],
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






