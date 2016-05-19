(function() {
    function ready(f) {
        /in/.test(document.readyState) ? setTimeout(function() {
            ready(f)
        }, 9) : f()
    }

    function hasClass(elem, className) {
        return new RegExp(' ' + className + ' ').test(' ' + elem.className + ' ');
    }

    function addEventListener(el, event, handler) {
        if (el)
            if (el.attachEvent)
                el.attachEvent('on' + event, el == window ? handler : function() {
                    handler.call(el)
                });
            else if (el.addEventListener)
                el.addEventListener(event, handler, true);
    }

    function removeEventListener(el, event, handler) {
        if (el)
            if (el.detachEvent)
                el.detachEvent('on' + event, handler);
            else if (el.removeEventListener)
                el.removeEventListener(event, handler);
    }

    function hasClass(el, selector) {
        return el.className && (" " + el.className + " ").replace(/[\n\t\r]/g, " ").indexOf(" " + selector + " ") > -1;
    }

    var _SV = {
        showQuestion: function(questionId) {
            var currentQuestionEl = _SV.surveyEl.querySelector('#survey-question-' + _SV.currentQuestionId);
            currentQuestionEl && (currentQuestionEl.parentElement.removeChild(currentQuestionEl));
            var nextQuestionEl = _SV.surveyEl.querySelector('#survey-question-' + questionId);
            if (!nextQuestionEl) {
                _SV.endSurvey();
                return;
            }
            _SV.currentQuestionId = questionId;
            if (window.$)
                window.$(nextQuestionEl).fadeIn(250);
            else
                nextQuestionEl.style.display = 'block';

            addEventListener(nextQuestionEl.querySelector('.survey-multichoice-submit .button'), 'click', _SV.handleAnswer);

            var checkEls = nextQuestionEl.querySelectorAll('.survey-multichoice .survey-choice-row input');
            for (var i = 0; i < checkEls.length; i++) {
                addEventListener(checkEls[i], 'change', function() {
                    if (this.checked)
                        this.parentNode.className += ' selected';
                    else {
                        var re = new RegExp('(^|\\s)selected(\\s|$)', 'g')
                        this.parentNode.className = this.parentNode.className.replace(re, '$1').replace(/\s+/g, ' ').replace(/(^ | $)/g, '');
                    }
                });
                if (hasClass(document.getElementsByTagName('html'), 'ie8'))
                    addEventListener(checkEls[i], 'click', function() {
                        if (this.checked)
                            this.parentNode.className += ' selected';
                        else {
                            var re = new RegExp('(^|\\s)selected(\\s|$)', 'g')
                            this.parentNode.className = this.parentNode.className.replace(re, '$1').replace(/\s+/g, ' ').replace(/(^ | $)/g, '');
                        }
                    });
            }

            var radioEls = nextQuestionEl.querySelectorAll('.survey-singlechoice .survey-choice-row input');
            for (var i = 0; i < radioEls.length; i++)
                addEventListener(radioEls[i], 'change', _SV.handleAnswer);
        },
        handleAnswer: function() {
            var currentQuestionEl = _SV.surveyEl.querySelector('#survey-question-' + _SV.currentQuestionId);
            var inputEls = currentQuestionEl.querySelectorAll('input');
            var answers = [];
            var isEnd = false;
            for (var i = 0; i < inputEls.length; i++)
                if (inputEls[i].checked) {
                    answers.push(+inputEls[i].value);
                    isEnd = inputEls[i].getAttribute('data-is-end') === 'True';
                }
            _SV.sendAnswer(_SV.currentQuestionId, answers);
            if (isEnd)
                _SV.endSurvey();
            else
                _SV.showQuestion(currentQuestionEl.getAttribute('data-next'));
        },
        sendAnswer: function(questionId, answers) {
            var xhr = new XMLHttpRequest();
            xhr.open('post', '/surveys/answer', true);
            xhr.setRequestHeader('Content-Type', 'application/json');
            xhr.send(JSON.stringify({
                age: _SV.age,
                gender: _SV.gender,
                user: _SV.user,
                region: _SV.region,
                poll: _SV.poll,
                question: questionId,
                answers: answers,
                response_time: _SV.timer ? new Date().getTime() - _SV.timer : 0
            }));
            _SV.timer = new Date().getTime();
        },
        isVisibleInViewport: function(el) {
            var bounds = el.getBoundingClientRect();
            return bounds.top < window.innerHeight && bounds.bottom > 0;
        },
        checkSurveyVisible: function() {
            if (_SV.surveyEl && _SV.isVisibleInViewport(_SV.surveyEl)) {
                _SV.timer = new Date().getTime();
                removeEventListener(window, 'scroll', _SV.checkSurveyVisible);
                removeEventListener(window, 'resize', _SV.checkSurveyVisible);
            }
        },
        getCookie: function(name) {
            var matches = document.cookie.match(new RegExp("(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"));
            return matches ? decodeURIComponent(matches[1]) : undefined;
        },
        endSurvey: function() {
            removeEventListener(window, 'scroll', _SV.checkSurveyVisible);
            removeEventListener(window, 'resize', _SV.checkSurveyVisible);
            var questionEls = _SV.surveyEl.querySelectorAll('.survey-question');
            for (var i = 0; i < questionEls.length; i++) {
                questionEls[i].style.display = 'none';
            }
            var surveyEndEl = _SV.surveyEl.querySelector('.survey-end');
            if (window.$)
                window.$(surveyEndEl).fadeIn(250);
            else
                surveyEndEl.style.display = 'block';
            //пиксель клик
            var pixelNode = document.createElement('img');
            pixelNode.src = 'https://rs.mail.ru/sb%ID.gif'.indexOf('%') > -1 ? 'https://rs.mail.ru/sb1.gif' : 'https://rs.mail.ru/sb%ID.gif';
            pixelNode.style.width = 0;
            pixelNode.style.height = 0;
            pixelNode.style.position = 'absolute';
            pixelNode.style.left = '-10000px';
            pixelNode.alt = '';
            _SV.surveyEl.appendChild(pixelNode);
        },
        // отображает опрос и скрывает содержимое лежащее ниже опроса
        initSurvey: function() {
            _SV.surveyEl = document.getElementById('survey');
            _SV.user = _SV.getCookie('VID');
            _SV.poll = _SV.surveyEl.getAttribute('data-poll-id');
            _SV.gender = _SV.surveyEl.getAttribute('data-gender');
            _SV.age = _SV.surveyEl.getAttribute('data-age');
            _SV.region = _SV.surveyEl.getAttribute('data-region');

            _SV.showQuestion(_SV.surveyEl.getAttribute('data-first'));
            //кнопка "Что это такое?"
            addEventListener(_SV.surveyEl.querySelector('.survey-link'), 'click', function(e) {
                e.preventDefault();
                var footerInfoEl = _SV.surveyEl.querySelector('.survey-footer-info');
                if (window.$)
                    window.$(footerInfoEl).slideDown(250);
                else
                    footerInfoEl.style.display = 'block';
                _SV.surveyEl.querySelector('.survey-link').style.display = 'none';
            });
            _SV.checkSurveyVisible();
            addEventListener(window, 'scroll', _SV.checkSurveyVisible);
            addEventListener(window, 'resize', _SV.checkSurveyVisible);
        }
    };

    // Ждем загрузки всего контента, так как jQuery подключается ниже
    if (window.attachEvent)
        ready(function() {
            if (!hasClass(document.getElementsByTagName('html'), 'cpf-touch'))
                _SV.initSurvey();
        })
    else
        addEventListener(window, 'DOMContentLoaded', function() {
            if (!hasClass(document.getElementsByTagName('html'), 'cpf-touch'))
                _SV.initSurvey();
        });
})(window);