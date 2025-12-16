 const table3 = $('#kt_ecommerce_products_table_Move').DataTable();
    $('#tblSearch').on('keyup', function () {
    let searchTerm = $(this).val();
    let colIndex = []; 
    table3.search(searchTerm, false, true)
        .draw();
                   KTMenu.createInstances();

});
function Add_Move(data,url,Alldataform){
     $('#kt_modal_edit_project').modal('hide');
    var formData= url;
    // console.log(formData.get('additionKind'));
    addRowWithId([data,formData.get('moveDate'),formData.get('moveType'),formData.get('empCode'),formData.get('amount'),formData.get('commaent'),ActionsB(data,"popup_tables","Delete","Move","Move")],data,"kt_ecommerce_products_table_Move");
        KTMenu.createInstances();

}
function Edit_Move(data,url,Alldataform){
     $('#kt_modal_edit_project').modal('hide');
          var formData= url;
          
          if(data['Result']=="Updated"){
          updateRow(formData.get('ID'),[formData.get('ID'),formData.get('moveDate'),formData.get('moveType'),formData.get('empCode'),formData.get('amount'),formData.get('commaent'),
          ActionsB(formData.get('ID'),"popup_tables","Delete","Move","kt_ecommerce_products_table_Move",'Move')
          ],"kt_ecommerce_products_table_Move");
           KTMenu.createInstances();
        }

}
function Delete_Move(data,url,Alldataform){
    var formData= Alldataform;
                     result=JSON.parse(data);
          if(result['Result']=="Deleted"){
          delRowWithId(formData.get("ID"),"kt_ecommerce_products_table_Move")
           KTMenu.createInstances();
          }

}





        