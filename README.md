# Simple Calculator

This is a small GUI-based calculator implemented with HTML, CSS and JavaScript.

Features:
- Basic arithmetic: +, -, *, /
- Integer division using backslash: `\` (e.g., `7\2` -> `3`)
- Power operator: `^` (e.g., `2^3` -> `8`)
- Percent `%` (e.g., `50%` -> `0.5`)
- Clear (`C`), Backspace (⌫), decimal point, keyboard support, and clickable buttons

Files
- `index.html` - main UI
- `styles.css` - styles
- `calculator.js` - logic
- `README.md` - this document

How to run
1. Open `index.html` in your browser (double-click or right-click -> Open with → your browser).
2. Use mouse or keyboard to type calculations. Press Enter for equals.

Notes and assumptions
- The backslash `\` is implemented as integer division (floor toward zero) via JavaScript's `Math.trunc(a/b)`.
- The implementation uses a small text-replacement preprocessor and `eval` for simplicity. It only accepts digits, operators and a small set of allowed characters. Do not feed untrusted input in other contexts.


