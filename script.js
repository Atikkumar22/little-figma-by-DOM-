let elements = [];
let selectedId = null;
let editingLayerId = null; 

const canvas = document.getElementById('canvas');
const layersList = document.getElementById('layers-list');
const propsPanel = document.getElementById('properties-panel');

// --- CORE FUNCTIONS ---

function addElement(type) {
    const id = 'el-' + Date.now();
    const count = elements.filter(e => e.type === type).length + 1;
    const typeLabel = type.charAt(0).toUpperCase() + type.slice(1);
    const defaultName = `${typeLabel} ${count}`;

    const newElement = {
        id,
        type,
        name: defaultName,
        x: 100, y: 100, width: 150, height: 100,
        backgroundColor: type === 'text' ? 'transparent' : '#0D99FF',
        color: type === 'text' ? '#FFFFFF' : '#000000',
        text: type === 'text' ? 'Double click to edit' : '',
        fontSize: 16,
        rotation: 0,
        zIndex: elements.length + 1,
        autoHeight: type === 'text'
    };
    elements.push(newElement);
    selectElement(id);
    renderCanvas();
    renderLayers();
}

function selectElement(id) {
    if (selectedId === id) return;
    selectedId = id;
    editingLayerId = null;
    renderCanvas();
    renderLayers();
    renderProperties();
}

function handleCanvasClick(e) {
    if (e.target === canvas) {
        selectedId = null;
        editingLayerId = null;
        renderCanvas(); 
        renderLayers(); 
        renderProperties();
    }
}

// --- RENDERERS ---

function renderCanvas() {
    canvas.innerHTML = ''; 
    elements.sort((a,b) => a.zIndex - b.zIndex).forEach(el => {
        const div = document.createElement('div');
        div.id = el.id;
        div.className = `canvas-element canvas-element-${el.type} ${selectedId === el.id ? 'selected' : ''}`;
        
        Object.assign(div.style, {
            left: el.x + 'px', 
            top: el.y + 'px', 
            width: el.width + 'px',
            height: (el.type === 'text' && el.autoHeight) ? 'auto' : el.height + 'px',
            minHeight: (el.type === 'text' && el.autoHeight) ? el.height + 'px' : 'none',
            backgroundColor: el.backgroundColor, 
            color: el.color,
            zIndex: el.zIndex, 
            transform: `rotate(${el.rotation}deg)`,
            fontSize: el.fontSize + 'px'
        });

        if (el.type === 'text') div.innerText = el.text;

        div.ondblclick = (e) => {
            if (el.type === 'text') {
                div.contentEditable = "true"; 
                div.focus();
                const range = document.createRange(); 
                const sel = window.getSelection();
                range.selectNodeContents(div); 
                range.collapse(false);
                sel.removeAllRanges(); 
                sel.addRange(range);
            }
        };

        div.oninput = () => { if (div.contentEditable === "true") el.text = div.innerText; };
        div.onblur = () => { 
            if (div.contentEditable === "true") { 
                div.contentEditable = "false"; 
                if (el.autoHeight) el.height = div.offsetHeight;
                updateProp('text', div.innerText, true); 
            } 
        };
        
        div.onmousedown = (e) => { 
            if (div.contentEditable === "true") return; 
            e.stopPropagation(); 
            selectElement(el.id); 
            startDrag(e, el); 
        };

        if (selectedId === el.id) {
            ['nw', 'ne', 'sw', 'se'].forEach(pos => {
                const h = document.createElement('div'); 
                h.className = `handle ${pos}`;
                h.onmousedown = (e) => { e.stopPropagation(); startResize(e, el, pos); };
                div.appendChild(h);
            });

            const rotLine = document.createElement('div'); rotLine.className = 'rot-line';
            const rotHandle = document.createElement('div'); rotHandle.className = 'rot-handle';
            rotHandle.onmousedown = (e) => { e.stopPropagation(); startRotation(e, el); };
            div.appendChild(rotLine);
            div.appendChild(rotHandle);
        }
        canvas.appendChild(div);
    });
}

function renderLayers() {
    layersList.innerHTML = '';
    [...elements].sort((a,b) => b.zIndex - a.zIndex).forEach(el => {
        const div = document.createElement('div');
        div.className = `layer-item ${selectedId === el.id ? 'active' : ''}`;
        div.onclick = () => selectElement(el.id);
        
        const icon = el.type === 'text' ? 'T' : '□';
        const iconSpan = document.createElement('span');
        iconSpan.className = "layer-icon";
        iconSpan.innerText = icon;
        div.appendChild(iconSpan);

        const nameContainer = document.createElement('div');
        nameContainer.className = "layer-name";

        if (editingLayerId === el.id) {
            const input = document.createElement('input');
            input.className = "rename-input";
            input.value = el.name;
            input.onclick = (e) => e.stopPropagation();
            input.onblur = () => finishRenaming(el.id, input.value);
            input.onkeydown = (e) => {
                if (e.key === 'Enter') finishRenaming(el.id, input.value);
                if (e.key === 'Escape') { editingLayerId = null; renderLayers(); }
                e.stopPropagation();
            };
            nameContainer.appendChild(input);
            setTimeout(() => input.focus(), 0);
        } else {
            const nameSpan = document.createElement('span');
            nameSpan.innerText = el.name;
            nameSpan.ondblclick = (e) => {
                e.stopPropagation();
                editingLayerId = el.id;
                renderLayers();
            };
            nameContainer.appendChild(nameSpan);
        }

        div.appendChild(nameContainer);
        layersList.appendChild(div);
    });
}

function finishRenaming(id, newName) {
    const el = elements.find(e => e.id === id);
    if (el && newName.trim() !== "") el.name = newName.trim();
    editingLayerId = null;
    renderLayers();
}

function renderProperties() {
    const el = elements.find(e => e.id === selectedId);
    if (!el) { 
        propsPanel.innerHTML = '<div class="empty-state">Select an object</div>'; 
        return; 
    }

    propsPanel.innerHTML = `
        <div class="prop-grid">
            <div class="prop-group"><label class="prop-label">W</label><input type="number" id="prop-width" value="${Math.round(el.width)}" class="input-dark"></div>
            <div class="prop-group"><label class="prop-label">H</label><input type="number" id="prop-height" value="${Math.round(el.height)}" class="input-dark" ${el.autoHeight ? 'disabled' : ''}></div>
            <div class="prop-group"><label class="prop-label">X</label><input type="number" id="prop-x" value="${Math.round(el.x)}" class="input-dark"></div>
            <div class="prop-group"><label class="prop-label">Y</label><input type="number" id="prop-y" value="${Math.round(el.y)}" class="input-dark"></div>
        </div>
        
        <div class="prop-section">
            <label class="prop-label">Background</label>
            <div class="color-picker-row">
                <input type="color" id="prop-bg" value="${el.backgroundColor}" class="color-change">
                <input type="text" id="prop-bg-hex" value="${el.backgroundColor.toUpperCase()}" class="input-dark font-mono uppercase">
            </div>
        </div>

        ${el.type === 'text' ? `
        <div class="prop-section">
            <div class="checkbox-row">
                <label class="prop-label">Auto Height</label>
                <input type="checkbox" id="prop-autoheight" ${el.autoHeight ? 'checked' : ''} class="accent-blue">
            </div>
            
            <div class="prop-group mt-3">
                <label class="prop-label">Font Color</label>
                <div class="color-picker-row">
                    <input type="color" id="prop-text-color" value="${el.color}" class="color-change">
                    <input type="text" id="prop-text-color-hex" value="${el.color.toUpperCase()}" class="input-dark font-mono uppercase">
                </div>
            </div>

            <div class="prop-group mt-3">
                <label class="prop-label">Content</label>
                <textarea id="prop-text" class="input-dark prop-textarea">${el.text}</textarea>
            </div>

            <div class="prop-group mt-3">
                <label class="prop-label">Size</label>
                <input type="number" id="prop-size" value="${el.fontSize}" class="input-dark">
            </div>
        </div>` : ''}

        <div class="prop-section">
             <label class="prop-label">Rotation</label>
             <input type="range" id="prop-rot" min="0" max="360" value="${el.rotation}" class="rot-slider">
        </div>
    `;

    const mapping = { 
        'prop-width': 'width', 'prop-height': 'height', 'prop-x': 'x', 'prop-y': 'y', 
        'prop-bg': 'backgroundColor', 'prop-bg-hex': 'backgroundColor', 
        'prop-text': 'text', 'prop-size': 'fontSize', 'prop-rot': 'rotation', 
        'prop-text-color': 'color', 'prop-text-color-hex': 'color' 
    };

    Object.entries(mapping).forEach(([id, prop]) => {
        const inp = document.getElementById(id); 
        if (inp) { 
            inp.oninput = (e) => updateProp(prop, e.target.value, false); 
            inp.onkeydown = (e) => e.stopPropagation(); 
        }
    });

    const ahToggle = document.getElementById('prop-autoheight'); 
    if (ahToggle) ahToggle.onchange = (e) => { 
        el.autoHeight = e.target.checked; 
        renderCanvas(); 
        renderProperties(); 
    };
}

function updateProp(prop, value, triggerFullRender) {
    const el = elements.find(e => e.id === selectedId); 
    if (!el) return;

    if (['width', 'height', 'x', 'y', 'fontSize', 'rotation'].includes(prop)) {
        el[prop] = parseFloat(value) || 0; 
    } else {
        el[prop] = value;
    }

    const domEl = document.getElementById(el.id);
    if (domEl) {
        if (prop === 'backgroundColor') domEl.style.backgroundColor = value;
        if (prop === 'width') domEl.style.width = value + 'px';
        if (prop === 'height') domEl.style.height = (el.type === 'text' && el.autoHeight) ? 'auto' : value + 'px';
        if (prop === 'x') domEl.style.left = value + 'px';
        if (prop === 'y') domEl.style.top = value + 'px';
        if (prop === 'text') domEl.innerText = value;
        if (prop === 'fontSize') domEl.style.fontSize = value + 'px';
        if (prop === 'rotation') domEl.style.transform = `rotate(${value}deg)`;
        if (prop === 'color') domEl.style.color = value;
    }
    if (triggerFullRender) renderCanvas();
}

// --- INTERACTIONS ---

function startDrag(e, el) {
    let startX = e.clientX - el.x; let startY = e.clientY - el.y;
    const onMove = (me) => {
        el.x = Math.max(0, Math.min(me.clientX - startX, canvas.clientWidth - el.width));
        el.y = Math.max(0, Math.min(me.clientY - startY, canvas.clientHeight - el.height));
        const dom = document.getElementById(el.id);
        dom.style.left = el.x + 'px'; dom.style.top = el.y + 'px';
        ['prop-x', 'prop-y'].forEach(id => { 
            const inp = document.getElementById(id); 
            if (inp) inp.value = Math.round(el[id.split('-')[1]]); 
        });
    };
    const onEnd = () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onEnd); };
    window.addEventListener('mousemove', onMove); window.addEventListener('mouseup', onEnd);
}

function startResize(e, el, handle) {
    let startX = e.clientX, startY = e.clientY, initialW = el.width, initialH = el.height, initialX = el.x, initialY = el.y;
    const onMove = (me) => {
        const dx = me.clientX - startX; const dy = me.clientY - startY;
        if (handle.includes('e')) el.width = Math.max(10, initialW + dx);
        if (handle.includes('s') && !el.autoHeight) el.height = Math.max(10, initialH + dy);
        if (handle.includes('w')) { const nextW = initialW - dx; if (nextW > 10) { el.width = nextW; el.x = initialX + dx; } }
        if (handle.includes('n')) { const nextH = initialH - dy; if (nextH > 10) { el.height = nextH; el.y = initialY + dy; } }
        const dom = document.getElementById(el.id);
        dom.style.width = el.width + 'px'; 
        if (!el.autoHeight) dom.style.height = el.height + 'px';
        dom.style.left = el.x + 'px'; dom.style.top = el.y + 'px';
        ['width', 'height', 'x', 'y'].forEach(p => { 
            const inp = document.getElementById('prop-' + p); 
            if (inp) inp.value = Math.round(el[p]); 
        });
    };
    const onEnd = () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onEnd); };
    window.addEventListener('mousemove', onMove); window.addEventListener('mouseup', onEnd);
}

function startRotation(e, el) {
    const dom = document.getElementById(el.id);
    const rect = dom.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const onMove = (me) => {
        const dx = me.clientX - centerX; const dy = me.clientY - centerY;
        let angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
        if (angle < 0) angle += 360;
        el.rotation = Math.round(angle);
        dom.style.transform = `rotate(${el.rotation}deg)`;
        const rotInp = document.getElementById('prop-rot');
        if (rotInp) rotInp.value = el.rotation;
    };
    const onEnd = () => { window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onEnd); };
    window.addEventListener('mousemove', onMove); window.addEventListener('mouseup', onEnd);
}

function changeOrder(dir) {
    if (!selectedId) return;
    elements.sort((a,b) => a.zIndex - b.zIndex);
    const idx = elements.findIndex(e => e.id === selectedId);
    if (dir === 'up' && idx < elements.length - 1) { [elements[idx].zIndex, elements[idx+1].zIndex] = [elements[idx+1].zIndex, elements[idx].zIndex]; }
    else if (dir === 'down' && idx > 0) { [elements[idx].zIndex, elements[idx-1].zIndex] = [elements[idx-1].zIndex, elements[idx].zIndex]; }
    renderCanvas(); renderLayers();
}

// --- GLOBAL KEYBOARD ---

window.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) return;
    if (!selectedId) return;
    const el = elements.find(item => item.id === selectedId);
    const step = e.shiftKey ? 10 : 1;
    
    if (e.key === 'Delete' || e.key === 'Backspace') { 
        elements = elements.filter(item => item.id !== selectedId); 
        selectedId = null; 
        renderCanvas(); renderLayers(); renderProperties(); 
    } else if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        if (e.key === 'ArrowUp') el.y -= step; 
        else if (e.key === 'ArrowDown') el.y += step; 
        else if (e.key === 'ArrowLeft') el.x -= step; 
        else if (e.key === 'ArrowRight') el.x += step;
        
        const dom = document.getElementById(el.id);
        dom.style.left = el.x + 'px'; dom.style.top = el.y + 'px';
        const ix = document.getElementById('prop-x'), iy = document.getElementById('prop-y');
        if (ix) ix.value = Math.round(el.x); if (iy) iy.value = Math.round(el.y);
    }
});

// --- PERSISTENCE ---

function saveLayout() { 
    localStorage.setItem('figma_final_data', JSON.stringify(elements)); 
    alert('Layout Saved'); 
}

function load() { 
    const saved = localStorage.getItem('figma_final_data'); 
    if (saved) { 
        elements = JSON.parse(saved); 
        renderCanvas(); 
        renderLayers(); 
    } 
}

window.onload = load;

// --- EXPORT ---

function exportJSON() { 
    const blob = new Blob([JSON.stringify(elements, null, 2)], {type: 'application/json'}); 
    const a = document.createElement('a'); 
    a.href = URL.createObjectURL(blob); 
    a.download = 'design.json'; 
    a.click(); 
}

function exportHTML() {
    const canvasW = canvas.clientWidth;
    const canvasH = canvas.clientHeight;
    
    let htmlString = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Exported Design</title>
    <style>
        body { margin: 0; padding: 0; background: #f0f0f0; font-family: 'Helvetica', sans-serif; }
        .canvas { 
            position: relative; 
            width: ${canvasW}px; 
            height: ${canvasH}px; 
            background: #E5E5E5; 
            margin: 50px auto; 
            overflow: hidden; 
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }
        .element { 
            position: absolute; 
            box-sizing: border-box; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            white-space: pre-wrap; 
            word-break: break-word;
        }
    </style>
</head>
<body>
    <div class="canvas">`;

    const sorted = [...elements].sort((a, b) => a.zIndex - b.zIndex);

    sorted.forEach(el => {
        const h = (el.type === 'text' && el.autoHeight) ? 'auto' : `${el.height}px`;
        const mh = (el.type === 'text' && el.autoHeight) ? `${el.height}px` : 'none';
        
        htmlString += `
        <div class="element" style="
            left: ${el.x}px; 
            top: ${el.y}px; 
            width: ${el.width}px; 
            height: ${h}; 
            min-height: ${mh};
            background-color: ${el.backgroundColor}; 
            color: ${el.color}; 
            z-index: ${el.zIndex}; 
            transform: rotate(${el.rotation}deg); 
            font-size: ${el.fontSize}px;
        ">${el.text || ''}</div>`;
    });

    htmlString += `
    </div>
</body>
</html>`;

    const blob = new Blob([htmlString], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'design-export.html';
    a.click();
}