import { ApiController } from "@/lib/apiController";
import { CookieManager } from "@/lib/helpers/cookieManager";

export default class ContactsController {
 public  sessionParsed = CookieManager.get();
async  listPhone(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "AccPhones/AccPhonesByGetBySerial",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action":  4,
        "code": data.id,
},
  });

   return result;
}
async  listContact(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "AccContact/AccContactGetBySerial",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action":  4,
        "code": data.id,
},
  });

   return result;
}
async listAddress(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "AccountAddress/AccountAddressGetByAccSerial",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action":  4,
        "code": data.id,
},
  });

   return result;
}
async  Contactid(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Contact/ContactSearch",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        ...data},
        ...data,
        "action"        :  4,
        "ContactID"     : data.id,
        
    },
  });

   return result;
}

async updateContact(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "AccContact/AccContactEdit",
    payload: {"rqm":{ 
         "sessionId": this.sessionParsed["sessionId"],
         "password": this.sessionParsed["password"],
         "encrypted": 0,
         "compressed": 0,},
         "action"        :  2,
         "serial": data.Serial||0,
         "accSerial": data.AccSerial,
         "email": data.Email,
         "whatsApp": data.WhatsApp,
         "facebook": data.Facebook,
         "telegram": data.Telegram,
         "instagram": data.Instagram,
         "twitter": data.Twitter,
         "linkedIn": data.LinkedIn,
},
  });
   // console.log(`resulttttt`,JSON.parse(result.data)[0].Result);

  if(JSON.parse(result.data)[0].Result==="Falied Serial not valid") {return this.AddContact(data);

  }else{
  return result;
  }
 // console.log(`resulttttt`,result);

 
}
async AddContact(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "AccContact/AccContactAdd",
    payload: {"rqm":{ 
         "sessionId": this.sessionParsed["sessionId"],
         "password": this.sessionParsed["password"],
         "encrypted": 0,
         "compressed": 0,},
         "action"        :  2,
         "serial": data.Serial||0,
         "accSerial": data.AccSerial,
         "email": data.Email,
         "whatsApp": data.WhatsApp,
         "facebook": data.Facebook,
         "telegram": data.Telegram,
         "instagram": data.Instagram,
         "twitter": data.Twitter,
         "linkedIn": data.LinkedIn,
},
  });
 // console.log(`resulttttt`,result);
  return result;
 
}
async updatePhone(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "AccContact/AccContactEdit",
    payload: {"rqm":{ 
         "sessionId": this.sessionParsed["sessionId"],
         "password": this.sessionParsed["password"],
         "encrypted": 0,
         "compressed": 0,},
         "action"        :  2,
         "serial": data.Serial,
         "accountSerial": data.accountSerial,
         "tel": data.tel,
},
  });

  return result;
 
}


async AddPhone(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "AccPhones/AccPhonesAdd",
    payload: {"rqm":{ 
         "sessionId": this.sessionParsed["sessionId"],
         "password": this.sessionParsed["password"],
         "encrypted": 0,
         "compressed": 0,},
         "action": 1,
         "accountSerial": data.accountSerial,
         "tel": data.tel,
    ...data,},
  });

  return result;
 
}
async deletePhone(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "AccPhones/AccPhonesDel",
    payload: {"rqm":{ 
         "sessionId": this.sessionParsed["sessionId"],
         "password": this.sessionParsed["password"],
         "encrypted": 0,
         "compressed": 0,},
         "action": 3,
         "accountSerial": data.accountSerial,
         "serial": data.serial,
            ...data,},
  });

  return result;
 
}
async AddAddress(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "AccountAddress/AccountAddressAdd",
    payload: {"rqm":{ 
         "sessionId": this.sessionParsed["sessionId"],
         "password": this.sessionParsed["password"],
         "encrypted": 0,
         "compressed": 0,},
         "action"          : 1,
         "acc_Serial"      : Number(data["acc_Serial"]),
         "rowNo"           : data["RowNo"],
         "flatNo"          : data["FlatNo"],
         "buildingNo"      : data["BuildingNo"],
         "street"          : data["Street"],
         "sectionSerial"   : Number(data["SectionNo"]),
         "areaSerial"      : Number(data["AreaID"]),
         "mainAddress"     : data["MainAddress"]?true:false,

      },
  });

  return result;
 
}
async EditAddress(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "AccountAddress/AccountAddressEdit",
    payload: {"rqm":{ 
         "sessionId": this.sessionParsed["sessionId"],
         "password": this.sessionParsed["password"],
         "encrypted": 0,
         "compressed": 0,},
         "action"          : 1,
         "addSerial"          : Number(data["Serial"]),
         "acc_Serial"      : Number(data["acc_Serial"]),
         "rowNo"           : data["RowNo"],
         "flatNo"          : data["FlatNo"],
         "buildingNo"      : data["BuildingNo"],
         "street"          : data["Street"],
         "sectionSerial"   : Number(data["SectionNo"]),
         "areaSerial"      : Number(data["AreaID"]),
         "mainAddress"     : data["MainAddress"]?true:false,
      },
  });

  return result;
 
}

}






