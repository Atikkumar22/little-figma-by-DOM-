// ========== SELECTING ELEMENTS ==========

function selectElement(elementId) {
    if (currentlySelectedElement === elementId) return;
    
    currentlySelectedElement = elementId;
    isEditingLayerName = null;
    
    drawAllElements();
    updateLayersList();
    showPropertiesPanel();
    updateLockButtonState();
}

function handleCanvasClick(event) {
    if (event.target === canvasArea) {
        currentlySelectedElement = null;
        isEditingLayerName = null;
        
        drawAllElements();
        updateLayersList();
        showPropertiesPanel();
        updateLockButtonState();
    }
}

// Expose to global scope
window.handleCanvasClick = handleCanvasClick;

// ========== LOCK/UNLOCK FEATURE ==========

function toggleLock() {
    if (!currentlySelectedElement) {
        alert('Please select an element first!');
        return;
    }
    
    const element = allElements.find(elem => elem.id === currentlySelectedElement);
    if (!element) return;
    
    element.locked = !element.locked;
    
    addToHistory();
    updateLockButtonState();
    drawAllElements();
    updateLayersList();
}

// Expose to global scope
window.toggleLock = toggleLock;

function updateLockButtonState() {
    const lockButton = document.getElementById('lockBtn');
    if (!lockButton) return;
    
    if (!currentlySelectedElement) {
        lockButton.innerHTML = '<i class="ri-lock-unlock-line"></i>';
        lockButton.style.opacity = '0.5';
        return;
    }
    
    const element = allElements.find(elem => elem.id === currentlySelectedElement);
    if (element && element.locked) {
        lockButton.innerHTML = '<i class="ri-lock-fill"></i>';
        lockButton.style.color = '#F59E0B';
        lockButton.style.opacity = '1';
    } else {
        lockButton.innerHTML = '<i class="ri-lock-unlock-line"></i>';
        lockButton.style.color = '';
        lockButton.style.opacity = '1';
    }
}

// ========== LAYER ORDER ==========

function changeOrder(direction) {
    if (!currentlySelectedElement) return;
    
    const element = allElements.find(elem => elem.id === currentlySelectedElement);
    if (element && element.locked) return;
    
    allElements.sort((a, b) => a.zIndex - b.zIndex);
    const currentIndex = allElements.findIndex(elem => elem.id === currentlySelectedElement);
    
    if (direction === 'up' && currentIndex < allElements.length - 1) {
        const temp = allElements[currentIndex].zIndex;
        allElements[currentIndex].zIndex = allElements[currentIndex + 1].zIndex;
        allElements[currentIndex + 1].zIndex = temp;
    } else if (direction === 'down' && currentIndex > 0) {
        const temp = allElements[currentIndex].zIndex;
        allElements[currentIndex].zIndex = allElements[currentIndex - 1].zIndex;
        allElements[currentIndex - 1].zIndex = temp;
    }
    
    addToHistory();
    drawAllElements();
    updateLayersList();
}

// Expose to global scope
window.changeOrder = changeOrder;
