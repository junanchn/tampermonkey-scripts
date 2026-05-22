// ==UserScript==
// @name         Remove Select Listener
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  移除网页对文本选中事件的拦截
// @author       junanchn
// @match        https://*/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    var style = document.createElement('style');
    style.innerHTML = "*{user-select:text!important;}";
    document.body.appendChild(style);

    window.addEventListener('selectstart', function(event) {
        console.log("noSelectStartEvent");
        event.stopImmediatePropagation();
    }, true);

    console.log("user-select:text");
})();
