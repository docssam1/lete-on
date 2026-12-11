(function (root) {
  "use strict";
  const sources = new Map();
  const requests = new Map();
  const attempted = new Set();
  const selectedKey = paper => [paper?.program, paper?.year, String(paper?.form || "").toLowerCase()].join("-");
  let indexed = false;

  function sourceFor(paper) {
    if (!indexed) {
      const template = root.document.getElementById("contest-practice-scripts");
      if (!template) return null;
      for (const script of template.content.querySelectorAll("script[src]")) {
        const link = new URL(script.getAttribute("src"), root.document.baseURI);
        const name = /\/(amc10|amc12|aime)-(\d{4})-([abcd]|i{1,2})-item-practice\.js$/.exec(link.pathname);
        if (name && link.origin === root.location.origin) sources.set(name.slice(1).join("-"), link.href);
      }
      indexed = true;
    }
    return sources.get(selectedKey(paper));
  }

  const available = paper => Boolean(
    root.GFIELDAMCItemPractice?.forPaper(paper.program, paper.year, paper.form)
  );

  function ready(paper) {
    const url = sourceFor(paper);
    return !url || attempted.has(url) || available(paper);
  }

  function ensure(paper) {
    const url = sourceFor(paper);
    if (!url || attempted.has(url) || available(paper)) return Promise.resolve();
    if (!requests.has(url)) {
      const script = root.document.createElement("script");
      const request = new Promise(resolve => {
        const finish = () => {
          attempted.add(url);
          requests.delete(url);
          resolve();
        };
        script.src = url;
        script.onload = finish;
        // Keep the base review reachable when the authored exercise could not be loaded.
        script.onerror = () => { script.remove(); finish(); };
      });
      requests.set(url, request);
      root.document.head.append(script);
    }
    return requests.get(url);
  }
  root.GFIELDContestPracticeLoader = Object.freeze({ready, ensure});
})(window);
