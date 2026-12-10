# CampusBite — PD3
GIU | BINF 301 Information & Communication Architecture

CampusBite helps GIU students browse campus restaurant menus, build a cart and arrange delivery or timed pickup.

## Run locally
1. Extract the ZIP. Open the CampusBite folder in Visual Studio Code.
2. Install the Live Server extension if needed. Right-click index.html → Open with Live Server.
3. Keep all files and assets together. Use the bottom navigation to try the website.
4. The weather card needs an Internet connection.

## Feature ownership (planned assignments, not a claim of individual authorship)
| Student | ID | Assigned files |
|---|---|---|
| Khadija Ayman | 19008068 | index.html, home.js, category.html, restaurants.js |
| Maha Mustafa | 19011407 | menu.html, menu.js, feedback.html, feedback.js |
| Omar Khalil | 19002841 | cart.html, cart.js |
| Mariam Ghozy | 19001579 | pickup.html, pickup.js, profile.html, profile.js, notifications.html, notifications.js |
| Youssef Ahmed Abdulkarim | 19003459 | orders.html, orders.js |
| Team | | style.css, common.js, assets, README.md |

Each student should review, adapt and test their own code, document actual contributions, and commit their own work from their own GitHub account. Use the official Team ID on submission forms.

## Main flow
Home → Category / Search → Restaurant menu → Cart → Delivery or scheduled pickup → Order tracking → Profile / Feedback.
The profile contains the saved address, order history and light/dark switch. Notifications link to menus and the latest order.

## Implementation
- HTML: page structure, accessible labels and navigation.
- CSS: shared burgundy / yellow theme, responsive mobile layout and hover/focus states.
- JavaScript: menu and search rendering, cart, checkout, tracking, history, theme and feedback.
- localStorage: demo orders, cart quantities, saved address, theme and ratings persisted in one browser.
- Live weather API: Open-Meteo, fetched by home.js. No key required for non-commercial use.
  Endpoint: https://api.open-meteo.com/v1/forecast?latitude=30.02&longitude=31.74&current=temperature_2m,wind_speed_10m&timezone=Africa%2FCairo
  JSON fields displayed: current.temperature_2m and current.wind_speed_10m.

## Scope and references
Menu prices and local cropped image assets are from the team's own supplied PD2 Figma exports. They are demonstration data, not confirmed live vendor menus. Dietary labels and pickup availability are samples only. Restaurant names and logos belong to their respective owners. Inline navigation icons are simple original SVG paths. Arial is the system font.
Order tracking is explicitly simulated (15 seconds per stage), not actual delivery tracking. This front-end project does not send orders or process payments.
Live weather data: https://open-meteo.com/ (approximate campus-area coordinates).
Course requirements: GIU BINF 301 project brief, pages 13, 15, 16, 18–20.

## AI use
AI-assisted starter implementation generated in response to:
"Can u please use these two we created in pd2 and tell me what to do in pd3 exactly with steps with the code to write everything"
Record this prompt and every other AI prompt used by each team member in the final report. Do not claim unperformed contributions.

## Submission
After individual review and commits, submit the team GitHub repository link and a ZIP of the complete project folder via PD3 on the brief's final page. Deadline: 11 December 2026, 23:59. The final report is a separate PDF due at the same time.
