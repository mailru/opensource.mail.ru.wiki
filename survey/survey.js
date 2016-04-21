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
                    question: 'Вы пользуетесь ICQ?',
                    answers: ['Да', 'Нет', 'Не уверен'],
                    threshold: 'Да' // Вариант ответа для перехода к следующему вопросу
                },
                {
                    question: 'Какая для вас главная функция в ICQ?',
                    answers: ['Чаты', 'Смайлики', 'Голосовые сообщения']
                },
                {
                    question: 'Сколько сообщений вы отправляете ежедневно в ICQ?',
                    answers: ['Меньше 1', '1-5', '6-20', '21-100', 'Больше 100']
                },
                {
                    question: 'Сколько у контактов в ICQ?',
                    answers: ['Меньше 1', '1-5', '6-20', '21-100', 'Больше 100']
                },
                {
                    question: 'Сколько сообщений вы получаете в ICQ?',
                    answers: ['Меньше 1', '1-5', '6-20', '21-100', 'Больше 100']
                },
                {
                    question: 'В скольки общих чатов вы участвуете в ICQ?',
                    answers: ['Меньше 1', '1-5', '6-20', '21-100', 'Больше 100']
                },
                {
                    question: 'В скольких общих чатов вы участвуете в ICQ?',
                    answers: ['Меньше 1', '1-5', '6-20', '21-100', 'Больше 100']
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

                // Устанавливаем высоту контейнера с опросом. Меняется в зависимости от кол-во ответов
                surveyBody.height(48 * _SV.questions[index].answers.length + 86);

                surveyBody.find('.survey-multichoice-row .survey-radio').click(function() {
                        _tmr.push({
                            id: "2768115",
                            type: "reachGoal",
                            goal: "survey-" + _SV.surveyId + "-question-" + index + '-answer-' + $(this).data('index')
                        });
                        // проверка ответа и есть ли еще вопросы
                        if (_SV.questions[index].threshold && _SV.questions[index].threshold != $(this).data('value') || index + 1 >= _SV.questions.length) {
                            var tom = new Date();
                            tom.setDate(tom.getDate() + 1);
                            document.cookie = 'survey_' + _SV.surveyId + '_done=true; path=/; expires=' + tom.toGMTString();
                            _SV.hideSurvey();
                        } else
                            _SV.showQuestion(++index);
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
            scrollListener: function() {
                var surveyEl = $('#survey');
                if (surveyEl.length && _SV.isVisibleInViewport(surveyEl[0]))
                    _tmr.push({id: "2768115", type: "reachGoal", goal: "survey-" + _SV.surveyId + "-view"});
                $(window).off('scroll', _SV.scrollListener);
            },
            // отображает опрос и скрывает содержимое лежащее ниже опроса
            showSurvey: function(elSelector) {
                if (document.cookie.search('survey_test_done=true') == -1) {
                    $(elSelector).after('' +
                        '<p id="survey-start">Чтобы продолжить чтение - пройдите опрос!</p>' +
                        '<div id="survey">' +
                        '   <div class="survey-header">Пожалуйста, пройдите опрос! Это займет у вас всего 5 минут.</div>' +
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
                    //
                    $(window).on('scroll', _SV.scrollListener);

                    $('#survey').closest('.article-embed.article-embed_various').nextAll().addClass('survey-blanket');
                }
            }
            ,
            // удаляет опрос и показывает скрытый контент
            hideSurvey: function() {
                var surveyEl = $('#survey');
                $(window).off('scroll', _SV.scrollListener);
                $('.survey-blanket').removeClass('survey-blanket');
                surveyEl.fadeOut(250, function() {
                    $('#survey-start').remove();
                    surveyEl.remove();
                });
            }
        }
        ;

    $(document).ready(function() {
        _SV.showSurvey('#survey-script');
    });
})(window.jQuery, window);