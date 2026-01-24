// ========== EXPORT FUNCTIONS ==========

function exportJSON() {
    const jsonData = JSON.stringify(allElements, null, 2);
    const blob = new Blob([jsonData], { type: 'application/json' });
    const downloadLink = document.createElement('a');
    downloadLink.href = URL.createObjectURL(blob);
    downloadLink.download = 'design.json';
    downloadLink.click();
}

// Expose to global scope
window.exportJSON = exportJSON;

function exportHTML() {
    const canvasWidth = canvasArea.clientWidth;
    const canvasHeight = canvasArea.clientHeight;
    
    let htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exported Design</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body { 
            margin: 0; 
            padding: 20px;
            background: #0F0F0F;
            font-family: 'Inter', -apple-system, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
        }
        
        .canvas { 
            position: relative; 
            width: ${canvasWidth}px; 
            height: ${canvasHeight}px; 
            background: #0F0F0F;
            background-image: 
                linear-gradient(#2A2A2A 1px, transparent 1px),
                linear-gradient(90deg, #2A2A2A 1px, transparent 1px);
            background-size: 20px 20px;
            overflow: hidden;
            border: 1px solid #333;
            border-radius: 8px;
        }
        
        .element { 
            position: absolute; 
            box-sizing: border-box; 
            display: flex; 
            align-items: center; 
            justify-content: center; 
            white-space: pre-wrap; 
            word-break: break-word;
            transform-origin: center center;
        }
        
        .element-image {
            background-size: cover;
            background-position: center;
        }
        
        .element-circle {
            border-radius: 50%;
        }
        
        .element-triangle {
            background-color: transparent !important;
            width: 0;
            height: 0;
            border-left: var(--half-width) solid transparent;
            border-right: var(--half-width) solid transparent;
            border-bottom: var(--full-height) solid var(--tri-color);
            display: block;
        }
        
        .element-arrow {
            clip-path: polygon(0% 45%, 70% 45%, 70% 15%, 100% 50%, 70% 85%, 70% 55%, 0% 55%);
        }
    </style>
</head>
<body>
    <div class="canvas">`;
    
    const sortedElements = [...allElements].sort((a, b) => a.zIndex - b.zIndex);
    
    sortedElements.forEach(element => {
        let elementClass = `element element-${element.type}`;
        
        if (element.type === 'triangle') {
            htmlContent += `
        <div class="${elementClass}" style="
            left: ${element.x + element.width / 2}px; 
            top: ${element.y}px; 
            --half-width: ${element.width / 2}px;
            --full-height: ${element.height}px;
            --tri-color: ${element.backgroundColor};
            z-index: ${element.zIndex}; 
            transform: rotate(${element.rotation}deg);
            opacity: ${element.opacity || 1};
        "></div>`;
        } else {
            const height = (element.type === 'text' && element.autoHeight) ? 'auto' : `${element.height}px`;
            const minHeight = (element.type === 'text' && element.autoHeight) ? `${element.height}px` : 'auto';
            const backgroundImage = element.type === 'image' ? `background-image: url(${element.imageSrc});` : '';
            const borderRadius = element.type === 'circle' ? '50%' : (element.borderRadius ? `${element.borderRadius}px` : '0');
            
            htmlContent += `
        <div class="${elementClass}" style="
            left: ${element.x}px; 
            top: ${element.y}px; 
            width: ${element.width}px; 
            height: ${height}; 
            min-height: ${minHeight};
            background-color: ${element.backgroundColor}; 
            color: ${element.color}; 
            z-index: ${element.zIndex}; 
            transform: rotate(${element.rotation}deg); 
            font-size: ${element.fontSize}px;
            opacity: ${element.opacity || 1};
            border-radius: ${borderRadius};
            ${backgroundImage}
        ">${element.text || ''}</div>`;
        }
    });
    
    htmlContent += `
    </div>
</body>
</html>`;
    
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const downloadLink = document.createElement('a');
    downloadLink.href = URL.createObjectURL(blob);
    downloadLink.download = 'design-export.html';
    downloadLink.click();
    
    alert('HTML exported successfully! ✅');
}

// Expose to global scope
window.exportHTML = exportHTML;
