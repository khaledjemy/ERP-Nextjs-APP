import { ApiController } from "@/lib/apiController";
import { CookieManager } from "@/lib/helpers/cookieManager";

export default  class AccountsController {
   private async getSession() {
    return CookieManager.get(); // ✅    request scope
  }

 private async getList(code: number, data: any = {}) {
   const  sessionParsed = await this.getSession();
    return await ApiController.sendRequest({
      endpoint: "AccMs01/AccMs01List",
      payload: {
        rqm: {
          sessionId: sessionParsed["sessionId"],
          password: sessionParsed["password"],
          encrypted: 0,
          compressed: 0,
          ...data,
        },
        action: 4,
        code,
      },
    });
  }

  Customers(data: any = {}) { return this.getList(1, data); }
  Suppliers(data: any = {}) { return this.getList(2, data); }
  Expenses(data: any = {}) { return this.getList(3, data); }
  Banks(data: any = {}) { return this.getList(4, data); }
  Safes(data: any = {}) { return this.getList(5, data); }
  Others(data: any = {}) { return this.getList(6, data); }

  
  
async  Accountid(data: any){
     const  sessionParsed = await this.getSession();

 const result = await ApiController.sendRequest({
    endpoint: "AccMs01/AccMs01GetBySerial",
    payload: {"rqm":{ "sessionId": sessionParsed["sessionId"],
        password: sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,
        },
        "code"     : data.id,
    },
  });

   return result;
}

async update(data: any){
     const  sessionParsed = await this.getSession();

 const result = await ApiController.sendRequest({
    endpoint: "AccMs01/AccMs01Edit",
    payload: {"rqm":{ 
        "sessionId": sessionParsed["sessionId"],
        "password": sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"          : 2,
        "accountCode"     : data['AccountCode'],
        "accountType"     : Number(data['Type']),
        "accountName"     : data['AccountName'],
        "taxNo"           : data['SalesTax']||"",
        "branchId"        : 1,
        "father_Code"     : 0,
        "fDate"           : "",
        "lDate"           : "",
        "level_No"        : 0,
        "isChild"         : 0,
        "acc_No"          : 0,
        "codeInFather"    : 0,
        "arrange"         : 0,
        "dbt"             : 0,
        "crdt"            : 0,
        "sDbt"            : data['Dbt'],
        "sCrdt"           : data['Crdt']||0,
        "serial"          : data['Serial'],
        "crdtLimits"      : data['CreditLimit'],
        "rpresentCode"    : data['RepresentativeCode'],
        "usePrintBalance" : data['PrintBalance'],
        "useClientPoints" : data['CustomerPoints'],
        "bankAccNo"       : data['BankAccNo']||"",
        "bankBranchName"  : "",
        "accRepresent"    : data['AccRepresent'],
        "notes"           : data['Notes'],
        "defaultCurrency":data['CurChrc'],
      },
  });

  return result;
 
}
async Add(data: any){
     const  sessionParsed = await this.getSession();

 const result = await ApiController.sendRequest({
    endpoint: "AccMs01/AccMs01Add",
    payload: {"rqm":{ 
        "sessionId": sessionParsed["sessionId"],
        "password": sessionParsed["password"],
        "encrypted": 0,
        "compressed": 0,},
        "action"        :  1,
        "accountName"     : data['AccountName'],
        "accountType"     : Number(data['Type']),
        "taxNo"           : data['SalesTax']||"",
        "branchId"        : 1,
        "father_Code"     : data['FatherCodeSerial'],
        "fDate"           : "",
        "lDate"           : "",
        "level_No"        : 0,
        "isChild"         : 0,
        "acc_No"          : 0,
        "codeInFather"    : 0,
        "arrange"         : 0,
        "dbt"             : 0,
        "crdt"            : 0,
        "sDbt"            : data['Dbt'],
        "sCrdt"           : data['Crdt']||0,
        "serial"          : data['Serial'],
        "crdtLimits"      : data['CreditLimit'],
        "rpresentCode"    : data['RepresentativeCode'],
        "usePrintBalance" : data['PrintBalance'],
        "useClientPoints" : data['CustomerPoints'],
        "bankAccNo"       : data['BankAccNo']||"",
        "bankBranchName"  : "",
        "accRepresent"    : String(data['AccRepresent']),
        "notes"           : data['Notes'],
        "defaultCurrency":data['CurChrc'],
    },
  });

  return result;
 
}

}






