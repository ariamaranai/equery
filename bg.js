onunhandledrejection = e => e.preventDefault();
{
  let { contextMenus, omnibox, runtime, tabs } = chrome;
  let f = (_qs, menuId, index, isOmni) => {
    let qs = _qs.normalize("NFKD").normalize("NFC").split(/[,、]/);
    let len = qs.length;
    let counter = 0;
    let i = 0;
    while (i < len) {
      let q = qs[i].trim().replaceAll('"', "").replaceAll(" ", "+");
      if (q) {
        let url =
          (menuId == 2 || menuId != 3 && menuId != 4 && q[0] > "぀") ? "https://db.netkeiba.com/horse/list.html?match=m&word=" + q :
          menuId == 3 ? "https://www.jbis.or.jp/horse/result/?sid=horse&match=exact&keyword=" + q :
          menuId == 4 ? "https://www.studbook.jp/users/ja/SearchBameiList?initial_forward=" + q.replace(/（.*/, "") :
          (
            menuId == 1 ? "https://www.equibase.com/favicon.ico#" :
            menuId == 5 ? "https://sporthorse-data.com/search/pedigree?keys=" :
            menuId == 7 ? "https://www.horsetelex.com/horses/search?name=" :
            menuId == 0 ? "https://www.pedigreequery.com/index.php?query_type=check&search_bar=horse&g=5&inbred=Standard&h=" :
                          "https://www.allbreedpedigree.com/index.php?query_type=check&search_bar=horse&g=5&inbred=Standard&h="
          ) + q.replace(/[^a-zA-Z+-]/g, "");
        isOmni && !counter
          ? tabs.update({ url })
          : tabs.create({ url, index: ++index, active: len === 1 })
        ++counter;
      }
      ++i;
    }
  }
  omnibox.onInputChanged.addListener((q, suggest) => {
    omnibox.setDefaultSuggestion({ description: q + " - pedigreequery" });
    let hosts = [
      " - equibase",
      " - netkeiba",
      " - jbis",
      " - studbook",
      " - sporthorse",
      " - allpedigree",
      " - horsetelex"
    ];
    let i = 7;
    let description;
    while (
      hosts[--i] = { content: description = q + hosts[i], description },
      i
    );
    return suggest(hosts);
  });
  omnibox.onInputEntered.addListener(q => {
    tabs.query({ active: !0, currentWindow: !0 }, ts =>
      f(q, $0, ts[0].index, 1)
    );
    let $0 = q.indexOf(" - ");
    let c;
    return $0 =
      $0 < 0 ? 0 :
      (c = q[$0 + 4], q = q.slice(0, $0), c)
         === "q" ? 1 :
       c === "e" ? 2 :
       c === "b" ? 3 :
       c === "t" ? 4 :
       c === "p" ? 5 :
       c === "l" ? 6 :
       c === "o" ? 7 : 0;
  });
  contextMenus.onClicked.addListener(({ menuItemId, selectionText }, { index }) =>
    index < 0
      ? tabs.query({ active: !0, currentWindow: !0 }, ts =>
        f(selectionText, menuItemId, ts[0].index)
      )
      : f(selectionText, menuItemId, index)
  );
  runtime.onInstalled.addListener(() => {
    let i = 8;
    while (
      contextMenus.create({
        title: [
          "%s - horsetelex",
          "%s - allpedigree",
          "%s - sporthorse",
          "%s - studbook",
          "%s - jbis",
          "%s - netkeiba",
          "%s - equibase",
          "%s - pedigreequery"
        ][--i],
        id: "76543210"[i],
        contexts: ["selection"]
      }),
      i
    );
    return;
  });
}
