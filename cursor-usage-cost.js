// ==UserScript==
// @name         Cursor Usage Cost
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  在 Cursor Usage 页面表格中增加 Cost 列，显示每次请求的费用
// @author       junanchn
// @match        https://cursor.com/*/dashboard/usage*
// @match        https://cursor.com/dashboard/usage*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    // 按页码缓存费用数组
    const pageData = new Map();

    // 拦截 fetch，获取 get-filtered-usage-events 响应中的 chargedCents
    const origFetch = window.fetch;
    window.fetch = async function (...args) {
        const res = await origFetch.apply(this, args);
        const url = (typeof args[0] === 'string' ? args[0] : args[0]?.url) || '';
        if (url.includes('get-filtered-usage-events')) {
            // 从 request body 读取页码
            let page = 1;
            try {
                const p = JSON.parse(args[1]?.body)?.page;
                if (p != null) page = Number(p);
            } catch (e) {}
            res.clone().json().then(data => {
                pageData.set(page, (data.usageEventsDisplay || []).map(e => e.chargedCents ?? null));
                patchTable();
            }).catch(() => {});
        }
        return res;
    };

    // 将分（cents）转为美元字符串
    function fmtCents(cents) {
        if (cents == null) return '—';
        return '$' + (cents / 100).toFixed(2);
    }

    // 把 target 格缩到 79px，并在它前面克隆插入一个 Cost 格
    function insertCell(target, cssClass, text) {
        target.style.width = '79px';
        const cell = target.cloneNode(false);
        cell.classList.add(cssClass);
        cell.style.cssText += '; padding-right: 0px !important;';
        cell.textContent = text;
        target.parentElement.insertBefore(cell, target);
    }

    // 给表格补 Cost 列
    function patchTable() {
        if (!pageData.size) return;

        const headerRow = document.querySelector('.dashboard-table-header-row');
        if (!headerRow) return;
        const bodyContainer = headerRow.parentElement?.children[1];
        if (!bodyContainer) return;

        // 从分页 span 获取当前页码
        let page = 1;
        for (const s of document.querySelectorAll('span')) {
            const m = s.textContent.trim().match(/^(\d+)\s*\/\s*\d+$/);
            if (m) {
                page = Number(m[1]);
                break;
            }
        }
        const costs = pageData.get(page) || [];

        // 插入表头
        if (!headerRow.querySelector('.tm-cost-th')) {
            const reqTh = headerRow.querySelectorAll('[role="columnheader"]')[5];
            insertCell(reqTh, 'tm-cost-th', 'Cost');
        }

        // 插入每行数据
        [...bodyContainer.children].forEach((row, i) => {
            if (row.querySelector('.tm-cost-td')) return;
            const reqTd = row.querySelectorAll('[role="cell"]')[5];
            insertCell(reqTd, 'tm-cost-td', fmtCents(costs[i]));
        });
    }

    // 监视 DOM 变化，翻页后自动触发；disconnect/observe 防死循环
    const observer = new MutationObserver(() => {
        if (!pageData.size) return;
        observer.disconnect();
        patchTable();
        observer.observe(document.body, { childList: true, subtree: true });
    });
    observer.observe(document.body, { childList: true, subtree: true });

})();
