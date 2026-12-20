CI := $(if $(CI),yes,no)
SHELL := /bin/bash

ifeq ($(CI), yes)
	POETRY_OPTS = --ansi -v
	PRE_COMMIT_OPTS = --show-diff-on-failure --verbose
endif

.PHONY: help build fix fix.md fix.prettier lint.prettier lint fix.eslint pack run.pre-commit setup setup.npm setup.poetry setup.pre-commit spellcheck test watch

help: ## show this message
	@awk \
		'BEGIN {FS = ":.*##"; printf "\nUsage: make \033[36m<target>\033[0m\n"} /^[a-zA-Z_.-]+:.*?##/ { printf "  \033[36m%-30s\033[0m %s\n", $$1, $$2 } /^##@/ { printf "\n\033[1m%s\033[0m\n", substr($$0, 5) }' \
		$(MAKEFILE_LIST)

build: ## build the project for testing
	@npm run build

fix: fix.eslint fix.prettier run.pre-commit ## run all automatic fixes

fix.md: ## automatically fix markdown files
	@poetry run pre-commit run mdformat --all-files

fix.prettier: ## format JavaScript, TypeScript and HTML
	@npm run format

lint.prettier: ## check formatting without modifying files
	@npm run format:check

lint: ## lint JavaScript, TypeScript and HTML
	@npm run lint

fix.eslint: ## apply automatic lint fixes
	@npm run lint:fix

pack: build ## package the project for distribution
	@npm run-script pack

run.pre-commit: ## run pre-commit for all files
	@poetry run pre-commit run $(PRE_COMMIT_OPTS) \
		--all-files \
		--color always

setup: setup.poetry setup.pre-commit setup.npm ## setup local dev environment

setup.npm: ## install node dependencies
	@npm ci

setup.poetry: ## setup python virtual environment
	@poetry sync $(POETRY_OPTS)

setup.pre-commit: ## install pre-commit git hooks
	@poetry run pre-commit install

spellcheck: ## run cspell
	@echo "Running cSpell to checking spelling..."
	@npm exec --no -- cspell lint . \
		--color \
		--config .vscode/cspell.json \
		--dot \
		--gitignore \
		--must-find-files \
		--no-progress \
		--relative \
		--show-context

test: ## run tests
	@npm test

watch: ## watch for file changes
	@npm run-script watch
