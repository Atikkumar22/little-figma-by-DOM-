
function updateLayersList() {
    layersListPanel.innerHTML = '';
    const reversedElements = [...allElements].sort((a, b) => b.zIndex - a.zIndex);
    
    reversedElements.forEach(element => {
        const layerDiv = document.createElement('div');
        
        let classes = 'layer-item';
        if (currentlySelectedElement === element.id) classes += ' active';
        if (element.locked) classes += ' locked';
        layerDiv.className = classes;
        
        layerDiv.onclick = () => selectElement(element.id);
        
        let icon = '□';
        if (element.type === 'text') icon = 'T';
        if (element.type === 'image') icon = '🖼';
        if (element.type === 'circle') icon = '○';
        if (element.type === 'triangle') icon = '△';
        if (element.type === 'arrow') icon = '→';
        
        const iconSpan = document.createElement('span');
        iconSpan.className = "layer-icon";
        iconSpan.innerText = icon;
        layerDiv.appendChild(iconSpan);
        
        const nameDiv = document.createElement('div');
        nameDiv.className = "layer-name";
        
        if (isEditingLayerName === element.id) {
            const nameInput = document.createElement('input');
            nameInput.className = "rename-input";
            nameInput.value = element.name;
            nameInput.onclick = (event) => event.stopPropagation();
            
            nameInput.onblur = () => finishRenamingLayer(element.id, nameInput.value);
            
            nameInput.onkeydown = (event) => {
                if (event.key === 'Enter') {
                    finishRenamingLayer(element.id, nameInput.value);
                }
                if (event.key === 'Escape') {
                    isEditingLayerName = null;
                    updateLayersList();
                }
                event.stopPropagation();
            };
            
            nameDiv.appendChild(nameInput);
            setTimeout(() => nameInput.focus(), 0);
        } else {
            const nameSpan = document.createElement('span');
            nameSpan.innerText = element.name;
            
            nameSpan.ondblclick = (event) => {
                event.stopPropagation();
                isEditingLayerName = element.id;
                updateLayersList();
            };
            
            nameDiv.appendChild(nameSpan);
        }
        
        layerDiv.appendChild(nameDiv);
        layersListPanel.appendChild(layerDiv);
    });
}

function finishRenamingLayer(elementId, newName) {
    const element = allElements.find(elem => elem.id === elementId);
    
    if (element && newName.trim() !== "") {
        element.name = newName.trim();
    }
    
    isEditingLayerName = null;
    addToHistory();
    updateLayersList();
}
 