<?php
// For database configuration
$servername = "localhost";
$username = "root"; // XAMPP Default user name
$password = "";     // XAMPP Default pasword
$dbname = "smart_attendance"; // Your database name

// To connect new with database
$conn = new mysqli($servername, $username, $password, $dbname);

// Check fault
if ($conn->connect_error) {
    die("Connection Failed: " . $conn->connect_error);
}
?>