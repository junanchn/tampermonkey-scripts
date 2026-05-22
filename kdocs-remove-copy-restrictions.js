// ==UserScript==
// @name         KDocs Remove Copy Restrictions
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  移除金山智能文档的复制限制
// @author       junanchn
// @match        https://*.kdocs.cn/*
// @grant        unsafeWindow
// ==/UserScript==

(function () {
    'use strict';

    function unlock() {
        if (unsafeWindow?.session?._permissions?.copy == false)
            unsafeWindow.session._permissions.copy = true;

        if (unsafeWindow?.session?._permissions?.edit == false)
            unsafeWindow.session._permissions.edit = true;

        if (unsafeWindow?.fileInfo?.user_acl?.copy == false)
            unsafeWindow.fileInfo.user_acl.copy = true;
    }

    setInterval(unlock, 5000);
})();
