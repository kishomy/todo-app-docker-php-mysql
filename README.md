# TaskMaster - Full Stack Assessment

Hi there! 👋

Welcome to **TaskMaster**, a simple yet robust to-do list application I built. My goal was to create something that not only meets the requirements but also feels great to use and demonstrates clean, maintainable code.

## What is this?

This is a web-based task manager where you can:
-   **Add new tasks** quickly.
-   **See your recent tasks** (I limited it to the latest 5, so you don't get overwhelmed).
-   **Mark tasks as done** with a satisfying click.

I put a lot of effort into the **UI/UX**. I didn't want it to look like a generic homework assignment, so I gave it a modern, "glassmorphism" design with smooth animations and a relaxing background.

## How I Built It

I stuck to the requirements while trying to show best practices:

*   **Backend**: I used **PHP 8.2**. Instead of just writing spaghetti code in a single file, I built a mini-framework structure with a custom **Router**, **Controllers**, and a **Repository pattern** for database access. This makes the code super easy to test and expand later.
*   **Database**: **MySQL 8.0** stores the tasks. I used `PDO` for secure database connections (no SQL injection here!).
*   **Frontend**: Pure **HTML, CSS, and JavaScript**. No heavy frameworks like React or Vue were needed for this scope, so I kept it lightweight and fast. The CSS is custom-written to look premium.
*   **Infrastructure**: Everything runs in **Docker**. I included a `docker-compose.yml` file so you can spin up the whole stack with one command.

## Getting Started

You can get this running on your machine in just a minute.

### Prerequisites
You'll need **Docker** and **Docker Compose** installed.

### Steps
1.  Open your terminal and navigate to this folder.
2.  Run this command to start the magic:
    ```bash
    docker-compose up -d --build
    ```
3.  Wait a few seconds for the containers to initialize.
4.  Open your browser and go to: **[http://localhost:8081](http://localhost:8081)**

*(Note: I set it to port **8081** just in case you have something else running on the default 8080).*

## A Note on the Code

If you look at `src/`, you'll see I separated concerns:
-   `Database.php` handles the connection.
-   `Router.php` directs traffic.
-   `TaskController.php` handles the logic.
-   `TaskRepository.php` talks to the database.

I believe this structure shows how I think about software architecture—keeping things organized and scalable from day one.

Thanks for checking it out! Let me know if you have any questions. 🚀
