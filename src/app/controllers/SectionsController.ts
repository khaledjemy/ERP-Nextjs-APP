import { ApiController } from "@/lib/apiController";
import { CookieManager } from "@/lib/helpers/cookieManager";

export default class sectionsController {
 public  sessionParsed = CookieManager.get();
async  list(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Section/SectionSearch",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        ...data},
        ...data,
        "action":  4,
        "sectionNo"     : 0,
        "sectionName"   : "",
        "governorateNo" : 0},
  });

   return result;
}
async  Sectionid(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Section/SectionSearch",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        ...data},
        ...data,
        "action"        :  4,
        "sectionNo"     : data.id,
        
    },
  });

   return result;
}

async update(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Section/SectionEdit",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  2,
        "sectionNo": data['SectionCode'],
        "sectionName": data['SectionName'],
    ...data,},
  });

  return result;
 
}
async Add(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Section/SectionAdd",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  1,
        "sectionName": data['SectionName'],
    ...data,},
  });

  return result;
 
}

}






