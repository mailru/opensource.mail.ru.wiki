**VaOceanMobile** — шейдер океана для [Unreal Engine 4](https://www.unrealengine.com/), созданный специально для мобильных устройств. Материал полностью поддерживает PBR шейдинг и динамическое освещение.

Возможные пути использования:

* Использование шейдера в Topdown играх для мобильных устройств и браузера (**production-ready**).
* Изучение технологий шейдинга водных поверхностей в применении к Unreal Engine 4.

Проект доступен по [лицензии MIT](https://ru.wikipedia.org/wiki/%D0%9B%D0%B8%D1%86%D0%B5%D0%BD%D0%B7%D0%B8%D1%8F_MIT).

![SCREENSHOT](https://raw.githubusercontent.com/ufna/VaOceanMobile/master/SCREENSHOT.jpg)

## Немного истории

Проект является "духовным наследником" и последовательным развитием плагина [VaOcean](https://github.com/ufna/VaOcean) с учетом ограничений мобильных устройств. В частности:

* Не реализован физический объем поверхности (нет vertex shader для анимации волн).
* Материал создан для использования с камерой с "видом сверху", при горизонтальном положении требуется доработка затухания волн на горизонте.
* Отсутствует Subsurface Scattering.
* Нет автоматической "линии прибоя" и морской пены.

## Ссылки

* [Исходный код VaOceanMobile](https://github.com/ufna/VaOceanMobile)
* [Документация (Wiki)](https://github.com/ufna/VaOceanMobile/wiki)
* [Технология UE4](https://www.unrealengine.com/)
* [Сайт автора](http://my.alyamkin.com/)
