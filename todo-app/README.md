# Todo App: HTML/CSS/JS frontend + Node.js (Express) backend, in Docker

## Structure
    server.js            Express backend (REST API + serves the frontend)
    public/              index.html, style.css, script.js
    package.json         Node dependencies
    Dockerfile           Builds the container image
    docker-compose.yml   Optional one-command run with a data volume

## Run with Docker
    docker build -t todo-app .
    docker run -d --name todo-app -p 3000:3000 -v todo-data:/data todo-app

Open http://localhost:3000

The `-v todo-data:/data` part keeps your todos even if the container is removed.

## Or run with Docker Compose
    docker compose up -d --build
    docker compose down        # stop

## API
    GET    /api/todos
    POST   /api/todos          {"title": "Learn Docker"}
    PATCH  /api/todos/<id>     {"done": true}
    DELETE /api/todos/<id>
    GET    /health

## Run without Docker (for development)
    npm install
    npm start

## Useful Docker commands
    docker ps
    docker logs -f todo-app
    docker stop todo-app
    docker rm todo-app
