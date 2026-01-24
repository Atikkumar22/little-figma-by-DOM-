// ========== UNDO/REDO FUNCTIONALITY ==========

function addToHistory() {
    currentHistoryPosition++;
    historyStates = historyStates.slice(0, currentHistoryPosition);
    historyStates.push(JSON.parse(JSON.stringify(allElements)));
    
    if (historyStates.length > 50) {
        historyStates.shift();
        currentHistoryPosition--;
    }
}

function undo() {
    if (currentHistoryPosition > 0) {
        currentHistoryPosition--;
        allElements = JSON.parse(JSON.stringify(historyStates[currentHistoryPosition]));
        currentlySelectedElement = null;
        
        drawAllElements();
        updateLayersList();
        showPropertiesPanel();
        updateLockButtonState();
    }
}

function redo() {
    if (currentHistoryPosition < historyStates.length - 1) {
        currentHistoryPosition++;
        allElements = JSON.parse(JSON.stringify(historyStates[currentHistoryPosition]));
        currentlySelectedElement = null;
        
        drawAllElements();
        updateLayersList();
        showPropertiesPanel();
        updateLockButtonState();
    }
}
