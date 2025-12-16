 const table4 = $('#kt_ecommerce_products_table_Disc').DataTable();
    $('#tblSearch').on('keyup', function () {
    let searchTerm = $(this).val();
    let colIndex = 1; 
    table4.column(colIndex)
        .search(searchTerm, true, false)
        .draw();
                   KTMenu.createInstances();

});

function Add_Disc(data,url,Alldataform){
$('#kt_modal_edit_project').modal('hide');
var formData= url;
// console.log(formData.get('DiscounName'));
addRowWithId([data,formData.get('DiscounName'),formData.get('EmpName'),formData.get('DiscountDate'),formData.get('DisValue'),ActionsB(data,"popup_tables","Delete","Disc","Disc")],data,"kt_ecommerce_products_table_Disc");
    KTMenu.createInstances();
}

function Edit_Disc(data,url,Alldataform){
      $('#kt_modal_edit_project').modal('hide');
          var formData= url;
        //  console.log(data);
        var result= JSON.parse(data);
          if(result['Result']=="Updated Successfully"){
           notifcationtoastr(L["DataUpdated"] ,5000,false,"top-left","success");
            updateRow(formData.get('ID'),[formData.get('ID'),formData.get('DiscounName'),formData.get('EmpName'),formData.get('DiscountDate'),formData.get('DisValue'),
            ActionsB(formData.get('ID'),"popup_tables","Delete","Disc","kt_ecommerce_products_table_Disc",'Disc')
            ],"kt_ecommerce_products_table_Disc");
            KTMenu.createInstances();
          }

}

function Delete_Disc(data,url,Alldataform){
  var formData= Alldataform;
           result=JSON.parse(data);
          if(result['Result']=="Deleted Successfully"){
          delRowWithId(formData.get("ID"),"kt_ecommerce_products_table_Disc")
           KTMenu.createInstances();
          }
}
        