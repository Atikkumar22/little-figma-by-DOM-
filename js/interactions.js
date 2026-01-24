function startDragging(event, element) {
    if (element.locked) return;
    
    const offsetX = event.clientX - element.x;
    const offsetY = event.clientY - element.y;
    
    const handleMouseMove = (moveEvent) => {
        const newX = moveEvent.clientX - offsetX;
        const newY = moveEvent.clientY - offsetY;
        
        element.x = Math.max(0, Math.min(newX, canvasArea.clientWidth - element.width));
        element.y = Math.max(0, Math.min(newY, canvasArea.clientHeight - element.height));
        
        const domElement = document.getElementById(element.id);
        domElement.style.left = element.x + 'px';
        domElement.style.top = element.y + 'px';
        
        const xInput = document.getElementById('prop-x');
        const yInput = document.getElementById('prop-y');
        if (xInput) xInput.value = Math.round(element.x);
        if (yInput) yInput.value = Math.round(element.y);
    };
    
    const handleMouseUp = () => {
        addToHistory();
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
}

function startResizing(event, element, handlePosition) {
    if (element.locked) return;
    
    const startX = event.clientX;
    const startY = event.clientY;
    const startWidth = element.width;
    const startHeight = element.height;
    const startPosX = element.x;
    const startPosY = element.y;
    
    const handleMouseMove = (moveEvent) => {
        const deltaX = moveEvent.clientX - startX;
        const deltaY = moveEvent.clientY - startY;
        
        if (handlePosition.includes('e')) {
            element.width = Math.max(10, startWidth + deltaX);
        }
        
        if (handlePosition.includes('s') && !element.autoHeight) {
            element.height = Math.max(10, startHeight + deltaY);
        }
        
        if (handlePosition.includes('w')) {
            const newWidth = startWidth - deltaX;
            if (newWidth > 10) {
                element.width = newWidth;
                element.x = startPosX + deltaX;
            }
        }
        
        if (handlePosition.includes('n')) {
            const newHeight = startHeight - deltaY;
            if (newHeight > 10) {
                element.height = newHeight;
                element.y = startPosY + deltaY;
            }
        }
        
        const domElement = document.getElementById(element.id);
        domElement.style.width = element.width + 'px';
        if (!element.autoHeight) {
            domElement.style.height = element.height + 'px';
        }
        domElement.style.left = element.x + 'px';
        domElement.style.top = element.y + 'px';
        
        ['width', 'height', 'x', 'y'].forEach(prop => {
            const input = document.getElementById('prop-' + prop);
            if (input) input.value = Math.round(element[prop]);
        });
    };
    
    const handleMouseUp = () => {
        addToHistory();
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
}

function startRotating(event, element) {
    if (element.locked) return;
    
    const domElement = document.getElementById(element.id);
    const rect = domElement.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const handleMouseMove = (moveEvent) => {
        const deltaX = moveEvent.clientX - centerX;
        const deltaY = moveEvent.clientY - centerY;
        
        let angleDegrees = Math.atan2(deltaY, deltaX) * (180 / Math.PI) + 90;
        
        if (angleDegrees < 0) angleDegrees += 360;
        
        element.rotation = Math.round(angleDegrees);
        
        domElement.style.transform = `rotate(${element.rotation}deg)`;
        
        const rotationSlider = document.getElementById('prop-rot');
        if (rotationSlider) rotationSlider.value = element.rotation;
    };
    
    const handleMouseUp = () => {
        addToHistory();
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
}
