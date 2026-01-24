// ========== INITIALIZATION ==========

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Initializing Design Tool...');
    
    // Check localStorage support
    if (typeof(Storage) !== "undefined") {
        console.log('✅ localStorage is supported');
    } else {
        console.warn('⚠️ localStorage is NOT supported');
        alert('⚠️ Warning: Your browser does not support localStorage. Save/Load will not work!');
    }
    
    // Setup image upload
    const imageInput = document.getElementById('imageUpload');
    
    if (imageInput) {
        imageInput.addEventListener('change', (event) => {
            const selectedFile = event.target.files[0];
            
            if (selectedFile && selectedFile.type.startsWith('image/')) {
                const fileReader = new FileReader();
                
                fileReader.onload = (e) => {
                    addImageToCanvas(e.target.result);
                };
                
                fileReader.readAsDataURL(selectedFile);
            }
            
            imageInput.value = '';
        });
        console.log('✅ Image upload configured');
    }
    
    // Load saved layout
    loadSavedLayout();
    
    // Save initial empty state to history
    if (allElements.length === 0) {
        addToHistory();
        console.log('✅ Initial history state saved');
    }
    
    console.log('✅ Design Tool initialized successfully!');
    console.log('📊 Current elements:', allElements.length);
});

// Also load on window load (fallback)
window.onload = () => {
    if (!document.readyState || document.readyState === 'complete') {
        loadSavedLayout();
    }
};
