// ==UserScript==
// @name         KDocs Remove Watermark
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  移除金山文档水印
// @author       junanchn
// @match        https://*.kdocs.cn/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    function addStyle(styleName, newDisplayStyle) {
        const existingStyleElement = document.querySelector(`[class="${styleName}"]`);

        if (existingStyleElement) {
            existingStyleElement.style.display = "none";
        } else {
            const styleElement = document.createElement("style");
            styleElement.type = "text/css";
            styleElement.innerHTML = `.${styleName} { ${newDisplayStyle} }`;
            document.head.appendChild(styleElement);
        }
    }

    addStyle("uikit-watermark-container", "display: none;");
    addStyle("uikit-wo-watermark-plugin", "display: none;");

})();
