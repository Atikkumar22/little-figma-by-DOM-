🎨 Figma-Clone Design Tool

A complete browser-based design tool inspired by Figma.
Create, edit, and export visual designs using shapes, text, and images — built with pure vanilla JavaScript (no frameworks).

👉 Try Live Demo https://atikkumar22.github.io/Figma-From-meesho/

✨ Features:

🎯 Core Tools
🟦 Rectangle
⚪ Circle
🔺 Triangle
➡️ Arrow
📝 Text Box
🖼️ Image Upload

🖱️ Canvas Interactions:

Drag & Drop positioning
Resize using 4 corner handles
Rotate using circular handle
Arrow Keys for precise nudging

⚙️ Properties Panel (Right Sidebar):

📍 Position: X, Y coordinates
📏 Size: Width, Height inputs
🎨 Background color picker + HEX input
✒️ Text color & font size
🔄 Rotation slider (0–360°)
📐 Auto-height toggle (for text elements)

🗂️ Layers Panel (Left Sidebar):

📋 Visual layer list with icons
👆 Click to select
✍️ Double-click to rename
🔒 Lock indicator per layer
⬆️⬇️ Bring Forward / Send Backward

⌨️ Keyboard Shortcuts:
Shortcut	Action
Ctrl + Z / Y	Undo / Redo (50 states)
Ctrl + C / V	Copy / Paste
Ctrl + D	Duplicate selected
Ctrl + L	Lock / Unlock
Delete	Remove element
Arrow Keys	Nudge position

💾 Save & Export:
💾 Save design to browser localStorage
📤 Export as HTML (Pixel-perfect replica)
📄 Export as JSON (Raw design data)

🎮 Quick Start:

1️⃣ Clone Repository
git clone <your-repo-url>
cd your-repo

2️⃣ Run Local Server (REQUIRED)
⚠️ Do NOT open using file:// — localStorage won’t work properly.

Option A: Python
python -m http.server 8000

Option B: Node.js
npx http-server

Option C:
Use VS Code Live Server Extension
Then open:
http://localhost:8000

🏗️ Project Architecture
Figma From Meesho/
├── index.html
├── style.css
└── js/
    ├── state.js
    ├── history.js
    ├── elements.js
    ├── selection.js
    ├── clipboard.js
    ├── render.js
    ├── layers.js
    ├── properties.js
    ├── interactions.js
    ├── keyboard.js
    ├── storage.js
    ├── export.js
    └── main.js

🛠️ Tech Stack
HTML5	Semantic structure
CSS3	Flexbox, Grid, Custom Properties
Vanilla JS	Core logic (No frameworks)
localStorage	Design persistence
FileReader API	Image uploads
Blob API	File exports

🎓 What I Learned
Advanced DOM Manipulation
Complex Mouse + Keyboard Event Handling
State Management (without Redux/Vuex)
Modular JavaScript Architecture
Absolute Positioning Rendering Engine
Browser APIs (localStorage, FileReader, Blob)
Responsive 3-panel layout design

🚀 Usage Workflow
Click tool → Add element
Drag → Resize → Rotate
Edit properties (Right Panel)
Organize layers (Left Panel)
Use Ctrl+Z / Ctrl+Y for undo/redo
Export HTML or JSON

🔧 Troubleshooting
Issue	Solution
Save not working	Use Live Server (not file://)
localStorage blocked	Disable private/incognito mode
Buttons not working	Check console (F12)
Images not loading	Serve via HTTP server

🤝 Contributing
git checkout -b feature/your-feature
git commit -m "Add new feature"
git push origin feature/your-feature

Then open a Pull Request 🚀

🙏 Acknowledgments

RemixIcon
Figma (Design inspiration)
Excalidraw (Design inspiration)
MDN Web Docs
Obviously lots of AI help
