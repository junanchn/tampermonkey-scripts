// ==UserScript==
// @name         Oxford Dictionary Add Example Voice
// @namespace    http://tampermonkey.net/
// @version      1.1
// @description  为牛津学习词典的例句添加语音播放按钮
// @author       junanchn
// @match        https://www.oxfordlearnersdictionaries.com/*
// @icon         https://www.oxfordlearnersdictionaries.com/us/external/images/favicon.ico
// @grant        none
// @license      MIT
// ==/UserScript==

(function() {
    'use strict';

    const rate = 1.0;
    const pitch = 1.0;

    var selectUK = document.createElement('select');
    selectUK.id = 'select-uk';
    selectUK.style.cssText = 'display:block;width:192px;';
    var selectUS = document.createElement('select');
    selectUS.id = 'select-us';
    selectUS.style.cssText = 'display:block;width:192px;';
    var box = document.createElement('div');
    box.style.cssText = 'position:fixed;bottom:0px;right:0px;';
    box.appendChild(selectUK);
    box.appendChild(selectUS);
    document.body.appendChild(box);

    var voices = speechSynthesis.getVoices();
    speechSynthesis.addEventListener("voiceschanged", () => {
        selectUK.innerHTML = '';
        selectUS.innerHTML = '';
        voices = speechSynthesis.getVoices();
        for(let i = 0; i < voices.length ; i++) {
            let option = document.createElement('option');
            option.textContent = voices[i].name;
            if (voices[i].lang === 'en-GB') {
                selectUK.appendChild(option);
            }
            if (voices[i].lang === 'en-US') {
                selectUS.appendChild(option);
            }
        }
    });

    var pronounce = function(text, lang) {
        var utter = new SpeechSynthesisUtterance(text);
        for(let j = 0; j < voices.length ; j++) {
            var voiceSelect = document.getElementById('select-'+lang);
            if(voices[j].name === voiceSelect.value) {
                utter.voice = voices[j];
            }
        }
        utter.rate = rate;
        utter.pitch = pitch;
        speechSynthesis.cancel();
        speechSynthesis.speak(utter);
    }

    var addPronounceButton = function(element, lang) {
        let btn = document.createElement("span");
        btn.classList.add('sound', 'audio_play_button', 'icon-audio', 'pron-'+lang);
        btn.addEventListener('click', (event) => {
            pronounce(element.outerText, lang);
        });
        element.parentNode.insertBefore(btn, element.nextSibling);
    }

    var x = document.getElementsByClassName('x');
    var unx = document.getElementsByClassName('unx');
    var headword = [];//document.getElementsByClassName('def');
    var def = [];//document.getElementsByClassName('def');
    var elements = [...x, ...unx, ...headword, ...def];

    for (let i=0, len=elements.length; i<len; i++) {
        addPronounceButton(elements[i], 'us');
        addPronounceButton(elements[i], 'uk');
    }
})();
