function ActionsB(Serial=null,EditFunc,DeleteFunc,Editype,Deltype,tap=0,editable=false) {
//console.log("Peremisions");
    var Delete= `<div class="menu-item px-3">
                <a href="javascript: void(0)" onclick="${DeleteFunc}('${Deltype}','${Serial}','${tap}')" class="menu-link px-3" data-kt-ecommerce-product-filter="delete_row"><i class="fa fa-trash me-2"></i> ${L['Delete']}</a>
              </div>`;
    var edit = `<div class="menu-item px-3">
                    <a href="edit?page=Show_Data_Emp&id=${editable} "  class="menu-link px-3" data-kt-ecommerce-product-filter="delete_row"><i class="fa fa-trash me-2"></i> ${L['Show_Data_User']}</a>
                  </div>`;
    var action= (Serial==null)?`onclick="${EditFunc}('${Editype}')"`:`onclick="${EditFunc}('${Editype}','${Serial}')"`; 
    var Eedit = `<div class="menu-item px-3">
              <a href="javascript: void(0)"  ${action}  class="menu-link px-3"><i class="fa fa-edit me-2"></i> ${L["Edit"]}</a>
            </div>`;
    return `<a href='#' class="btn btn-sm btn-light btn-flex btn-center btn-active-light-primary text-gray-800 fw-bolder" data-kt-menu-trigger="click" data-kt-menu-placement="bottom-end">
            ${L["Action"]}<i class="ki-duotone ki-down fs-5 ms-1"></i></a>
              <div class="menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-600 menu-state-bg-light-primary fw-semibold fs-7 w-150px py-4" data-kt-menu="true">
            ${(Peremisions &&  Peremisions['Edit']==true) ? Eedit : ''}
            ${(Peremisions &&  Peremisions['Delete']==true) ? Delete : ''} 
            ${(editable) ? edit : ''}
          </div>`;
}
function loaderhtml(){
  return `<div class='d-flex justify-content-center'  data-kt-indicator='on'>
                  <span class="indicator-label mx-10 col-md-12 px-10"> </span>
                  <span class="indicator-progress">
                      <span class="spinner-border spinner-border-xl align-middle"></span>
                  </span>
          </div>`;
}
//tap