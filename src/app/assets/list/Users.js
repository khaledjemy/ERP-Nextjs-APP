const table5 = $('#kt_ecommerce_products_table_Users').DataTable();
    $('#tblSearch').on('keyup', function () {
    let searchTerm = $(this).val();
    let colIndex = 1; 
    table5.column(colIndex).search(searchTerm, true, false).draw();
    KTMenu.createInstances();
});