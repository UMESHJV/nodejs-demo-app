# Node.js CI/CD Pipeline using GitHub Actions and Docker

## Project Overview
This project demonstrates an automated CI/CD pipeline for a Node.js application using GitHub Actions and Docker.

Whenever code is pushed to the main branch, GitHub Actions automatically tests the application, builds a Docker image, and pushes the image to Docker Hub.

## Technologies Used
- Node.js
- Git and GitHub
- GitHub Actions
- Docker
- Docker Hub
- PowerShell

## CI/CD Workflow
1. Developer pushes code to GitHub.
2. GitHub Actions triggers the workflow.
3. Node.js dependencies are installed using npm ci.
4. Automated tests execute using npm test.
5. Docker image is built.
6. Docker image is pushed to Docker Hub.

The Docker build-and-push job runs only after the test job succeeds.

## Run Locally

Install dependencies:

npm install

Run tests:

npm test

Start application:

npm start

Open http://localhost:3000

## Run Using Docker

Build image:

docker build -t nodejs-demo-app:v1 .

Run container:

docker run -d -p 3000:3000 --name nodejs-container nodejs-demo-app:v1

## Docker Hub Image

Repository: https://hub.docker.com/r/umeshops25/nodejs-demo-app

Pull image:

docker pull umeshops25/nodejs-demo-app:latest

Run image:

docker run -d -p 3001:3000 --name nodejs-container-from-hub umeshops25/nodejs-demo-app:latest

Open http://localhost:3001

## GitHub Actions
Workflow file: .github/workflows/main.yml

GitHub repository:
https://github.com/UMESHJV/nodejs-demo-app

## Learning Outcomes
- Created a Node.js application.
- Wrote automated application tests.
- Containerized the application using Docker.
- Created a CI/CD pipeline using GitHub Actions.
- Used GitHub Secrets for Docker Hub authentication.
- Published and tested a Docker image from Docker Hub.
