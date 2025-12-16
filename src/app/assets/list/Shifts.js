 const table2 = $('#kt_ecommerce_products_table_Shifts').DataTable();
    $('#tblSearch').on('keyup', function () {
    const table3 = $('#kt_ecommerce_products_table_Shifts').DataTable();

    let searchTerm = $(this).val();
    let colIndex = 1; 
    table3.search(searchTerm,false,true).draw();
 

});
$("#Not, #Act, #Shiftsnew").off('click').on('click', function () {
  $("#Not, #Act").attr("disabled","disabled");
if (this.id == 'Act') {
    $('#Act').attr("data-active", "true").addClass("bg-secondary");
    $('#Not').attr("data-active", "false").removeClass("bg-secondary").addClass("bg-light");
    
} else if (this.id == 'Not') {
    $('#Not').attr("data-active", "true").addClass("bg-secondary");
    $('#Act').attr("data-active", "false").removeClass("bg-secondary").addClass("bg-light");
}
 
    var Active = (this.id == 'Act'||this.id == 'Shiftsnew') ? "Active" : "not";
    var Branchselect= $('#Branchselect').val();
    var formData = new FormData();
    formData.append("Active", Active);
    formData.append("BranchID", Branchselect);

    (async () => {
        try {
            var response = await AjaxReqForAll('ShiftsActiveNot', 'POST', formData, 'none');
            var data=  JSON.parse(response);
                $("#Not, #Act").removeAttr("disabled");

           // console.log(data);
        let table = $('#kt_ecommerce_products_table_Shifts').DataTable({
        destroy: true,
        data: [], 
        columns: [
            { data: 'EmpID',
               render: function (data, type, row, meta) {
                return '';}
             }, 
            { data: 'ShiftName' },
            { data: 'EmpName' },
            { data: 'EmpID', 
              render: function (data, type, row, meta) {
                  return ActionsB(data, 'popup_tables', 'Delete', 'Shifts', 'Shifts');
              }
            }
        ],
          createdRow: function (row, data, dataIndex) {
        $(row).attr("id",'kt_ecommerce_products_table_Shifts' +'_row_'+ data.EmpID);
    }
    });

    table.clear().rows.add(data).draw();
    $("#Not, #Act").removeAttr("disabled");
    table.on('draw.dt', function () {
      KTMenu.createInstances();
    });
    KTMenu.createInstances();

        } catch (e) {
            console.error("حدث خطأ:", e);
        }
    })();
});
$("#Branchselect").off('change').on('change', function () {
    var branchValue = $(this).val();
    
   var not =$('#Not').attr('data-active');
   var act =$('#Act').attr('data-active');
   //console.log(act);
    var Active = (act== 'true') ? "Active" : "not";
    var formData = new FormData();
    formData.append("Active", Active);
    formData.append("BranchID", branchValue);

    (async () => {
        try {
            var response = await AjaxReqForAll('ShiftsActiveNot', 'POST', formData, 'none');
         var data=  JSON.parse(response)
           // console.log(data);
        let table = $('#kt_ecommerce_products_table_Shifts').DataTable({
        destroy: true,
        data: [], 
        columns: [
            { data: 'EmpID',
               render: function (data, type, row, meta) {
                return '';}
             }, 
            { data: 'ShiftName' },
            { data: 'EmpName' },
            { data: 'Actions', 
              render: function (data, type, row, meta) {
                  return ActionsB(data, 'popup_tables', 'Delete', 'Shifts', 'Shifts');
              }
            }
        ],
         createdRow: function (row, data, dataIndex) {
        $(row).attr("id",'kt_ecommerce_products_table_Shifts' +'_row_'+ data.EmpID);
    }
    });

    table.clear().rows.add(data).draw();
    table.on('draw.dt', function () {
    KTMenu.createInstances();
});
    KTMenu.createInstances();
        } catch (e) {
            console.error("حدث خطأ:", e);
        }
    })();
});

function Add_Shifts(data,url){
        var formData= url;
        var   result= JSON.parse(data);
          if(result['Result']=="Inserted"){
            if ( $.fn.dataTable.isDataTable('#kt_ecommerce_products_table_Shifts') ) {
            var tablea= $('#kt_ecommerce_products_table_Shifts').DataTable();
            tablea.row.add({
                EmpID: formData.get('employeeSelect'),
                ShiftName: formData.get('ShiftName'),
                EmpName: formData.get('EmpName'),
                EmpID: ActionsB(formData.get('employeeSelect'),"popup_tables","Delete","Shifts","Shifts")
            }).draw();
              } else {
              addRowWithId([formData.get('employeeSelect'),formData.get('ShiftName'),formData.get('EmpName'),
              ActionsB(formData.get('employeeSelect'),"popup_tables","Delete","Shifts","Shifts")
              ],formData.get('employeeSelect'),"kt_ecommerce_products_table_Shifts");
                  }
            $('#kt_modal_edit_project').modal('hide');

            
          }
    
}

function Edit_Shifts(data,url){
    
   // console.log(data)
    var formData= url;
           var   result= (data);
           var result2= JSON.parse(data);
           console.log(result)
          if(result2=="Updated" ||result['Result']=="Updated" ){
           setTimeout(()=>{
            $("#save_all_pages").removeAttr("disabled")},300);
//console.log(formData.get('ID'))

          $('#kt_modal_edit_project').modal('hide');
              var ddataTable = $('#kt_ecommerce_products_table_Shifts').DataTable();
              var rowId = '#kt_ecommerce_products_table_Shifts_row_'+ (formData.get('ID'));
              var row = ddataTable.row(rowId);
              var oldData = row.data();  
            if (oldData && typeof oldData === 'object' && !Array.isArray(oldData)) {
              row.data({
                EmpID: formData.get('ID'),
                ShiftName: formData.get('ShiftName'),
                EmpName: formData.get('EmpName'),
                Actions: ActionsB(formData.get('ID'),"popup_tables","Delete","Shifts","Shifts")
            }).draw();
             }else{
             //console.log("norender")
              updateRow(formData.get('ID'),
                [formData.get('ID'),
                formData.get('ShiftName'),formData.get('EmpName'),
                ActionsB(formData.get('ID'),"popup_tables","Delete","Shifts","Shifts")],
                "kt_ecommerce_products_table_Shifts");
             }
        }else{
           if(JSON.parse(result)['Result']=="Inserted"){
         // console.log(result);
         // componant("Add_Shifts",result,formData);
         Add_Shifts(data,url);
        }}



}

function Delete_Shifts(data,url,Alldataform){
     var formData= Alldataform;
          result=JSON.parse(data);
          if(result['Result']=="Deleted"){
          //  notifcationtoastr(L["DataUpdated"],5000,false,"top-left","success");
            delRowWithId(formData.get("ID"),"kt_ecommerce_products_table_Shifts")
          }    

}
     
        