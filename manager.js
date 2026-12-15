"use strict";

(function () {
  var SESSIONS_KEY = "savedSessions";
  var state = {
    sessions: [],
    search: "",
    candidateTabs: [],
    candidateWindowId: null,
    undo: null
  };
  var elements = {
    collect: document.getElementById("collect-button"),
    preview: document.getElementById("collect-preview"),
    previewCount: document.getElementById("preview-count"),
    previewList: document.getElementById("preview-list"),
    selectAll: document.getElementById("select-all-button"),
    selectNone: document.getElementById("select-none-button"),
    cancelCollect: document.getElementById("cancel-collect-button"),
    confirmCollect: document.getElementById("confirm-collect-button"),
    search: document.getElementById("search-input"),
    sessions: document.getElementById("sessions"),
    empty: document.getElementById("empty-state"),
    exportButton: document.getElementById("export-button"),
    importButton: document.getElementById("import-button"),
    importFile: document.getElementById("import-file"),
    clearDataButton: document.getElementById("clear-data-button"),
    toast: document.getElementById("toast"),
    toastMessage: document.getElementById("toast-message"),
    undoButton: document.getElementById("undo-button")
  };
  var toastTimer;

  function t(message, value) {
    return window.t ? window.t(message, value) : message;
  }

  function showMessage(message) {
    elements.toastMessage.textContent = t(message);
    if (state.undo && state.undo.expiresAt > Date.now()) {
      elements.undoButton.hidden = false;
    } else {
      state.undo = null;
      elements.undoButton.hidden = true;
    }
    elements.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    var duration = state.undo ? state.undo.expiresAt - Date.now() : 3200;
    toastTimer = window.setTimeout(function () {
      elements.toast.classList.remove("is-visible");
      if (state.undo && state.undo.expiresAt <= Date.now()) {
        state.undo = null;
        elements.undoButton.hidden = true;
      }
    }, Math.max(duration, 0));
  }

  function showUndoMessage(message) {
    if (state.undo) {
      state.undo.expiresAt = Date.now() + 10000;
    }
    showMessage(message);
    elements.undoButton.hidden = false;
  }

  function storageGet(keys, callback) {
    chrome.storage.local.get(keys, function (result) {
      if (chrome.runtime.lastError) {
        showMessage("读取本地数据失败：" + chrome.runtime.lastError.message);
        return;
      }
      callback(result);
    });
  }

  function storageSet(values, callback, onError) {
    chrome.storage.local.set(values, function () {
      if (chrome.runtime.lastError) {
        showMessage("保存本地数据失败：" + chrome.runtime.lastError.message);
        if (onError) {
          onError();
        }
        return;
      }
      if (callback) {
        callback();
      }
    });
  }

  function safeText(value, fallback) {
    return typeof value === "string" ? value : fallback;
  }

  function normalizeSessions(value) {
    if (!Array.isArray(value)) {
      return [];
    }

    return value.filter(function (session) {
      return (
        session &&
        typeof session.id === "string" &&
        typeof session.createdAt === "number" &&
        Array.isArray(session.tabs)
      );
    }).map(function (session) {
      return {
        id: session.id,
        createdAt: session.createdAt,
        name: safeText(session.name, "未命名收纳").slice(0, 100),
        note: safeText(session.note, "").slice(0, 500),
        group: safeText(session.group, "").slice(0, 60),
        restoreCount: typeof session.restoreCount === "number" && session.restoreCount > 0
          ? Math.floor(session.restoreCount)
          : 0,
        tabs: session.tabs.filter(function (tab) {
          return (
            tab &&
            typeof tab.url === "string" &&
            tab.url.length <= 4096 &&
            validWebUrl(tab.url)
          );
        }).map(function (tab) {
          return {
            url: tab.url,
            title: safeText(tab.title, tab.url).slice(0, 1000)
          };
        })
      };
    }).filter(function (session) {
      return session.tabs.length > 0;
    });
  }

  function persistSessions(callback, onError) {
    storageSet((function () {
      var value = {};
      value[SESSIONS_KEY] = state.sessions;
      return value;
    })(), callback, onError);
  }

  function escapeForSearch(value) {
    return (value || "").toLocaleLowerCase();
  }

  function createButton(label, className, handler) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = label;
    button.addEventListener("click", handler);
    return button;
  }

  function formatDate(timestamp) {
    return new Date(timestamp).toLocaleString(window.APP_LOCALE || "zh-CN", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function render() {
    var query = escapeForSearch(state.search);
    var visible = state.sessions.filter(function (session) {
      var content = [
        session.name,
        session.note,
        session.group,
        session.tabs.map(function (tab) {
          return tab.title + " " + tab.url;
        }).join(" ")
      ].join(" ");
      return escapeForSearch(content).indexOf(query) !== -1;
    });

    elements.sessions.textContent = "";
    elements.empty.hidden = visible.length > 0;
    if (state.sessions.length && !visible.length) {
      elements.empty.textContent = t("没有匹配的收纳记录。");
    } else {
      elements.empty.textContent = t("还没有收纳的标签。打开一些网页后，点击“收纳标签”即可开始。");
    }

    visible.forEach(function (session) {
      elements.sessions.appendChild(renderSession(session));
    });
  }

  function renderSession(session) {
    var card = document.createElement("article");
    card.className = "session-card";

    var header = document.createElement("div");
    header.className = "session-header";
    var titleBlock = document.createElement("div");
    var title = document.createElement("h2");
    title.className = "session-title";
    title.textContent = session.name;
    var meta = document.createElement("p");
    meta.className = "session-meta";
    meta.textContent = formatDate(session.createdAt) + " · " + session.tabs.length + " " + t("网页");
    titleBlock.appendChild(title);
    titleBlock.appendChild(meta);
    header.appendChild(titleBlock);

    var actions = document.createElement("div");
    actions.className = "session-actions";
    actions.appendChild(createButton(
      session.restoreCount ? t("再次恢复") : t("恢复全部"),
      "button button-primary",
      function () {
      restoreSession(session);
    }));
    actions.appendChild(createButton(t("编辑"), "button button-secondary", function () {
      toggleSessionEditor(card, session);
    }));
    actions.appendChild(createButton(t("删除"), "button button-secondary", function () {
      deleteSession(session);
    }));
    header.appendChild(actions);
    card.appendChild(header);

    if (session.restoreCount) {
      var restored = document.createElement("p");
      restored.className = "session-warning";
      restored.textContent = t("已恢复过；再次恢复会重新打开这些网页。");
      card.appendChild(restored);
    }

    if (session.group) {
      var group = document.createElement("p");
      group.className = "session-meta";
      group.textContent = t("分组：") + session.group;
      card.appendChild(group);
    }

    if (session.note) {
      var note = document.createElement("p");
      note.className = "session-note";
      note.textContent = session.note;
      card.appendChild(note);
    }

    var links = document.createElement("ul");
    links.className = "session-links";
    session.tabs.forEach(function (tab) {
      var item = document.createElement("li");
      var link = document.createElement("a");
      link.href = tab.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.title = tab.url;
      link.textContent = tab.title || tab.url;
      item.appendChild(link);
      item.appendChild(createButton(t("恢复"), "button button-secondary tab-restore-button", function () {
        restoreTab(tab, session);
      }));
      links.appendChild(item);
    });
    card.appendChild(links);
    return card;
  }

  function toggleSessionEditor(card, session) {
    var existing = card.querySelector(".session-editor");
    if (existing) {
      existing.remove();
      return;
    }

    var form = document.createElement("form");
    form.className = "session-editor";
    var name = document.createElement("input");
    name.type = "text";
    name.maxLength = 100;
    name.value = session.name;
    name.placeholder = t("收纳名称");
    name.setAttribute("aria-label", t("收纳名称"));
    var group = document.createElement("input");
    group.type = "text";
    group.maxLength = 60;
    group.value = session.group;
    group.placeholder = t("分组（可选）");
    group.setAttribute("aria-label", t("分组（可选）"));
    var note = document.createElement("textarea");
    note.maxLength = 500;
    note.value = session.note;
    note.placeholder = t("备注（可选）");
    note.setAttribute("aria-label", t("备注（可选）"));
    var actions = document.createElement("div");
    actions.className = "session-editor-actions";
    var save = createButton(t("保存"), "button button-primary", function () {});
    save.type = "submit";
    var cancel = createButton(t("取消"), "button button-secondary", function () {
      form.remove();
    });
    actions.appendChild(save);
    actions.appendChild(cancel);
    form.appendChild(name);
    form.appendChild(group);
    form.appendChild(note);
    form.appendChild(actions);
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!name.value.trim()) {
        showMessage("名称不能为空。");
        name.focus();
        return;
      }
      session.name = name.value.trim().slice(0, 100);
      session.group = group.value.trim().slice(0, 60);
      session.note = note.value.trim().slice(0, 500);
      clearUndoForSession(session);
      persistSessions(render);
    });
    card.appendChild(form);
    name.focus();
  }

  function createId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }

  function collectTabs() {
    cancelCollection();
    chrome.windows.getAll({ populate: true }, function (windows) {
      if (chrome.runtime.lastError) {
        showMessage("读取浏览器窗口失败：" + chrome.runtime.lastError.message);
        return;
      }

      var windowInfo = windows.filter(function (item) {
        return item.focused && !item.incognito && item.type === "normal";
      })[0];
      if (!windowInfo) {
        showMessage("没有找到可收纳的普通浏览器窗口。");
        return;
      }

      state.candidateWindowId = windowInfo.id;
      state.candidateTabs = windowInfo.tabs.filter(function (tab) {
        return (
          !tab.incognito &&
          !tab.pinned &&
          typeof tab.id === "number" &&
          typeof tab.url === "string" &&
          /^https?:\/\//i.test(tab.url)
        );
      });
      if (!state.candidateTabs.length) {
        showMessage("当前窗口没有可收纳的普通网页；固定标签会保留。");
        return;
      }

      renderCollectPreview();
    });
  }

  function renderCollectPreview() {
    elements.previewList.textContent = "";
    state.candidateTabs.forEach(function (tab, index) {
      var item = document.createElement("li");
      var label = document.createElement("label");
      var checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = true;
      checkbox.dataset.tabIndex = String(index);
      checkbox.addEventListener("change", function () {
        elements.previewCount.textContent = t("已选择 %s 个网页。确认后才会关闭所选标签。", selectedCandidateTabs().length);
        elements.confirmCollect.disabled = selectedCandidateTabs().length === 0;
      });
      var title = document.createElement("span");
      title.className = "preview-title";
      title.textContent = tab.title || tab.url;
      var url = document.createElement("span");
      url.className = "preview-url";
      url.textContent = tab.url;
      label.appendChild(checkbox);
      label.appendChild(title);
      item.appendChild(label);
      item.appendChild(url);
      elements.previewList.appendChild(item);
    });
    elements.previewCount.textContent = t("已选择 %s 个网页。确认后才会关闭所选标签。", selectedCandidateTabs().length);
    elements.confirmCollect.disabled = selectedCandidateTabs().length === 0;
    elements.preview.hidden = false;
    elements.preview.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function selectedCandidateTabs() {
    var selected = [];
    elements.previewList.querySelectorAll("input[type=checkbox]:checked").forEach(function (checkbox) {
      var tab = state.candidateTabs[Number(checkbox.dataset.tabIndex)];
      if (tab) {
        selected.push(tab);
      }
    });
    return selected;
  }

  function setCandidateSelection(checked) {
    elements.previewList.querySelectorAll("input[type=checkbox]").forEach(function (checkbox) {
      checkbox.checked = checked;
    });
    elements.previewCount.textContent = t("已选择 %s 个网页。确认后才会关闭所选标签。", selectedCandidateTabs().length);
    elements.confirmCollect.disabled = selectedCandidateTabs().length === 0;
  }

  function cancelCollection() {
    state.candidateTabs = [];
    state.candidateWindowId = null;
    elements.preview.hidden = true;
    elements.previewList.textContent = "";
  }

  function confirmCollection() {
    var capturable = selectedCandidateTabs();
    if (!capturable.length) {
      showMessage("请至少选择一个网页。");
      return;
    }
    elements.confirmCollect.disabled = true;
    elements.collect.disabled = true;
    chrome.windows.getAll({ populate: true }, function (windows) {
      if (chrome.runtime.lastError) {
        elements.confirmCollect.disabled = false;
        elements.collect.disabled = false;
        showMessage("读取浏览器窗口失败：" + chrome.runtime.lastError.message);
        return;
      }

      var sourceWindow = windows.filter(function (windowInfo) {
        return windowInfo.id === state.candidateWindowId &&
          !windowInfo.incognito &&
          windowInfo.type === "normal";
      })[0];
      var currentTabs = sourceWindow ? sourceWindow.tabs || [] : [];
      var stillValid = capturable.filter(function (candidate) {
        return currentTabs.some(function (current) {
          return current.id === candidate.id &&
            current.url === candidate.url &&
            !current.pinned &&
            !current.incognito;
        });
      });
      if (!sourceWindow || stillValid.length !== capturable.length) {
        elements.confirmCollect.disabled = false;
        elements.collect.disabled = false;
        cancelCollection();
        showMessage("部分网页已变化或关闭，请重新选择。");
        return;
      }

      saveAndCloseTabs(capturable);
    });
  }

  function saveAndCloseTabs(capturable) {
    var now = Date.now();
    var session = {
      id: createId(),
      createdAt: now,
      name: new Date(now).toLocaleString(window.APP_LOCALE || "zh-CN", {
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      }) + t(" 收纳"),
      note: "",
      group: "",
      restoreCount: 0,
      tabs: capturable.map(function (tab) {
        return { url: tab.url, title: tab.title || tab.url };
      })
    };

    state.sessions.unshift(session);
    persistSessions(function () {
      chrome.tabs.remove(capturable.map(function (tab) {
        return tab.id;
      }), function () {
        elements.collect.disabled = false;
        cancelCollection();
        render();
        if (chrome.runtime.lastError) {
          var closeError = chrome.runtime.lastError.message;
          chrome.windows.getAll({ populate: true }, function (windows) {
            if (chrome.runtime.lastError) {
              showMessage("已保存收纳记录，但部分标签未能关闭：" + closeError + " " + chrome.runtime.lastError.message);
              return;
            }
            var openIds = {};
            windows.forEach(function (windowInfo) {
              (windowInfo.tabs || []).forEach(function (tab) {
                openIds[tab.id] = true;
              });
            });
            var closedTabs = [];
            capturable.forEach(function (tab, index) {
              if (!openIds[tab.id]) {
                closedTabs.push(session.tabs[index]);
              }
            });
            if (closedTabs.length) {
              state.undo = { sessionId: session.id, tabs: closedTabs };
              showUndoMessage("已保存收纳记录，但部分标签未能关闭：" + closeError);
            } else {
              showMessage("已保存收纳记录，但部分标签未能关闭：" + closeError);
            }
          });
          return;
        }
        state.undo = { sessionId: session.id, tabs: session.tabs.slice() };
        showUndoMessage(t("已收纳 %s 个网页。", session.tabs.length));
      });
    }, function () {
      state.sessions = state.sessions.filter(function (item) {
        return item.id !== session.id;
      });
      elements.collect.disabled = false;
      elements.confirmCollect.disabled = false;
      render();
    });
  }

  function restoreSession(session) {
    clearUndoForSession(session);
    if (session.restoreCount) {
      showMessage("再次恢复会重新打开这些网页。");
    }
    var tabs = session.tabs.slice();
    var opened = 0;
    var finished = false;
    function finishRestore(message) {
      if (finished) {
        return;
      }
      finished = true;
      if (opened) {
        session.restoreCount += 1;
        persistSessions(function () {
          render();
          showMessage(message);
        }, function () {
          session.restoreCount -= 1;
          render();
        });
      } else {
        showMessage(message);
      }
    }
    function openNext() {
      if (opened >= tabs.length) {
        finishRestore(t("已恢复 %s 个网页；记录仍保留。", opened));
        return;
      }
      var url = tabs[opened].url;
      chrome.tabs.create({ url: url, active: opened === 0 }, function () {
        if (chrome.runtime.lastError) {
          finishRestore(t("恢复在第 %s 个网页处中断：", opened + 1) + chrome.runtime.lastError.message);
          return;
        }
        opened += 1;
        openNext();
      });
    }
    openNext();
  }

  function restoreTab(tab, session) {
    clearUndoForSession(session);
    chrome.tabs.create({ url: tab.url, active: true }, function () {
      if (chrome.runtime.lastError) {
        showMessage("恢复网页失败：" + chrome.runtime.lastError.message);
        return;
      }
      session.restoreCount += 1;
      persistSessions(function () {
        render();
        showMessage("已恢复网页；收纳记录仍保留。");
      }, function () {
        session.restoreCount -= 1;
        render();
      });
    });
  }

  function clearUndoForSession(session) {
    if (state.undo && state.undo.sessionId === session.id) {
      state.undo = null;
      elements.undoButton.hidden = true;
    }
  }

  function undoCollection() {
    if (!state.undo) {
      return;
    }
    elements.undoButton.disabled = true;
    var undo = state.undo;
    var opened = 0;
    function openNext() {
      if (opened >= undo.tabs.length) {
        var nextSessions = state.sessions.filter(function (session) {
          return session.id !== undo.sessionId;
        });
        storageSet({ savedSessions: nextSessions }, function () {
          state.sessions = nextSessions;
          state.undo = null;
          elements.undoButton.disabled = false;
          elements.undoButton.hidden = true;
          render();
          showMessage(t("已撤销收纳并重新打开 %s 个网页。", opened));
        }, function () {
          state.undo = null;
          elements.undoButton.disabled = false;
          render();
          showMessage("网页已重新打开，但收纳记录未能删除；请刷新后手动删除。");
        });
        return;
      }
      chrome.tabs.create({ url: undo.tabs[opened].url, active: opened === 0 }, function () {
        if (chrome.runtime.lastError) {
          state.undo = { sessionId: undo.sessionId, tabs: undo.tabs.slice(opened) };
          elements.undoButton.disabled = false;
          showUndoMessage("撤销未完成；收纳记录仍保留，可再次尝试。");
          elements.undoButton.disabled = false;
          return;
        }
        opened += 1;
        openNext();
      });
    }
    openNext();
  }

  function deleteSession(session) {
    if (!window.confirm(t("删除“%s”及其中的网页记录？不会关闭当前打开的网页。", session.name))) {
      return;
    }
    clearUndoForSession(session);
    state.sessions = state.sessions.filter(function (item) {
      return item.id !== session.id;
    });
    persistSessions(render);
  }

  function exportBackup() {
    var backup = {
      format: "one-tab-assistant",
      version: 1,
      exportedAt: new Date().toISOString(),
      sessions: state.sessions
    };
    var blob = new Blob([JSON.stringify(backup, null, 2)], {
      type: "application/json"
    });
    var url = URL.createObjectURL(blob);
    var anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = t("标签收纳备份-") + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
    showMessage("备份文件已生成，请妥善保管。");
  }

  function validWebUrl(value) {
    try {
      var url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch (error) {
      return false;
    }
  }

  function parseOneTabText(text) {
    var groups = [];
    var current = [];
    text.split(/\r?\n/).forEach(function (line) {
      var value = line.trim();
      if (!value) {
        if (current.length) {
          groups.push(current);
          current = [];
        }
        return;
      }
      if (/^(one ?tab(\s+backup)?|tabs? saved with onetab)$/i.test(value)) {
        return;
      }

      var match = value.match(/^(https?:\/\/\S+?)(?:\s+\|\s+(.+))?$/i);
      if (!match) {
        match = value.match(/^(.+?)\s+\|\s+(https?:\/\/\S+)$/i);
        if (match) {
          current.push({ url: match[2], title: match[1] });
          return;
        }
      }
      if (match && validWebUrl(match[1])) {
        current.push({ url: match[1], title: match[2] || match[1] });
      } else if (validWebUrl(value)) {
        current.push({ url: value, title: value });
      }
    });
    if (current.length) {
      groups.push(current);
    }
    return groups;
  }

  function importBackup(file) {
    if (file.size > 10 * 1024 * 1024) {
      showMessage("备份文件不能超过 10 MB。");
      return;
    }

    var reader = new FileReader();
    reader.onload = function () {
      try {
        var text = String(reader.result || "");
        var parsed;
        try {
          parsed = JSON.parse(text);
        } catch (error) {
          parsed = null;
        }

        var imported;
        if (parsed && parsed.format === "one-tab-assistant" && parsed.version === 1) {
          imported = normalizeSessions(parsed.sessions);
        } else {
          var groups = /<a\b/i.test(text) ? parseOneTabHtml(text) : [];
          if (!groups.length) {
            groups = parseOneTabText(text);
          }
          imported = groups.map(function (tabs, index) {
            var now = Date.now() + index;
            return {
              id: createId(),
              createdAt: now,
              name: t("导入的收纳 %s", index + 1),
              note: "",
              group: "",
              restoreCount: 0,
              tabs: tabs
            };
          });
        }

        if (!imported.length) {
          showMessage("文件中没有找到可导入的 HTTP/HTTPS 网页。");
          return;
        }
        if (!window.confirm(t("将导入 %s 组收纳记录，当前记录会保留。继续吗？", imported.length))) {
          return;
        }
        state.sessions = imported.concat(state.sessions);
        persistSessions(function () {
          render();
          showMessage(t("已导入 %s 组收纳记录。", imported.length));
        });
      } catch (error) {
        showMessage("无法导入该备份：" + error.message);
      }
    };
    reader.onerror = function () {
      showMessage("读取备份文件失败。");
    };
    reader.readAsText(file);
  }

  function parseOneTabHtml(text) {
    var parsed = new DOMParser().parseFromString(text, "text/html");
    var tabs = Array.prototype.slice.call(parsed.querySelectorAll("a[href]"))
      .map(function (link) {
        return {
          url: link.getAttribute("href"),
          title: link.textContent.trim()
        };
      })
      .filter(function (tab) {
        return tab.url && tab.url.length <= 4096 && validWebUrl(tab.url);
      })
      .map(function (tab) {
        return {
          url: tab.url,
          title: (tab.title || tab.url).slice(0, 1000)
        };
      });
    return tabs.length ? [tabs] : [];
  }

  function clearLocalData() {
    if (!window.confirm(t("清除所有收纳记录和扩展本地数据？此操作无法撤销。"))) {
      return;
    }

    chrome.storage.local.clear(function () {
      if (chrome.runtime.lastError) {
        showMessage("清除本地数据失败：" + chrome.runtime.lastError.message);
        return;
      }
      window.localStorage.removeItem("tabStashLocale");
      state.sessions = [];
      state.undo = null;
      elements.undoButton.hidden = true;
      render();
      showMessage("已清除全部本地数据。");
    });
  }

  elements.collect.addEventListener("click", collectTabs);
  elements.selectAll.addEventListener("click", function () {
    setCandidateSelection(true);
  });
  elements.selectNone.addEventListener("click", function () {
    setCandidateSelection(false);
  });
  elements.cancelCollect.addEventListener("click", cancelCollection);
  elements.confirmCollect.addEventListener("click", confirmCollection);
  elements.undoButton.addEventListener("click", undoCollection);
  elements.search.addEventListener("input", function () {
    state.search = elements.search.value.trim();
    render();
  });
  elements.exportButton.addEventListener("click", exportBackup);
  elements.importButton.addEventListener("click", function () {
    elements.importFile.click();
  });
  elements.importFile.addEventListener("change", function () {
    if (elements.importFile.files && elements.importFile.files[0]) {
      importBackup(elements.importFile.files[0]);
    }
    elements.importFile.value = "";
  });
  elements.clearDataButton.addEventListener("click", clearLocalData);
  storageGet([SESSIONS_KEY], function (result) {
    state.sessions = normalizeSessions(result[SESSIONS_KEY]);
    render();
  });
})();
