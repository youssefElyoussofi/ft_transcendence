# GitHub Workflow & Contributing Guidelines

Welcome to the team! This document outlines our project architecture, Git workflow, and strict commit message standards. We use strategy (branching directly from `main`) and rely on `rebase` to maintain a clean, linear project history.

## Project Architecture

- `/docs` - README files, diagrams, and documentation for devs and users
- `/backend` - Spring Boot Java application
- `/frontend` - Frontend application (e.g., Angular/React/Vue)
- `/docker` - Dockerfiles and docker-compose configurations

---

## Local Development Standards (for backend)

To prevent "it works on my machine" issues, adhere to the following setup:

*   **Java Version:** Java 21
*   **Build Tool:** Maven
*   **Environment Variables:** Never commit `.env` files. If your code requires new environment variables, add placeholder keys to `.env.example` and notify the team.
*   **Lombok:** Ensure your IDE (IntelliJ/VS Code) has annotation processing enabled for Lombok.

---

### Branch Naming Convention
Format: `<type>/<short-description-using-kebab-case>`

*   `feat/` - New features (e.g., `feat/jwt-authentication`, `feat/matchmaking-logic`)
*   `fix/` - Bug fixes (e.g., `fix/user-login-null-pointer`)
*   `refactor/` - Code restructuring without changing external behavior (e.g., `refactor/user-service-cleanup`)
*   `docs/` - Documentation updates (e.g., `docs/api-endpoints`)

## Main Commands (Push - Merge - Pull)

Our strategy requires opening a Pull Request on GitHub to merge changes from your feature branch into `main`. **Never push directly to `main`.**

### NOTE before starting rebase make sure always you are up to date with main by running command :

instead of using command **git log** use 
```bash
git lg
```
but this is won't work until generate it by run once this command to create alias 
```bash
git config --global alias.lg "log --graph --oneline --all --decorate"
```

### Starting a Task
Always ensure up to date with `main` before creating a new branch.

```bash
git switch main
git pull                                  # get everyone else's merged work
git switch -c feat/14-book-appointment    # create and switch to your branch in one step
```

### First Time Push New Created Branch

```bash
git add .
git commit -m "feat(appointment): initial setup"
git push -u origin feat/14-book-appointment
```
### While Working on branch

```bash
git add backend/src/main/java/ma/reddrop/appointment/
git commit -m "feat(appointment): lock the slot row before checking capacity"
git push
```

### Handling Conflicts & Updating Branch

Handling Conflicts & Updating Your Branch
If new code has been merged into main while you were working, or if you are collaborating on the same branch with someone else, use --rebase to prevent messy merge commits.

If you are updating your branch with the latest main:

```bash
git pull --rebase origin main
```
If you are collaborating on the exact same feature branch with a teammate:
```bash
git pull --rebase
```
### Finishing the Task
Before opening a Pull Request, you must ensure your branch is perfectly compatible with the latest main branch.

```bash
# 1. Fetch the latest changes
git fetch origin

# 2. Replay your work on top of the latest main
git rebase origin/main  
# (Alternatively: git pull --rebase origin main)

# 3. Because rebase rewrites git history, you must force push
git push --force-with-lease
```
***Note:*** Always use --force-with-lease instead of -f. It checks that you aren't accidentally overwriting a teammate's work.

Then, open the Pull Request on GitHub and post the link in the team chat.

# Commit Message Format
Treating commit messages as a strict protocol transforms our project's git log into a highly structured, searchable database of its architectural evolution. We strictly follow Conventional Commits.

Format:
```txt
<type>(<scope>): <subject>
<details/body>
```
You can use multiple -m flags in the terminal to separate the subject and the body:

```bash
git commit -m "fix(appointment): take lock before reading bookedCount" -m "Reading the count before SELECT ... FOR UPDATE let two donors both see a free seat on a full slot. The concurrency test reproduces it at 20 threads."
```
# Conventional Commits Standard Types

| Type | Purpose | Example |
| :--- | :--- | :--- |
| **`feat`** | Adding a new feature to the codebase. | `feat(auth): implement JWT token refresh` |
| **`fix`** | Patching a bug in the application. | `fix(db): resolve connection pool timeout` |
| **`chore`** | Routine tasks, maintenance, or dependency updates that don't modify production code or tests. | `chore: update docker-compose configurations` |
| **`refactor`** | Restructuring code without changing its external behavior (neither fixing a bug nor adding a feature). | `refactor(api): extract route handlers to controllers` |
| **`docs`** | Writing or updating documentation, READMEs, or inline comments. | `docs: add environment setup instructions` |
| **`style`** | Code formatting changes (spaces, indentation, missing semicolons) that do not affect logic. | `style: apply Norminette formatting rules` |
| **`test`** | Adding missing automated tests or correcting existing ones. | `test(auth): add unit tests for login flow` |
| **`perf`** | Code changes specifically aimed at improving application performance or memory management. | `perf: optimize socket multiplexing loop` |