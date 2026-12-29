# Third-party notices

## Dify

- Project: Dify — <https://github.com/langgenius/dify>
- License: modified Apache License 2.0 (based on Apache License 2.0, with additional conditions)
- Reference copy: [`Dify-LICENSE.txt`](./Dify-LICENSE.txt), retrieved 2026-12-29 from <https://github.com/langgenius/dify/blob/main/LICENSE>
- Use in this repository: compatibility with a subset of the Dify workflow DSL. No Dify source code, frontend components, logos, or other Dify assets are bundled or modified.
- "Dify" is a trademark of its respective owner; this project is not affiliated with, endorsed by, or sponsored by Dify or LangGenius, Inc.

The reference copy is included for attribution and transparency. It applies to Dify and its code/assets, not to this project's original code, which is licensed under Apache-2.0 (see the repository root `LICENSE` and `NOTICE`).

## Nunjucks

- Project: Nunjucks — <https://mozilla.github.io/nunjucks/> (package: <https://www.npmjs.com/package/nunjucks>)
- License: BSD-2-Clause
- Reference copy: [`Nunjucks-LICENSE.txt`](./Nunjucks-LICENSE.txt), retrieved 2026-12-29 from the `nunjucks@3.2.5` package's `LICENSE`
- Use in this repository: runtime dependency (installed from `package.json`) used to render LLM prompt messages in Dify's `edition_type: "jinja2"` mode. The plugin adds custom `tojson`, `fromjson` and `items` filters through Nunjucks' public API; Nunjucks source code is not modified or bundled in `lib/index.js`.
- Nunjucks is a separate project and is not affiliated with, endorsed by, or sponsored by this project or DeepSeek Harness.
