**redisclient** - это простая клиентская библиотека для [Redis](http://redis.io/), выполненная в виде [header-only](https://en.wikipedia.org/wiki/Header-only) библиотеки на C++.

У [redis](http://redis.io/) есть отличный официальный клиент [hiredis](https://github.com/redis/hiredis) и множество C++ оберток над ним. Но если приложение является асинхронным и асинхронность реализована с помощью [boost::asio](http://www.boost.org/doc/libs/1_60_0/doc/html/boost_asio.html), становится невозможным одновременное использование hiredis. Так появилась библиотека под названием [redisclient](https://github.com/nekipelov/redisclient).

## Возможности

На данный момент она умеет:

* Предоставляет как асинхронный, так и синхронный API.
* Выполнять любые команды [redis](http://redis.io/commands).
* Асинхронный [publish/subscribe](http://redis.io/topics/pubsub) (синхронный subscribe на данный момент не возможен).
* Бинарно-безопасный [протокол](http://redis.io/topics/protocol).

## Планируется сделать

* Переписать код с использованием C++11 (сейчас полная совместимость со старыми компиляторами).
* Реализовать биндинги для всех имеющихся [команд](http://redis.io/commands) (иногда получаю вопрос, как выполнить ту или иную команду, видимо сейчас это не совсем очевидно).
* Реализовать выполнение синхронных команд через [pipeline](http://redis.io/topics/pipelining).
* Реализовать subscribe для синхронной версии API.
* Клиент для [Redis Sentinel](http://redis.io/topics/sentinel) и прокси к redis, способный обеспечить failover.
* Удобный интерфейс для [транзакций](http://redis.io/topics/transactions).

## Лицензия

[MIT](https://ru.wikipedia.org/wiki/%D0%9B%D0%B8%D1%86%D0%B5%D0%BD%D0%B7%D0%B8%D1%8F_MIT)

## Ссылки

Репозиторий: https://github.com/nekipelov/redisclient
