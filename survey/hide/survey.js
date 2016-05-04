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
    $('head').append('<link rel="stylesheet" href="https://opensource.mail.ru/survey/hide/survey.css" type="text/css" />');

    var _SV = {
        surveyId: 'deti-test',
        questions: [
            {
                question: 'Сколько детей должно быть в семье, если позволяют материальные возможности?',
                answers: ['Один', 'Два', 'Три и более', 'Затрудняюсь ответить']
            },
            {
                question: 'В каком возрасте следует вступать в брак?',
                answers: ['До 18 лет', '18 - 24 год', '25 - 29 лет', 'Не ранее 30 лет', 'Не имеет никакого значения', 'Вступать в брак вовсе не обязательно', 'Затрудняюсь ответить']
            },
            {
                question: 'Как вы относитесь к так называемому гражданскому браку (совместное проживание без официальной регистрации брака)?',
                answers: ['Отношусь к этому отрицательно - считаю это недопустимым и безнравственным ', 'Отношусь к этому спокойно – это возможность проверить чувства и совместимость', 'Полностью поддерживаю – официальный брак необязателен, достаточно внутренних договоренностей в паре', 'Затрудняюсь ответить']
            },
            {
                question: 'Кто в Вашей семье в первую очередь ведет домашнее хозяйство?',
                answers: ['Муж', 'Жена', 'Совместно', 'Старшее поколение (бабушка, дедушка)', 'Другое', 'Затрудняюсь ответить']
            },
            {
                question: 'Сколько человек в семье живет вместе с Вами?',
                answers: ['Один', 'Два', 'Три', 'Четыре и более', 'Затрудняюсь ответить']
            },
            {
                question: 'Каково Ваше семейное положение?',
                answers: ['Женат/замужем, зарегистрированный брак', 'Гражданский брак', 'Вдовец/вдова', 'Холост/не замужем', 'Затрудняюсь ответить']
            },
            {
                question: 'Сколько в Вашей семье детей в возрасте до 16 лет?',
                answers: ['Один', 'Два', 'Три', 'Четыре и более', 'Ни одного']
            },
            {
                question: 'А каким был Ваш личный доход за месяц?',
                answers: ['До 15 000 рублей', 'От 15 000 до 30 000 рублей', 'От 30 000 до 50 000 рублей',
                    'От 50 000 до 80 000 рублей', 'От 80 000 до 120 000 рублей', 'Более 120 000 рублей',
                    'Не было личного дохода', 'Затрудняюсь ответить']
            },
            {
                question: 'Кем Вы работаете?',
                answers: ['Руководитель высшего звена', 'Руководитель среднего звена', 'Военнослужащий/сотрудник правоохранительных органов',
                    'Специалист с высшим образованием', 'Служащий без высшего образования', 'Другое', 'Не работаю']
            }
        ],
        // Стоим ответ для вопроса
        buildAnswer: function(answer, index) {
            return '' +
                '<div class="survey-multichoice-row">' +
                '   <div data-value="' + answer + '" data-index="' + index + '" class="checkbox checkbox_block checkbox_radio checkbox_colored survey-radio">' +
                '       <label class="checkbox__side checkbox__label valign_middle">' +
                '           <input type="radio" class="checkbox__real js-poll__input">' +
                '           <span class="checkbox__field checkbox__field_dot"></span>' +
                '       </label>' +
                '       <div class="checkbox__inner">' +
                '           <span class="checkbox__html">' + answer + '</span>' +
                '       </div>' +
                '   </div>' +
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
                '<div class="survey-question" data-index="' + index + '" role="group">' + _SV.questions[index].question + '</div>' +
                _SV.buildAnswers(_SV.questions[index].answers);
            surveyBody.append(html).fadeIn(250);

            surveyBody.find('.survey-multichoice-row .survey-radio').click(function() {
                    var answerIndex = $(this).data('index');
                    _tmr.push({
                        id: "2768115",
                        type: "reachGoal",
                        goal: "survey-" + _SV.surveyId + "-question-" + (index + 1) + '-answer-' + (answerIndex + 1)
                    });
                    // проверка ответа и есть ли еще вопросы
                    if (_SV.questions[index].threshold && _SV.questions[index].threshold != $(this).data('value') || index + 1 >= _SV.questions.length)
                        _SV.endSurvey();
                    else
                        _SV.showQuestion(++index);
                }
            );
        },
        isVisibleInViewport: function(element) {
            var bounds = element.getBoundingClientRect();
            return bounds.top < window.innerHeight && bounds.bottom > 0;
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
            if (document.cookie.search('survey_' + _SV.surveyId + '_done=true') == -1) {
                $(elSelector).after('' +
                    '<div id="survey">' +
                    '   <div class="survey-header">' +
                    '       Пожалуйста, пройдите опрос от Mail.Ru! Это займет всего минуту.' +
                    '       <div class="survey-close black rounded"></div>' +
                    '   </div>' +
                    '   <div class="survey-content">' +
                    '       <div id="survey-body"></div>' +
                    '       <div class="survey-footer-info" style="display: none;">' +
                    '           Данный опрос содержит вопросы для проведения маркетинговых исследований. Ваши ответы анонимны и агрегируются со всеми анонимными ответами от других пользователей.' +
                    '           Опрос не основан на вашей личной информации и не используется для анализа вашего профиля.' +
                    '       </div>' +
                    '       <div class="survey-footer">' +
                    '          <div class="survey-footer-left"><a href="#" class="survey-link">Что это такое?</a></div>' +
                    '          <div class="survey-footer-center"><div class="footer-logo"></div></div>' +
                    '          <div class="survey-footer-right"><a href="#" class="survey-footer-close">Закрыть</a></div>' +
                    '       </div>' +
                    '   </div>' +
                    '</div>');

                _SV.showQuestion(0);
                //кнопка "Пропустить"
                $('.survey-skip, .survey-close, .survey-footer-close').click(function(e) {
                    e.preventDefault();
                    _SV.hideSurvey();
                    _tmr.push({
                        id: "2768115",
                        type: "reachGoal",
                        goal: 'survey-' + _SV.surveyId + '-' + ($('#survey .survey-question').data('index') + 1) + '-hide'
                    });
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
                $(window).on('resize', _SV.checkSurveyVisible);

                $('#survey').closest('.article-embed__content').addClass('survey-gradient-hide');
                $('#survey').closest('.article-embed.article-embed_various').next().addClass('survey-gradient-bottom-hide');
                $('#survey').closest('.article-embed.article-embed_various').prev('p').append('&nbsp;<span class="survey-article-text">Вы прочитали только половину! Для продолжения пройдите опрос или просто прокрутите ниже.</span>');
            }
        },
        // удаляет опрос и показывает скрытый контент
        hideSurvey: function() {
            var surveyEl = $('#survey');
            $(window).off('scroll', _SV.checkSurveyVisible);
            $(window).off('resize', _SV.checkSurveyVisible);
            surveyEl.fadeOut(250, function() {
                surveyEl.closest('.article-embed.article-embed_various').remove();
                $('.survey-gradient-bottom-hide').removeClass('survey-gradient-bottom-hide');
                $('.survey-article-text').remove();
            });
        }
    };

    var $html = $('html');
    if (!$html.hasClass('ie8') && !$html.hasClass('ie7') && !$html.hasClass('ie6') && !$html.hasClass('cpf-touch'))
        $(document).ready(function() {
            _SV.showSurvey('#survey-script');
        });
})(window.jQuery || window.$);