let array = [];
let delay = 50;
let isSorting = false;
let stopRequested = false;
let comparisons = 0;
let swaps = 0;

const algorithmSelect = document.getElementById('algorithm');
const arraySizeInput = document.getElementById('arraySize');
const speedInput = document.getElementById('speed');
const generateBtn = document.getElementById('generateArray');
const startBtn = document.getElementById('startSort');
const stopBtn = document.getElementById('stopSort');
const resetBtn = document.getElementById('resetArray');
const visualizationContainer = document.getElementById('visualizationContainer');
const comparisonsDisplay = document.getElementById('comparisons');
const swapsDisplay = document.getElementById('swaps');
const timeComplexityDisplay = document.getElementById('timeComplexity');
const statusDisplay = document.getElementById('status');
const arraySizeValue = document.getElementById('arraySizeValue');
const speedValue = document.getElementById('speedValue');

const timeComplexities = {
    bubble: 'O(n²)',
    selection: 'O(n²)',
    insertion: 'O(n²)',
    merge: 'O(n log n)',
    quick: 'O(n log n)'
};

function clamp(val, min, max) { return Math.min(Math.max(val, min), max); }

window.onload = () => {
    arraySizeValue.textContent = arraySizeInput.value;
    speedValue.textContent = speedInput.value;
    generateArray();
    timeComplexityDisplay.textContent = timeComplexities[algorithmSelect.value];
};

arraySizeInput.addEventListener('input', e => {
    let val = clamp(parseInt(e.target.value), 20, 150);
    arraySizeInput.value = val;
    arraySizeValue.textContent = val;
    if (!isSorting) generateArray();
});

speedInput.addEventListener('input', e => {
    let val = clamp(parseInt(e.target.value), 20, 100);
    speedInput.value = val;
    speedValue.textContent = val;
    delay = val;
});
algorithmSelect.addEventListener('change', () => {
    timeComplexityDisplay.textContent = timeComplexities[algorithmSelect.value];
});
generateBtn.addEventListener('click', () => { if (!isSorting) generateArray(); });
startBtn.addEventListener('click', startSorting);
stopBtn.addEventListener('click', stopSorting);
resetBtn.addEventListener('click', () => { if (!isSorting) generateArray(); });

function generateArray() {
    let size = clamp(parseInt(arraySizeInput.value), 20, 150);
    array = Array.from({ length: size }, () => Math.floor(Math.random() * 380) + 20);
    comparisons = swaps = 0;
    updateStats();
    renderArray();
    statusDisplay.textContent = 'Ready';
    statusDisplay.style.color = '#32be8f';
}

function renderArray(colorArray = []) {
    visualizationContainer.innerHTML = '';
    const containerWidth = visualizationContainer.offsetWidth || 800;
    const barWidth = Math.max(3, (containerWidth / array.length) - 2);
    const maxHeight = 270;
    const maxValue = Math.max(...array);

    array.forEach((value, idx) => {
        const bar = document.createElement('div');
        bar.classList.add('bar', 'unsorted');
        bar.style.width = `${barWidth}px`;
        bar.style.height = `${(value / maxValue) * maxHeight}px`;
        if (colorArray[idx]) bar.classList.add(colorArray[idx]);
        visualizationContainer.appendChild(bar);
    });
}

function updateStats() {
    comparisonsDisplay.textContent = comparisons;
    swapsDisplay.textContent = swaps;
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function disableControls() {
    algorithmSelect.disabled = arraySizeInput.disabled = generateBtn.disabled = startBtn.disabled = resetBtn.disabled = stopBtn.disabled = true;
    stopBtn.disabled = false;
    isSorting = true;
}
function enableControls() {
    algorithmSelect.disabled = arraySizeInput.disabled = generateBtn.disabled = startBtn.disabled = resetBtn.disabled = false;
    stopBtn.disabled = true;
    isSorting = false;
}
async function startSorting() {
    if (isSorting) return;
    stopRequested = false;
    comparisons = swaps = 0;
    updateStats();
    disableControls();
    statusDisplay.textContent = 'Sorting...';
    statusDisplay.style.color = '#ffd93d';
    try {
        switch (algorithmSelect.value) {
            case 'bubble':
                await bubbleSort();
                break;
            case 'selection':
                await selectionSort();
                break;
            case 'insertion':
                await insertionSort();
                break;
            case 'merge':
                await mergeSort(0, array.length - 1);
                break;
            case 'quick':
                await quickSort(0, array.length - 1);
                break;
        }
        if (!stopRequested) {
            await markAllSorted();
            statusDisplay.textContent = 'Completed!';
            statusDisplay.style.color = '#32be8f';
        } else {
            statusDisplay.textContent = 'Stopped';
            statusDisplay.style.color = '#d44463';
        }
    } catch (error) {
        statusDisplay.textContent = 'Error';
        statusDisplay.style.color = '#d44463';
    }
    enableControls();
}
function stopSorting() {
    stopRequested = true;
    statusDisplay.textContent = 'Stopping...';
    statusDisplay.style.color = '#ffd93d';
}
async function markAllSorted() {
    const colors = new Array(array.length).fill('sorted');
    renderArray(colors);
}
function compare(a, b) {
    return a > b;
}
// --- Sorting algorithms ---
async function bubbleSort() {
    for (let i = 0; i < array.length - 1 && !stopRequested; i++) {
        for (let j = 0; j < array.length - 1 - i && !stopRequested; j++) {
            comparisons++;
            updateStats();
            let colors = new Array(array.length).fill('');
            colors[j] = 'comparing';
            colors[j + 1] = 'comparing';
            renderArray(colors);
            await sleep(delay);

            if (compare(array[j], array[j + 1])) {
                swaps++;
                updateStats();
                colors[j] = 'swapping';
                colors[j + 1] = 'swapping';
                renderArray(colors);
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                await sleep(delay);
            }
        }
    }
}
async function selectionSort() {
    for (let i = 0; i < array.length - 1 && !stopRequested; i++) {
        let minPos = i;
        for (let j = i + 1; j < array.length && !stopRequested; j++) {
            comparisons++;
            updateStats();
            let colors = new Array(array.length).fill('');
            colors[minPos] = 'pivot';
            colors[j] = 'comparing';
            renderArray(colors);
            await sleep(delay);
            if (compare(array[minPos], array[j])) {
                minPos = j;
            }
        }
        if (minPos !== i) {
            swaps++;
            updateStats();
            let colors = new Array(array.length).fill('');
            colors[i] = 'swapping';
            colors[minPos] = 'swapping';
            renderArray(colors);
            [array[minPos], array[i]] = [array[i], array[minPos]];
            await sleep(delay);
        }
    }
}
async function insertionSort() {
    for (let i = 1; i < array.length && !stopRequested; i++) {
        let curr = array[i];
        let prev = i - 1;
        let colors = new Array(array.length).fill('');
        colors[i] = 'comparing';
        renderArray(colors);
        await sleep(delay);
        while (prev >= 0 && compare(array[prev], curr) && !stopRequested) {
            comparisons++; swaps++; updateStats();
            colors = new Array(array.length).fill('');
            colors[prev] = 'swapping';
            colors[prev + 1] = 'swapping';
            renderArray(colors);
            array[prev + 1] = array[prev];
            prev--;
            await sleep(delay);
        }
        array[prev + 1] = curr;
        renderArray();
    }
}
async function mergeSort(si, ei) {
    if (si >= ei || stopRequested) return;
    let mid = si + Math.floor((ei - si) / 2);
    await mergeSort(si, mid);
    await mergeSort(mid + 1, ei);
    await merge(si, mid, ei);
}
async function merge(si, mid, ei) {
    if (stopRequested) return;
    let temp = [];
    let i = si, j = mid + 1;
    while (i <= mid && j <= ei && !stopRequested) {
        comparisons++; updateStats();
        let colors = new Array(array.length).fill('');
        colors[i] = 'comparing'; colors[j] = 'comparing';
        renderArray(colors);
        await sleep(delay);
        if (array[i] <= array[j]) {
            temp.push(array[i++]);
        } else {
            temp.push(array[j++]);
        }
    }
    while (i <= mid && !stopRequested) temp.push(array[i++]);
    while (j <= ei && !stopRequested) temp.push(array[j++]);
    for (let k = 0; k < temp.length && !stopRequested; k++) {
        swaps++; updateStats();
        let colors = new Array(array.length).fill('');
        colors[si + k] = 'swapping';
        array[si + k] = temp[k];
        renderArray(colors);
        await sleep(delay);
    }
}
async function quickSort(si, ei) {
    if (si >= ei || stopRequested) return;
    let pivot = await partition(si, ei);
    await quickSort(si, pivot - 1);
    await quickSort(pivot + 1, ei);
}
async function partition(si, ei) {
    let pivotValue = array[ei];
    let i = si - 1;
    let colors = new Array(array.length).fill('');
    colors[ei] = 'pivot';
    renderArray(colors);
    await sleep(delay);
    for (let j = si; j < ei && !stopRequested; j++) {
        comparisons++; updateStats();
        let colors = new Array(array.length).fill('');
        colors[ei] = 'pivot'; colors[j] = 'comparing';
        renderArray(colors);
        await sleep(delay);
        if (array[j] <= pivotValue) {
            i++; swaps++; updateStats();
            colors[i] = 'swapping'; colors[j] = 'swapping';
            renderArray(colors);
            [array[i], array[j]] = [array[j], array[i]];
            await sleep(delay);
        }
    }
    i++; swaps++; updateStats();
    colors = new Array(array.length).fill('');
    colors[i] = 'swapping'; colors[ei] = 'swapping';
    renderArray(colors);
    [array[ei], array[i]] = [array[i], array[ei]];
    await sleep(delay);
    return i;
}