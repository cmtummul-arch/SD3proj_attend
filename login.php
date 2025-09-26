<?php

header('Content-Type: application/json');

// Get the POST data from the JavaScript
$id = $_POST['id'] ?? '';
$password = $_POST['password'] ?? '';
$login_type = $_POST['login_type'] ?? '';

// Dummy user data for demonstration
// In a real application, you would connect to a database here
$dummyUsers = [
    'student1691' => ['password' => 'pass123', 'type' => 'Student'],
    'Student_668'=> ['password' => 'Far668', 'type' => 'Student'],
    'Student_540'=> ['password' => 'Mah540', 'type' => 'Student'],
    'teacher456' => ['password' => 'pass456', 'type' => 'Faculty']
];

$response = [
    'success' => false,
    'message' => 'Login Failed. Incorrect Password।',
];

if (isset($dummyUsers[$id]) && $dummyUsers[$id]['password'] === $password && $dummyUsers[$id]['type'] === $login_type) {
    // Login successful
    $response['success'] = true;
    $response['message'] = 'Successfully Logdin';
}

echo json_encode($response);

?>
