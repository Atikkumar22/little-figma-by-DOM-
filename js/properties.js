function showPropertiesPanel() {
    const selectedElement = allElements.find(elem => elem.id === currentlySelectedElement);
    
    if (!selectedElement) {
        propertiesPanel.innerHTML = '<div class="empty-state">Select an object</div>';
        return;
    }
    
    let propertiesHTML = `
        <div class="prop-grid">
            <div class="prop-group">
                <label class="prop-label">W</label>
                <input type="number" id="prop-width" value="${Math.round(selectedElement.width)}" 
                       class="input-dark" ${selectedElement.locked ? 'disabled' : ''}>
            </div>
            <div class="prop-group">
                <label class="prop-label">H</label>
                <input type="number" id="prop-height" value="${Math.round(selectedElement.height)}" 
                       class="input-dark" ${selectedElement.autoHeight || selectedElement.locked ? 'disabled' : ''}>
            </div>
            <div class="prop-group">
                <label class="prop-label">X</label>
                <input type="number" id="prop-x" value="${Math.round(selectedElement.x)}" 
                       class="input-dark" ${selectedElement.locked ? 'disabled' : ''}>
            </div>
            <div class="prop-group">
                <label class="prop-label">Y</label>
                <input type="number" id="prop-y" value="${Math.round(selectedElement.y)}" 
                       class="input-dark" ${selectedElement.locked ? 'disabled' : ''}>
            </div>
        </div>
    `;
    
    if (selectedElement.locked) {
        propertiesHTML += '<div style="color: #F59E0B; font-size: 11px; text-align: center; margin-top: 12px;">🔒 Element is locked</div>';
    }
    
    if (selectedElement.type !== 'image') {
        propertiesHTML += `
        <div class="prop-section">
            <label class="prop-label">Background</label>
            <div class="color-picker-row">
                <input type="color" id="prop-bg" value="${selectedElement.backgroundColor}" 
                       class="color-change" ${selectedElement.locked ? 'disabled' : ''}>
                <input type="text" id="prop-bg-hex" value="${selectedElement.backgroundColor.toUpperCase()}" 
                       class="input-dark font-mono uppercase" ${selectedElement.locked ? 'disabled' : ''}>
            </div>
        </div>`;
    }
    
    if (selectedElement.type === 'text') {
        propertiesHTML += `
        <div class="prop-section">
            <div class="checkbox-row">
                <label class="prop-label">Auto Height</label>
                <input type="checkbox" id="prop-autoheight" ${selectedElement.autoHeight ? 'checked' : ''} 
                       class="accent-blue" ${selectedElement.locked ? 'disabled' : ''}>
            </div>
            
            <div class="prop-group mt-3">
                <label class="prop-label">Font Color</label>
                <div class="color-picker-row">
                    <input type="color" id="prop-text-color" value="${selectedElement.color}" 
                           class="color-change" ${selectedElement.locked ? 'disabled' : ''}>
                    <input type="text" id="prop-text-color-hex" value="${selectedElement.color.toUpperCase()}" 
                           class="input-dark font-mono uppercase" ${selectedElement.locked ? 'disabled' : ''}>
                </div>
            </div>
            
            <div class="prop-group mt-3">
                <label class="prop-label">Content</label>
                <textarea id="prop-text" class="input-dark prop-textarea" 
                          ${selectedElement.locked ? 'disabled' : ''}>${selectedElement.text}</textarea>
            </div>
            
            <div class="prop-group mt-3">
                <label class="prop-label">Size</label>
                <input type="number" id="prop-size" value="${selectedElement.fontSize}" 
                       class="input-dark" ${selectedElement.locked ? 'disabled' : ''}>
            </div>
        </div>`;
    }
    
    propertiesHTML += `
        <div class="prop-section">
            <label class="prop-label">Rotation</label>
            <input type="range" id="prop-rot" min="0" max="360" value="${selectedElement.rotation}" 
                   class="rot-slider" ${selectedElement.locked ? 'disabled' : ''}>
        </div>
    `;
    
    propertiesPanel.innerHTML = propertiesHTML;
    
    if (selectedElement.locked) return;
    
    const inputMappings = {
        'prop-width': 'width',
        'prop-height': 'height',
        'prop-x': 'x',
        'prop-y': 'y',
        'prop-bg': 'backgroundColor',
        'prop-bg-hex': 'backgroundColor',
        'prop-text': 'text',
        'prop-size': 'fontSize',
        'prop-rot': 'rotation',
        'prop-text-color': 'color',
        'prop-text-color-hex': 'color'
    };
    
    Object.keys(inputMappings).forEach(inputId => {
        const inputElement = document.getElementById(inputId);
        if (inputElement) {
            inputElement.oninput = (event) => {
                updateProperty(inputMappings[inputId], event.target.value, false);
            };
            inputElement.onkeydown = (event) => event.stopPropagation();
        }
    });
    
    const autoHeightCheckbox = document.getElementById('prop-autoheight');
    if (autoHeightCheckbox) {
        autoHeightCheckbox.onchange = (event) => {
            selectedElement.autoHeight = event.target.checked;
            addToHistory();
            drawAllElements();
            showPropertiesPanel();
        };
    }
}

function updateProperty(propertyName, newValue, shouldRedrawAll) {
    const element = allElements.find(elem => elem.id === currentlySelectedElement);
    if (!element || element.locked) return;
    
    const numericProperties = ['width', 'height', 'x', 'y', 'fontSize', 'rotation'];
    if (numericProperties.includes(propertyName)) {
        element[propertyName] = parseFloat(newValue) || 0;
    } else {
        element[propertyName] = newValue;
    }
    
    const domElement = document.getElementById(element.id);
    if (domElement) {
        if (propertyName === 'backgroundColor') domElement.style.backgroundColor = newValue;
        if (propertyName === 'width') domElement.style.width = newValue + 'px';
        if (propertyName === 'height') {
            if (element.type === 'text' && element.autoHeight) {
                domElement.style.height = 'auto';
            } else {
                domElement.style.height = newValue + 'px';
            }
        }
        if (propertyName === 'x') domElement.style.left = newValue + 'px';
        if (propertyName === 'y') domElement.style.top = newValue + 'px';
        if (propertyName === 'text') domElement.innerText = newValue;
        if (propertyName === 'fontSize') domElement.style.fontSize = newValue + 'px';
        if (propertyName === 'rotation') domElement.style.transform = `rotate(${newValue}deg)`;
        if (propertyName === 'color') domElement.style.color = newValue;
    }
    
    if (shouldRedrawAll) {
        drawAllElements();
    }
}
