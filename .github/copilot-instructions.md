# Copilot Instructions for Interactive Animation Project

## Project Overview
This project demonstrates interactive web animations using HTML, CSS, and JavaScript. It is designed as a learning resource to showcase:
- CSS transitions and keyframe animations
- JavaScript functions, DOM manipulation, and event handling
- Integration of JavaScript with CSS animations for dynamic effects

## File Structure
- `index.html`: Main HTML entry point. Loads the button and animated box, and includes references to CSS and JS.
- `style.css`: Contains all styling, including transitions, keyframes, and classes for JS-triggered animations.
- `script.js`: Handles button click logic, updates UI, and triggers CSS animations via class manipulation.

## Key Patterns & Conventions
- **Single Page App**: All logic and UI are contained in these three files. No frameworks or build tools are used.
- **Animation Triggering**: JavaScript adds/removes the `bounce` class on `.box` to trigger a CSS keyframe animation. See `script.js` and `.bounce` in `style.css`.
- **Button Scaling**: Each button click increases the button's scale using an inline style, calculated by `calculateScale(clickCount)`.
- **No External Dependencies**: The project is self-contained and does not use npm, package managers, or external libraries.
- **Naming**: IDs and classes are descriptive (`magicBtn`, `box`, `bounce`).
- **Comments**: Each file is well-commented, explaining the purpose of sections and functions.

## Developer Workflow
- **Run**: Open `index.html` directly in a browser. No build or serve step is required.
- **Edit**: Modify `style.css` for visual changes, `script.js` for logic, and `index.html` for structure.
- **Debug**: Use browser dev tools (Console, Elements, Network) for inspection and debugging.
- **Test**: Manual testing by interacting with the page in the browser.

## Examples
- To add a new animation, define a keyframe in `style.css` and trigger it by toggling a class from `script.js`.
- To add more interactivity, add new event listeners in `script.js` and update the DOM as needed.

## Integration Points
- All integration is via the DOM. No backend or API calls are present.
- The only communication between JS and CSS is through class manipulation and inline styles.

## Special Notes
- The project is intended for educational/demonstration purposes. Keep code readable and well-commented.
- If adding new files, update `index.html` to reference them as needed.

---
For more details, see comments in each file. If you add new features, document any new patterns or workflows here.
