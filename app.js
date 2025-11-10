// State Management
let currentConversionType = 'html-pdf';
let selectedOutputFormat = 'png';
let files = [];

// DOM Elements
const dropZone = document.getElementById('dropZone');
const fileInput = document.getElementById('fileInput');
const selectBtn = document.getElementById('selectBtn');
const filesList = document.getElementById('filesList');
const filesSection = document.getElementById('filesSection');
const conversionBtns = document.querySelectorAll('.conversion-btn');
const dropHint = document.getElementById('dropHint');
const imageOptions = document.getElementById('imageOptions');
const formatBtns = document.querySelectorAll('.format-btn');

// File Type Hints
const fileTypeHints = {
    'html-pdf': 'Fichiers acceptés: .html',
    'md-html': 'Fichiers acceptés: .md, .markdown',
    'md-pdf': 'Fichiers acceptés: .md, .markdown',
    'image': 'Fichiers acceptés: .jpg, .jpeg, .png, .webp'
};

// Accepted File Extensions
const acceptedExtensions = {
    'html-pdf': ['.html', '.htm'],
    'md-html': ['.md', '.markdown'],
    'md-pdf': ['.md', '.markdown'],
    'image': ['.jpg', '.jpeg', '.png', '.webp']
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initEventListeners();
});

function initEventListeners() {
    // Conversion Type Buttons
    conversionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            conversionBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentConversionType = btn.dataset.type;
            dropHint.textContent = fileTypeHints[currentConversionType];
            
            // Show/hide image options
            if (currentConversionType === 'image') {
                imageOptions.style.display = 'block';
            } else {
                imageOptions.style.display = 'none';
            }
        });
    });

    // Format Buttons
    formatBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            formatBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedOutputFormat = btn.dataset.format;
        });
    });

    // File Select Button
    selectBtn.addEventListener('click', () => {
        fileInput.click();
    });

    // File Input Change
    fileInput.addEventListener('change', (e) => {
        handleFiles(e.target.files);
    });

    // Drop Zone Events
    dropZone.addEventListener('click', () => {
        fileInput.click();
    });

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('drag-over');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('drag-over');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
        handleFiles(e.dataTransfer.files);
    });
}

function handleFiles(fileList) {
    const validFiles = Array.from(fileList).filter(file => {
        const ext = '.' + file.name.split('.').pop().toLowerCase();
        return acceptedExtensions[currentConversionType].includes(ext);
    });

    if (validFiles.length === 0) {
        alert('Aucun fichier valide sélectionné. Veuillez choisir le bon type de fichier.');
        return;
    }

    validFiles.forEach(file => {
        const fileId = Date.now() + Math.random();
        const fileObj = {
            id: fileId,
            file: file,
            name: file.name,
            size: formatFileSize(file.size),
            type: currentConversionType,
            outputFormat: selectedOutputFormat,
            status: 'processing',
            progress: 0
        };
        
        files.push(fileObj);
        renderFileItem(fileObj);
        processFile(fileObj);
    });

    filesSection.style.display = 'block';
}

function renderFileItem(fileObj) {
    const fileItem = document.createElement('div');
    fileItem.className = 'file-item';
    fileItem.id = `file-${fileObj.id}`;

    if (fileObj.status === 'processing') {
        fileItem.innerHTML = `
            <svg class="file-icon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
            </svg>
            <div class="file-info">
                <div class="file-name">${fileObj.name}</div>
            </div>
            <div class="progress-container">
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${fileObj.progress}%"></div>
                </div>
                <div class="progress-text">${fileObj.progress}%</div>
            </div>
        `;
    } else if (fileObj.status === 'completed') {
        fileItem.innerHTML = `
            <svg class="status-icon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            <div class="file-info">
                <div class="file-name">${fileObj.outputName}</div>
                <div class="file-size">${fileObj.size}</div>
            </div>
            <div class="file-actions">
                <button class="btn-download" onclick="downloadFile('${fileObj.id}')">Télécharger</button>
                <button class="btn-delete" onclick="deleteFile('${fileObj.id}')">Supprimer</button>
            </div>
        `;
    }

    filesList.appendChild(fileItem);
}

function updateFileItem(fileObj) {
    const fileItem = document.getElementById(`file-${fileObj.id}`);
    if (fileItem) {
        fileItem.remove();
    }
    renderFileItem(fileObj);
}

async function processFile(fileObj) {
    try {
        // Simulate progress
        for (let i = 0; i <= 100; i += 20) {
            fileObj.progress = i;
            updateProgress(fileObj.id, i);
            await new Promise(resolve => setTimeout(resolve, 100));
        }

        let result;
        switch (fileObj.type) {
            case 'html-pdf':
                result = await convertHtmlToPdf(fileObj.file);
                break;
            case 'md-html':
                result = await convertMdToHtml(fileObj.file);
                break;
            case 'md-pdf':
                result = await convertMdToPdf(fileObj.file);
                break;
            case 'image':
                result = await convertImage(fileObj.file, fileObj.outputFormat);
                break;
        }

        fileObj.status = 'completed';
        fileObj.blob = result.blob;
        fileObj.outputName = result.name;
        updateFileItem(fileObj);

    } catch (error) {
        console.error('Error processing file:', error);
        alert(`Erreur lors de la conversion de ${fileObj.name}`);
        deleteFile(fileObj.id);
    }
}

function updateProgress(fileId, progress) {
    const progressFill = document.querySelector(`#file-${fileId} .progress-fill`);
    const progressText = document.querySelector(`#file-${fileId} .progress-text`);
    if (progressFill) progressFill.style.width = `${progress}%`;
    if (progressText) progressText.textContent = `${progress}%`;
}

// Conversion Functions

async function convertHtmlToPdf(file) {
    const text = await file.text();
    const element = document.createElement('div');
    element.innerHTML = text;
    
    const opt = {
        margin: 10,
        filename: file.name.replace(/\.[^/.]+$/, '.pdf'),
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    const pdfBlob = await html2pdf().from(element).set(opt).outputPdf('blob');
    
    return {
        blob: pdfBlob,
        name: file.name.replace(/\.[^/.]+$/, '.pdf')
    };
}

async function convertMdToHtml(file) {
    const text = await file.text();
    const html = marked.parse(text);
    
    const fullHtml = `<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${file.name}</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            line-height: 1.6;
            max-width: 800px;
            margin: 40px auto;
            padding: 0 20px;
            color: #333;
        }
        h1, h2, h3, h4, h5, h6 {
            margin-top: 24px;
            margin-bottom: 16px;
            font-weight: 600;
        }
        code {
            background: #f4f4f4;
            padding: 2px 6px;
            border-radius: 4px;
        }
        pre {
            background: #f4f4f4;
            padding: 16px;
            border-radius: 8px;
            overflow-x: auto;
        }
        blockquote {
            border-left: 4px solid #0066FF;
            margin: 0;
            padding-left: 16px;
            color: #666;
        }
        a {
            color: #0066FF;
            text-decoration: none;
        }
        a:hover {
            text-decoration: underline;
        }
        img {
            max-width: 100%;
            height: auto;
        }
    </style>
</head>
<body>
    ${html}
</body>
</html>`;

    const blob = new Blob([fullHtml], { type: 'text/html' });
    
    return {
        blob: blob,
        name: file.name.replace(/\.[^/.]+$/, '.html')
    };
}

async function convertMdToPdf(file) {
    const text = await file.text();
    const html = marked.parse(text);
    
    const element = document.createElement('div');
    element.innerHTML = html;
    element.style.padding = '20px';
    element.style.fontFamily = 'Arial, sans-serif';
    
    const opt = {
        margin: 15,
        filename: file.name.replace(/\.[^/.]+$/, '.pdf'),
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    const pdfBlob = await html2pdf().from(element).set(opt).outputPdf('blob');
    
    return {
        blob: pdfBlob,
        name: file.name.replace(/\.[^/.]+$/, '.pdf')
    };
}

async function convertImage(file, outputFormat) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            const mimeType = `image/${outputFormat}`;
            const quality = outputFormat === 'jpeg' ? 0.92 : undefined;

            canvas.toBlob((blob) => {
                if (blob) {
                    const newName = file.name.replace(/\.[^/.]+$/, `.${outputFormat}`);
                    resolve({ blob, name: newName });
                } else {
                    reject(new Error('Erreur de conversion'));
                }
            }, mimeType, quality);
        };

        img.onerror = () => reject(new Error('Erreur de chargement de l\'image'));
        img.src = URL.createObjectURL(file);
    });
}

// Download & Delete Functions

function downloadFile(fileId) {
    const fileObj = files.find(f => f.id == fileId);
    if (!fileObj || !fileObj.blob) return;

    const url = URL.createObjectURL(fileObj.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileObj.outputName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function deleteFile(fileId) {
    files = files.filter(f => f.id != fileId);
    const fileItem = document.getElementById(`file-${fileId}`);
    if (fileItem) {
        fileItem.remove();
    }

    if (files.length === 0) {
        filesSection.style.display = 'none';
    }
}

// Utility Functions

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}
