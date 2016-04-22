//Top@Mail.Ru
var _tmr = window._tmr || (window._tmr = []);
_tmr.push({id: "2768115", type: "pageView", start: (new Date()).getTime()});
(function(d, w, id) {
    if (d.getElementById(id)) return;
    var ts = d.createElement("script");
    ts.type = "text/javascript";
    ts.async = true;
    ts.id = id;
    ts.src = (d.location.protocol == "https:" ? "https:" : "http:") + "//top-fwz1.mail.ru/js/code.js";
    var f = function() {
        var s = d.getElementsByTagName("script")[0];
        s.parentNode.insertBefore(ts, s);
    };
    if (w.opera == "[object Opera]") {
        d.addEventListener("DOMContentLoaded", f, false);
    } else {
        f();
    }
})(document, window, "topmailru-code");

(function($) {
    $('head').append('<link rel="stylesheet" href="https://opensource.mail.ru/survey/survey.css" type="text/css" />');

    var _SV = {
        surveyId: 'test',
        questions: [
            {
                question: 'Сколько детей должно быть в семье, если позволяют материальные возможности?',
                answers: ['Один', 'Два', 'Три', 'Четыре', 'Пять', 'Шесть и более', 'Затрудняюсь ответить']
            },
            {
                question: 'В каком возрасте следует вступать в брак?',
                answers: ['До 18 лет', '18 - 21 год', '22 - 24 года', '25 - 29 лет', 'Не ранее 30 лет', 'Не имеет никакого значения', 'Вступать в брак вовсе не обязательно', 'Затрудняюсь ответить']
            },
            {
                question: 'Как вы относитесь к так называемому гражданскому браку (совместное проживание без официальной регистрации брака)?',
                answers: ['Отношусь к этому отрицательно - считаю это недопустимым и безнравственным ', 'Отношусь к этому спокойно – это возможность проверить чувства и совместимость', 'Полностью поддерживаю – официальный брак необязателен, достаточно внутренних договоренностей в паре', 'Затрудняюсь ответить']
            },
            {
                question: 'Кто в Вашей семье в первую очередь ведет домашнее хозяйство?',
                answers: ['Муж', 'Жена', 'Совместно', 'Старшее поколение (бабушка, дедушка)', 'Взрослые дети', 'Другое', 'Затрудняюсь ответить']
            },
            {
                question: 'Сколько человек в Вашей семье, т.е. тех, кто живет вместе с Вами?',
                answers: ['Один', 'Два', 'Три', 'Четыре', 'Пять', 'Шесть и более']
            },
            {
                question: 'Каково Ваше семейное положение?',
                answers: ['Женат/замужем, зарегистрированный брак', 'Гражданский брак', 'Разведен/разведена', 'Вдовец/вдова', 'Холост/не замужем', 'Отказ от ответа']
            },
            {
                question: 'Сколько в Вашей семье детей в возрасте до 16 лет?',
                answers: ['Один', 'Два', 'Три', 'Четыре', 'Пять', 'Шесть и более', 'Ни одного']
            },
            {
                question: 'А каким был Ваш личный доход за месяц?',
                answers: ['До 5000 рублей', 'От 5001 до 10000 рублей', 'От 10001 до 15000 рублей',
                    'От 15001 до 20000 рублей', 'От 20001 до 25000 рублей', 'От 25001 до 30000 рублей',
                    'От 30001 до 50000 рублей', 'От 50001 до 80000 рублей', 'От 80001 до 100000 рублей',
                    'От 100001 до 150000 рублей', 'Более 150000 рублей', 'Не было личн. дохода', 'Отказ от ответа']
            },
            {
                question: 'В данный момент Вы...',
                answers: ['Работаете полный рабочий день (более 30 часов в неделю)', 'Работаете неполный рабочий день (менее 30 часов в неделю)', 'Не работаете'],
                goto: {
                    0: 10
                }
            },
            {
                question: 'К какой группе неработающих Вы относитесь?',
                answers: ['Пенсионер (по возрасту или инвалидности)', 'Домохозяйка, временно неработающий', 'Зарегистрированный безработный', 'Учащийся, студент', 'Другое'],
                end: {
                    0: true
                }
            },
            {
                question: 'Кем Вы работаете?',
                answers: ['Руководитель высшего звена (генеральный директор, президент)', 'Заместитель руководителя, главный специалист',
                    'Руководитель среднего звена (руководитель отдела, подразделения, цеха, смены, или сектора)', 'Военнослужащий/сотрудник правоохранительных органов (полиция, суд, прокуратура или подобное)',
                    'Квалифицированный специалист с высшим образованием (врач, юрист, бухгалтер, инженер…)', 'Служащий без высшего образования (секретарь, кассир, машинистка, продавец и т.д)',
                    'Технический или обслуживающий персонал', 'Квалифицированный рабочий, мастер, бригадир', 'Подсобный рабочий', 'Другое']
            }
        ],
        // Стоим ответ для вопроса
        buildAnswer: function(answer, index) {
            return '' +
                '<div class="survey-multichoice-row">' +
                '   <button data-value="' + answer + '" data-index="' + index + '" class="survey-radio">' +
                '       <span class="survey-radio-selector"></span>' +
                '       <span class="survey-answer">' + answer + '</span>' +
                '   </button>' +
                '</div>';
        },
        // Стоим "выбери один ответ" для вопроса
        buildAnswers: function(answers) {
            var html = '<div class="survey-multichoice">';
            for (var i = 0; i < answers.length; i++)
                html += _SV.buildAnswer(answers[i], i);
            html += '</div>';
            return html;
        },
        // Показывает вопрос лежащий в массиве _SV.questions по указанным индексом
        showQuestion: function(index) {
            var surveyBody = $('#survey-body').hide().empty();
            var html = '' +
                '<div class="survey-question-compound-c">' +
                '   <span class="survey-question-compound-position">Вопрос ' + (index + 1) + ' из ' + _SV.questions.length + '</span>' +
                '</div>' +
                '<div class="survey-question" role="group">' + _SV.questions[index].question + '</div>' +
                _SV.buildAnswers(_SV.questions[index].answers);
            surveyBody.append(html).fadeIn(250);

            surveyBody.find('.survey-multichoice-row .survey-radio').click(function() {
                    var answerIndex = $(this).data('index');
                    _tmr.push({
                        id: "2768115",
                        type: "reachGoal",
                        goal: "survey-" + _SV.surveyId + "-question-" + index + '-answer-' + answerIndex
                    });
                    // проверка ответа и есть ли еще вопросы
                    if (_SV.questions[index].threshold && _SV.questions[index].threshold != $(this).data('value') || index + 1 >= _SV.questions.length)
                        _SV.endSurvey();
                    else {
                        if (_SV.questions[index].goto && _SV.questions[index].goto[answerIndex]) {
                            index = _SV.questions[index].goto[answerIndex];
                        } else if (_SV.questions[index].end && _SV.questions[index].end[answerIndex]) {
                            _SV.endSurvey();
                        } else
                            index++;

                        _SV.showQuestion(index);
                    }
                }
            );
        },
        isVisibleInViewport: function(elem) {
            var y = elem.offsetTop;
            var height = elem.offsetHeight;
            while (elem = elem.offsetParent)
                y += elem.offsetTop;
            return ( y < ( window.pageYOffset + window.innerHeight ) ) && ( y + height >= window.pageYOffset );
        },
        checkSurveyVisible: function() {
            var surveyEl = $('#survey');
            if (surveyEl.length && !_SV.isViewCount && _SV.isVisibleInViewport(surveyEl[0])) {
                _tmr.push({id: "2768115", type: "reachGoal", goal: "survey-" + _SV.surveyId + "-view"});
                _SV.isViewCount = true;
            }
            if (!surveyEl.length || _SV.isViewCount)
                $(window).off('scroll', _SV.checkSurveyVisible);
        },
        endSurvey: function() {
            var tom = new Date();
            tom.setDate(tom.getDate() + 1);
            document.cookie = 'survey_' + _SV.surveyId + '_done=true; path=/; expires=' + tom.toGMTString();
            _SV.hideSurvey();
        },
        // отображает опрос и скрывает содержимое лежащее ниже опроса
        showSurvey: function(elSelector) {
            if (document.cookie.search('survey_test_done=true') == -1) {
                $(elSelector).after('' +
                    '<p id="survey-start">Чтобы продолжить чтение — пройдите опрос от Mail.Ru</p>' +
                    '<div id="survey">' +
                    '   <div class="survey-header">Пожалуйста, пройдите наш опрос! Это займет всего минуту.</div>' +
                    '   <div class="survey-content">' +
                    '       <div id="survey-body"></div>' +
                    '       <div class="survey-rhs">' +
                    '           <div class="survey-rhs-circle"></div>' +
                    '           <div class="survey-rhs-or">или</div>' +
                    '           <div class="survey-skip-c"><a href="#" class="survey-skip survey-action-text">Пропустить опрос</a></div>' +
                    '       </div>' +
                    '       <div class="survey-footer-info" style="display: none;">' +
                    '           Данный опрос содержит вопросы для проведения маркетинговых исследований. Ваши ответы анонимны и агрегируются со всеми анонимными ответами от других пользователей.' +
                    '           Опрос не основан на вашей личной информации и не используется для анализа вашего профиля.' +
                    '       </div>' +
                    '       <div class="survey-footer">' +
                    '           <a href="#" class="survey-link">Информация</a>' +
                    '           <div class="footer-logo"></div>' +
                    '       </div>' +
                    '   </div>' +
                    '</div>');

                _SV.showQuestion(0);
                //кнопка "Пропустить"
                $('.survey-skip').click(function(e) {
                    e.preventDefault();
                    _SV.hideSurvey();
                    _tmr.push({id: "2768115", type: "reachGoal", goal: "survey-" + _SV.surveyId + "-hide"});
                });
                //кнопка "Информация"
                $('.survey-link').click(function(e) {
                    e.preventDefault();
                    $('.survey-footer-info').slideDown(250);
                    $(this).hide();
                    _tmr.push({id: "2768115", type: "reachGoal", goal: "survey-" + _SV.surveyId + "-info"});
                });
                _SV.checkSurveyVisible();
                $(window).on('scroll', _SV.checkSurveyVisible);

                $('#survey').closest('.article-embed.article-embed_various').nextAll().addClass('survey-blanket');
            }
        },
        // удаляет опрос и показывает скрытый контент
        hideSurvey: function() {
            var surveyEl = $('#survey');
            $(window).off('scroll', _SV.checkSurveyVisible);
            $('.survey-blanket').removeClass('survey-blanket');
            surveyEl.fadeOut(250, function() {
                $('#survey-start').remove();
                surveyEl.remove();
            });
        }
    };

    var $html = $('html');
    if (!$html.hasClass('ie8') && !$html.hasClass('ie7') && !$html.hasClass('ie6') && !$html.hasClass('cpf-touch'))
        $(document).ready(function() {
            _SV.showSurvey('#survey-script');
        });
})(window.jQuery || window.$);