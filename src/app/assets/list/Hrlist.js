$(document).ready(function () {
$('#Branchselect').on('change', function () {
    var selectedBranch = $(this).val();
    var formData = new FormData();
    formData.append('BranchID', selectedBranch);

     const tableId = '#kt_ecommerce_products_table_Hrlist'  ;

        if ($.fn.DataTable.isDataTable(tableId)) {
            $(tableId).DataTable().destroy();
            $(tableId).DataTable().clear().destroy();

        }

    (async () => {
      try{
        const response = await AjaxReqForAll('allHrlist', 'POST', formData, "none");
        data = JSON.parse(response);
       // console.log(data);
   var table = $('#kt_ecommerce_products_table_Hrlist').DataTable({
         destroy: true,
        data: [], 
        columns: [
            { data: 'EmpID',
              render: function (data, type, row, meta) {
                return `<span class="fw-bolder">${data}</span>`;
              }
            },
            { data: 'EmpName' },
            { data: 'NationalID' },
            { data: 'EmpGender' },
            { data: 'EmpAddress' },
            { data: 'Tel' },
            { data: 'mobile' },
            { data: 'BranchName' },
            { data: 'DepartmentName' },
            { data: 'JobName' },
            { data: 'EmpSalary' },
            { data: 'EmpInsureSal' },
            { data: 'Bdate' },
            { data: 'BLocation' },
            { data: 'religionID' },
            { data: 'MaritalStatus' },
            { data: 'militaryStatus' },
            { data: 'EmpCertificate' },
            { data: 'CertificateYear' },
            { data: 'hireDate' },
            { data: 'EndhireDate' },
            { data: 'hireKind' },
            { data: 'FriBox' },
            { data: 'OverTime' },
            { data: 'Tax' },
            { data: 'insurance' },
            { data: 'ReportsTo' },
            { data: 'IsActive' },
            { data: 'activateAutoDis' },
            { data: null, 
              render: function (data, type, row, meta) {
                  return `
               <a href="#" class="btn btn-sm btn-light btn-flex btn-center btn-active-light-primary" data-kt-menu-trigger="click" data-kt-menu-placement="bottom-end">
                       ${L["Action"]}
                        <i class="ki-duotone ki-down fs-5 ms-1"></i>                    
                      </a>
                      <div class="menu menu-sub menu-sub-dropdown menu-column menu-rounded menu-gray-600 menu-state-bg-light-primary fw-semibold fs-7 w-150px py-4" data-kt-menu="true">
                        <?php 
                        if($PremissionFunction["Edit"]==1){
                          ?>
                        <div class="menu-item px-3">
                          <a href="edit?page=Hrlist&id=${row.EmpID}" class="menu-link px-3"><i class="fa fa-edit me-2"></i> ${L["Edit"]}</a>
                        </div>
                        <?php } 
                        if($PremissionFunction["Delete"]==1){
                          ?>
                        <div class="menu-item px-3">
                          <a href="javascript: void(0)" onclick="Delete('kt_ecommerce_products_table_<?=$DataType?>',${row.EmpID})" class="menu-link px-3" data-kt-ecommerce-product-filter="delete_row"><i class="fa fa-trash me-2"></i> ${L['Delete']}</a>
                        </div>
                        <?php } ?>
                        <div class="menu-item px-3">
                            <a href="javascript: void(0)" onclick="opennewwindow('edit?page=<?=$DataType.'&id='.$Item['EmpID']?>')" class="menu-link px-3" ><i class="fa fa-window-maximize me-2"></i>${L['NewWindow']}</a>
                        </div>
                      </div>
                  `;
              }
            }
           
        ],
      });
      table.clear().rows.add(data).draw();
      table.on('draw.dt', function () {
          KTMenu.createInstances();
      });
    //KTMenu.createInstances();
    reloddata();
      }
      catch (error) {
        console.error('Error fetching data:', error);
      }      

    })();
  });
reloddata();
  function reloddata(){
KTMenu.createInstances();
  var table = $('#kt_ecommerce_products_table_Hrlist').DataTable();
    $('#dataFilters').empty();
    $('#columnList').empty();

    $('#tblSearch').on('keyup', function () {
    var searchTerm = $(this).val();
    var colIndex = [0,1]; 
    table.column(colIndex)
        .search(searchTerm,false, true).draw();
        
});
    var totalCols = table.columns().count();
    var defaultVisibleColumns = [1, 7, 8, 9, 10, 27];
    $('#columnList').select2({
        placeholder: "اختر الأعمدة التي تريد عرضها",
        width: 'resolve'
    });
    $('#columnList').empty(); // 
    table.columns().every(function (index) {
    if (index === 0 || index === totalCols - 1) return;

    var rawHeader = $(table.column(index).header()).text();
    var columnName = rawHeader != null ? rawHeader.trim() : '';

    var isDefault = defaultVisibleColumns.includes(index);
    $('#columnList').append(new Option(columnName, index, isDefault, isDefault));
    table.column(index).visible(isDefault);
});


    $('#columnList').on('change', function () {
        var selected = $(this).val();
        table.columns().every(function (index) {
            if (index === 0 || index === totalCols - 1) return;
            var visible = selected.includes(index.toString());
            table.column(index).visible(visible);
            
        });
    });

    table.columns().every(function (index) {
        if (index === 0 || index === totalCols - 1 ||index === totalCols - 2 ||index === totalCols - 5||index === totalCols - 6||index === totalCols - 7||index === totalCols - 8||index === totalCols - 9 ||index === totalCols - 10 ||index === totalCols - 11 ||index === totalCols - 12 ||index === totalCols - 13||index === totalCols - 14|| index === 1 ||index === 2||index === 4||index === 5 ||index === 6||index === 10||index === 11||index === 12||index === 13 ||index === 14||index === 16) return;
        var columnName = $(table.column(index).header()).text().trim();
        var filterContainer = $(`
            <div class="row mh-200px overflow-auto">
                <div class="border p-2 rounded">
                    <strong class="d-block mb-2">${columnName}</strong>
                    <div class="filter-box " data-col="${index}"></div>
                </div>
            </div>
        `);
        $('#dataFilters').append(filterContainer);
        var uniqueValues = new Set();
        table.column(index).data().each(function (value) {
    if (value != null) {
        uniqueValues.add(String(value).trim());
    }
});

        uniqueValues.forEach(function (val) {
            filterContainer.find('.filter-box').append(`
                <label class="form-check d-block">
                    <input type="checkbox" class="form-check-input filter-val" data-col="${index}" value="${val}">
                    <span class="form-check-label">${val}</span>
                </label>
            `);
        });
    });

    $('#dataFilters').on('change', '.filter-val', function () {
        var colIndex = $(this).data('col');
        var selected = $(`.filter-val[data-col="${colIndex}"]:checked`)
            .map(function () { return escapeRegex($(this).val()); })
            .get();

        if (selected.length === 0) {
            table.column(colIndex).search('').draw();
        } else {
            var regex = '^(' + selected.join('|') + ')$';
            table.column(colIndex).search(regex, true, false).draw();
            KTMenu.createInstances();
        }
    });

    function escapeRegex(text) {
        return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
    KTMenu.createInstances();
  }
  
});

