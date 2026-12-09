include .env
export

COMPOSE = docker compose -f docker/docker-compose.yml

.PHONY: all db up down stop logs ps psql clean fclean re

all: up

db:
	$(COMPOSE) up -d --wait postgres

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

psql:
	$(COMPOSE) exec postgres sh -c 'psql -U "$$POSTGRES_USER" -d "$$POSTGRES_DB"'

clean: down

fclean:
	$(COMPOSE) down -v

re: fclean all
