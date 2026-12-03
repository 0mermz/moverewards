# AirAsia Rewards Prototype (`airasia-rewards-next`)

## Workspace Isolation Rule
- **ONLY** read and edit files inside `/Users/Oli/.gemini/antigravity/scratch/airasia-rewards-next`.
- **NEVER** modify `/Users/Oli/.gemini/antigravity/scratch/airasia-rewards-map` — that directory is the frozen V1 baseline.
- Keep `index.html` and `hub.html` in sync whenever `hub.html` changes (`cp hub.html index.html`), and bump cache-busting query params (`?v=...`) when editing `hub.css`, `hub.js`, or `data.js`.

## Architecture & Key Files
- `index.html` & `hub.html`: Main AirAsia Rewards Hub entry point (zero-server compatible, works over `file://` and static hosting). Includes the top Studio Bar (`Mobile Rewards` vs `Web Version`, `MVP` / `MVP+ · V2` / `Final`, and member persona presets).
- `hub.css`: Revolut-inspired light UI kit, mobile MOVE app frame, and responsive 12-column / 6-column bento `body.web-mode` layout.
- `hub.js`: All interactive views, state, flight search/results flows, unified checkout (`openFlightCheckoutSheet`), tiers/upgrades (`openTiersUpgradePage`), QR vouchers, Kids Club, AirAsia Cards, and Points Xchange.
- `data.js`: Route network and Fixed Points zone pricing data.
- `map.html` / `styles.css` / `app.js`: Standalone Fixed Points Map explorer (hidden in `MVP`, linked in `V2`/`Final`).

## Strict Product & UI Guidelines
1. **Never expose per-point currency value**: Do not show `pt/RM`, `pts/RM`, or points-to-MYR conversion rates anywhere in the UI.
2. **Clean user-facing copy**: Never expose backend mechanics or redundant tags (`"Cash only"`, `"Promo REWARDS auto-applied"`, `"Payment rule"`, `"Red+ Booster"` — call it **`Red+`**, and never append `/yr` or `/year` to `Red+` or `Gold+` prices).
3. **Unified `Payment setup` (`openFlightCheckoutSheet`)**:
   - Payment methods: **`Card •• 4821`** and **`FPX`** only (no Apple Pay, no QR).
   - **Companion Pass (`8–60d`)**: Locked to 2 passengers, starts on `+8d`, `Currency (RM) | Points` toggle on results, `Full Cash | Hybrid | Full Points` in `Payment setup`.
   - **Fixed Points (`60+d`)**: Starts on `+60d`, no Map View in `MVP`, supports `Sold out` flight/day states, `Hybrid | Full Points` only in `Payment setup` (no `Full Cash`).
   - **Cash-only products (`Red+`, `Gold+`)**: Reuse the `Payment setup` card locked to `Full Cash` (`Hybrid` & `Full Points` disabled), calculate `0` pointsback, and **never display the `Points earned back` row/footer**.
