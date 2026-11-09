# Load .env and export its variables so docker compose can read them
include .env
export

COMPOSE = docker compose -f docker/docker-compose.yml

.PHONY: all db up down stop logs ps psql test clean fclean re

all: up

# Start only postgres and wait until its healthcheck passes
db:
	$(COMPOSE) up -d --wait postgres

# Build the backend image from the current source and start every service
up:
	$(COMPOSE) up -d --build

stop:
	$(COMPOSE) stop

down:
	$(COMPOSE) down

logs:
	$(COMPOSE) logs -f

ps:
	$(COMPOSE) ps

# Open a psql shell inside the container
psql:
	$(COMPOSE) exec postgres sh -c 'psql -U "$$POSTGRES_USER" -d "$$POSTGRES_DB"'

clean: down

# Also removes the reddrop_pgdata volume (all database data)
fclean:
	$(COMPOSE) down -v

re: fclean all
