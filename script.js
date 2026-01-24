// // Global variables to store app state
// let allElements = [];
// let currentlySelectedElement = null;
// let isEditingLayerName = null;
// let copiedElement = null;

// // History for undo/redo
// let historyStates = [];
// let currentHistoryPosition = -1;

// // Getting main DOM elements
// const canvasArea = document.getElementById('canvas');
// const layersListPanel = document.getElementById('layers-list');
// const propertiesPanel = document.getElementById('properties-panel');

// // ========== UNDO/REDO FUNCTIONALITY ==========

// function addToHistory() {
//     // Move forward in history
//     currentHistoryPosition++;
    
//     // Remove any future history if we're not at the end
//     historyStates = historyStates.slice(0, currentHistoryPosition);
    
//     // Save current state by making a copy
//     historyStates.push(JSON.parse(JSON.stringify(allElements)));
    
//     // Keep only last 50 states to save memory
//     if (historyStates.length > 50) {
//         historyStates.shift();
//         currentHistoryPosition--;
//     }
// }

// function undo() {
//     // Check if we can go back
//     if (currentHistoryPosition > 0) {
//         currentHistoryPosition--;
//         allElements = JSON.parse(JSON.stringify(historyStates[currentHistoryPosition]));
//         currentlySelectedElement = null;
        
//         // Update everything on screen
//         drawAllElements();
//         updateLayersList();
//         showPropertiesPanel();
//         updateLockButtonState();
//     }
// }

// function redo() {
//     // Check if we can go forward
//     if (currentHistoryPosition < historyStates.length - 1) {
//         currentHistoryPosition++;
//         allElements = JSON.parse(JSON.stringify(historyStates[currentHistoryPosition]));
//         currentlySelectedElement = null;
        
//         // Update everything on screen
//         drawAllElements();
//         updateLayersList();
//         showPropertiesPanel();
//         updateLockButtonState();
//     }
// }

// // ========== COPY AND PASTE ==========

// function copySelectedElement() {
//     if (!currentlySelectedElement) return;
    
//     // Find the element to copy
//     const elementToCopy = allElements.find(elem => elem.id === currentlySelectedElement);
    
//     if (elementToCopy) {
//         // Make a deep copy
//         copiedElement = JSON.parse(JSON.stringify(elementToCopy));
//         console.log('Element copied successfully!');
//     }
// }

// function pasteCopiedElement() {
//     if (!copiedElement) {
//         alert('Nothing to paste! Please copy an element first.');
//         return;
//     }
    
//     // Create a new element based on copied one
//     const pastedElement = JSON.parse(JSON.stringify(copiedElement));
    
//     // Give it a new unique ID
//     pastedElement.id = 'el-' + Date.now();
    
//     // Offset position so it's visible
//     pastedElement.x = pastedElement.x + 20;
//     pastedElement.y = pastedElement.y + 20;
    
//     // Update name
//     pastedElement.name = copiedElement.name + ' Copy';
    
//     // Put on top
//     pastedElement.zIndex = allElements.length + 1;
    
//     // Add to elements array
//     allElements.push(pastedElement);
    
//     // Select the new element
//     selectElement(pastedElement.id);
//     addToHistory();
//     drawAllElements();
//     updateLayersList();
// }

// // ========== ADDING NEW ELEMENTS ==========

// function addElement(elementType) {
//     // Create unique ID using timestamp
//     const uniqueId = 'el-' + Date.now();
    
//     // Count how many of this type already exist
//     const sameTypeCount = allElements.filter(elem => elem.type === elementType).length + 1;
    
//     // Create readable name
//     const typeNameCapitalized = elementType.charAt(0).toUpperCase() + elementType.slice(1);
//     const elementName = `${typeNameCapitalized} ${sameTypeCount}`;
    
//     // Create new element object with default properties
//     const newElement = {
//         id: uniqueId,
//         type: elementType,
//         name: elementName,
//         x: 100,
//         y: 100,
//         width: 150,
//         height: 100,
//         backgroundColor: elementType === 'text' ? 'transparent' : '#3B82F6',
//         color: elementType === 'text' ? '#FFFFFF' : '#000000',
//         text: elementType === 'text' ? 'Double click to edit' : '',
//         fontSize: 16,
//         rotation: 0,
//         zIndex: allElements.length + 1,
//         autoHeight: elementType === 'text',
//         opacity: 1,
//         borderRadius: 0,
//         locked: false
//     };
    
//     // Add to array
//     allElements.push(newElement);
    
//     // Select it and update screen
//     selectElement(uniqueId);
//     addToHistory();
//     drawAllElements();
//     updateLayersList();
// }

// // ========== SELECTING ELEMENTS ==========

// function selectElement(elementId) {
//     // Don't do anything if already selected
//     if (currentlySelectedElement === elementId) return;
    
//     currentlySelectedElement = elementId;
//     isEditingLayerName = null;
    
//     // Update everything
//     drawAllElements();
//     updateLayersList();
//     showPropertiesPanel();
//     updateLockButtonState();
// }

// function handleCanvasClick(event) {
//     // If user clicks on empty canvas area, deselect everything
//     if (event.target === canvasArea) {
//         currentlySelectedElement = null;
//         isEditingLayerName = null;
        
//         drawAllElements();
//         updateLayersList();
//         showPropertiesPanel();
//         updateLockButtonState();
//     }
// }

// // ========== LOCK/UNLOCK FEATURE ==========

// function toggleLock() {
//     if (!currentlySelectedElement) {
//         alert('Please select an element first!');
//         return;
//     }
    
//     // Find the element
//     const element = allElements.find(elem => elem.id === currentlySelectedElement);
//     if (!element) return;
    
//     // Toggle locked state
//     element.locked = !element.locked;
    
//     addToHistory();
//     updateLockButtonState();
//     drawAllElements();
//     updateLayersList();
// }

// function updateLockButtonState() {
//     const lockButton = document.getElementById('lockBtn');
//     if (!lockButton) return;
    
//     // If nothing selected, show disabled lock icon
//     if (!currentlySelectedElement) {
//         lockButton.innerHTML = '<i class="ri-lock-unlock-line"></i>';
//         lockButton.style.opacity = '0.5';
//         return;
//     }
    
//     // Find selected element and check if locked
//     const element = allElements.find(elem => elem.id === currentlySelectedElement);
//     if (element && element.locked) {
//         lockButton.innerHTML = '<i class="ri-lock-fill"></i>';
//         lockButton.style.color = '#F59E0B';
//         lockButton.style.opacity = '1';
//     } else {
//         lockButton.innerHTML = '<i class="ri-lock-unlock-line"></i>';
//         lockButton.style.color = '';
//         lockButton.style.opacity = '1';
//     }
// }

// // ========== IMAGE UPLOAD ==========

// function triggerImageUpload() {
//     document.getElementById('imageUpload').click();
// }

// // Setup image upload when page loads
// document.addEventListener('DOMContentLoaded', () => {
//     const imageInput = document.getElementById('imageUpload');
    
//     if (imageInput) {
//         imageInput.addEventListener('change', (event) => {
//             const selectedFile = event.target.files[0];
            
//             // Check if it's an image
//             if (selectedFile && selectedFile.type.startsWith('image/')) {
//                 const fileReader = new FileReader();
                
//                 fileReader.onload = (e) => {
//                     addImageToCanvas(e.target.result);
//                 };
                
//                 fileReader.readAsDataURL(selectedFile);
//             }
            
//             // Clear input so same file can be selected again
//             imageInput.value = '';
//         });
//     }
    
//     // Save initial empty state to history
//     addToHistory();
// });

// function addImageToCanvas(imageData) {
//     const uniqueId = 'el-' + Date.now();
//     const imageCount = allElements.filter(elem => elem.type === 'image').length + 1;
    
//     const newImageElement = {
//         id: uniqueId,
//         type: 'image',
//         name: `Image ${imageCount}`,
//         x: 100,
//         y: 100,
//         width: 200,
//         height: 200,
//         backgroundColor: 'transparent',
//         imageSrc: imageData,
//         rotation: 0,
//         zIndex: allElements.length + 1,
//         opacity: 1,
//         borderRadius: 0,
//         locked: false
//     };
    
//     allElements.push(newImageElement);
//     selectElement(uniqueId);
//     addToHistory();
//     drawAllElements();
//     updateLayersList();
// }

// // ========== DELETE AND DUPLICATE ==========

// function deleteElement() {
//     if (!currentlySelectedElement) {
//         alert('Please select an element to delete!');
//         return;
//     }
    
//     // Check if element is locked
//     const element = allElements.find(elem => elem.id === currentlySelectedElement);
//     if (element && element.locked) {
//         alert('Cannot delete locked element! Please unlock it first.');
//         return;
//     }
    
//     // Ask for confirmation
//     const userConfirmed = confirm('Are you sure you want to delete this element?');
//     if (userConfirmed) {
//         // Remove from array
//         allElements = allElements.filter(elem => elem.id !== currentlySelectedElement);
//         currentlySelectedElement = null;
        
//         addToHistory();
//         drawAllElements();
//         updateLayersList();
//         showPropertiesPanel();
//         updateLockButtonState();
//     }
// }

// function duplicateElement() {
//     if (!currentlySelectedElement) return;
    
//     // Find element to duplicate
//     const originalElement = allElements.find(elem => elem.id === currentlySelectedElement);
//     if (!originalElement) return;
    
//     // Make a copy
//     const duplicatedElement = JSON.parse(JSON.stringify(originalElement));
    
//     // Give new properties
//     duplicatedElement.id = 'el-' + Date.now();
//     duplicatedElement.x = duplicatedElement.x + 20;
//     duplicatedElement.y = duplicatedElement.y + 20;
//     duplicatedElement.name = originalElement.name + ' Copy';
//     duplicatedElement.zIndex = allElements.length + 1;
    
//     allElements.push(duplicatedElement);
//     selectElement(duplicatedElement.id);
//     addToHistory();
//     drawAllElements();
//     updateLayersList();
// }

// // ========== KEYBOARD SHORTCUTS ==========

// document.addEventListener('keydown', (event) => {
//     // Don't trigger shortcuts when typing in inputs
//     if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') return;
//     if (event.target.contentEditable === 'true') return;
    
//     const isCtrlPressed = event.ctrlKey || event.metaKey;
    
//     // Undo with Ctrl+Z
//     if (isCtrlPressed && event.key === 'z' && !event.shiftKey) {
//         event.preventDefault();
//         undo();
//         return;
//     }
    
//     // Redo with Ctrl+Y or Ctrl+Shift+Z
//     if (isCtrlPressed && (event.key === 'y' || (event.key === 'z' && event.shiftKey))) {
//         event.preventDefault();
//         redo();
//         return;
//     }
    
//     // Copy with Ctrl+C
//     if (isCtrlPressed && event.key === 'c' && currentlySelectedElement) {
//         event.preventDefault();
//         copySelectedElement();
//         return;
//     }
    
//     // Paste with Ctrl+V
//     if (isCtrlPressed && event.key === 'v') {
//         event.preventDefault();
//         pasteCopiedElement();
//         return;
//     }
    
//     // Duplicate with Ctrl+D
//     if (isCtrlPressed && event.key === 'd' && currentlySelectedElement) {
//         event.preventDefault();
//         duplicateElement();
//         return;
//     }
    
//     // Lock/Unlock with Ctrl+L
//     if (isCtrlPressed && event.key === 'l' && currentlySelectedElement) {
//         event.preventDefault();
//         toggleLock();
//         return;
//     }
    
//     // Delete with Delete or Backspace key
//     if ((event.key === 'Delete' || event.key === 'Backspace') && currentlySelectedElement) {
//         event.preventDefault();
//         deleteElement();
//         return;
//     }
// });

// // ========== DRAWING ELEMENTS ON CANVAS ==========

// function drawAllElements() {
//     // Clear canvas first
//     canvasArea.innerHTML = '';
    
//     // Sort by z-index to draw in correct order
//     const sortedElements = allElements.sort((a, b) => a.zIndex - b.zIndex);
    
//     sortedElements.forEach(element => {
//         // Create div for each element
//         const elementDiv = document.createElement('div');
//         elementDiv.id = element.id;
        
//         // Add appropriate classes
//         let classes = `canvas-element canvas-element-${element.type}`;
//         if (currentlySelectedElement === element.id) classes += ' selected';
//         if (element.locked) classes += ' locked';
//         elementDiv.className = classes;
        
//         // Set basic styles
//         elementDiv.style.left = element.x + 'px';
//         elementDiv.style.top = element.y + 'px';
//         elementDiv.style.width = element.width + 'px';
        
//         // Handle auto height for text
//         if (element.type === 'text' && element.autoHeight) {
//             elementDiv.style.height = 'auto';
//             elementDiv.style.minHeight = element.height + 'px';
//         } else {
//             elementDiv.style.height = element.height + 'px';
//         }
        
//         elementDiv.style.backgroundColor = element.backgroundColor;
//         elementDiv.style.color = element.color;
//         elementDiv.style.zIndex = element.zIndex;
//         elementDiv.style.transform = `rotate(${element.rotation}deg)`;
//         elementDiv.style.fontSize = element.fontSize + 'px';
//         elementDiv.style.opacity = element.opacity || 1;
        
//         // Handle border radius (circle gets 50%)
//         if (element.type === 'circle') {
//             elementDiv.style.borderRadius = '50%';
//         } else {
//             elementDiv.style.borderRadius = (element.borderRadius || 0) + 'px';
//         }
        
//         // If it's an image, set background
//         if (element.type === 'image' && element.imageSrc) {
//             elementDiv.style.backgroundImage = `url(${element.imageSrc})`;
//             elementDiv.style.backgroundSize = 'cover';
//             elementDiv.style.backgroundPosition = 'center';
//         }
        
//         // If it's text, show the text
//         if (element.type === 'text') {
//             elementDiv.innerText = element.text;
//         }
        
//         // Double click to edit text
//         elementDiv.ondblclick = (event) => {
//             if (element.type === 'text' && !element.locked) {
//                 elementDiv.contentEditable = "true";
//                 elementDiv.focus();
                
//                 // Select all text
//                 const range = document.createRange();
//                 const selection = window.getSelection();
//                 range.selectNodeContents(elementDiv);
//                 range.collapse(false);
//                 selection.removeAllRanges();
//                 selection.addRange(range);
//             }
//         };
        
//         // Update text as user types
//         elementDiv.oninput = () => {
//             if (elementDiv.contentEditable === "true") {
//                 element.text = elementDiv.innerText;
//             }
//         };
        
//         // When done editing text
//         elementDiv.onblur = () => {
//             if (elementDiv.contentEditable === "true") {
//                 elementDiv.contentEditable = "false";
                
//                 // Update height if auto height is on
//                 if (element.autoHeight) {
//                     element.height = elementDiv.offsetHeight;
//                 }
                
//                 updateProperty('text', elementDiv.innerText, true);
//                 addToHistory();
//             }
//         };
        
//         // Handle mouse click to select
//         elementDiv.onmousedown = (event) => {
//             if (elementDiv.contentEditable === "true") return;
            
//             event.stopPropagation();
//             selectElement(element.id);
            
//             // Start dragging if not locked
//             if (!element.locked) {
//                 startDragging(event, element);
//             }
//         };
        
//         // Add resize handles if selected and not locked
//         if (currentlySelectedElement === element.id && !element.locked) {
//             const handlePositions = ['nw', 'ne', 'sw', 'se'];
            
//             handlePositions.forEach(position => {
//                 const handle = document.createElement('div');
//                 handle.className = `handle ${position}`;
//                 handle.onmousedown = (event) => {
//                     event.stopPropagation();
//                     startResizing(event, element, position);
//                 };
//                 elementDiv.appendChild(handle);
//             });
            
//             // Add rotation handle
//             const rotationLine = document.createElement('div');
//             rotationLine.className = 'rot-line';
            
//             const rotationHandle = document.createElement('div');
//             rotationHandle.className = 'rot-handle';
//             rotationHandle.onmousedown = (event) => {
//                 event.stopPropagation();
//                 startRotating(event, element);
//             };
            
//             elementDiv.appendChild(rotationLine);
//             elementDiv.appendChild(rotationHandle);
//         }
        
//         // Add to canvas
//         canvasArea.appendChild(elementDiv);
//     });
// }

// // ========== UPDATING LAYERS PANEL ==========

// function updateLayersList() {
//     layersListPanel.innerHTML = '';
    
//     // Sort in reverse order (top elements first)
//     const reversedElements = [...allElements].sort((a, b) => b.zIndex - a.zIndex);
    
//     reversedElements.forEach(element => {
//         const layerDiv = document.createElement('div');
        
//         // Set classes
//         let classes = 'layer-item';
//         if (currentlySelectedElement === element.id) classes += ' active';
//         if (element.locked) classes += ' locked';
//         layerDiv.className = classes;
        
//         // Click to select
//         layerDiv.onclick = () => selectElement(element.id);
        
//         // Choose icon based on type
//         let icon = '□';
//         if (element.type === 'text') icon = 'T';
//         if (element.type === 'image') icon = '🖼';
//         if (element.type === 'circle') icon = '○';
//         if (element.type === 'triangle') icon = '△';
//         if (element.type === 'arrow') icon = '→';
        
//         // Create icon element
//         const iconSpan = document.createElement('span');
//         iconSpan.className = "layer-icon";
//         iconSpan.innerText = icon;
//         layerDiv.appendChild(iconSpan);
        
//         // Create name element
//         const nameDiv = document.createElement('div');
//         nameDiv.className = "layer-name";
        
//         // Check if we're editing this layer's name
//         if (isEditingLayerName === element.id) {
//             // Show input box
//             const nameInput = document.createElement('input');
//             nameInput.className = "rename-input";
//             nameInput.value = element.name;
//             nameInput.onclick = (event) => event.stopPropagation();
            
//             // Save name when user clicks away
//             nameInput.onblur = () => finishRenamingLayer(element.id, nameInput.value);
            
//             // Save on Enter, cancel on Escape
//             nameInput.onkeydown = (event) => {
//                 if (event.key === 'Enter') {
//                     finishRenamingLayer(element.id, nameInput.value);
//                 }
//                 if (event.key === 'Escape') {
//                     isEditingLayerName = null;
//                     updateLayersList();
//                 }
//                 event.stopPropagation();
//             };
            
//             nameDiv.appendChild(nameInput);
//             setTimeout(() => nameInput.focus(), 0);
//         } else {
//             // Show normal text
//             const nameSpan = document.createElement('span');
//             nameSpan.innerText = element.name;
            
//             // Double click to rename
//             nameSpan.ondblclick = (event) => {
//                 event.stopPropagation();
//                 isEditingLayerName = element.id;
//                 updateLayersList();
//             };
            
//             nameDiv.appendChild(nameSpan);
//         }
        
//         layerDiv.appendChild(nameDiv);
//         layersListPanel.appendChild(layerDiv);
//     });
// }

// function finishRenamingLayer(elementId, newName) {
//     const element = allElements.find(elem => elem.id === elementId);
    
//     // Only save if name is not empty
//     if (element && newName.trim() !== "") {
//         element.name = newName.trim();
//     }
    
//     isEditingLayerName = null;
//     addToHistory();
//     updateLayersList();
// }

// // ========== PROPERTIES PANEL ==========

// function showPropertiesPanel() {
//     // Find selected element
//     const selectedElement = allElements.find(elem => elem.id === currentlySelectedElement);
    
//     // Show empty message if nothing selected
//     if (!selectedElement) {
//         propertiesPanel.innerHTML = '<div class="empty-state">Select an object</div>';
//         return;
//     }
    
//     // Build properties HTML
//     let propertiesHTML = `
//         <div class="prop-grid">
//             <div class="prop-group">
//                 <label class="prop-label">W</label>
//                 <input type="number" id="prop-width" value="${Math.round(selectedElement.width)}" 
//                        class="input-dark" ${selectedElement.locked ? 'disabled' : ''}>
//             </div>
//             <div class="prop-group">
//                 <label class="prop-label">H</label>
//                 <input type="number" id="prop-height" value="${Math.round(selectedElement.height)}" 
//                        class="input-dark" ${selectedElement.autoHeight || selectedElement.locked ? 'disabled' : ''}>
//             </div>
//             <div class="prop-group">
//                 <label class="prop-label">X</label>
//                 <input type="number" id="prop-x" value="${Math.round(selectedElement.x)}" 
//                        class="input-dark" ${selectedElement.locked ? 'disabled' : ''}>
//             </div>
//             <div class="prop-group">
//                 <label class="prop-label">Y</label>
//                 <input type="number" id="prop-y" value="${Math.round(selectedElement.y)}" 
//                        class="input-dark" ${selectedElement.locked ? 'disabled' : ''}>
//             </div>
//         </div>
//     `;
    
//     // Show locked message if element is locked
//     if (selectedElement.locked) {
//         propertiesHTML += '<div style="color: #F59E0B; font-size: 11px; text-align: center; margin-top: 12px;">🔒 Element is locked</div>';
//     }
    
//     // Add background color picker for non-image elements
//     if (selectedElement.type !== 'image') {
//         propertiesHTML += `
//         <div class="prop-section">
//             <label class="prop-label">Background</label>
//             <div class="color-picker-row">
//                 <input type="color" id="prop-bg" value="${selectedElement.backgroundColor}" 
//                        class="color-change" ${selectedElement.locked ? 'disabled' : ''}>
//                 <input type="text" id="prop-bg-hex" value="${selectedElement.backgroundColor.toUpperCase()}" 
//                        class="input-dark font-mono uppercase" ${selectedElement.locked ? 'disabled' : ''}>
//             </div>
//         </div>`;
//     }
    
//     // Add text-specific properties
//     if (selectedElement.type === 'text') {
//         propertiesHTML += `
//         <div class="prop-section">
//             <div class="checkbox-row">
//                 <label class="prop-label">Auto Height</label>
//                 <input type="checkbox" id="prop-autoheight" ${selectedElement.autoHeight ? 'checked' : ''} 
//                        class="accent-blue" ${selectedElement.locked ? 'disabled' : ''}>
//             </div>
            
//             <div class="prop-group mt-3">
//                 <label class="prop-label">Font Color</label>
//                 <div class="color-picker-row">
//                     <input type="color" id="prop-text-color" value="${selectedElement.color}" 
//                            class="color-change" ${selectedElement.locked ? 'disabled' : ''}>
//                     <input type="text" id="prop-text-color-hex" value="${selectedElement.color.toUpperCase()}" 
//                            class="input-dark font-mono uppercase" ${selectedElement.locked ? 'disabled' : ''}>
//                 </div>
//             </div>
            
//             <div class="prop-group mt-3">
//                 <label class="prop-label">Content</label>
//                 <textarea id="prop-text" class="input-dark prop-textarea" 
//                           ${selectedElement.locked ? 'disabled' : ''}>${selectedElement.text}</textarea>
//             </div>
            
//             <div class="prop-group mt-3">
//                 <label class="prop-label">Size</label>
//                 <input type="number" id="prop-size" value="${selectedElement.fontSize}" 
//                        class="input-dark" ${selectedElement.locked ? 'disabled' : ''}>
//             </div>
//         </div>`;
//     }
    
//     // Add rotation slider
//     propertiesHTML += `
//         <div class="prop-section">
//             <label class="prop-label">Rotation</label>
//             <input type="range" id="prop-rot" min="0" max="360" value="${selectedElement.rotation}" 
//                    class="rot-slider" ${selectedElement.locked ? 'disabled' : ''}>
//         </div>
//     `;
    
//     propertiesPanel.innerHTML = propertiesHTML;
    
//     // Don't setup listeners if element is locked
//     if (selectedElement.locked) return;
    
//     // Connect input fields to property updates
//     const inputMappings = {
//         'prop-width': 'width',
//         'prop-height': 'height',
//         'prop-x': 'x',
//         'prop-y': 'y',
//         'prop-bg': 'backgroundColor',
//         'prop-bg-hex': 'backgroundColor',
//         'prop-text': 'text',
//         'prop-size': 'fontSize',
//         'prop-rot': 'rotation',
//         'prop-text-color': 'color',
//         'prop-text-color-hex': 'color'
//     };
    
//     // Setup event listeners for all inputs
//     Object.keys(inputMappings).forEach(inputId => {
//         const inputElement = document.getElementById(inputId);
//         if (inputElement) {
//             inputElement.oninput = (event) => {
//                 updateProperty(inputMappings[inputId], event.target.value, false);
//             };
//             inputElement.onkeydown = (event) => event.stopPropagation();
//         }
//     });
    
//     // Setup auto height checkbox
//     const autoHeightCheckbox = document.getElementById('prop-autoheight');
//     if (autoHeightCheckbox) {
//         autoHeightCheckbox.onchange = (event) => {
//             selectedElement.autoHeight = event.target.checked;
//             addToHistory();
//             drawAllElements();
//             showPropertiesPanel();
//         };
//     }
// }

// function updateProperty(propertyName, newValue, shouldRedrawAll) {
//     const element = allElements.find(elem => elem.id === currentlySelectedElement);
//     if (!element || element.locked) return;
    
//     // Convert to number for numeric properties
//     const numericProperties = ['width', 'height', 'x', 'y', 'fontSize', 'rotation'];
//     if (numericProperties.includes(propertyName)) {
//         element[propertyName] = parseFloat(newValue) || 0;
//     } else {
//         element[propertyName] = newValue;
//     }
    
//     // Update DOM directly for better performance
//     const domElement = document.getElementById(element.id);
//     if (domElement) {
//         if (propertyName === 'backgroundColor') domElement.style.backgroundColor = newValue;
//         if (propertyName === 'width') domElement.style.width = newValue + 'px';
//         if (propertyName === 'height') {
//             if (element.type === 'text' && element.autoHeight) {
//                 domElement.style.height = 'auto';
//             } else {
//                 domElement.style.height = newValue + 'px';
//             }
//         }
//         if (propertyName === 'x') domElement.style.left = newValue + 'px';
//         if (propertyName === 'y') domElement.style.top = newValue + 'px';
//         if (propertyName === 'text') domElement.innerText = newValue;
//         if (propertyName === 'fontSize') domElement.style.fontSize = newValue + 'px';
//         if (propertyName === 'rotation') domElement.style.transform = `rotate(${newValue}deg)`;
//         if (propertyName === 'color') domElement.style.color = newValue;
//     }
    
//     if (shouldRedrawAll) {
//         drawAllElements();
//     }
// }

// // ========== DRAG, RESIZE, ROTATE ==========

// function startDragging(event, element) {
//     if (element.locked) return;
    
//     // Calculate offset between mouse and element position
//     const offsetX = event.clientX - element.x;
//     const offsetY = event.clientY - element.y;
    
//     // Function to handle mouse movement
//     const handleMouseMove = (moveEvent) => {
//         // Calculate new position
//         const newX = moveEvent.clientX - offsetX;
//         const newY = moveEvent.clientY - offsetY;
        
//         // Keep element inside canvas
//         element.x = Math.max(0, Math.min(newX, canvasArea.clientWidth - element.width));
//         element.y = Math.max(0, Math.min(newY, canvasArea.clientHeight - element.height));
        
//         // Update position on screen
//         const domElement = document.getElementById(element.id);
//         domElement.style.left = element.x + 'px';
//         domElement.style.top = element.y + 'px';
        
//         // Update properties panel inputs
//         const xInput = document.getElementById('prop-x');
//         const yInput = document.getElementById('prop-y');
//         if (xInput) xInput.value = Math.round(element.x);
//         if (yInput) yInput.value = Math.round(element.y);
//     };
    
//     // Function to handle mouse release
//     const handleMouseUp = () => {
//         addToHistory();
//         window.removeEventListener('mousemove', handleMouseMove);
//         window.removeEventListener('mouseup', handleMouseUp);
//     };
    
//     // Start listening for mouse events
//     window.addEventListener('mousemove', handleMouseMove);
//     window.addEventListener('mouseup', handleMouseUp);
// }

// function startResizing(event, element, handlePosition) {
//     if (element.locked) return;
    
//     // Remember starting values
//     const startX = event.clientX;
//     const startY = event.clientY;
//     const startWidth = element.width;
//     const startHeight = element.height;
//     const startPosX = element.x;
//     const startPosY = element.y;
    
//     const handleMouseMove = (moveEvent) => {
//         // Calculate how much mouse moved
//         const deltaX = moveEvent.clientX - startX;
//         const deltaY = moveEvent.clientY - startY;
        
//         // Resize based on which handle is being dragged
//         if (handlePosition.includes('e')) {
//             element.width = Math.max(10, startWidth + deltaX);
//         }
        
//         if (handlePosition.includes('s') && !element.autoHeight) {
//             element.height = Math.max(10, startHeight + deltaY);
//         }
        
//         if (handlePosition.includes('w')) {
//             const newWidth = startWidth - deltaX;
//             if (newWidth > 10) {
//                 element.width = newWidth;
//                 element.x = startPosX + deltaX;
//             }
//         }
        
//         if (handlePosition.includes('n')) {
//             const newHeight = startHeight - deltaY;
//             if (newHeight > 10) {
//                 element.height = newHeight;
//                 element.y = startPosY + deltaY;
//             }
//         }
        
//         // Update element on screen
//         const domElement = document.getElementById(element.id);
//         domElement.style.width = element.width + 'px';
//         if (!element.autoHeight) {
//             domElement.style.height = element.height + 'px';
//         }
//         domElement.style.left = element.x + 'px';
//         domElement.style.top = element.y + 'px';
        
//         // Update properties panel
//         ['width', 'height', 'x', 'y'].forEach(prop => {
//             const input = document.getElementById('prop-' + prop);
//             if (input) input.value = Math.round(element[prop]);
//         });
//     };
    
//     const handleMouseUp = () => {
//         addToHistory();
//         window.removeEventListener('mousemove', handleMouseMove);
//         window.removeEventListener('mouseup', handleMouseUp);
//     };
    
//     window.addEventListener('mousemove', handleMouseMove);
//     window.addEventListener('mouseup', handleMouseUp);
// }

// function startRotating(event, element) {
//     if (element.locked) return;
    
//     // Get element's center point
//     const domElement = document.getElementById(element.id);
//     const rect = domElement.getBoundingClientRect();
//     const centerX = rect.left + rect.width / 2;
//     const centerY = rect.top + rect.height / 2;
    
//     const handleMouseMove = (moveEvent) => {
//         // Calculate angle from center to mouse
//         const deltaX = moveEvent.clientX - centerX;
//         const deltaY = moveEvent.clientY - centerY;
        
//         // Convert to degrees
//         let angleDegrees = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;
        
//         // Make sure angle is between 0 and 360
//         if (angleDegrees < 0) angleDegrees += 360;
        
//         element.rotation = Math.round(angleDegrees);
        
//         // Update element rotation
//         domElement.style.transform = `rotate(${element.rotation}deg)`;
        
//         // Update slider
//         const rotationSlider = document.getElementById('prop-rot');
//         if (rotationSlider) rotationSlider.value = element.rotation;
//     };
    
//     const handleMouseUp = () => {
//         addToHistory();
//         window.removeEventListener('mousemove', handleMouseMove);
//         window.removeEventListener('mouseup', handleMouseUp);
//     };
    
//     window.addEventListener('mousemove', handleMouseMove);
//     window.addEventListener('mouseup', handleMouseUp);
// }

// // ========== LAYER ORDER ==========

// function changeOrder(direction) {
//     if (!currentlySelectedElement) return;
    
//     const element = allElements.find(elem => elem.id === currentlySelectedElement);
//     if (element && element.locked) return;
    
//     // Sort elements by z-index
//     allElements.sort((a, b) => a.zIndex - b.zIndex);
    
//     // Find position of selected element
//     const currentIndex = allElements.findIndex(elem => elem.id === currentlySelectedElement);
    
//     // Swap z-indexes
//     if (direction === 'up' && currentIndex < allElements.length - 1) {
//         const temp = allElements[currentIndex].zIndex;
//         allElements[currentIndex].zIndex = allElements[currentIndex + 1].zIndex;
//         allElements[currentIndex + 1].zIndex = temp;
//     } else if (direction === 'down' && currentIndex > 0) {
//         const temp = allElements[currentIndex].zIndex;
//         allElements[currentIndex].zIndex = allElements[currentIndex - 1].zIndex;
//         allElements[currentIndex - 1].zIndex = temp;
//     }
    
//     addToHistory();
//     drawAllElements();
//     updateLayersList();
// }

// // ========== ARROW KEYS TO MOVE ELEMENT ==========

// window.addEventListener('keydown', (event) => {
//     // Don't trigger when typing
//     if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') return;
//     if (event.target.isContentEditable) return;
//     if (!currentlySelectedElement) return;
    
//     const element = allElements.find(item => item.id === currentlySelectedElement);
//     if (!element || element.locked) return;
    
//     // Move by 1px normally, 10px with Shift
//     const moveAmount = event.shiftKey ? 10 : 1;
    
//     // Handle Delete/Backspace
//     if (event.key === 'Delete' || event.key === 'Backspace') {
//         allElements = allElements.filter(item => item.id !== currentlySelectedElement);
//         currentlySelectedElement = null;
//         addToHistory();
//         drawAllElements();
//         updateLayersList();
//         showPropertiesPanel();
//     }
//     // Handle Arrow keys
//     else if (event.key.startsWith('Arrow')) {
//         event.preventDefault();
        
//         if (event.key === 'ArrowUp') element.y -= moveAmount;
//         else if (event.key === 'ArrowDown') element.y += moveAmount;
//         else if (event.key === 'ArrowLeft') element.x -= moveAmount;
//         else if (event.key === 'ArrowRight') element.x += moveAmount;
        
//         // Update on screen
//         const domElement = document.getElementById(element.id);
//         domElement.style.left = element.x + 'px';
//         domElement.style.top = element.y + 'px';
        
//         // Update property inputs
//         const xInput = document.getElementById('prop-x');
//         const yInput = document.getElementById('prop-y');
//         if (xInput) xInput.value = Math.round(element.x);
//         if (yInput) yInput.value = Math.round(element.y);
//     }
// });

// // ========== SAVE AND LOAD ==========

// function saveLayout() {
//     localStorage.setItem('design_tool_data', JSON.stringify(allElements));
//     alert('Layout saved successfully!');
// }

// function loadSavedLayout() {
//     const savedData = localStorage.getItem('design_tool_data');
//     if (savedData) {
//         allElements = JSON.parse(savedData);
//         drawAllElements();
//         updateLayersList();
//     }
// }

// // Load saved layout when page loads
// window.onload = loadSavedLayout;

// // ========== EXPORT FUNCTIONS ==========

// // ========== EXPORT FUNCTIONS ==========

// function exportJSON() {
//     const jsonData = JSON.stringify(allElements, null, 2);
//     const blob = new Blob([jsonData], { type: 'application/json' });
//     const downloadLink = document.createElement('a');
//     downloadLink.href = URL.createObjectURL(blob);
//     downloadLink.download = 'design.json';
//     downloadLink.click();
// }

// function exportHTML() {
//     const canvasWidth = canvasArea.clientWidth;
//     const canvasHeight = canvasArea.clientHeight;
    
//     let htmlContent = `<!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>Exported Design</title>
//     <style>
//         * {
//             margin: 0;
//             padding: 0;
//             box-sizing: border-box;
//         }
        
//         body { 
//             margin: 0; 
//             padding: 20px;
//             background: #0F0F0F;
//             font-family: 'Inter', -apple-system, sans-serif;
//             display: flex;
//             justify-content: center;
//             align-items: center;
//             min-height: 100vh;
//         }
        
//         .canvas { 
//             position: relative; 
//             width: ${canvasWidth}px; 
//             height: ${canvasHeight}px; 
//             background: #0F0F0F;
//             background-image: 
//                 linear-gradient(#2A2A2A 1px, transparent 1px),
//                 linear-gradient(90deg, #2A2A2A 1px, transparent 1px);
//             background-size: 20px 20px;
//             overflow: hidden;
//             border: 1px solid #333;
//             border-radius: 8px;
//         }
        
//         .element { 
//             position: absolute; 
//             box-sizing: border-box; 
//             display: flex; 
//             align-items: center; 
//             justify-content: center; 
//             white-space: pre-wrap; 
//             word-break: break-word;
//             transform-origin: center center;
//         }
        
//         .element-image {
//             background-size: cover;
//             background-position: center;
//         }
        
//         .element-circle {
//             border-radius: 50%;
//         }
        
//         .element-triangle {
//             background-color: transparent !important;
//             width: 0;
//             height: 0;
//             border-left: var(--half-width) solid transparent;
//             border-right: var(--half-width) solid transparent;
//             border-bottom: var(--full-height) solid var(--tri-color);
//             display: block;
//         }
        
//         .element-arrow {
//             clip-path: polygon(0% 45%, 70% 45%, 70% 15%, 100% 50%, 70% 85%, 70% 55%, 0% 55%);
//         }
//     </style>
// </head>
// <body>
//     <div class="canvas">`;
    
//     // Sort elements by z-index
//     const sortedElements = [...allElements].sort((a, b) => a.zIndex - b.zIndex);
    
//     // Add each element to HTML
//     sortedElements.forEach(element => {
//         let elementClass = `element element-${element.type}`;
        
//         // Special handling for triangle
//         if (element.type === 'triangle') {
//             htmlContent += `
//         <div class="${elementClass}" style="
//             left: ${element.x + element.width / 2}px; 
//             top: ${element.y}px; 
//             --half-width: ${element.width / 2}px;
//             --full-height: ${element.height}px;
//             --tri-color: ${element.backgroundColor};
//             z-index: ${element.zIndex}; 
//             transform: rotate(${element.rotation}deg);
//             opacity: ${element.opacity || 1};
//         "></div>`;
//         } 
//         // Regular elements
//         else {
//             const height = (element.type === 'text' && element.autoHeight) ? 'auto' : `${element.height}px`;
//             const minHeight = (element.type === 'text' && element.autoHeight) ? `${element.height}px` : 'auto';
//             const backgroundImage = element.type === 'image' ? `background-image: url(${element.imageSrc});` : '';
//             const borderRadius = element.type === 'circle' ? '50%' : (element.borderRadius ? `${element.borderRadius}px` : '0');
            
//             htmlContent += `
//         <div class="${elementClass}" style="
//             left: ${element.x}px; 
//             top: ${element.y}px; 
//             width: ${element.width}px; 
//             height: ${height}; 
//             min-height: ${minHeight};
//             background-color: ${element.backgroundColor}; 
//             color: ${element.color}; 
//             z-index: ${element.zIndex}; 
//             transform: rotate(${element.rotation}deg); 
//             font-size: ${element.fontSize}px;
//             opacity: ${element.opacity || 1};
//             border-radius: ${borderRadius};
//             ${backgroundImage}
//         ">${element.text || ''}</div>`;
//         }
//     });
    
//     htmlContent += `
//     </div>
// </body>
// </html>`;
    
//     // Download the HTML file
//     const blob = new Blob([htmlContent], { type: 'text/html' });
//     const downloadLink = document.createElement('a');
//     downloadLink.href = URL.createObjectURL(blob);
//     downloadLink.download = 'design-export.html';
//     downloadLink.click();
    
//     alert('HTML exported successfully! ✅');
// }

