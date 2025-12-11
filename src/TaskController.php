<?php

namespace App;

class TaskController
{
    private TaskRepository $repository;

    public function __construct()
    {
        $this->repository = new TaskRepository();
    }

    public function index()
    {
        $tasks = $this->repository->getRecentTasks();
        $this->jsonResponse($tasks);
    }

    public function create()
    {
        $data = json_decode(file_get_contents('php://input'), true);

        if (!isset($data['title']) || empty(trim($data['title']))) {
            $this->jsonResponse(['error' => 'Title is required'], 400);
            return;
        }

        $task = new Task(
            $data['title'],
            $data['description'] ?? null
        );

        $createdTask = $this->repository->create($task);
        $this->jsonResponse($createdTask, 201);
    }

    public function markAsDone($id)
    {
        $success = $this->repository->markAsDone((int)$id);
        
        if ($success) {
            $this->jsonResponse(['message' => 'Task marked as done']);
        } else {
            $this->jsonResponse(['error' => 'Task not found or update failed'], 404);
        }
    }

    private function jsonResponse($data, int $status = 200)
    {
        header('Content-Type: application/json');
        http_response_code($status);
        echo json_encode($data);
    }
}
