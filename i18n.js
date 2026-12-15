"use strict";

(function () {
  var defaultLocale = document.documentElement.getAttribute("data-default-locale");
  var language = (navigator.language || "zh-CN").toLowerCase();
  var savedLocale = window.localStorage.getItem("tabStashLocale");
  var locale = savedLocale;
  if (locale !== "zh-CN" && locale !== "en" && locale !== "zh-TW" && locale !== "ja") {
    if (defaultLocale === "zh-CN" || defaultLocale === "en" ||
        defaultLocale === "zh-TW" || defaultLocale === "ja") {
      locale = defaultLocale;
    } else if (language.indexOf("zh-tw") === 0 || language.indexOf("zh-hk") === 0 ||
        language.indexOf("zh-mo") === 0 || language.indexOf("zh-hant") === 0) {
      locale = "zh-TW";
    } else if (language.indexOf("ja") === 0) {
      locale = "ja";
    } else if (language.indexOf("en") === 0) {
      locale = "en";
    } else {
      locale = "zh-CN";
    }
  }
  var translations = {
    "标签收纳": "Tab Assistant",
    "标签收纳备份-": "local-tab-organizer-backup-",
    "隐私说明 - 标签收纳": "Privacy - Tab Assistant",
    "开源与商业授权 - 标签收纳": "Open-source and Commercial Licensing - Tab Assistant",
    "本地优先 · 不上传浏览数据": "Local-first · Browsing data is never uploaded",
    "把暂时用不到的网页收起来，需要时再继续。": "Put tabs away and pick them up when you need them.",
    "360 浏览器兼容 · 中文易用 · 数据留在本机": "360 Browser compatible · Easy Chinese experience · Data stays on your device",
    "一键收纳暂时不用的网页，支持导入 HTML 网页备份。": "Stash tabs in one click and import HTML page backups.",
    "支持 360 · 本地保存": "For 360 · Stored locally",
    "本地优先 · 不上传浏览数据": "Local-first · Browsing data is never uploaded",
    "当前所有功能免费": "All current features are free",
    "收纳当前窗口": "Stash this window",
    "保存普通网页并关闭对应标签，减少同时打开的网页；固定标签和隐身窗口不会被处理。": "Save regular web pages and close their tabs to reduce the number of open pages. Pinned tabs and Incognito windows are excluded.",
    "先选择要收纳的网页，确认后再关闭对应标签；固定标签和隐身窗口不会被处理。": "Choose which pages to stash first. Tabs close only after confirmation; pinned tabs and Incognito windows are excluded.",
    "收纳标签": "Stash tabs",
    "选择要收纳的网页": "Choose pages to stash",
    "已选择 %s 个网页。确认后才会关闭所选标签。": "%s pages selected. Selected tabs close only after confirmation.",
    "全选": "Select all",
    "全不选": "Select none",
    "取消": "Cancel",
    "收纳所选网页": "Stash selected pages",
    "请至少选择一个网页。": "Select at least one page.",
    "部分网页已变化或关闭，请重新选择。": "Some pages changed or closed. Please select again.",
    "会话工具": "Session tools",
    "搜索已保存网页": "Search saved pages",
    "搜索标题、网址或分组": "Search titles, URLs, or groups",
    "导出备份": "Export backup",
    "导入备份": "Import backup",
    "还没有收纳的标签。打开一些网页后，点击“收纳标签”即可开始。": "No stashed tabs yet. Open some pages and select “Stash tabs” to get started.",
    "没有匹配的收纳记录。": "No matching sessions.",
    "清除本地数据": "Clear local data",
    "清除所有收纳记录和扩展本地数据？此操作无法撤销。": "Clear all saved sessions and extension data? This cannot be undone.",
    "清除本地数据失败：": "Could not clear local data: ",
    "已清除全部本地数据。": "All local data was cleared.",
    "数据仅保存在此浏览器配置文件中。": "Data is stored only in this browser profile.",
    "隐私说明": "Privacy",
    "开源与商业授权": "Open-source and commercial licensing",
    "查看开源与商业授权说明": "View open-source and commercial licensing",
    "个人版目前所有功能免费，不需要购买、订阅或激活码。当前没有个人付费功能、企业收费服务、赞助或付款流程。未来可探索企业部署支持、集成或定制服务，须另行协商；这不改变个人版免费定位。项目不会在扩展内展示广告或收集使用统计。": "All features in the individual edition are currently free. No purchase, subscription, or activation code is required. No paid consumer features, enterprise services, sponsorship, or payment process is currently available. Future paid enterprise deployment assistance, integration, or customization may be considered separately; this does not change the free individual edition. The extension has no ads or usage analytics.",
    "社区许可": "Community license",
    "本项目依据 GNU General Public License version 3（GPL-3.0）发布。GPL-3.0 允许商业使用；若分发本项目或其衍生版本，必须遵守 GPL-3.0 的许可声明、源码提供及其他适用义务。许可全文见随扩展提供的": "This project is distributed under the GNU General Public License version 3 (GPL-3.0). GPL-3.0 permits commercial use; distribution of this project or derivatives must comply with its license notices, source-code, and other applicable requirements. The full license is included as",
    "文件，也可查看": " and is also available from ",
    "GNU 官方许可文本": "the GNU official license text",
    "闭源商业授权": "Proprietary commercial license",
    "如企业需要部署协助、系统集成或定制技术支持，未来可另行协商服务范围和费用。若企业需要将本项目用于闭源商业产品，可申请单独商业授权；版权买断也须另行协商。目前没有服务价目表、授权报价或申请流程。详情见 GitHub 仓库中的": "Enterprise deployment assistance, integration, or tailored technical support may be discussed separately in the future. A separate license may be negotiated for proprietary commercial use; a copyright buyout would also require a separate agreement. There is currently no service price list, license quote, or application process. See the GitHub repository's ",
    "企业支持与商业授权说明": "enterprise support and commercial licensing information",
    "商业授权政策": "commercial licensing policy",
    "隐私": "Privacy",
    "核心功能的收纳记录仅保存在浏览器本地。若未来增加联网的独立可选功能，会由用户主动选择，并在启用前单独说明数据处理方式。具体数据处理方式见": "Stashed records for core features remain in local browser storage. Any future standalone online feature will be opt-in and will have a separate data-processing disclosure before activation. For details, see the ",
    "核心功能继续本地处理。若未来增加联网的独立可选功能，会由用户主动选择，并在启用前单独说明数据处理方式。": "Core features will continue to process data locally. Any future standalone online feature will be opt-in and will have a separate data-processing disclosure before activation.",
    "返回标签收纳": "Back to Tab Assistant",
    "本地处理": "Local processing",
    "本扩展读取当前普通窗口中可收纳标签的标题和网址，用于在本机保存、展示及恢复收纳记录。收纳记录仅写入浏览器扩展本地存储，不会上传到开发者服务器。扩展不包含统计、广告或第三方联网请求。": "This extension reads titles and URLs of stashed tabs in the current regular window to save, display, and restore sessions locally. Sessions are stored only in this browser extension's local storage and are not uploaded to the developer. The extension includes no analytics, ads, or third-party network requests.",
    "收纳功能不会处理隐身窗口或固定标签，不读取网页正文、表单、密码、Cookie 或浏览历史。网页网址本身可能包含敏感信息；请仅保存你愿意留在本机浏览器配置文件中的网页。": "Stashing excludes Incognito windows and pinned tabs. The extension does not read page content, forms, passwords, cookies, or browsing history. URLs may contain sensitive information; only save pages you are comfortable keeping in this browser profile.",
    "浏览器同步、备份文件或设备迁移可能会将数据带离此设备，具体行为取决于浏览器及用户操作。导出的备份文件由用户自行选择保存位置。": "Browser sync, backup files, or device migration may move data off this device, depending on your browser and actions. You choose where exported backup files are saved.",
    "界面语言偏好保存在本机；使用“清除本地数据”也会重置此偏好。": "The interface language preference is stored locally. “Clear local data” also resets this preference.",
    "读取本地数据失败：": "Could not read local data: ",
    "保存本地数据失败：": "Could not save local data: ",
    "未命名收纳": "Untitled session",
    "恢复全部": "Restore all",
    "再次恢复": "Restore again",
    "恢复": "Restore",
    "已恢复过；再次恢复会重新打开这些网页。": "Previously restored. Restoring again will open duplicate tabs.",
    "再次恢复会重新打开这些网页。": "Restoring again will open duplicate tabs.",
    "已恢复 %s 个网页；记录仍保留。": "Restored %s pages. The saved record remains.",
    "已恢复网页；收纳记录仍保留。": "Page restored. The saved record remains.",
    "恢复网页失败：": "Could not restore page: ",
    "编辑": "Edit",
    "收纳名称": "Session name",
    "分组（可选）": "Group (optional)",
    "备注（可选）": "Note (optional)",
    "保存": "Save",
    "重命名": "Rename",
    "备注 / 分组": "Note / group",
    "删除": "Delete",
    "网页": "pages",
    "分组：": "Group: ",
    "读取浏览器窗口失败：": "Could not read browser windows: ",
    "没有找到可收纳的普通浏览器窗口。": "No regular browser window is available to stash.",
    "当前窗口没有可收纳的普通网页；固定标签会保留。": "No regular web pages to stash in this window. Pinned tabs are kept.",
    " 收纳": " stash",
    "已保存收纳记录，但部分标签未能关闭：": "Session saved, but some tabs could not be closed: ",
    "已收纳 %s 个网页。": "Stashed %s pages.",
    "撤销收纳": "Undo",
    "已撤销收纳并重新打开 %s 个网页。": "Undid the stash and reopened %s pages.",
    "撤销未完成；收纳记录仍保留，可再次尝试。": "Undo was incomplete. The saved record remains; you can retry.",
    "撤销未完成；收纳记录仍保留。": "Undo was incomplete. The saved record remains.",
    "已开始恢复 %s 个网页。": "Started restoring %s pages.",
    "恢复在第 %s 个网页处中断：": "Restore stopped at page %s: ",
    "输入新的收纳名称：": "Enter a new session name:",
    "名称不能为空。": "Name cannot be empty.",
    "分组名称（留空表示不分组）：": "Group name (leave blank for no group):",
    "备注：": "Note:",
    "删除“%s”及其中的网页记录？不会关闭当前打开的网页。": "Delete “%s” and its saved pages? This will not close any currently open tabs.",
    "备份文件已生成，请妥善保管。": "Backup created. Store it somewhere safe.",
    "备份文件不能超过 10 MB。": "Backup files must not exceed 10 MB.",
    "导入的收纳 %s": "Imported session %s",
    "文件中没有找到可导入的 HTTP/HTTPS 网页。": "No importable HTTP/HTTPS pages were found in this file.",
    "将导入 %s 组收纳记录，当前记录会保留。继续吗？": "Import %s sessions? Existing sessions will be kept.",
    "已导入 %s 组收纳记录。": "Imported %s sessions.",
    "无法导入该备份：": "Could not import this backup: ",
    "读取备份文件失败。": "Could not read the backup file.",
    "目前面向个人用户的所有功能免费，不需要账号、激活码或付款。": "All features for individual users are currently free. No account, activation code, or payment is required.",
    "界面语言": "Interface language"
  };
  var localizedTranslations = {
    "zh-TW": {
      "标签收纳": "分頁收納",
      "标签收纳备份-": "分頁收納備份-",
      "隐私说明 - 标签收纳": "隱私權說明 - 分頁收納",
      "开源与商业授权 - 标签收纳": "開源與商業授權 - 分頁收納",
      "本地优先 · 不上传浏览数据": "本機優先 · 不上傳瀏覽資料",
      "把暂时用不到的网页收起来，需要时再继续。": "先收起暫時用不到的分頁，需要時再接著瀏覽。",
      "360 浏览器兼容 · 中文易用 · 数据留在本机": "支援 360 瀏覽器 · 中文易用 · 資料保留於本機",
      "一键收纳暂时不用的网页，支持导入 HTML 网页备份。": "一鍵收納暫時不用的分頁，支援匯入 HTML 網頁備份。",
      "支持 360 · 本地保存": "支援 360 · 本機儲存",
      "当前所有功能免费": "目前所有功能免費",
      "收纳当前窗口": "收納目前視窗",
      "先选择要收纳的网页，确认后再关闭对应标签；固定标签和隐身窗口不会被处理。": "先選擇要收納的網頁，確認後才會關閉對應分頁；固定分頁和無痕視窗不會被處理。",
      "选择要收纳的网页": "選擇要收納的網頁",
      "已选择 %s 个网页。确认后才会关闭所选标签。": "已選擇 %s 個網頁。確認後才會關閉所選分頁。",
      "全选": "全選",
      "全不选": "全不選",
      "取消": "取消",
      "收纳所选网页": "收納所選網頁",
      "请至少选择一个网页。": "請至少選擇一個網頁。",
      "部分网页已变化或关闭，请重新选择。": "部分網頁已變更或關閉，請重新選擇。",
      "保存普通网页并关闭对应标签，减少同时打开的网页；固定标签和隐身窗口不会被处理。": "儲存一般網頁並關閉對應分頁，減少同時開啟的分頁；不會處理固定分頁和無痕視窗。",
      "收纳标签": "收納分頁",
      "会话工具": "工作階段工具",
      "搜索已保存网页": "搜尋已儲存的網頁",
      "搜索标题、网址或分组": "搜尋標題、網址或群組",
      "导出备份": "匯出備份",
      "导入备份": "匯入備份",
      "还没有收纳的标签。打开一些网页后，点击“收纳标签”即可开始。": "目前沒有收納的分頁。開啟一些網頁後，點選「收納分頁」即可開始。",
      "没有匹配的收纳记录。": "找不到符合條件的收納記錄。",
      "清除本地数据": "清除本機資料",
      "清除所有收纳记录和扩展本地数据？此操作无法撤销。": "要清除所有收納記錄和擴充功能本機資料嗎？此操作無法復原。",
      "清除本地数据失败：": "無法清除本機資料：",
      "已清除全部本地数据。": "已清除所有本機資料。",
      "数据仅保存在此浏览器配置文件中。": "資料只儲存在此瀏覽器設定檔中。",
      "隐私说明": "隱私權說明",
      "开源与商业授权": "開源與商業授權",
      "查看开源与商业授权说明": "查看開源與商業授權說明",
      "个人版目前所有功能免费，不需要购买、订阅或激活码。当前没有个人付费功能、企业收费服务、赞助或付款流程。未来可探索企业部署支持、集成或定制服务，须另行协商；这不改变个人版免费定位。项目不会在扩展内展示广告或收集使用统计。": "個人版目前所有功能皆可免費使用，不需要購買、訂閱或啟用碼。目前沒有個人付費功能、企業收費服務、贊助或付款流程。未來可評估企業部署協助、整合或客製化服務，須另行協商；個人版仍維持免費。擴充功能不含廣告，也不收集使用統計。",
      "社区许可": "社群授權",
      "本项目依据 GNU General Public License version 3（GPL-3.0）发布。GPL-3.0 允许商业使用；若分发本项目或其衍生版本，必须遵守 GPL-3.0 的许可声明、源码提供及其他适用义务。许可全文见随扩展提供的": "本專案依 GNU General Public License version 3（GPL-3.0）發布。GPL-3.0 允許商業使用；若散布本專案或其衍生版本，必須遵守 GPL-3.0 的授權聲明、原始碼提供及其他適用義務。完整授權文字包含於隨附的",
      "文件，也可查看": "檔案中，也可參閱",
      "GNU 官方许可文本": "GNU 官方授權文字",
      "闭源商业授权": "閉源商業授權",
      "如企业需要部署协助、系统集成或定制技术支持，未来可另行协商服务范围和费用。若企业需要将本项目用于闭源商业产品，可申请单独商业授权；版权买断也须另行协商。目前没有服务价目表、授权报价或申请流程。详情见 GitHub 仓库中的": "若企業需要部署協助、系統整合或客製化技術支援，未來可另行協商服務範圍與費用。若企業希望在閉源商業產品中使用本專案，可洽談個別商業授權；著作權買斷亦須另行協議。目前沒有服務價目表、授權報價或申請流程。詳情請參閱 GitHub 儲存庫中的",
      "企业支持与商业授权说明": "企業支援與商業授權說明",
      "商业授权政策": "商業授權政策",
      "隐私": "隱私權",
      "核心功能的收纳记录仅保存在浏览器本地。若未来增加联网的独立可选功能，会由用户主动选择，并在启用前单独说明数据处理方式。具体数据处理方式见": "核心功能的收納記錄僅儲存在瀏覽器本機。若未來新增獨立的連線選用功能，使用者可自行選擇，並會在啟用前另行說明資料處理方式。詳情請參閱",
      "核心功能继续本地处理。若未来增加联网的独立可选功能，会由用户主动选择，并在启用前单独说明数据处理方式。": "核心功能會繼續在本機處理。若未來新增獨立的連線選用功能，使用者可自行選擇，並會在啟用前另行說明資料處理方式。",
      "返回标签收纳": "返回分頁收納",
      "本地处理": "本機處理",
      "本扩展读取当前普通窗口中可收纳标签的标题和网址，用于在本机保存、展示及恢复收纳记录。收纳记录仅写入浏览器扩展本地存储，不会上传到开发者服务器。扩展不包含统计、广告或第三方联网请求。": "當你收納分頁時，本擴充功能會讀取目前一般視窗中符合條件的網頁標題與網址，以便在本機儲存、顯示及還原。收納記錄只會寫入瀏覽器擴充功能的本機儲存空間，不會上傳至開發者伺服器。本擴充功能不含統計、廣告或第三方網路請求。",
      "收纳功能不会处理隐身窗口或固定标签，不读取网页正文、表单、密码、Cookie 或浏览历史。网页网址本身可能包含敏感信息；请仅保存你愿意留在本机浏览器配置文件中的网页。": "收納功能不會處理無痕視窗或固定分頁，也不會讀取網頁內容、表單、密碼、Cookie 或瀏覽記錄。網址本身可能包含敏感資訊，請只儲存你願意保留在本機瀏覽器設定檔中的網頁。",
      "浏览器同步、备份文件或设备迁移可能会将数据带离此设备，具体行为取决于浏览器及用户操作。导出的备份文件由用户自行选择保存位置。": "瀏覽器同步、備份檔案或裝置遷移可能會讓資料離開此裝置，實際情況取決於瀏覽器設定與你的操作。匯出的備份檔由你自行選擇儲存位置。",
      "界面语言偏好保存在本机；使用“清除本地数据”也会重置此偏好。": "介面語言偏好會儲存在本機；使用「清除本機資料」也會重設此偏好。",
      "读取本地数据失败：": "讀取本機資料失敗：",
      "保存本地数据失败：": "儲存本機資料失敗：",
      "未命名收纳": "未命名的收納",
      "恢复全部": "全部還原",
      "再次恢复": "再次還原",
      "恢复": "還原",
      "已恢复过；再次恢复会重新打开这些网页。": "這些網頁先前已還原；再次還原會重新開啟重複分頁。",
      "再次恢复会重新打开这些网页。": "再次還原會重新開啟重複分頁。",
      "已恢复 %s 个网页；记录仍保留。": "已還原 %s 個網頁；收納記錄仍保留。",
      "已恢复网页；收纳记录仍保留。": "網頁已還原；收納記錄仍保留。",
      "恢复网页失败：": "無法還原網頁：",
      "编辑": "編輯",
      "收纳名称": "收納名稱",
      "分组（可选）": "群組（選填）",
      "备注（可选）": "備註（選填）",
      "保存": "儲存",
      "重命名": "重新命名",
      "备注 / 分组": "備註 / 群組",
      "删除": "刪除",
      "网页": "個網頁",
      "分组：": "群組：",
      "读取浏览器窗口失败：": "讀取瀏覽器視窗失敗：",
      "没有找到可收纳的普通浏览器窗口。": "找不到可收納的一般瀏覽器視窗。",
      "当前窗口没有可收纳的普通网页；固定标签会保留。": "目前視窗沒有可收納的一般網頁；固定分頁會保留。",
      " 收纳": " 個分頁",
      "已保存收纳记录，但部分标签未能关闭：": "已儲存收納記錄，但部分分頁無法關閉：",
      "已收纳 %s 个网页。": "已收納 %s 個網頁。",
      "撤销收纳": "復原收納",
      "已撤销收纳并重新打开 %s 个网页。": "已復原收納並重新開啟 %s 個網頁。",
      "撤销未完成；收纳记录仍保留，可再次尝试。": "復原未完成；收納記錄仍保留，可以再試一次。",
      "撤销未完成；收纳记录仍保留。": "復原未完成；收納記錄仍保留。",
      "已开始恢复 %s 个网页。": "已開始還原 %s 個網頁。",
      "恢复在第 %s 个网页处中断：": "還原至第 %s 個網頁時中斷：",
      "输入新的收纳名称：": "輸入新的收納名稱：",
      "名称不能为空。": "名稱不可空白。",
      "分组名称（留空表示不分组）：": "群組名稱（留空表示不加入群組）：",
      "备注：": "備註：",
      "删除“%s”及其中的网页记录？不会关闭当前打开的网页。": "要刪除「%s」及其中的網頁記錄嗎？不會關閉目前已開啟的網頁。",
      "备份文件已生成，请妥善保管。": "備份檔已建立，請妥善保管。",
      "备份文件不能超过 10 MB。": "備份檔不可超過 10 MB。",
      "导入的收纳 %s": "匯入的收納 %s",
      "文件中没有找到可导入的 HTTP/HTTPS 网页。": "檔案中找不到可匯入的 HTTP/HTTPS 網頁。",
      "将导入 %s 组收纳记录，当前记录会保留。继续吗？": "即將匯入 %s 組收納記錄，現有記錄會保留。要繼續嗎？",
      "已导入 %s 组收纳记录。": "已匯入 %s 組收納記錄。",
      "无法导入该备份：": "無法匯入此備份：",
      "读取备份文件失败。": "讀取備份檔失敗。",
      "目前面向个人用户的所有功能免费，不需要账号、激活码或付款。": "目前個人版所有功能皆可免費使用，不需要帳號、啟用碼或付款。",
      "界面语言": "介面語言"
    },
    "ja": {
      "标签收纳": "タブ収納",
      "标签收纳备份-": "タブ収納バックアップ-",
      "隐私说明 - 标签收纳": "プライバシーについて - タブ収納",
      "开源与商业授权 - 标签收纳": "オープンソースと商用ライセンス - タブ収納",
      "本地优先 · 不上传浏览数据": "ローカル優先・閲覧データを送信しません",
      "把暂时用不到的网页收起来，需要时再继续。": "今は使わないタブを保存し、必要なときに再開できます。",
      "360 浏览器兼容 · 中文易用 · 数据留在本机": "360 ブラウザー対応 · 中国語で使いやすい · データは端末内に保存",
      "一键收纳暂时不用的网页，支持导入 HTML 网页备份。": "使わないタブをワンクリックで保存。HTMLバックアップをインポートできます。",
      "支持 360 · 本地保存": "360 対応 · ローカル保存",
      "当前所有功能免费": "現在、すべての機能を無料で利用できます",
      "收纳当前窗口": "現在のウィンドウを保存",
      "先选择要收纳的网页，确认后再关闭对应标签；固定标签和隐身窗口不会被处理。": "保存するページを選択してください。確認後に選択したタブを閉じます。固定タブとシークレットウィンドウは対象外です。",
      "选择要收纳的网页": "保存するページを選択",
      "已选择 %s 个网页。确认后才会关闭所选标签。": "%s 件選択中。確認後に選択したタブを閉じます。",
      "全选": "すべて選択",
      "全不选": "選択解除",
      "取消": "キャンセル",
      "收纳所选网页": "選択したページを保存",
      "请至少选择一个网页。": "ページを1件以上選択してください。",
      "部分网页已变化或关闭，请重新选择。": "一部のページが変更または閉じられました。もう一度選択してください。",
      "保存普通网页并关闭对应标签，减少同时打开的网页；固定标签和隐身窗口不会被处理。": "通常のウェブページを保存して該当タブを閉じ、同時に開いているページを減らします。固定タブとシークレットウィンドウは対象外です。",
      "收纳标签": "タブを保存",
      "会话工具": "セッションツール",
      "搜索已保存网页": "保存したページを検索",
      "搜索标题、网址或分组": "タイトル、URL、グループを検索",
      "导出备份": "バックアップをエクスポート",
      "导入备份": "バックアップをインポート",
      "还没有收纳的标签。打开一些网页后，点击“收纳标签”即可开始。": "保存したタブはまだありません。ページを開き、「タブを保存」を選択して開始してください。",
      "没有匹配的收纳记录。": "一致するセッションがありません。",
      "清除本地数据": "ローカルデータを消去",
      "清除所有收纳记录和扩展本地数据？此操作无法撤销。": "すべての保存記録と拡張機能のローカルデータを消去しますか？この操作は取り消せません。",
      "清除本地数据失败：": "ローカルデータを消去できませんでした：",
      "已清除全部本地数据。": "すべてのローカルデータを消去しました。",
      "数据仅保存在此浏览器配置文件中。": "データはこのブラウザープロファイルにのみ保存されます。",
      "隐私说明": "プライバシーについて",
      "开源与商业授权": "オープンソースと商用ライセンス",
      "查看开源与商业授权说明": "オープンソースと商用ライセンスについて",
      "个人版目前所有功能免费，不需要购买、订阅或激活码。当前没有个人付费功能、企业收费服务、赞助或付款流程。未来可探索企业部署支持、集成或定制服务，须另行协商；这不改变个人版免费定位。项目不会在扩展内展示广告或收集使用统计。": "個人向けエディションの全機能を現在無料で利用できます。購入、サブスクリプション、ライセンスキーは不要です。現在、有料機能、企業向け有料サービス、スポンサー受付、決済手続きはありません。将来的に企業向け導入支援、連携、カスタマイズを検討する場合は個別に協議します。個人向けエディションの無料提供は変わりません。広告や利用状況の分析は行いません。",
      "社区许可": "コミュニティライセンス",
      "本项目依据 GNU General Public License version 3（GPL-3.0）发布。GPL-3.0 允许商业使用；若分发本项目或其衍生版本，必须遵守 GPL-3.0 的许可声明、源码提供及其他适用义务。许可全文见随扩展提供的": "本プロジェクトは GNU General Public License version 3（GPL-3.0）の下で公開されています。GPL-3.0は商用利用を認めていますが、本プロジェクトや派生物を配布する場合、ライセンス表示、ソースコード提供などの適用される義務を遵守する必要があります。ライセンス全文は同梱の",
      "文件，也可查看": "ファイルに記載されています。また、",
      "GNU 官方许可文本": "GNU公式ライセンス",
      "闭源商业授权": "クローズドソース向け商用ライセンス",
      "如企业需要部署协助、系统集成或定制技术支持，未来可另行协商服务范围和费用。若企业需要将本项目用于闭源商业产品，可申请单独商业授权；版权买断也须另行协商。目前没有服务价目表、授权报价或申请流程。详情见 GitHub 仓库中的": "企業向け導入支援、システム連携、個別の技術支援が必要な場合、将来、サービス内容と費用を個別に協議できます。本プロジェクトをクローズドソース製品で利用する場合は、別途商用ライセンスを協議できます。著作権の譲渡にも別途合意が必要です。現在、料金表、見積もり、申請手続きはありません。詳しくは GitHub リポジトリの",
      "企业支持与商业授权说明": "企業向け支援と商用ライセンスについて",
      "商业授权政策": "商用ライセンス方針",
      "隐私": "プライバシー",
      "核心功能的收纳记录仅保存在浏览器本地。若未来增加联网的独立可选功能，会由用户主动选择，并在启用前单独说明数据处理方式。具体数据处理方式见": "保存した記録はブラウザー内にのみ保存されます。将来、独立したオンライン機能を追加する場合は、利用者が選択できるようにし、利用開始前にデータの取り扱いを別途説明します。詳しくは",
      "核心功能继续本地处理。若未来增加联网的独立可选功能，会由用户主动选择，并在启用前单独说明数据处理方式。": "コア機能は引き続きローカルで処理します。将来、独立したオンライン機能を追加する場合は、利用者が選択できるようにし、利用開始前にデータの取り扱いを別途説明します。",
      "返回标签收纳": "タブ収納に戻る",
      "本地处理": "ローカル処理",
      "本扩展读取当前普通窗口中可收纳标签的标题和网址，用于在本机保存、展示及恢复收纳记录。收纳记录仅写入浏览器扩展本地存储，不会上传到开发者服务器。扩展不包含统计、广告或第三方联网请求。": "タブを保存すると、通常のウィンドウ内にある対象ページのタイトルとURLを読み取り、ローカルで保存、表示、復元します。記録はブラウザー拡張機能のローカルストレージにのみ保存され、開発者のサーバーには送信されません。分析、広告、第三者への通信はありません。",
      "收纳功能不会处理隐身窗口或固定标签，不读取网页正文、表单、密码、Cookie 或浏览历史。网页网址本身可能包含敏感信息；请仅保存你愿意留在本机浏览器配置文件中的网页。": "シークレットウィンドウと固定タブは対象外です。ページ本文、フォーム、パスワード、Cookie、閲覧履歴は読み取りません。URL自体に機密情報が含まれる場合があるため、このブラウザープロファイルに保存してよいページのみ保存してください。",
      "浏览器同步、备份文件或设备迁移可能会将数据带离此设备，具体行为取决于浏览器及用户操作。导出的备份文件由用户自行选择保存位置。": "ブラウザー同期、バックアップファイル、端末の移行により、データが端末外に移る場合があります。動作はブラウザーの設定と利用者の操作によって異なります。エクスポートしたファイルの保存先は利用者が選択します。",
      "界面语言偏好保存在本机；使用“清除本地数据”也会重置此偏好。": "拡張機能の表示言語設定は端末内に保存されます。「ローカルデータを消去」を実行すると、この設定もリセットされます。",
      "读取本地数据失败：": "ローカルデータを読み込めませんでした：",
      "保存本地数据失败：": "ローカルデータを保存できませんでした：",
      "未命名收纳": "名前のないセッション",
      "恢复全部": "すべて復元",
      "再次恢复": "もう一度復元",
      "恢复": "復元",
      "已恢复过；再次恢复会重新打开这些网页。": "復元済みです。もう一度復元するとタブが重複して開きます。",
      "再次恢复会重新打开这些网页。": "もう一度復元するとタブが重複して開きます。",
      "已恢复 %s 个网页；记录仍保留。": "%s 件のページを復元しました。保存記録は残っています。",
      "已恢复网页；收纳记录仍保留。": "ページを復元しました。保存記録は残っています。",
      "恢复网页失败：": "ページを復元できませんでした：",
      "编辑": "編集",
      "收纳名称": "セッション名",
      "分组（可选）": "グループ（任意）",
      "备注（可选）": "メモ（任意）",
      "保存": "保存",
      "重命名": "名前を変更",
      "备注 / 分组": "メモ / グループ",
      "删除": "削除",
      "网页": "件",
      "分组：": "グループ：",
      "读取浏览器窗口失败：": "ブラウザーウィンドウを取得できませんでした：",
      "没有找到可收纳的普通浏览器窗口。": "保存できる通常のブラウザーウィンドウが見つかりません。",
      "当前窗口没有可收纳的普通网页；固定标签会保留。": "このウィンドウに保存できるページがありません。固定タブはそのまま残ります。",
      " 收纳": " 件を保存",
      "已保存收纳记录，但部分标签未能关闭：": "記録を保存しましたが、一部のタブを閉じられませんでした：",
      "已收纳 %s 个网页。": "%s 件のページを保存しました。",
      "撤销收纳": "取り消す",
      "已撤销收纳并重新打开 %s 个网页。": "保存を取り消し、%s 件のページを再度開きました。",
      "撤销未完成；收纳记录仍保留，可再次尝试。": "取り消しが完了しませんでした。保存記録は残っています。再試行できます。",
      "撤销未完成；收纳记录仍保留。": "取り消しが完了しませんでした。保存記録は残っています。",
      "已开始恢复 %s 个网页。": "%s 件のページの復元を開始しました。",
      "恢复在第 %s 个网页处中断：": "%s 件目のページで復元が中断しました：",
      "输入新的收纳名称：": "新しいセッション名を入力してください：",
      "名称不能为空。": "名前を空にすることはできません。",
      "分组名称（留空表示不分组）：": "グループ名（空欄の場合はグループなし）：",
      "备注：": "メモ：",
      "删除“%s”及其中的网页记录？不会关闭当前打开的网页。": "「%s」とそのページ記録を削除しますか？現在開いているページは閉じません。",
      "备份文件已生成，请妥善保管。": "バックアップを作成しました。安全な場所に保管してください。",
      "备份文件不能超过 10 MB。": "バックアップファイルは10 MB以下にしてください。",
      "导入的收纳 %s": "インポートしたセッション %s",
      "文件中没有找到可导入的 HTTP/HTTPS 网页。": "インポート可能な HTTP/HTTPS ページがファイル内にありません。",
      "将导入 %s 组收纳记录，当前记录会保留。继续吗？": "%s 件のセッションをインポートします。現在の記録は保持されます。続行しますか？",
      "已导入 %s 组收纳记录。": "%s 件のセッションをインポートしました。",
      "无法导入该备份：": "バックアップをインポートできませんでした：",
      "读取备份文件失败。": "バックアップファイルを読み込めませんでした。",
      "目前面向个人用户的所有功能免费，不需要账号、激活码或付款。": "個人向けエディションの全機能を現在無料で利用できます。アカウント、ライセンスキー、支払いは不要です。",
      "界面语言": "表示言語"
    }
  };

  function translate(text) {
    if (locale === "zh-CN") {
      return text;
    }
    var dictionary = locale === "en" ? translations : localizedTranslations[locale];
    if (Object.prototype.hasOwnProperty.call(dictionary, text)) {
      return dictionary[text];
    }
    if (locale !== "en" && Object.prototype.hasOwnProperty.call(translations, text)) {
      return translations[text];
    }
    var prefixes = Object.keys(dictionary).filter(function (source) {
      return source.endsWith("：") && text.indexOf(source) === 0;
    }).sort(function (left, right) {
      return right.length - left.length;
    });
    if (prefixes.length) {
      return dictionary[prefixes[0]] + text.slice(prefixes[0].length);
    }
    if (locale !== "en") {
      var englishPrefixes = Object.keys(translations).filter(function (source) {
        return source.endsWith("：") && text.indexOf(source) === 0;
      }).sort(function (left, right) {
        return right.length - left.length;
      });
      if (englishPrefixes.length) {
        return translations[englishPrefixes[0]] + text.slice(englishPrefixes[0].length);
      }
    }
    return text;
  }

  function localizePage() {
    document.documentElement.lang = locale === "zh-TW" ? "zh-Hant" : locale === "ja" ? "ja-JP" : locale;
    if (document.title) {
      document.title = translate(document.title);
    }

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      var source = node.nodeValue.trim();
      if (source && translate(source) !== source) {
        node.nodeValue = node.nodeValue.replace(source, translate(source));
      }
    }

    document.querySelectorAll("[placeholder], [aria-label], [title]").forEach(function (element) {
      ["placeholder", "aria-label", "title"].forEach(function (attribute) {
        if (element.hasAttribute(attribute)) {
          element.setAttribute(attribute, translate(element.getAttribute(attribute)));
        }
      });
    });
  }

  window.APP_LOCALE = locale === "en" ? "en-US" : locale === "ja" ? "ja-JP" : locale;
  window.t = function (message, value) {
    var result = translate(message);
    return typeof value === "undefined" ? result : result.replace("%s", String(value));
  };

  localizePage();
  var languageSelect = document.getElementById("language-select");
  if (languageSelect) {
    languageSelect.value = locale;
    languageSelect.addEventListener("change", function () {
      window.localStorage.setItem("tabStashLocale", languageSelect.value);
      window.location.reload();
    });
  }
})();
