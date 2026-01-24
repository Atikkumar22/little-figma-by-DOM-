// ========== SAVE AND LOAD ==========

function saveLayout() {
    try {
        // Check if localStorage is available
        if (typeof(Storage) === "undefined") {
            alert('❌ Your browser does not support localStorage!');
            return;
        }
        
        // Check if there are elements to save
        if (allElements.length === 0) {
            alert('⚠️ No elements to save! Add some elements first.');
            return;
        }
        
        // Save to localStorage
        const dataToSave = JSON.stringify(allElements);
        localStorage.setItem('design_tool_data', dataToSave);
        
        console.log('✅ Saved successfully:', allElements.length, 'elements');
        alert(`✅ Layout saved successfully! (${allElements.length} elements)`);
        
    } catch (error) {
        console.error('❌ Save failed:', error);
        alert('❌ Failed to save! Error: ' + error.message);
    }
}

// Expose to global scope
window.saveLayout = saveLayout;

function loadSavedLayout() {
    try {
        // Check if localStorage is available
        if (typeof(Storage) === "undefined") {
            console.warn('localStorage not supported');
            return;
        }
        
        const savedData = localStorage.getItem('design_tool_data');
        
        if (savedData) {
            allElements = JSON.parse(savedData);
            console.log('✅ Loaded:', allElements.length, 'elements');
            
            // Render loaded elements
            drawAllElements();
            updateLayersList();
        } else {
            console.log('ℹ️ No saved data found');
        }
        
    } catch (error) {
        console.error('❌ Load failed:', error);
        alert('❌ Failed to load saved layout! Error: ' + error.message);
    }
}

// Clear saved data (debugging function)
function clearSavedLayout() {
    try {
        localStorage.removeItem('design_tool_data');
        console.log('🗑️ Saved data cleared');
        alert('🗑️ Saved layout cleared!');
    } catch (error) {
        console.error('❌ Clear failed:', error);
    }
}

// Expose for debugging (optional)
window.clearSavedLayout = clearSavedLayout;
