# Выгрузка проекта на GitHub Pages

Сайт: **https://nickolascage52.github.io/klinics-/**

Репозиторий: https://github.com/NickolasCage52/klinics-.git

---

## Первоначальная настройка (один раз)

### 1. Включить GitHub Pages в репозитории

1. Откройте https://github.com/NickolasCage52/klinics-
2. **Settings** → **Pages**
3. В разделе **Build and deployment**:
   - **Source**: GitHub Actions
4. Сохраните

### 2. Клонировать и выгрузить проект

```bash
# Перейти в папку проекта
cd "c:\Users\nikit\OneDrive\Рабочий стол\WorkPage\AI-запуск_обучение_инфопродукт\Кейсы\13 - Шаблон сайта стоматологических клиник\site_for_klinics"

# Инициализировать git (если ещё не инициализирован)
git init

# Добавить удалённый репозиторий
git remote add origin https://github.com/NickolasCage52/klinics-.git

# Добавить все файлы
git add .

# Создать коммит
git commit -m "Initial commit: стоматологический сайт"

# Переименовать ветку в main (если используется master)
git branch -M main

# Выгрузить на GitHub
git push -u origin main
```

---

## Обычная выгрузка (после изменений)

```bash
# Перейти в папку проекта
cd "c:\Users\nikit\OneDrive\Рабочий стол\WorkPage\AI-запуск_обучение_инфопродукт\Кейсы\13 - Шаблон сайта стоматологических клиник\site_for_klinics"

# Проверить статус
git status

# Добавить изменённые файлы
git add .

# Создать коммит
git commit -m "Описание изменений"

# Выгрузить на GitHub
git push origin main
```

---

## Краткий чек-лист команд

| Действие | Команда |
|----------|---------|
| Первый деплой | `git init` → `git remote add origin https://github.com/NickolasCage52/klinics-.git` → `git add .` → `git commit -m "Initial"` → `git push -u origin main` |
| Обычный деплой | `git add .` → `git commit -m "..."` → `git push origin main` |
| Проверить статус | `git status` |
| Посмотреть remote | `git remote -v` |

---

## Важно

- После каждого `git push` автоматически запускается **GitHub Actions** → сборка → деплой на Pages
- Прогресс можно смотреть в разделе **Actions** репозитория
- Сайт обновится через 1–2 минуты после успешного деплоя
