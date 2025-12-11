<?php

namespace App;

class Task
{
    public ?int $id;
    public string $title;
    public ?string $description;
    public bool $isCompleted;
    public ?string $createdAt;

    public function __construct(
        string $title,
        ?string $description = null,
        bool $isCompleted = false,
        ?int $id = null,
        ?string $createdAt = null
    ) {
        $this->title = $title;
        $this->description = $description;
        $this->isCompleted = $isCompleted;
        $this->id = $id;
        $this->createdAt = $createdAt;
    }
}
