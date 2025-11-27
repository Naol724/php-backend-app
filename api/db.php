<?php
$host = "localhost";
$user = "root";
$pass = "root"; // MAMP default password is "root"
$dbname = "php_app";

$conn = new mysqli($host, $user, $pass, $dbname);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
