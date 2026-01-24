
function copySelectedElement() {
    if (!currentlySelectedElement) return;
    
    const elementToCopy = allElements.find(elem => elem.id === currentlySelectedElement);
    
    if (elementToCopy) {
        copiedElement = JSON.parse(JSON.stringify(elementToCopy));
        console.log('Element copied successfully!');
    }
}

function pasteCopiedElement() {
    if (!copiedElement) {
        alert('Nothing to paste! Please copy an element first.');
        return;
    }
    
    const pastedElement = JSON.parse(JSON.stringify(copiedElement));
    pastedElement.id = 'el-' + Date.now();
    pastedElement.x = pastedElement.x + 20;
    pastedElement.y = pastedElement.y + 20;
    pastedElement.name = copiedElement.name + ' Copy';
    pastedElement.zIndex = allElements.length + 1;
    
    allElements.push(pastedElement);
    selectElement(pastedElement.id);
    addToHistory();
    drawAllElements();
    updateLayersList();
}
