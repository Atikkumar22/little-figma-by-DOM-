// ========== ADDING NEW ELEMENTS ==========

function addElement(elementType) {
    const uniqueId = 'el-' + Date.now();
    const sameTypeCount = allElements.filter(elem => elem.type === elementType).length + 1;
    const typeNameCapitalized = elementType.charAt(0).toUpperCase() + elementType.slice(1);
    const elementName = `${typeNameCapitalized} ${sameTypeCount}`;
    
    const newElement = {
        id: uniqueId,
        type: elementType,
        name: elementName,
        x: 100,
        y: 100,
        width: 150,
        height: 100,
        backgroundColor: elementType === 'text' ? 'transparent' : '#3B82F6',
        color: elementType === 'text' ? '#FFFFFF' : '#000000',
        text: elementType === 'text' ? 'Double click to edit' : '',
        fontSize: 16,
        rotation: 0,
        zIndex: allElements.length + 1,
        autoHeight: elementType === 'text',
        opacity: 1,
        borderRadius: 0,
        locked: false
    };
    
    allElements.push(newElement);
    selectElement(uniqueId);
    addToHistory();
    drawAllElements();
    updateLayersList();
}

// Make function available globally for onclick
window.addElement = addElement;

// ========== IMAGE UPLOAD ==========

function triggerImageUpload() {
    document.getElementById('imageUpload').click();
}

// Expose to global scope
window.triggerImageUpload = triggerImageUpload;

function addImageToCanvas(imageData) {
    const uniqueId = 'el-' + Date.now();
    const imageCount = allElements.filter(elem => elem.type === 'image').length + 1;
    
    const newImageElement = {
        id: uniqueId,
        type: 'image',
        name: `Image ${imageCount}`,
        x: 100,
        y: 100,
        width: 200,
        height: 200,
        backgroundColor: 'transparent',
        imageSrc: imageData,
        rotation: 0,
        zIndex: allElements.length + 1,
        opacity: 1,
        borderRadius: 0,
        locked: false
    };
    
    allElements.push(newImageElement);
    selectElement(uniqueId);
    addToHistory();
    drawAllElements();
    updateLayersList();
}

// ========== DELETE AND DUPLICATE ==========

function deleteElement() {
    if (!currentlySelectedElement) {
        alert('Please select an element to delete!');
        return;
    }
    
    const element = allElements.find(elem => elem.id === currentlySelectedElement);
    if (element && element.locked) {
        alert('Cannot delete locked element! Please unlock it first.');
        return;
    }
    
    const userConfirmed = confirm('Are you sure you want to delete this element?');
    if (userConfirmed) {
        allElements = allElements.filter(elem => elem.id !== currentlySelectedElement);
        currentlySelectedElement = null;
        
        addToHistory();
        drawAllElements();
        updateLayersList();
        showPropertiesPanel();
        updateLockButtonState();
    }
}

// Expose to global scope
window.deleteElement = deleteElement;

function duplicateElement() {
    if (!currentlySelectedElement) return;
    
    const originalElement = allElements.find(elem => elem.id === currentlySelectedElement);
    if (!originalElement) return;
    
    const duplicatedElement = JSON.parse(JSON.stringify(originalElement));
    duplicatedElement.id = 'el-' + Date.now();
    duplicatedElement.x = duplicatedElement.x + 20;
    duplicatedElement.y = duplicatedElement.y + 20;
    duplicatedElement.name = originalElement.name + ' Copy';
    duplicatedElement.zIndex = allElements.length + 1;
    
    allElements.push(duplicatedElement);
    selectElement(duplicatedElement.id);
    addToHistory();
    drawAllElements();
    updateLayersList();
}
