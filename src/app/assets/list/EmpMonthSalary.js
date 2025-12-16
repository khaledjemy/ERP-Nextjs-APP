    const table0 = $('#kt_ecommerce_products_table_EmpMonthSalary').DataTable();
    $("#fromm").flatpickr({
        allowInput: true,
        dateFormat: "d-m-Y H:i",
       });
$("#too").flatpickr({
        allowInput: true,
        dateFormat: "d-m-Y H:i",
       });

$('#filterno').off('click').on('click',function(){
 // $(this).append(loaderhtml());
  $(this).attr("data-kt-indicator","on");
  $(this).attr("disabled","disabled");

var formData= new FormData()||0;
var Branch = $('#Branchselect').val()||0;
formData.append("Branch",Branch);
formData.append("From",$('#fromm').val());
formData.append("To",$('#too').val());
(async () =>{
  
try{
    var EmpMonthSalary= await AjaxReqForAll('EmpMonthSalary', 'POST', formData, "same");
  var empsdata = JSON.parse(EmpMonthSalary); 
var newdata = empsdata.map(function(emp){
    return [
         emp.EmpCode,
         emp.EmpName,
         emp.Dayin,
         emp.EmpSalary,
         emp.DaySal,
         emp.MSalary,
         emp.TAdd,
         emp.Tdisc,
         emp.netSalary
    ];
});

 table0.clear();
 table0.rows.add(newdata);
 table0.draw(); 
}catch (e) {
  console.log((e.message));
  
                notifcationtoastr(e.message|| e,5000,false,"top-left","error");

      }   

})();

});
    $('#tblSearch').on('keyup', function () {
    let searchTerm = $(this).val();
    let colIndex = 1; 
    table0.column(colIndex)
        .search(searchTerm, true, false)
        .draw();
         KTMenu.createInstances();
});