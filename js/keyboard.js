

document.addEventListener('keydown', (event) => {
    if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') return;
    if (event.target.contentEditable === 'true') return;
    
    const isCtrlPressed = event.ctrlKey || event.metaKey;
    
    if (isCtrlPressed && event.key === 'z' && !event.shiftKey) {
        event.preventDefault();
        undo();
        return;
    }
    
    if (isCtrlPressed && (event.key === 'y' || (event.key === 'z' && event.shiftKey))) {
        event.preventDefault();
        redo();
        return;
    }
    
    if (isCtrlPressed && event.key === 'c' && currentlySelectedElement) {
        event.preventDefault();
        copySelectedElement();
        return;
    }
    
    if (isCtrlPressed && event.key === 'v') {
        event.preventDefault();
        pasteCopiedElement();
        return;
    }
    
    if (isCtrlPressed && event.key === 'd' && currentlySelectedElement) {
        event.preventDefault();
        duplicateElement();
        return;
    }
    
    if (isCtrlPressed && event.key === 'l' && currentlySelectedElement) {
        event.preventDefault();
        toggleLock();
        return;
    }
    
    if ((event.key === 'Delete' || event.key === 'Backspace') && currentlySelectedElement) {
        event.preventDefault();
        deleteElement();
        return;
    }
});

//ARROW KEYS TO MOVE ELEMENT 

window.addEventListener('keydown', (event) => {
    if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') return;
    if (event.target.isContentEditable) return;
    if (!currentlySelectedElement) return;
    
    const element = allElements.find(item => item.id === currentlySelectedElement);
    if (!element || element.locked) return;
    
    const moveAmount = event.shiftKey ? 10 : 1;
    
    if (event.key === 'Delete' || event.key === 'Backspace') {
        allElements = allElements.filter(item => item.id !== currentlySelectedElement);
        currentlySelectedElement = null;
        addToHistory();
        drawAllElements();
        updateLayersList();
        showPropertiesPanel();
    } else if (event.key.startsWith('Arrow')) {
        event.preventDefault();
        
        if (event.key === 'ArrowUp') element.y -= moveAmount;
        else if (event.key === 'ArrowDown') element.y += moveAmount;
        else if (event.key === 'ArrowLeft') element.x -= moveAmount;
        else if (event.key === 'ArrowRight') element.x += moveAmount;
        
        const domElement = document.getElementById(element.id);
        domElement.style.left = element.x + 'px';
        domElement.style.top = element.y + 'px';
        
        const xInput = document.getElementById('prop-x');
        const yInput = document.getElementById('prop-y');
        if (xInput) xInput.value = Math.round(element.x);
        if (yInput) yInput.value = Math.round(element.y);
    }
});
