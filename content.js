(function () {
  const rootSelector = "#__layout > div > div.layout-container > div > div > div.left-contents";

  // 所有需要移除的选择器
  const removeSelectors = [
    "article > div.article-tags",
    "article > div.article-infos",
    "article > div.article-extra-file",
    "article > div.article-actions.ai-center.flex.jc-between",
    "#comments"
  ];

  const rootNode = document.querySelector(rootSelector);

  if (!rootNode) {
    alert("未找到目标内容区");
    return;
  }

  // 克隆节点，避免修改原网页
  const clone = rootNode.cloneNode(true);

  // 删除指定的内容块
  removeSelectors.forEach(sel => {
    const target = clone.querySelector(sel);
    if (target) {
      target.remove();
    }
  });

  const html = clone.outerHTML;

  // 打开阅读模式窗口
  const newWindow = window.open("", "_blank");
  newWindow.document.write(`
    <html>
      <head>
        <title>阅读模式</title>
        <style>
          body {
            max-width: 800px;
            margin: 40px auto;
            font-size: 18px;
            line-height: 1.8;
            padding: 20px;
            background: #fdfdfd;
          }
          img {
            max-width: 100%;
            height: auto;
          }
        </style>
      </head>
      <body>
        ${html}
      </body>
    </html>
  `);
})();
