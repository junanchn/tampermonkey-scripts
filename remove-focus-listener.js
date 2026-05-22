// ==UserScript==
// @name         Remove Focus Listener
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  移除网页对焦点和可见性变化事件的监听
// @author       junanchn
// @match        https://*/*
// @grant        none
// ==/UserScript==

window.addEventListener('blur', function(event) {
    console.log("noBlurEvent");
    event.stopImmediatePropagation();
}, true);

window.addEventListener('focus', function(event) {
    console.log("noFocusEvent");
    event.stopImmediatePropagation();
}, true);

window.addEventListener('pagehide', function(event) {
    console.log("noPageHideEvent");
    event.stopImmediatePropagation();
}, true);

window.addEventListener('visibilitychange', function(event) {
    console.log("noVisibilityChangeEvent");
    event.stopImmediatePropagation();
}, true);
