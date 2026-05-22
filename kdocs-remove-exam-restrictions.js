// ==UserScript==
// @name         KDocs Remove Exam Restrictions
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  移除金山表单考试的复制限制和切屏检测
// @author       junanchn
// @match        https://f.kdocs.cn/ew/*
// @match        https://f.kdocs.cn/ksform/ew/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const style = document.createElement('style');
    style.innerHTML = '* { user-select: text !important; }';
    document.body.appendChild(style);

    window.addEventListener('copy', e => e.stopImmediatePropagation(), true);
    window.addEventListener('visibilitychange', e => e.stopImmediatePropagation(), true);
})();
