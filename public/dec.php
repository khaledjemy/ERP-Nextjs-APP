<?php
// لازم أول سطر قبل أي echo أو include
header("Access-Control-Allow-Origin: http://localhost:3000"); // أو * للتجربة
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// لو بتجرب OPTIONS (preflight request)
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

include 'php.php';
$decrept = new App;

$data = json_decode(file_get_contents("php://input"), true);

if (isset($data['data'])) {
    echo json_encode( $decrept->DecryptLogin($data['data']));
} else {
    echo json_encode(["error" => "لم يتم ارسال بيانات"]);
}
