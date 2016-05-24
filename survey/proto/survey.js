(function() {
    function ready(f) {
        /in/.test(document.readyState) ? setTimeout(function() {
            ready(f)
        }, 9) : f()
    }

    function addEventListener(el, event, handler) {
        if (el)
            if (el.attachEvent)
                el.attachEvent('on' + event, el == window ? handler : function() {
                    handler.call(el, arguments)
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

    var _SV = {
        showQuestion: function(questionId) {
            var currentQuestionEl = _SV.surveyEl.querySelector('#survoll-question-' + _SV.currentQuestionId);
            currentQuestionEl && (currentQuestionEl.parentElement.removeChild(currentQuestionEl));
            var nextQuestionEl = _SV.surveyEl.querySelector('#survoll-question-' + questionId);
            if (!nextQuestionEl) {
                _SV.pixelClick('https://rs.mail.ru/sb%ID.gif');
                _SV.endSurvey();
                return;
            }
            _SV.currentQuestionId = questionId;
            if (window.$)
                window.$(nextQuestionEl).fadeIn(250);
            else
                nextQuestionEl.style.display = 'block';

            addEventListener(nextQuestionEl.querySelector('.survoll-multichoice-submit'), 'click', _SV.handleMultiAnswer);

            var checkEls = nextQuestionEl.querySelectorAll('.survoll-multichoice .survoll-choice-row input');
            for (var i = 0; i < checkEls.length; i++) {
                addEventListener(checkEls[i], 'change', _SV.handleCheckboxChange);
                if (document.querySelectorAll('.ie.ie8').length)
                    addEventListener(checkEls[i], 'click', _SV.handleCheckboxChange);
            }

            var singleChoiceEls = nextQuestionEl.querySelectorAll('.survoll-singlechoice .survoll-choice-row');
            for (var j = 0; j < singleChoiceEls.length; j++) {
                addEventListener(singleChoiceEls[j], 'click', _SV.handleSingleAnswer);
            }
        },
        handleCheckboxChange: function() {
            var re = new RegExp('(^|\\s)selected(\\s|$)', 'g');
            this.parentNode.className = this.parentNode.className.replace(re, '$1').replace(/\s+/g, ' ').replace(/(^ | $)/g, '');
            if (this.checked)
                this.parentNode.className += ' selected';
        },
        handleSingleAnswer: function() {
            var currentQuestionEl = _SV.surveyEl.querySelector('#survoll-question-' + _SV.currentQuestionId);
            var inputEl = this.querySelector('input');
            var answers = [+inputEl.value];
            var isEnd = inputEl.getAttribute('data-is-end') === 'True';

            _SV.sendAnswer(_SV.currentQuestionId, answers);
            if (isEnd) {
                _SV.pixelClick('https://rs.mail.ru/ux%ID.gif');
                _SV.endSurvey();
            } else
                _SV.showQuestion(currentQuestionEl.getAttribute('data-next'));
        },
        handleMultiAnswer: function() {
            var currentQuestionEl = _SV.surveyEl.querySelector('#survoll-question-' + _SV.currentQuestionId);
            var inputEls = currentQuestionEl.querySelectorAll('input');
            var answers = [];
            for (var i = 0; i < inputEls.length; i++)
                if (inputEls[i].checked)
                    answers.push(+inputEls[i].value);
            _SV.sendAnswer(_SV.currentQuestionId, answers);
            _SV.showQuestion(currentQuestionEl.getAttribute('data-next'));
        },
        sendAnswer: function(questionId, answers) {
            var xhr = new XMLHttpRequest();
            xhr.open('post', '/surveys/answer', true);
            xhr.setRequestHeader('Content-Type', 'application/json');
            xhr.onreadystatechange = function() {
                if (xhr.readyState === 4)
                    if (xhr.status == 403) {
                        _SV.pixelClick('https://rs.mail.ru/ux%ID.gif');
                    }
            };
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
            var questionEls = _SV.surveyEl.querySelectorAll('.survoll-question');
            for (var i = 0; i < questionEls.length; i++) {
                var questionEl = questionEls[i];
                questionEl.parentElement.removeChild(questionEl);
            }
            var surveyEndEl = _SV.surveyEl.querySelector('.survoll-end');
            if (window.$)
                window.$(surveyEndEl).fadeIn(250);
            else
                surveyEndEl.style.display = 'block';
        },
        pixelClick: function(imgSrc) {
            var pixelNode = document.createElement('img');
            pixelNode.src = imgSrc.indexOf('%') > -1 ? 'https://rs.mail.ru/sb1.gif' : imgSrc;
            pixelNode.style.width = 0;
            pixelNode.style.height = 0;
            pixelNode.style.position = 'absolute';
            pixelNode.style.left = '-10000px';
            pixelNode.alt = '';
            _SV.surveyEl.appendChild(pixelNode);
        },
        initSurvey: function() {
            if (document.querySelectorAll('.cpf-touch').length)
                return;

            _SV.surveyEl = document.getElementById('survoll');
            _SV.user = _SV.getCookie('VID');
            _SV.poll = _SV.surveyEl.getAttribute('data-poll-id');
            _SV.gender = _SV.surveyEl.getAttribute('data-gender');
            _SV.age = _SV.surveyEl.getAttribute('data-age');
            _SV.region = _SV.surveyEl.getAttribute('data-region');

            _SV.showQuestion(_SV.surveyEl.getAttribute('data-first'));
            //кнопка "Что это такое?"
            addEventListener(_SV.surveyEl.querySelector('.survoll-link'), 'click', function(e) {
                var footerInfoEl = _SV.surveyEl.querySelector('.survoll-footer-info');
                if (window.$)
                    window.$(footerInfoEl).slideDown(250);
                else
                    footerInfoEl.style.display = 'block';
                _SV.surveyEl.querySelector('.survoll-link').style.display = 'none';
            });
            _SV.checkSurveyVisible();
            addEventListener(window, 'scroll', _SV.checkSurveyVisible);
            addEventListener(window, 'resize', _SV.checkSurveyVisible);
        }
    };

    // Ждем загрузки всего контента
    if (window.attachEvent)
        ready(_SV.initSurvey);
    else
        addEventListener(window, 'DOMContentLoaded', _SV.initSurvey);
})(window);