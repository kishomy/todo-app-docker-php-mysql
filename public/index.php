<?php

require_once __DIR__ . '/../src/Database.php';
require_once __DIR__ . '/../src/Task.php';
require_once __DIR__ . '/../src/TaskRepository.php';
require_once __DIR__ . '/../src/TaskController.php';
require_once __DIR__ . '/../src/Router.php';

use App\Router;
use App\TaskController;

// Enable CORS for development
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PATCH, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$router = new Router();

$router->get('/api/tasks', [TaskController::class, 'index']);
$router->get('/', function() {
    readfile(__DIR__ . '/index.html');
});
$router->post('/api/tasks', [TaskController::class, 'create']);
$router->post('/api/tasks/{id}/done', [TaskController::class, 'markAsDone']); // Using POST for simplicity as per requirements, but PATCH is better. Req says "mark as completed by clicking Done", usually POST/PATCH.

$router->dispatch();
