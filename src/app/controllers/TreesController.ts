import { ApiController } from "@/lib/apiController";
import { CookieManager } from "@/lib/helpers/cookieManager";

export default class treesController {
 public  sessionParsed = CookieManager.get();
async  list(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Functions/RptGLTrailBalance",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        ...data},
       "Child"     : 0,
       "IsChild"  : 0,
       "Level"    : 7,
       "AccNo"    : 0,
        ...data,
        "action":  4,},
  });

   return result;
}
async  Treeid(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "StorCode/TreeCodeByCode",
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
    endpoint: "Tree/TreeEdit",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  2,
        "TreeID": data['TreeNo'],
        "TreeName": data['TreeName'],
        "sectionNo": data['SectionNo'],
        "deliveryServiceToTree": Number( data['DeliveryServiceToTree']),
        "deliveryServiceToDistributor": data['DeliveryServiceToDistributor'],
        "deliveryServiceTotal": data['DeliveryServiceTotal'],
        "apply": data["Apply"] === true ? true : false,
    ...data,},
  });

  return result;
 
}
async Add(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Tree/TreeAdd",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  1,
        "TreeName": data['TreeName'],
        "sectionNo": data['SectionNo'],
        "deliveryServiceToTree": Number( data['DeliveryServiceToTree']),
        "deliveryServiceToDistributor": data['DeliveryServiceToDistributor'],
        "deliveryServiceTotal": data['DeliveryServiceTotal'],
        "apply": data["Apply"] === true ? true : false,
    ...data,},
  });

  return result;
 
}

}






