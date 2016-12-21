**JsIncluder** — плагин для JIRA, позволяющий добавлять пользовательские JavaScript скрипты на страницы создания, просмотра, редактирования и переходы задачи.

![](/uploads/mailru-jsincluder.png)

## Возможности плагина

* Добавление пользовательских скриптов JavaScript.
* Проверка всех скриптов на безопасность.
* Гибкая настройка скриптов: проект, тип и контекст.
* Подсветка синтаксиса JavaScript.

## Структура плагина

Плагин написан на языке Java c использованием Atlassian SDK. Для доступа к классам и объектам используется JIRA API, который позволяет получить информацию о событиях в JIRA, настройках пользователя и многое другое.
Для хранения данных плагина используется [[Active Objects|https://developer.atlassian.com/docs/atlassian-platform-common-components/active-objects]] - библиотека основанная на ORM-технологии, которая связывает базы данных с концепциями объектно-ориентированного программирования.

Для создания интерфейса плагина был использован [[Atlassian User Interface (AUI)|https://docs.atlassian.com/aui/latest/]].

## Ссылки

* [[Исходный код|https://github.com/mailru/jira-plugins-jsincluder]]
* [[Страница плагина на Atlassian Marketplace|https://marketplace.atlassian.com/plugins/ru.mail.jira.plugins.jsincluder]]
* [[Качественный интерфейс JIRA-плагина с помощью AUI Framework|http://habrahabr.ru/company/mailru/blog/243543/]]
* [[Atlassian Plugins: погружение в Active Objects и Plugin Settings|https://habrahabr.ru/company/mailru/blog/273179/]]