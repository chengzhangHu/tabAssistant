"use strict";

var toolbarAction = chrome.action || chrome.browserAction;

toolbarAction.onClicked.addListener(function () {
  var managerUrl = chrome.runtime.getURL("manager.html");
  chrome.tabs.query({ url: managerUrl }, function (tabs) {
    if (chrome.runtime.lastError) {
      chrome.tabs.create({ url: managerUrl });
      return;
    }

    if (tabs.length) {
      chrome.tabs.update(tabs[0].id, { active: true });
      chrome.windows.update(tabs[0].windowId, { focused: true });
      return;
    }

    chrome.tabs.create({ url: managerUrl });
  });
});
