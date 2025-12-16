import { ApiController } from "@/lib/apiController";
import { CookieManager } from "@/lib/helpers/cookieManager";

export default class usersController {
 public  sessionParsed = CookieManager.get();
async  list(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Employee/EmployeeSearch",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        ...data},
        ...data,
        "action"        :  4,},
  });

   return result;
}
async  user(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Employee/EmployeeSearch",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        ...data},
        ...data,
        "action"        :  4,},
  });

   return result;
}
async mandoubs(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Employee/EmployeeSearch",
    payload: {"rqm":{ "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
       },
        
        "action"        :  4,
        "mandoub"       :  true,
      },
  });

   return result;
}

async update(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Employee/EmployeeEdit",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  2,
        "empCode"       :  data["id"],
        "empName"       :  data["name"],
        "userName"      :  data["userName"],
        "jobName"       :  data["role"],
        "empPassword"   :  data["empPassword"],
        "casher"        :  data["Cashier"]==1?true:false,
        "account"       :  data["Accountant"]==1?true:false,
        "driver"        :  data["Driver"]==1?true:false,
        "mandoub"       :  data["Representative"]==1?true:false,
        "collector"     :  data["Collector"]==1?true:false,
        "waiter"        :  data["Waiter"]==1?true:false,
        "trukDriver"    :  data["TrukDriver"]==1?true:false,
        "email"         :  data["email"],
        "empBarCode"    :  data["empBarCode"],
        "fixEmpStore"   :  0,
        "active"        :  data["Status"]==1?true:false,
        "logged"        :  true,
    ...data,},
  });

  return result;
 
}
async Add(data: any){
 const result = await ApiController.sendRequest({
    endpoint: "Employee/EmployeeAdd",
    payload: {"rqm":{ 
        "sessionId": this.sessionParsed["sessionId"],
        password: this.sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  1,
        "empName"       :  data["name"],
        "userName"      :  data["userName"],
        "jobName"       :  data["role"],
        "empPassword"   :  data["empPassword"],
        "casher"        :  data["Cashier"]==1?true:false,
        "account"       :  data["Accountant"]==1?true:false,
        "driver"        :  data["Driver"]==1?true:false,
        "mandoub"       :  data["Representative"]==1?true:false,
        "collector"     :  data["Collector"]==1?true:false,
        "waiter"        :  data["Waiter"]==1?true:false,
        "trukDriver"    :  data["TrukDriver"]==1?true:false,
        "email"         :  data["email"],
        "empBarCode"    :  data["empBarCode"],
        "fixEmpStore"   :  0,
        "active"        :  data["Status"]==1?true:false,
        "logged"        :  true,
    ...data,},
  });

  return result;
 
}

}






