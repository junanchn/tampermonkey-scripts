// ==UserScript==
// @name         Remove Copy Listener
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  移除网页对复制事件的拦截
// @author       junanchn
// @match        https://*/*
// @grant        none
// ==/UserScript==

window.addEventListener('copy', function(event) {
    console.log("noCopyEvent");
    event.stopImmediatePropagation();
}, true);
