function drawAllElements() {
    canvasArea.innerHTML = '';
    const sortedElements = allElements.sort((a, b) => a.zIndex - b.zIndex);
    
    sortedElements.forEach(element => {
        const elementDiv = document.createElement('div');
        elementDiv.id = element.id;
        
        let classes = `canvas-element canvas-element-${element.type}`;
        if (currentlySelectedElement === element.id) classes += ' selected';
        if (element.locked) classes += ' locked';
        elementDiv.className = classes;
        
        elementDiv.style.left = element.x + 'px';
        elementDiv.style.top = element.y + 'px';
        elementDiv.style.width = element.width + 'px';
        
        if (element.type === 'text' && element.autoHeight) {
            elementDiv.style.height = 'auto';
            elementDiv.style.minHeight = element.height + 'px';
        } else {
            elementDiv.style.height = element.height + 'px';
        }
        
        elementDiv.style.backgroundColor = element.backgroundColor;
        elementDiv.style.color = element.color;
        elementDiv.style.zIndex = element.zIndex;
        elementDiv.style.transform = `rotate(${element.rotation}deg)`;
        elementDiv.style.fontSize = element.fontSize + 'px';
        elementDiv.style.opacity = element.opacity || 1;
        
        if (element.type === 'circle') {
            elementDiv.style.borderRadius = '50%';
        } else {
            elementDiv.style.borderRadius = (element.borderRadius || 0) + 'px';
        }
        
        if (element.type === 'image' && element.imageSrc) {
            elementDiv.style.backgroundImage = `url(${element.imageSrc})`;
            elementDiv.style.backgroundSize = 'cover';
            elementDiv.style.backgroundPosition = 'center';
        }
        
        if (element.type === 'text') {
            elementDiv.innerText = element.text;
        }
        
        elementDiv.ondblclick = (event) => {
            if (element.type === 'text' && !element.locked) {
                elementDiv.contentEditable = "true";
                elementDiv.focus();
                
                const range = document.createRange();
                const selection = window.getSelection();
                range.selectNodeContents(elementDiv);
                range.collapse(false);
                selection.removeAllRanges();
                selection.addRange(range);
            }
        };
        
        elementDiv.oninput = () => {
            if (elementDiv.contentEditable === "true") {
                element.text = elementDiv.innerText;
            }
        };
        
        elementDiv.onblur = () => {
            if (elementDiv.contentEditable === "true") {
                elementDiv.contentEditable = "false";
                if (element.autoHeight) {
                    element.height = elementDiv.offsetHeight;
                }
                updateProperty('text', elementDiv.innerText, true);
                addToHistory();
            }
        };
        
        elementDiv.onmousedown = (event) => {
            if (elementDiv.contentEditable === "true") return;
            
            event.stopPropagation();
            selectElement(element.id);
            
            if (!element.locked) {
                startDragging(event, element);
            }
        };
        
        if (currentlySelectedElement === element.id && !element.locked) {
            const handlePositions = ['nw', 'ne', 'sw', 'se'];
            
            handlePositions.forEach(position => {
                const handle = document.createElement('div');
                handle.className = `handle ${position}`;
                handle.onmousedown = (event) => {
                    event.stopPropagation();
                    startResizing(event, element, position);
                };
                elementDiv.appendChild(handle);
            });
            
            const rotationLine = document.createElement('div');
            rotationLine.className = 'rot-line';
            
            const rotationHandle = document.createElement('div');
            rotationHandle.className = 'rot-handle';
            rotationHandle.onmousedown = (event) => {
                event.stopPropagation();
                startRotating(event, element);
            };
            
            elementDiv.appendChild(rotationLine);
            elementDiv.appendChild(rotationHandle);
        }
        
        canvasArea.appendChild(elementDiv);
    });
}
