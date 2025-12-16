 const table = $('#kt_ecommerce_products_table_Attendance').DataTable();
     $(document).one('click', '.row-check', function () {
    notifcationtoastr("تم اختيار العناصر التي لا ترحل",5000,false,"top-left","warning");
});
    if (table.data().count() > 0) {
    $('#migration').removeAttr('disabled');
    }
    $('#tblSearch').on('keyup', function () {
    let searchTerm = $(this).val();
    let colIndex = 1; 
 


    table.column(colIndex)
        .search(searchTerm, true, false)
        .draw();
});

$("#fromm").flatpickr({
        allowInput: true,
        dateFormat: "d-m-Y H:i",
       });
$("#too").flatpickr({
        allowInput: true,
        dateFormat: "d-m-Y H:i",
       });
function migration(){

        swal.fire({
              title: '<?=$L["AreYouSure"]?>',
              text: 'هل تريد ترحيل هذه البيانات ؟',
              icon: 'error',
              buttonsStyling: false,
              showCancelButton: true,
              confirmButtonText: "ترحيل",
              cancelButtonText: '<?=$L["Cancel"]?>',
              customClass: {
                  confirmButton: "btn btn-danger",
                  cancelButton: 'btn btn-primary'
              }, 
            }).then(function(isConfirmed) {
              if (isConfirmed.dismiss === Swal.DismissReason.confirm) {
              
                      (async()=>{
                    try {
                    const table = $('#kt_ecommerce_products_table_Attendance' ).DataTable();
                     let uncheckedData = [];

                      table.rows().every(function () {
                          let node = this.node(); 
                          let checkbox = $(node).find('input.row-check');
                          if (checkbox.length && !checkbox.is(':checked')) {
                              uncheckedData.push(this.data());
                          }
                      });

                     // console.log(uncheckedData);

                      var formData = new FormData();
                      formData.append('ll', JSON.stringify(uncheckedData));
                    var jj = await AjaxReqForAll('maigration', 'POST', formData, "none");
                   // console.log(jj);
                    if((jj)=="Batch processed successfully"){
                      notifcationtoastr("تم ترحيل البيانات",5000,false,"top-left","success");
                    var Branch = $('#Branch').val()||0;
                    var Department = $('#Department').val()||0;
                    var Job = $('#Job').val();

                    formData.append("Branch",Branch);
                    formData.append("Department",Department);
                    formData.append("Job",Job);
                    formData.append("From",$('#fromm').val());
                    formData.append("To",$('#too').val());
                    AjaxReqForAll('Attendance', 'POST', formData, "Attendance");
                    }

                    } catch (error) {
                    
                      
                    }})();


        
                }
            });
                
 }

  // datetime("datePickerWrapper1", "fromm");
  // datetime("datePickerWrapper2", "too");


$('#filterno').off('click').on('click',function(){
 // $(this).append(loaderhtml());
  $(this).attr("data-kt-indicator","on");
  $(this).attr("disabled","disabled");
  table.on('draw.dt', function () {
    KTMenu.createInstances();
});
var formData= new FormData()||0;
var Branch = $('#Branch').val()||0;
var Department = $('#Department').val()||0;
var Job = $('#Job').val();

formData.append("Branch",Branch);
formData.append("Department",Department);
formData.append("Job",Job);
formData.append("From",$('#fromm').val());
formData.append("To",$('#too').val());
AjaxReqForAll('Attendance', 'POST', formData, "Attendance");
KTMenu.createInstances();


});
function popup_Attendance(type, serial2){
let parts = serial2.split("_");
 console.log((serial2));
var serial=(parts);
var formData= new FormData()||0;
    formData.append("serialin",serial[0]);
    formData.append("serialout",serial[1]);
    formData.append("Empcode",serial[2]);
    formData.append("ID",serial[2]);

    (async()=>{
      try{
         var ll= await AjaxReqForAll('Attendanceid', 'POST', formData, "nono");
   // QuckPage()
    QuckPage('Attendance', 'lg','Attendance2');
  var data = JSON.parse(ll);
       //  console.log(data);
         $('#modalSysFunctions').on('shown.bs.modal', function () {
           setTimeout(()=>{ $('#InSerial').val(data.in.Serial);
            $('#OutSerial').val(data.out.Serial);
            $('#Indate').val(data.in.DocDate);
            $('#Outdate').val(data.out.DocDate);
            $('#Intime').val(data.in.DocTime);
            $('#Outtime').val(data.out.DocTime);
            $('#docFunctionin').val(data.in.DocFunction);
            $('#docFunctionout').val(data.out.DocFunction);
            $('#ID').val(data.in.EmpCode);
            $("#Indate").flatpickr();
            $("#Outdate").flatpickr();
            $("#Intime").flatpickr({
                enableTime: true,
                noCalendar: true,
                dateFormat: "H:i",
            });
            $("#Outtime").flatpickr({
                enableTime: true,
                noCalendar: true,
                dateFormat: "H:i",
            });
          $('#Insave').off('click').on('click',function(){
                $("#Insave").attr("data-kt-indicator","on");
                $("#Insave").attr("disabled","disabled");

              var formData= new FormData()||0;
                  formData.append("Serial",$('#InSerial').val());
                  formData.append("EmpCode",$('#ID').val());
                  formData.append("Date",$('#Indate').val());
                  formData.append("Time",$('#Intime').val());
                  formData.append("docFunction",$('#docFunctionin').val());
                  formData.append("mainserial",serial2);
                  formData.append("TypeDate","in");

              AjaxReqForAll('Attendance_Edit', 'POST', formData, "Attendance_Edit");
          });
            $('#Outsave').off('click').on('click',function(){
                  $("#Outsave").attr("data-kt-indicator","on");
                  $("#Outsave").attr("disabled","disabled");

              var formData= new FormData()||0;
                  formData.append("Serial",$('#OutSerial').val());
                  formData.append("EmpCode",$('#ID').val());
                  formData.append("Date",$('#Outdate').val());
                  formData.append("Time",$('#Outtime').val());
                  formData.append("docFunction",$('#docFunctionout').val());
                  formData.append("mainserial",serial2);
                  formData.append("TypeDate","out");
                  AjaxReqForAll('Attendance_Edit', 'POST', formData, "Attendance_Edit");
          }); 
           


          },500);
       });
         
      }
      catch(e){
        console.error("Error in popup_Attendance: ", e);
      }
    })();


}

function Attendance(data,url,Alldataform){
  
          $("#filterno").removeAttr("data-kt-indicator");
          $("#filterno").removeAttr("disabled");
          var result = JSON.parse(data);
         var  formData =Alldataform;
        // console.log(formData.get('From'));
    let table = $('#kt_ecommerce_products_table_Attendance').DataTable({
        destroy: true,
        data: [], 
        columns: [
            { data: '' ,render: function (data, type, full, meta) {
                return '<input type="checkbox"  class="row-check form-check-input" value="' + full.id + '">';
              }
            },
            { data: 'EmpCode'}, 
            { data: 'EmpName' },
            { data: 'InDateTime' ,render: function (data) {
                return formatDateTime(data);
              }
            },
            { data: 'OutDateTime',
              render: function (data) {
                return formatDateTime(data);
              }
             },
            { data: 'WorkingMinutes' },
            { data: 'DelayMinutes',
              render: function(data, type, row, meta) {
                var color = "";
                if (data > 60 && data < 120) {
                  color = "secondary";
                } else if (data >= 120 && data < 180) {
                  color = "warning";
                } else if (data >= 180) {
                  color = "danger";
                }
                return color ? `<span class="text-${color} border border-${color} px-2 rounded">${data}</span>` : data;
              }
            },
            { data: 'OverTimeMinutes',
              render: function(data, type, row, meta) {
                var color = "";
                if (data > 60 && data < 120) {
                  color = "primary";
                } else if (data >= 120 && data < 180) {
                  color = "info";
                } else if (data >= 180) {
                  color = "success";
                }
                return color ? `<span class="text-${color} border border-${color} px-2 rounded">${data}</span>` : data;
              }
            },
            { data: 'LeftEarlyMinutes' },
            { data: 'ShiftName' },
            { data: 'Actions', 
              render: function (data, type, row, meta) {
                  return ActionsB(`${row.InSerial}_${row.OutSerial}_${row.EmpCode}`, 'popup_Attendance', 'Delete', 'Attendance', 'kt_ecommerce_products_table_Attendance', 0, row.EmpCode+"&from="+formData.get('From')+"&to="+formData.get('To'));
              }
            }
        ],
        createdRow: function (row, data, dataIndex) {
        $(row).attr("id",'kt_ecommerce_products_table_Attendance_row_'+ `${data.InSerial}_${data.OutSerial}_${data.EmpCode}`);
       
    },
        
        language: {
            search: "بحث:",
            lengthMenu: "عرض _MENU_ سجل",
            zeroRecords: "لا توجد نتائج",
            info: "عرض _START_ إلى _END_ من _TOTAL_ سجل",
            infoEmpty: "لا توجد بيانات",
            infoFiltered: "(تصفية من إجمالي _MAX_ سجل)"
        }
    });

    table.clear().rows.add(result).draw();
     if (table.data().count() > 0) $('#migration').removeAttr('disabled');

   
    table.on('draw.dt', function () {
    KTMenu.createInstances();
       
});
    KTMenu.createInstances();


       
}
 function Attendance_Edit(data,url,Alldataform){
 var   result= JSON.parse(data);
            var formData= Alldataform;
            if(result['Result']=="Updated"){
                notifcationtoastr(L["DataUpdated"] ,5000,false,"top-left","success");
                $("#Insave").removeAttr("data-kt-indicator");
                $("#Insave").removeAttr("disabled");
                $("#Outsave").removeAttr("data-kt-indicator");
                $("#Outsave").removeAttr("disabled");
                  var ddataTable = $('#kt_ecommerce_products_table_Attendance').DataTable();
                  var rowId = '#kt_ecommerce_products_table_Attendance_row_' + (formData.get('mainserial'));
                  var row = ddataTable.row(rowId);
                  var oldData = row.data();
                   if(formData.get('TypeDate')=="in"){
                   var indate=(oldData && typeof oldData === 'object' && !Array.isArray(oldData))?formData.get('Date')+'T'+formData.get('Time'):formatDateTime(formData.get('Date')+'T'+formData.get('Time'));
                   var outdat=(oldData && typeof oldData === 'object' && !Array.isArray(oldData))?oldData["OutDateTime"]:oldData[3]; 
                   }else{
                    var indate=(oldData && typeof oldData === 'object' && !Array.isArray(oldData))?oldData["InDateTime"]:oldData[2];
                   var outdat= (oldData && typeof oldData === 'object' && !Array.isArray(oldData))?formData.get('Date')+'T'+formData.get('Time'):formatDateTime(formData.get('Date')+'T'+formData.get('Time'));
                   };
                   if (oldData && typeof oldData === 'object' && !Array.isArray(oldData)) {
                      row.data({
                        InSerial: oldData.InSerial,
                        OutSerial: oldData.OutSerial,
                        EmpCode: oldData.EmpCode,
                        EmpName: oldData.EmpName,
                        InDateTime: indate,
                        OutDateTime: outdat,
                        WorkingMinutes: oldData.WorkingMinutes,
                        DelayMinutes: oldData.DelayMinutes,
                        OverTimeMinutes: oldData.OverTimeMinutes,
                        LeftEarlyMinutes:oldData.LeftEarlyMinutes,
                        ShiftName: oldData.ShiftName,
                        Actions: ActionsB(formData.get('mainserial'), 'popup_Attendance', 'Delete', 'Attendance', 'Attendance', 0, oldData.EmpCode)
                      }).draw(false);
                   }else{
                        var newData = [oldData[0],oldData[1],indate,outdat,oldData[4],oldData[5],oldData[6],oldData[7],oldData[8],ActionsB(formData.get('mainserial'), 'popup_Attendance', 'Delete', 'Attendance', 'Attendance', 0, oldData.EmpCode)];
                       updateRow((formData.get('mainserial')),newData,"kt_ecommerce_products_table_Attendance");

                      }
                   formData="";
                  KTMenu.createInstances();
              }
 }
function Delete_Attendance(data,none=0,Alldataform){
  var formData= Alldataform;
                var   result= JSON.parse(data);
            if(result['Result'] == "Deleted"|| result['Result'] ==  "Record Deleted"){
              $("#InDelete").removeAttr("data-kt-indicator");
              $("#InDelete").removeAttr("disabled");
              $("#OutDelete").removeAttr("data-kt-indicator");
              $("#OutDelete").removeAttr("disabled");
            }
            
            var ddataTable = $('#kt_ecommerce_products_table_Attendance').DataTable();
            delRowWithId(formData.get('ID'),
            "kt_ecommerce_products_table_Attendance");
           // ddataTable.row('#kt_ecommerce_products_table_Attendance_row_' + formData.get('InSerial')+'_'+formData.get('OutSerial')+'_'+formData.get('EmpCode')).remove().draw();

}
      
           
       