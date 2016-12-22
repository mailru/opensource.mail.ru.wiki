**Utils for Confluence** — плагин, состоящий из различных долнений для Confluence.

![](/uploads/mailru-utils-for-confluence.png)

## Возможности плагина

* Создание переменныйх для пространства. Переменная - это удобный линк на страницу. Она добавляется на страницу с помошью упоминания знака # и ее имени.

## Структура плагина

Плагин написан на языке Java c использованием Atlassian SDK. Для доступа к классам и объектам используется JIRA API, который позволяет получить информацию о событиях в JIRA, настройках пользователя и многое другое.
Для хранения данных плагина используется [[Active Objects|https://developer.atlassian.com/docs/atlassian-platform-common-components/active-objects]] - библиотека основанная на ORM-технологии, которая связывает базы данных с концепциями объектно-ориентированного программирования.
Для создания интерфейса плагина был использован [[Atlassian User Interface (AUI)|https://docs.atlassian.com/aui/latest/]].

## Ссылки

* [[Исходный код|https://github.com/mailru/confluence-plugins-utils]]
* [[Страница плагина на Atlassian Marketplace|https://marketplace.atlassian.com/plugins/ru.mail.confluence.plugins.confluence-utils]]
* [[Качественный интерфейс JIRA-плагина с помощью AUI Framework|http://habrahabr.ru/company/mailru/blog/243543/]]
* [[Atlassian Plugins: погружение в Active Objects и Plugin Settings|https://habrahabr.ru/company/mailru/blog/273179/]]