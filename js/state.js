let allElements = [];
let currentlySelectedElement = null;
let isEditingLayerName = null;
let copiedElement = null;

let historyStates = [];
let currentHistoryPosition = -1;

const canvasArea = document.getElementById('canvas');
const layersListPanel = document.getElementById('layers-list');
const propertiesPanel = document.getElementById('properties-panel');
