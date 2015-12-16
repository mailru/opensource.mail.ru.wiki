**3proxy** — мультиплатформенный мультипротокольный прокси-сервер.

Реализует концепцию "маршрутизации" прикладного уровня и позволяет управлять трафиком различных протоколов. Поддерживается проксирование всех версий [SOCKS](https://ru.wikipedia.org/wiki/SOCKS), [HTTP](https://ru.wikipedia.org/wiki/HTTP), [FTP](https://ru.wikipedia.org/wiki/FTP), [DNS](https://ru.wikipedia.org/wiki/DNS)-проксирование, проксирование почтовых протоколов ([POP3](https://ru.wikipedia.org/wiki/POP3), [SMTP](https://ru.wikipedia.org/wiki/SMTP)), [OSCAR](https://ru.wikipedia.org/wiki/OSCAR) (ICQ) и маппинги [TCP](https://ru.wikipedia.org/wiki/TCP)/[UDP](https://ru.wikipedia.org/wiki/UDP) портов как со стороны сервера, так и со стороны клиента. Позволяет управлять доступом к сети, перенаправлять трафик через внешние серверы и цепочки прокси, преобразовывать запросы между протоколами.

Внутри Mail.Ru Group используется для организации тестовых окружений и переключения между ними.

Написан на [C](https://ru.wikipedia.org/wiki/%D0%A1%D0%B8_%28%D1%8F%D0%B7%D1%8B%D0%BA_%D0%BF%D1%80%D0%BE%D0%B3%D1%80%D0%B0%D0%BC%D0%BC%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D1%8F%29). Разрабатывается [Владимиром Дубровиным](https://github.com/z3APA3A).

## Основные возможности
* SOCKSv4, SOCKSv4+, SOCKSv5 (включая поддержку SOCKS BIND, UDP и IPv6), проксирование HTTP, FTP (FTP over HTTP и native), SMTP, POP3, OSCAR/ICQ, TCP и UDP портмаппинг, DNS-прокси.
* Транспарентное проксирование.
* Аутентификация.
* Контроль доступа, ограничения пропускной способности и лимитирование трафика по множеству критериев.
* Учет трафика.
* IPv4 и IPv6 и проксирование между ними (с версии 0.8).
* Reverse connect proxy (с версии 0.8) - позволяет получать доступ к серверам за Firewall или NAT.
* Настраиваемое журналирование, в т.ч. через ODBC.
* Работа в режиме службы Windows.
* Интерфейс плагинов. 
* Плагины для поддержки регулярных выражений, перехвата SSL с подменой сертификата, поддержки транспарентного проксирования произвольных протоколов в Linux и другие.

Собирается под все основные версии Unix, Linux, Mac OS X, Windows.

## Лицензия
[BSD-лицензия](https://ru.wikipedia.org/wiki/%D0%9B%D0%B8%D1%86%D0%B5%D0%BD%D0%B7%D0%B8%D1%8F_BSD), допускается распространение с лицензиями [Apache](https://ru.wikipedia.org/wiki/%D0%9B%D0%B8%D1%86%D0%B5%D0%BD%D0%B7%D0%B8%D1%8F_Apache) и [GPL](https://ru.wikipedia.org/wiki/GNU_General_Public_License)/[LGPL](https://ru.wikipedia.org/wiki/GNU_Lesser_General_Public_License).

## Ссылки
* [Исходный код 3proxy](https://github.com/z3APA3A/3proxy/)
* [Сайт проекта](http://3proxy.ru/) 
* [Документация](http://3proxy.ru/documents/)
* [Загрузки](http://3proxy.ru/downloads/) 
(антивирусы могут определять как Riskware, т.к. прокси-сервер часто ставится на взломанные компьютеры, [подробнее на Securelist](https://securelist.ru/threats/riskware/))
* [Статья в Wikipedia](https://ru.wikipedia.org/wiki/3proxy)
