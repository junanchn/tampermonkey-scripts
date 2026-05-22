// ==UserScript==
// @name         Fanqie Novel Show Full Content
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  通过 API 获取全部章节内容并追加到页面
// @author       junanchn
// @match        *://fanqienovel.com/reader/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // fetchChapterContent的a_bogus可能需要更新

    async function fetchChapterIds(bookId) {
        const directoryApiUrl = `https://fanqienovel.com/api/reader/directory/detail?bookId=${bookId}`;

        try {
            const response = await fetch(directoryApiUrl);
            const data = await response.json();

            if (data.code === 0) {
                const chapterIdList = data.data.allItemIds;
                for (const itemId of chapterIdList) {
                    await fetchChapterContent(itemId);
                }
            } else {
                console.error("Failed to fetch chapter IDs. Error code:", data.code);
            }
        } catch (error) {
            console.error("Error fetching chapter IDs:", error);
        }
    }

    async function fetchChapterContent(itemId) {
        const apiUrl = `https://fanqienovel.com/api/reader/full?itemId=${itemId}&a_bogus=Yv-DkO2CMsm1tDfeTwkz9bGm2OL0YW-kgZENasCSzUq5`;

        try {
            const response = await fetch(apiUrl);
            const data = await response.json();

            if (data.code === 0) {
                let title = data.data.chapterData.title;
                appendContentToPage(`<h1 class="chapterTitle1">${title}</h1>`)
                let content = data.data.chapterData.content;
                content = processImageElements(content);
                appendContentToPage(content);
            } else {
                console.error("Failed to fetch chapter content. Error code:", data.code);
            }
        } catch (error) {
            console.error("Error fetching chapter content:", error);
        }
    }

    function processImageElements(content) {
        // 使用正则表达式替换{{image_domain}}为实际的图像域，并构建完整的img标签
        const imageRegex = /\{\{image_domain\}\}(\{.*?\})/g;
        content = content.replace(imageRegex, (match, group) => {
            const imageData = JSON.parse(group);
            const imageUrl = `https://p6-novel.byteimg.com/large/${imageData.web_uri}`;
            return imageUrl;
        });

        return content;
    }

    function appendContentToPage(content) {
        const chapterContentElement = document.querySelector(".muye-reader-content.noselect");

        if (chapterContentElement) {
            chapterContentElement.innerHTML += content;
        } else {
            console.error("Chapter content element not found.");
        }
    }

    // 书籍ID
    const bookId = window.__INITIAL_STATE__.reader.chapterData.bookId;
    console.log(bookId)
    // 请求章节ID列表并获取每个章节的内容
    fetchChapterIds(bookId);
})();
