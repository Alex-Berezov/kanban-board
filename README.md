# Kanban Board

Простая kanban-доска для управления задачами с 3 колонками: **To Do**, **In Progress**, **Done**.

## Стек

| Слой     | Технология                  |
| -------- | --------------------------- |
| Монорепо | Yarn Workspaces             |
| Shared   | TypeScript (типы, as const) |
| Backend  | NestJS + TypeScript         |
| Frontend | React + Vite + TypeScript   |
| Стили    | CSS Modules                 |

## Структура проекта

```
packages/
├── shared/   — общие типы (Task, TaskStatus, DTO)
├── server/   — NestJS API-сервер
└── client/   — React SPA (Vite)
```

## Запуск

```bash
# Установка зависимостей
yarn install

# Запуск dev-режима (backend + frontend одновременно)
yarn dev
```

- Backend: http://localhost:3000
- Frontend: http://localhost:5173

## API

| Метод    | Endpoint     | Описание            |
| -------- | ------------ | ------------------- |
| `GET`    | `/tasks`     | Получить все задачи |
| `POST`   | `/tasks`     | Создать задачу      |
| `PATCH`  | `/tasks/:id` | Обновить задачу     |
| `DELETE` | `/tasks/:id` | Удалить задачу      |

## Архитектурные решения

- **Монорепо с Yarn Workspaces** — shared-пакет `@kanban/shared` содержит типы (`Task`, `TaskStatus`) и DTO (`CreateTaskDto`, `UpdateTaskDto`), используемые и на сервере, и на клиенте. Единый контракт данных без дублирования.
- **NestJS** — модульная архитектура: `TasksModule` → `TasksController` → `TasksService`. Валидация через `ValidationPipe` + `class-validator`. Корректные HTTP-статусы (201, 204, 404).
- **React** — чистая компонентная декомпозиция (`Board` → `Column` → `TaskCard`, `CreateTaskForm`). Вся CRUD-логика инкапсулирована в кастомный хук `useTaskBoard`.
- **Vite** — proxy для API-запросов на бэкенд в dev-режиме, alias на исходники shared-пакета для прямой работы с TypeScript.
- **CSS Modules** — изолированные стили без конфликтов имён, без внешних UI-библиотек.
