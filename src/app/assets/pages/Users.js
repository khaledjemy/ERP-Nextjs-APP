
//Role page
function EditPermission(id,funno,add,edit,del){
   $('#kt_modal_add_permission').modal('show');
  $('#Operation').val(funno);
  $('#kt_flexSwitchChecked_1_1').prop('checked', add == 1 ? true : false);
  $('#kt_flexSwitchChecked_1_2').prop('checked', edit == 1 ? true : false);
  $('#kt_flexSwitchChecked_1_3').prop('checked', del == 1 ? true : false);
  $('#kt_modal_add_permission_submit').attr('id', 'kt_modal_add_permission_Edit');

  $('#kt_modal_add_permission_Edit').off('click').on('click', function (e) {
  e.preventDefault();
  var formData = new FormData();
  formData.append('Serial', id);
  formData.append('Operation', $('#Operation').val());
  formData.append('add', $('#kt_flexSwitchChecked_1_1').is(':checked') ? 1 : 0);
  formData.append('edit', $('#kt_flexSwitchChecked_1_2').is(':checked') ? 1 : 0);
  formData.append('delete', $('#kt_flexSwitchChecked_1_3').is(':checked') ? 1 : 0);
  formData.append('ID', $('#ID').val());
(async () => {
  try {
   // console.log($('#Operation option:selected').text(),formData.get('add'));
    var response = await AjaxReqForAll('PeremissionEdit', 'POST', formData, "none");
    var result = JSON.parse(response);
    if(result['Result'] == "Updated"){

      $('#kt_modal_add_permission').modal('hide');
      notifcationtoastr(L["DataUpdated"] ,5000,false,"top-left","success");
      updateRow(id, [id,$('#Operation option:selected').text(),
        `<i class="bi text-${(formData.get('add')==1)?"success":"danger"} bi-check-circle-fill"></i>`,
        `<i class="bi text-${(formData.get('edit')==1)?"success":"danger"} bi-check-circle-fill"></i>`,
        `<i class="bi text-${(formData.get('delete')==1)?"success":"danger"} bi-check-circle-fill"></i>`,
        `<a href="#" class="btn btn-sm btn-light btn-flex btn-center btn-active-light-primary" data-kt-menu-trigger="click" data-kt-menu-placement="bottom-end">
                        ${L["Action"]}
                        <i class="ki-duotone ki-down fs-5 ms-1"></i>                    
                      </a>
                      <div class="menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-600 menu-state-bg-light-primary fw-semibold fs-7 w-150px py-4" data-kt-menu="true">
                        ${ (Peremisions &&  Peremisions['Edit'])?`
                        <div class="menu-item px-3">
                          <a href="javascript: void(0)" onclick="EditPermission(${id},${funno},${formData.get('add')},${formData.get('edit')},${formData.get('delete')})" data-kt-ecommerce-product-filter="filter"  class="menu-link px-3"><i class="fa fa-edit me-2"></i> ${L["Edit"]}</a>
                        </div>`:""}
                        ${ (Peremisions &&  Peremisions['Delete'])?`
                        <div class="menu-item px-3">
                          <a href="javascript: void(0)" onclick="Delete('kt_ecommerce_products_table_Peremissions',${id},'PeremissionDel')" class="menu-link px-3" data-kt-ecommerce-product-filter="delete_row"><i class="fa fa-trash me-2"></i> ${L['Delete']}</a>
                        </div>
                        `:""}
                      </div>
        `], "kt_ecommerce_products_table_Users");
    }
   // console.log(response);
  } catch (error) {
    console.log(error);
  }
    
  })();
  

});
$('#kt_modal_add_permission').on('hidden.bs.modal', function () {
  $('#kt_modal_add_permission_Edit').attr('id', 'kt_modal_add_permission_submit');
      KTMenu.createInstances();


})
}

  

$('#kt_modal_add_permission_submit').off('click').on('click', function (e) {
  e.preventDefault();
  var formData = new FormData();
  formData.append('Operation', $('#Operation').val());
  formData.append('add', $('#kt_flexSwitchChecked_1_1').is(':checked') ? 1 : 0);
  formData.append('edit', $('#kt_flexSwitchChecked_1_2').is(':checked') ? 1 : 0);
  formData.append('delete', $('#kt_flexSwitchChecked_1_3').is(':checked') ? 1 : 0);
  formData.append('ID', $('#ID').val());
(async () => {
  try {
    var response = await AjaxReqForAll('PeremissionAdd', 'POST', formData, "none");
    var result = JSON.parse(response);
    
      $('#kt_modal_add_permission').modal('hide');
      notifcationtoastr(L["DataAdded"] ,5000,false,"top-left","success");

      addRowWithId([response,$('#Operation option:selected').text(),
        `<i class="bi text-${(formData.get('add')==1)?"success":"danger"} bi-check-circle-fill"></i>`,
        `<i class="bi text-${(formData.get('edit')==1)?"success":"danger"} bi-check-circle-fill"></i>`,
        `<i class="bi text-${(formData.get('delete')==1)?"success":"danger"} bi-check-circle-fill"></i>`,
        `<a href="#" class="btn btn-sm btn-light btn-flex btn-center btn-active-light-primary" data-kt-menu-trigger="click" data-kt-menu-placement="bottom-end">
           ${L["Action"]}
                        <i class="ki-duotone ki-down fs-5 ms-1"></i>                    
                      </a>
                      <div class="menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-600 menu-state-bg-light-primary fw-semibold fs-7 w-150px py-4" data-kt-menu="true">
                        ${ (Peremisions &&  Peremisions['Edit'])?`
                        <div class="menu-item px-3">
                          <a href="javascript: void(0)" onclick="EditPermission(${response},${formData.get('Operation') },${formData.get('add')},${formData.get('edit')},${formData.get('delete')})" data-kt-ecommerce-product-filter="filter"  class="menu-link px-3"><i class="fa fa-edit me-2"></i> ${L["Edit"]}</a>
                        </div> `:""}
                        ${ (Peremisions &&  Peremisions['Delete'])?`
                        <div class="menu-item px-3">
                          <a href="javascript: void(0)" onclick="Delete('kt_ecommerce_products_table_Peremissions',${response},'PeremissionDel')" class="menu-link px-3" data-kt-ecommerce-product-filter="delete_row"><i class="fa fa-trash me-2"></i> ${L['Delete']}</a>
                        </div>`:""}
                      </div>
        `],response, "kt_ecommerce_products_table_Users");
      

    console.log(response);
    
  } catch (error) {
    console.log(error);
  }
    
  })();
  

});







function removeitem(id){
  $('#'+id).remove();
  //console.log(id);

}

function additem(id){
  var includd = $('#_'+ id);
  
  if (includd.length > 0) {
    includd.css('position', 'relative'); 
    
    includd.animate({
        left: '-=50px',
        opacity: 0,
    }, 300, function() {
      $('html, body').animate({
                        scrollTop: includd.offset().top - 75
                    }, 500);
        includd.animate({
            opacity: 1,
            left: '+=50px',
        }, 500);
        includd.css('position', 'static'); 

    });
}else{
   var includdclon= $('#'+ id).clone(); 
   includdclon.attr('id', '_' + id);
   includdclon.find('#removable').replaceWith(`
      <button type="button" class="btn btn-link" onclick="removeitem('_${id}')">
        <i class="fa fa-trash text-red"></i>
      </button>
    `);
    $('#khaled').append(includdclon);
  }
}

$('#Branchselect2').select2();
$('#Operation').select2({
  dropdownParent: $('#kt_modal_add_permission')
});
    $('#togglePassword').on('click', function() {
  console.log("clicked"); 
        var passwordField = $('#userPassword');
        var type = passwordField.attr('type') === 'password' ? 'text' : 'password';
        passwordField.attr('type', type);
        $("#eyeicon").toggleClass('fa-eye fa-eye-slash');
});

 
