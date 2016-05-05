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
(function () {
    var startCode = function () {
        (function($) {
            $('head').append('<link rel="stylesheet" href="https://opensource.mail.ru/survey/auto-insta/survey.css" type="text/css" />');

            var _SV = {
                surveyId: 'free-insta_test',
                questions: [
                    {
                        question: 'Вы пользуетесь Instagram?',
                        threshold: 'Да',
                        answers: ['Да', 'Нет', 'Затрудняюсь ответить']
                    },
                    {
                        question: 'Какая для вас основная функция?',
                        answers: ['Просмотр ленты', 'Публикация фотографий', 'Использование фильтров', 'Просмотр популярных фотографий', 'Затрудняюсь ответить']
                    },
                    {
                        question: 'Сколько примерно фотографий в день вы отмечаете как понравившиеся?',
                        answers: ['Ни одной', '1 - 10', '11 - 20', '21 - 50', 'Больше 50', 'Затрудняюсь ответить']
                    },
                    {
                        question: 'Сколько фотографий в неделю вы публикуете?',
                        answers: ['Ни одной', '1 - 5', '6 - 10', '11 - 20', 'Больше 20', 'Затрудняюсь ответить']
                    },
                    {
                        question: 'Сколько у вас подписчиков?',
                        answers: ['Ни одного', '1 - 20', '21 - 50', '51 - 100', 'Больше 100', 'Затрудняюсь ответить']
                    },
                    {
                        question: 'На сколько человек вы подписаны?',
                        answers: ['Ни одного', '1 - 20', '21 - 50', '51 - 100', 'Больше 100', 'Затрудняюсь ответить']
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
                            '   </div>' +
                            '   <div class="survey-content">' +
                            '       <div id="survey-body"></div>' +
                            '       <div class="survey-footer-info" style="display: none;">' +
                            '           Данный опрос содержит вопросы для проведения маркетинговых исследований. Ваши ответы анонимны и агрегируются со всеми анонимными ответами от других пользователей.' +
                            '           Опрос не основан на вашей личной информации и не используется для анализа вашего профиля.' +
                            '       </div>' +
                            '       <div class="survey-footer">' +
                            '           <a href="#" class="survey-link">Что это такое?</a>' +
                            '           <div class="footer-logo"></div>' +
                            '       </div>' +
                            '   </div>' +
                            '</div>');

                        _SV.showQuestion(0);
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
                    }
                },
                // удаляет опрос и показывает скрытый контент
                hideSurvey: function() {
                    $(window).off('scroll', _SV.checkSurveyVisible);
                    $(window).off('resize', _SV.checkSurveyVisible);
                    var surveyBody = $('#survey-body').hide().empty();
                    var html = '' +
                        '<div class="survey-end">' +
                        '   Спасибо за прохождение опроса!' +
                        '</div>';
                    surveyBody.append(html).fadeIn(250);
                }
            };

            var $html = $('html');
            if (!$html.hasClass('ie8') && !$html.hasClass('ie7') && !$html.hasClass('ie6') && !$html.hasClass('cpf-touch'))
                $(document).ready(function() {
                    _SV.showSurvey('#survey-script');
                });
        })(jQuery);
    };

    // Ждем загрузки всего контента, так как jQuery подключается ниже
    window.addEventListener('DOMContentLoaded', startCode);
})(window);