# Tab Assistant

A browser extension for stashing and restoring tabs. Stashed tab data is stored locally in the browser.

## Build

Requires Python 3.9 or later; the build script uses only the Python standard library. The Firefox package defaults to English on first install while retaining the other interface languages.

```sh
python3 scripts/build.py
```

The script creates platform packages under `dist/`. Keep the Firefox add-on ID in `scripts/build.py` unchanged when publishing updates to the same AMO listing.

Push a version tag beginning with `v` (for example, `v1.0.1`) to build and publish the 360, Chrome, and Firefox ZIP packages as a GitHub Release. These are ZIP packages, not signed CRX/XPI files; Firefox distribution still requires Mozilla signing.

## License

This project is licensed under the GNU General Public License, version 3. See [LICENSE](./LICENSE).

## Privacy policy

The English privacy policy is published at <https://huchengzhang.com/tabAssistant/en/privacy.html>. The site root redirects to the English pages, while Simplified Chinese remains available at `/zh-CN/`. The `main` branch deploys the `site/` directory through GitHub Pages.
