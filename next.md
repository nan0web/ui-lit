# План для наступного контексту (ui-lit — Universal Web Components)

## ✅ Що зроблено в цьому чаті (v1.1.0 — Playground Interactivity & Component Polish)

### Playground — Data-Driven Bind для ВСІХ екземплярів

- `playground-setup.js` ініціалізує **кожен** `id="e2e-*"` елемент (10 нових)
- ThemeToggle та LangSelect → `querySelectorAll` замість `getElementById`
- Усі другі приклади працюють: nav-min, sidebar-simple, markdown-code, code-block-yaml, table-simple, select-presel, accordion-closed, autocomplete-hint, sortable-num, tree-simple

### UIBadge — Slot та семантичні варіанти

- `<span><slot>${this.label}</slot></span>` — підтримка children
- Варіанти: `neutral, unread, complete, dangerous, not-found`

### UISlider — Видимий track fill

- `_getPercentage()` + inline `linear-gradient` для візуалізації заповнення

### UISortable — Нумерація

- Нова пропертя `numbered: Boolean` → порядковий номер `1. 2. 3.`

### UIToast — Авто-зникнення

- Прибрано `duration="0"` — тости зникають після 4с (default)

### Стан тестів

- **Unit**: 209 passed, 0 failed
- **E2E in-browser**: 240 passed, 0 failed
- **Release spec (v1.0.0 + v1.1.0)**: 21 passed, 0 failed
- **Knip**: no issues
- **Build**: ✅

---

## Архітектурні принципи

- **Lit 3**: Всі компоненти — LitElement з Shadow DOM
- **CSS Custom Properties**: Стилізація через `--ui-*` змінні
- **Zero-dependency**: окрім `lit`
- **Дані через props**: Компоненти отримують дані через properties/attributes
- **Стан**: localStorage для ThemeToggle/LangSelect, решта — stateless views
- **Тести**: `node --test` для unit, **in-browser** для E2E (primary), CI headless для gates

### Стратегія тестування (Рада Мудреців — 8/8 ЗА)

> Web Component живе у браузері — тож і тестуй його в браузері.

| Рівень         | Скрипт              | Середовище          | Час    |
| -------------- | ------------------- | ------------------- | ------ |
| Unit           | `pnpm test`         | Node.js             | ~1s    |
| E2E In-Browser | `pnpm test:e2e`     | Реальний браузер    | ~800ms |
| CI Headless    | `pnpm test:ci`      | Playwright headless | ~3s    |
| Release Spec   | `pnpm release:spec` | Node.js             | ~125ms |

## Ключові файли

| Файл                           | Призначення                          |
| ------------------------------ | ------------------------------------ |
| `packages/core/*.js`           | Код 25 компонентів                   |
| `packages/core/index.js`       | Barrel export                        |
| `packages/core/test/*.test.js` | Unit тести                           |
| `data/play/index.yaml`         | Єдине джерело даних playground       |
| `data/play/components.json`    | Вихідні дані для генерації YAML      |
| `scripts/rebuild-yaml.js`      | Генерація index.yaml з code examples |
| `e2e/e2e-smoke.js`             | In-browser тест runner (240 тестів)  |
| `e2e/ci-runner.js`             | CI headless runner                   |
| `e2e/playground.html`          | E2E сторінка з тестами               |
| `e2e/playground-setup.js`      | Ініціалізація playground з YAML      |
| `e2e/e2e-example.js`           | `<e2e-example>` Web Component        |
| `play/index.html`              | Чистий sandbox без тестів            |
| `system.md`                    | Системна документація                |
| `releases/1/1/v1.1.0/`         | Контракт релізу v1.1.0               |

## Інструкція для старту

1. `pnpm dev` — запуск Vite на порту 4260
2. `/play/` — чистий sandbox
3. `/e2e/playground.html` — sandbox + E2E тести
4. `pnpm test` — unit тести
5. `pnpm test:ci` — headless E2E
6. `pnpm release:spec` — контракт релізу
7. `pnpm test:all` — unit + docs + build + knip

## Наступні кроки (Phase 3)

1. **`<ui-form>`** — обгортка для групування полів з автогенерацією
2. **Валідація** — інтеграція з `@nan0web/rules`
3. **npm publish** — підготовка пакету для публічного NPM
4. **Демо-сторінка** — `ui-lit.nan0web.org`
