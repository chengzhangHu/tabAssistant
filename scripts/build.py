#!/usr/bin/env python3
"""Build separate ZIP packages for 360 Browser, Chrome, and Firefox."""

import json
import shutil
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile


ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
FIREFOX_ADDON_ID = "tab-assistant-c919d974-b434-486e-838a-22a1b75ae607@addons.mozilla.org"
PACKAGE_FILES = [
    "LICENSE",
    "background.js",
    "eula.html",
    "i18n.js",
    "manager.css",
    "manager.html",
    "manager.js",
    "privacy.html",
]
LOCALIZED_STRINGS = {
    "zh_CN": ("标签收纳", "一键收起暂时不用的网页，需要时恢复。本地保存，不上传浏览数据。", "打开标签收纳"),
    "en": ("Tab Assistant", "Stash tabs you don't need right now and restore them later. Stored locally, never uploaded.", "Open Tab Assistant"),
    "zh_TW": ("分頁收納", "一鍵收起暫時不用的分頁，需要時恢復。本機保存，不上傳瀏覽資料。", "開啟分頁收納"),
    "ja": ("タブ収納", "今は使わないタブを保存し、必要なときに復元。データは端末内に保存されます。", "Tab Assistantを開く"),
}


def chrome_locales(package: Path) -> None:
    for locale, (name, description, action_title) in LOCALIZED_STRINGS.items():
        messages = {
            "extName": {"message": name},
            "extDescription": {"message": description},
            "actionTitle": {"message": action_title},
        }
        locale_path = package / "_locales" / locale
        locale_path.mkdir(parents=True, exist_ok=True)
        (locale_path / "messages.json").write_text(
            json.dumps(messages, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )


def set_page_default_locale(package: Path, locale: str) -> None:
    marker = '<html lang="zh-CN">'
    replacement = f'<html lang="zh-CN" data-default-locale="{locale}">'
    for filename in ("manager.html", "privacy.html", "eula.html"):
        page = package / filename
        content = page.read_text(encoding="utf-8")
        if marker not in content:
            raise ValueError(f"Could not set default locale in {filename}")
        page.write_text(content.replace(marker, replacement, 1), encoding="utf-8")


def write_package(target: str) -> Path:
    package = DIST / target
    if package.exists():
        shutil.rmtree(package)
    package.mkdir(parents=True)

    for filename in PACKAGE_FILES:
        shutil.copy2(ROOT / filename, package / filename)
    shutil.copytree(ROOT / "icons", package / "icons")

    manifest = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8"))
    if target == "chrome":
        action = manifest.pop("browser_action")
        action["default_title"] = "__MSG_actionTitle__"
        manifest.update(
            {
                "manifest_version": 3,
                "name": "__MSG_extName__",
                "description": "__MSG_extDescription__",
                "default_locale": "zh_CN",
                "background": {"service_worker": "background.js"},
                "action": action,
            }
        )
        chrome_locales(package)
    elif target == "firefox":
        set_page_default_locale(package, "en")
        action = manifest.pop("browser_action")
        action["default_title"] = "__MSG_actionTitle__"
        manifest.update(
            {
                "manifest_version": 3,
                "name": "__MSG_extName__",
                "description": "__MSG_extDescription__",
                "default_locale": "en",
                "background": {"scripts": ["background.js"]},
                "action": action,
                "browser_specific_settings": {
                    "gecko": {
                        "id": FIREFOX_ADDON_ID,
                        "data_collection_permissions": {"required": ["none"]},
                    }
                },
            }
        )
        chrome_locales(package)
    elif target == "360":
        manifest.update(
            {
                "manifest_version": 3,
                "background": {"service_worker": "background.js"},
                "action": manifest.pop("browser_action"),
            }
        )
    else:
        raise ValueError(f"Unknown package target: {target}")

    (package / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    archive = DIST / f"tab-assistant-{target}.zip"
    with ZipFile(archive, "w", ZIP_DEFLATED) as zip_file:
        for file in sorted(package.rglob("*")):
            if file.is_file():
                zip_file.write(file, file.relative_to(package).as_posix())
    return archive


def main() -> None:
    DIST.mkdir(exist_ok=True)
    for target in ("360", "chrome", "firefox"):
        print(write_package(target))


if __name__ == "__main__":
    main()
