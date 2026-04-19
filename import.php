<?php
$host = 'trolley.proxy.rlwy.net';
$port = 28460;
$db   = 'railway';
$user = 'root';
$pass = 'NeGYfTCLVwfQIQfUiNTvzlMRemSVMaAy';

$mysqli = new mysqli($host, $user, $pass, $db, $port);
if ($mysqli->connect_errno) {
    die("Failed to connect to MySQL: " . $mysqli->connect_error);
}

$sql = file_get_contents('alve_database.sql');
if (!$sql) {
    die("Could not read SQL file\n");
}

if ($mysqli->multi_query($sql)) {
    do {
        if ($result = $mysqli->store_result()) {
            $result->free();
        }
    } while ($mysqli->more_results() && $mysqli->next_result());
    echo "Database imported successfully.\n";
} else {
    echo "Error: " . $mysqli->error . "\n";
}
$mysqli->close();
