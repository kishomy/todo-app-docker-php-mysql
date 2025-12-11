<?php

namespace App;

use PDO;

class TaskRepository
{
    private PDO $pdo;

    public function __construct()
    {
        $this->pdo = Database::getConnection();
    }

    public function getRecentTasks(int $limit = 5): array
    {
        $stmt = $this->pdo->prepare("
            SELECT * FROM task 
            WHERE is_completed = FALSE 
            ORDER BY created_at DESC 
            LIMIT :limit
        ");
        $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
        $stmt->execute();

        $tasks = [];
        while ($row = $stmt->fetch()) {
            $tasks[] = new Task(
                $row['title'],
                $row['description'],
                (bool)$row['is_completed'],
                $row['id'],
                $row['created_at']
            );
        }

        return $tasks;
    }

    public function create(Task $task): Task
    {
        $stmt = $this->pdo->prepare("INSERT INTO task (title, description, is_completed) VALUES (:title, :description, :is_completed)");
        $stmt->execute([
            ':title' => $task->title,
            ':description' => $task->description,
            ':is_completed' => $task->isCompleted ? 1 : 0
        ]);
        
        $task->id = (int)$this->pdo->lastInsertId();
        return $task;
    }

    public function markAsDone(int $id): bool
    {
        $stmt = $this->pdo->prepare("UPDATE task SET is_completed = TRUE WHERE id = :id");
        return $stmt->execute([':id' => $id]);
    }
}
