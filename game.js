/**
 * PUZZL.PRO - HTML5 Puzzle Game
 * 
 * Технические требования:
 * - Vanilla JavaScript (ES6)
 * - Canvas API
 * - Touch и Mouse события
 * - Адаптивный дизайн
 * - Без сторонних библиотек
 */

class PuzzleGame {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.image = null;
        this.pieces = [];
        this.gridSize = 3; // По умолчанию 3×3
        this.pieceSize = 0;
        this.imageLoaded = false;
        this.selectedPiece = null;
        this.dragOffset = { x: 0, y: 0 };
        this.isDragging = false;
        this.activePointerId = null;
        
        // Pointer Events (основной путь)
        this.pointerDownHandler = this.handlePointerDown.bind(this);
        this.pointerMoveHandler = this.handlePointerMove.bind(this);
        this.pointerUpHandler = this.handlePointerUp.bind(this);
        this.pointerCancelHandler = this.handlePointerCancel.bind(this);
        
        // Fallback для старых браузеров
        this.touchStartHandler = this.handleTouchStart.bind(this);
        this.touchMoveHandler = this.handleTouchMove.bind(this);
        this.touchEndHandler = this.handleTouchEnd.bind(this);
        this.mouseDownHandler = this.handleMouseDown.bind(this);
        this.mouseMoveHandler = this.handleMouseMove.bind(this);
        this.mouseUpHandler = this.handleMouseUp.bind(this);
        
        this.init();
    }
    
    /**
     * Инициализация игры
     */
    init() {
        // Загрузка сохранённой сложности
        const savedDifficulty = localStorage.getItem('puzzleDifficulty');
        if (savedDifficulty) {
            this.gridSize = parseInt(savedDifficulty, 10);
            document.getElementById('difficultySelect').value = savedDifficulty;
        }
        
        // Настройка Canvas
        this.setupCanvas();
        
        // Загрузка изображения
        this.loadImage();
        
        // Обработчики событий
        this.setupEventListeners();
        
        // Обработка изменения размера окна (с debounce)
        let resizeTimeout;
        const handleResize = () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.setupCanvas();
                if (this.imageLoaded) {
                    this.createPuzzle();
                }
            }, 150);
        };
        
        window.addEventListener('resize', handleResize);
        window.addEventListener('orientationchange', () => {
            // Двойная задержка для orientationchange (браузеры обрабатывают медленнее)
            setTimeout(() => {
                this.setupCanvas();
                if (this.imageLoaded) {
                    this.createPuzzle();
                }
            }, 300);
        });
        
        // Обработка изменения видимости (для корректного расчета при возврате)
        document.addEventListener('visibilitychange', () => {
            if (!document.hidden) {
                setTimeout(() => {
                    this.setupCanvas();
                    if (this.imageLoaded) {
                        this.createPuzzle();
                    }
                }, 100);
            }
        });
    }
    
    /**
     * Настройка Canvas с учётом devicePixelRatio, header и footer
     * Полностью адаптивный расчет для всех устройств
     */
    setupCanvas() {
        const dpr = window.devicePixelRatio || 1;
        
        // Получаем реальные размеры viewport
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        
        // Получаем высоты элементов динамически
        const header = document.querySelector('.page-header');
        const gameControls = document.querySelector('.game-controls-bar');
        const footer = document.querySelector('.page-footer');
        
        // Вычисляем реальные высоты с учетом безопасных зон
        let headerHeight = 0;
        let controlsHeight = 0;
        let footerHeight = 0;
        
        if (header) {
            const headerRect = header.getBoundingClientRect();
            headerHeight = headerRect.height;
        }
        
        if (gameControls) {
            const controlsRect = gameControls.getBoundingClientRect();
            controlsHeight = controlsRect.height;
            // Учитываем позицию controls относительно header
            const controlsTop = controlsRect.top;
            if (controlsTop > headerHeight) {
                // Controls находятся под header
            }
        }
        
        if (footer) {
            const footerRect = footer.getBoundingClientRect();
            footerHeight = footerRect.height;
        }
        
        // Вычисляем доступную высоту для canvas
        const totalFixedHeight = headerHeight + controlsHeight + footerHeight;
        const availableHeight = Math.max(viewportHeight - totalFixedHeight, 200); // Минимум 200px
        
        // Устанавливаем размер canvas в пикселях (с учетом DPR)
        this.canvas.width = viewportWidth * dpr;
        this.canvas.height = availableHeight * dpr;
        
        // Масштабируем контекст
        this.ctx.scale(dpr, dpr);
        
        // Устанавливаем размер в CSS (логические пиксели)
        this.canvas.style.width = viewportWidth + 'px';
        this.canvas.style.height = availableHeight + 'px';
        
        // Устанавливаем позицию canvas
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = (headerHeight + controlsHeight) + 'px';
        this.canvas.style.left = '0';
        this.canvas.style.margin = '0';
    }
    
    /**
     * Загрузка изображения пазла
     */
    loadImage() {
        this.image = new Image();
        this.image.onload = () => {
            this.imageLoaded = true;
            this.createPuzzle();
        };
        this.image.onerror = () => {
            console.error('Ошибка загрузки изображения. Убедитесь, что файл assets/images/puzzle.jpg существует.');
            // Создаём placeholder если изображение не загрузилось
            this.createPlaceholder();
        };
        this.image.src = 'assets/images/puzzle.jpg';
    }
    
    /**
     * Создание placeholder если изображение не загрузилось
     */
    createPlaceholder() {
        const width = this.canvas.width / (window.devicePixelRatio || 1);
        const height = this.canvas.height / (window.devicePixelRatio || 1);
        
        this.ctx.fillStyle = '#e0e0e0';
        this.ctx.fillRect(0, 0, width, height);
        
        this.ctx.fillStyle = '#999';
        this.ctx.font = '24px sans-serif';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('Загрузите изображение в assets/images/puzzle.jpg', width / 2, height / 2);
    }
    
    /**
     * Создание пазла из изображения
     */
    createPuzzle() {
        if (!this.imageLoaded) return;
        
        // Получаем реальные размеры canvas в логических пикселях
        const canvasWidth = this.canvas.width / (window.devicePixelRatio || 1);
        const canvasHeight = this.canvas.height / (window.devicePixelRatio || 1);
        
        // Защита от нулевых размеров
        if (canvasWidth <= 0 || canvasHeight <= 0) {
            console.warn('Canvas has invalid dimensions, retrying...');
            setTimeout(() => {
                this.setupCanvas();
                this.createPuzzle();
            }, 100);
            return;
        }
        
        // Вычисляем размер одной части пазла
        const availableWidth = canvasWidth;
        const availableHeight = canvasHeight;
        const sizeByWidth = availableWidth / this.gridSize;
        const sizeByHeight = availableHeight / this.gridSize;
        this.pieceSize = Math.min(sizeByWidth, sizeByHeight);
        
        // Масштабируем изображение под размер пазла
        const imageAspect = this.image.width / this.image.height;
        const canvasAspect = canvasWidth / canvasHeight;
        
        let drawWidth, drawHeight, offsetX, offsetY;
        
        if (imageAspect > canvasAspect) {
            drawHeight = this.pieceSize * this.gridSize;
            drawWidth = drawHeight * imageAspect;
            offsetX = (canvasWidth - drawWidth) / 2;
            offsetY = 0;
        } else {
            drawWidth = this.pieceSize * this.gridSize;
            drawHeight = drawWidth / imageAspect;
            offsetX = 0;
            offsetY = (canvasHeight - drawHeight) / 2;
        }
        
        // Создаём части пазла
        this.pieces = [];
        const sourcePieceWidth = this.image.width / this.gridSize;
        const sourcePieceHeight = this.image.height / this.gridSize;
        
        for (let row = 0; row < this.gridSize; row++) {
            for (let col = 0; col < this.gridSize; col++) {
                // Правильная позиция (целевая)
                const correctX = offsetX + col * this.pieceSize;
                const correctY = offsetY + row * this.pieceSize;
                
                // Создаём canvas для части пазла
                const pieceCanvas = document.createElement('canvas');
                pieceCanvas.width = this.pieceSize;
                pieceCanvas.height = this.pieceSize;
                const pieceCtx = pieceCanvas.getContext('2d');
                
                // Рисуем часть изображения на canvas части
                pieceCtx.drawImage(
                    this.image,
                    col * sourcePieceWidth,
                    row * sourcePieceHeight,
                    sourcePieceWidth,
                    sourcePieceHeight,
                    0,
                    0,
                    this.pieceSize,
                    this.pieceSize
                );
                
                // Генерируем случайную позицию в пределах canvas
                // Оставляем отступы по краям, чтобы пазлы не выходили за границы
                const margin = this.pieceSize * 0.1; // 10% отступа от краев
                const minX = margin;
                const maxX = canvasWidth - this.pieceSize - margin;
                const minY = margin;
                const maxY = canvasHeight - this.pieceSize - margin;
                
                // Генерируем позицию в допустимых пределах
                const randomX = Math.max(minX, Math.min(maxX, minX + Math.random() * (maxX - minX)));
                const randomY = Math.max(minY, Math.min(maxY, minY + Math.random() * (maxY - minY)));
                
                // Сохраняем данные части
                this.pieces.push({
                    canvas: pieceCanvas,
                    correctRow: row,
                    correctCol: col,
                    currentX: randomX,
                    currentY: randomY,
                    isPlaced: false
                });
            }
        }
        
        // Перемешиваем части
        this.shufflePieces();
        
        // Рисуем пазл
        this.draw();
    }
    
    /**
     * Перемешивание частей пазла
     * Гарантирует, что все пазлы остаются в пределах canvas
     */
    shufflePieces() {
        const canvasWidth = this.canvas.width / (window.devicePixelRatio || 1);
        const canvasHeight = this.canvas.height / (window.devicePixelRatio || 1);
        const margin = this.pieceSize * 0.1;
        const minX = margin;
        const maxX = canvasWidth - this.pieceSize - margin;
        const minY = margin;
        const maxY = canvasHeight - this.pieceSize - margin;
        
        // Перемешиваем позиции
        for (let i = this.pieces.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.pieces[i].currentX, this.pieces[j].currentX] = [this.pieces[j].currentX, this.pieces[i].currentX];
            [this.pieces[i].currentY, this.pieces[j].currentY] = [this.pieces[j].currentY, this.pieces[i].currentY];
        }
        
        // Гарантируем, что все позиции в пределах canvas
        this.pieces.forEach(piece => {
            piece.currentX = Math.max(minX, Math.min(maxX, piece.currentX));
            piece.currentY = Math.max(minY, Math.min(maxY, piece.currentY));
        });
    }
    
    /**
     * Ограничение позиции пазла в пределах canvas
     */
    constrainPiecePosition(piece) {
        const canvasWidth = this.canvas.width / (window.devicePixelRatio || 1);
        const canvasHeight = this.canvas.height / (window.devicePixelRatio || 1);
        
        // Ограничиваем позицию, чтобы пазл не выходил за границы
        const minX = 0;
        const maxX = canvasWidth - this.pieceSize;
        const minY = 0;
        const maxY = canvasHeight - this.pieceSize;
        
        piece.currentX = Math.max(minX, Math.min(maxX, piece.currentX));
        piece.currentY = Math.max(minY, Math.min(maxY, piece.currentY));
    }
    
    /**
     * Отрисовка всех частей пазла
     */
    draw() {
        const canvasWidth = this.canvas.width / (window.devicePixelRatio || 1);
        const canvasHeight = this.canvas.height / (window.devicePixelRatio || 1);
        
        // Очищаем canvas
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        
        // Рисуем сетку (опционально, для отладки)
        // this.drawGrid();
        
        // Рисуем все части
        this.pieces.forEach((piece, index) => {
            if (piece !== this.selectedPiece) {
                this.drawPiece(piece);
            }
        });
        
        // Рисуем выбранную часть поверх остальных
        if (this.selectedPiece) {
            this.drawPiece(this.selectedPiece);
        }
    }
    
    /**
     * Отрисовка одной части пазла
     */
    drawPiece(piece) {
        this.ctx.drawImage(
            piece.canvas,
            piece.currentX,
            piece.currentY,
            this.pieceSize,
            this.pieceSize
        );
        
        // Рисуем границу части (опционально)
        if (!piece.isPlaced) {
            this.ctx.strokeStyle = '#ddd';
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(
                piece.currentX,
                piece.currentY,
                this.pieceSize,
                this.pieceSize
            );
        }
    }
    
    /**
     * Получение координат события (Pointer Events, touch или mouse)
     */
    getEventCoordinates(e) {
        const rect = this.canvas.getBoundingClientRect();
        // Pointer Events (приоритет)
        if (e.pointerId !== undefined) {
            return {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            };
        }
        // Touch события
        if (e.touches && e.touches.length > 0) {
            return {
                x: e.touches[0].clientX - rect.left,
                y: e.touches[0].clientY - rect.top
            };
        }
        // Mouse события
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    }
    
    /**
     * Поиск части под координатами
     */
    getPieceAt(x, y) {
        for (let i = this.pieces.length - 1; i >= 0; i--) {
            const piece = this.pieces[i];
            if (piece.isPlaced) continue;
            
            if (x >= piece.currentX && x <= piece.currentX + this.pieceSize &&
                y >= piece.currentY && y <= piece.currentY + this.pieceSize) {
                return piece;
            }
        }
        return null;
    }
    
    /**
     * Проверка, находится ли часть в правильной позиции
     */
    checkPiecePosition(piece) {
        const canvasWidth = this.canvas.width / (window.devicePixelRatio || 1);
        const canvasHeight = this.canvas.height / (window.devicePixelRatio || 1);
        
        // Вычисляем правильную позицию
        const imageAspect = this.image.width / this.image.height;
        const canvasAspect = canvasWidth / canvasHeight;
        
        let drawWidth, drawHeight, offsetX, offsetY;
        
        if (imageAspect > canvasAspect) {
            drawHeight = this.pieceSize * this.gridSize;
            drawWidth = drawHeight * imageAspect;
            offsetX = (canvasWidth - drawWidth) / 2;
            offsetY = 0;
        } else {
            drawWidth = this.pieceSize * this.gridSize;
            drawHeight = drawWidth / imageAspect;
            offsetX = 0;
            offsetY = (canvasHeight - drawHeight) / 2;
        }
        
        const correctX = offsetX + piece.correctCol * this.pieceSize;
        const correctY = offsetY + piece.correctRow * this.pieceSize;
        
        // Улучшенный snap-to-grid с учётом devicePixelRatio
        const dpr = window.devicePixelRatio || 1;
        // Базовый порог 20-25px, масштабируется с DPR
        const baseThreshold = 22;
        const threshold = (baseThreshold * dpr) / Math.max(1, dpr - 0.5);
        // Ограничиваем порог 18-28px от размера части
        const minThreshold = Math.min(18, this.pieceSize * 0.15);
        const maxThreshold = Math.min(28, this.pieceSize * 0.25);
        const finalThreshold = Math.max(minThreshold, Math.min(maxThreshold, threshold));
        
        const distanceX = Math.abs(piece.currentX - correctX);
        const distanceY = Math.abs(piece.currentY - correctY);
        
        if (distanceX < finalThreshold && distanceY < finalThreshold) {
            // Плавная анимация snap
            piece.currentX = correctX;
            piece.currentY = correctY;
            piece.isPlaced = true;
            return true;
        }
        
        return false;
    }
    
    /**
     * Проверка победы
     */
    checkWin() {
        const allPlaced = this.pieces.every(piece => piece.isPlaced);
        if (allPlaced) {
            this.showWinOverlay();
            return true;
        }
        return false;
    }
    
    /**
     * Показать overlay победы
     */
    showWinOverlay() {
        const overlay = document.getElementById('winOverlay');
        overlay.classList.remove('hidden');
    }
    
    /**
     * Скрыть overlay победы
     */
    hideWinOverlay() {
        const overlay = document.getElementById('winOverlay');
        overlay.classList.add('hidden');
    }
    
    /**
     * Обработчик Pointer Events (основной путь)
     */
    handlePointerDown(e) {
        e.preventDefault();
        // Игнорируем вторичные указатели (мультитач)
        if (this.activePointerId !== null) return;
        
        this.activePointerId = e.pointerId;
        this.canvas.setPointerCapture(e.pointerId);
        
        const coords = this.getEventCoordinates(e);
        const piece = this.getPieceAt(coords.x, coords.y);
        
        if (piece) {
            this.selectedPiece = piece;
            this.dragOffset.x = coords.x - piece.currentX;
            this.dragOffset.y = coords.y - piece.currentY;
            this.isDragging = true;
        }
    }
    
    handlePointerMove(e) {
        e.preventDefault();
        if (!this.isDragging || !this.selectedPiece || e.pointerId !== this.activePointerId) return;
        
        const coords = this.getEventCoordinates(e);
        this.selectedPiece.currentX = coords.x - this.dragOffset.x;
        this.selectedPiece.currentY = coords.y - this.dragOffset.y;
        
        // Ограничиваем позицию в пределах canvas
        this.constrainPiecePosition(this.selectedPiece);
        
        this.draw();
    }
    
    handlePointerUp(e) {
        e.preventDefault();
        if (e.pointerId !== this.activePointerId) return;
        
        if (this.isDragging && this.selectedPiece) {
            // Проверяем snap-to-grid
            this.checkPiecePosition(this.selectedPiece);
            this.selectedPiece = null;
            this.isDragging = false;
            this.draw();
            this.checkWin();
        }
        
        this.canvas.releasePointerCapture(e.pointerId);
        this.activePointerId = null;
    }
    
    handlePointerCancel(e) {
        e.preventDefault();
        if (this.isDragging && this.selectedPiece) {
            this.selectedPiece = null;
            this.isDragging = false;
            this.draw();
        }
        this.canvas.releasePointerCapture(e.pointerId);
        this.activePointerId = null;
    }
    
    /**
     * Обработчик начала touch (fallback)
     */
    handleTouchStart(e) {
        e.preventDefault();
        const coords = this.getEventCoordinates(e);
        const piece = this.getPieceAt(coords.x, coords.y);
        
        if (piece) {
            this.selectedPiece = piece;
            this.dragOffset.x = coords.x - piece.currentX;
            this.dragOffset.y = coords.y - piece.currentY;
            this.isDragging = true;
        }
    }
    
    /**
     * Обработчик движения touch
     */
    handleTouchMove(e) {
        e.preventDefault();
        if (!this.isDragging || !this.selectedPiece) return;
        
        const coords = this.getEventCoordinates(e);
        this.selectedPiece.currentX = coords.x - this.dragOffset.x;
        this.selectedPiece.currentY = coords.y - this.dragOffset.y;
        
        // Ограничиваем позицию в пределах canvas
        this.constrainPiecePosition(this.selectedPiece);
        
        this.draw();
    }
    
    /**
     * Обработчик окончания touch
     */
    handleTouchEnd(e) {
        e.preventDefault();
        if (!this.isDragging || !this.selectedPiece) return;
        
        // Проверяем snap-to-grid
        this.checkPiecePosition(this.selectedPiece);
        
        this.selectedPiece = null;
        this.isDragging = false;
        
        this.draw();
        this.checkWin();
    }
    
    /**
     * Обработчик нажатия мыши
     */
    handleMouseDown(e) {
        const coords = this.getEventCoordinates(e);
        const piece = this.getPieceAt(coords.x, coords.y);
        
        if (piece) {
            this.selectedPiece = piece;
            this.dragOffset.x = coords.x - piece.currentX;
            this.dragOffset.y = coords.y - piece.currentY;
            this.isDragging = true;
        }
    }
    
    /**
     * Обработчик движения мыши
     */
    handleMouseMove(e) {
        if (!this.isDragging || !this.selectedPiece) return;
        
        const coords = this.getEventCoordinates(e);
        this.selectedPiece.currentX = coords.x - this.dragOffset.x;
        this.selectedPiece.currentY = coords.y - this.dragOffset.y;
        
        // Ограничиваем позицию в пределах canvas
        this.constrainPiecePosition(this.selectedPiece);
        
        this.draw();
    }
    
    /**
     * Обработчик отпускания мыши
     */
    handleMouseUp(e) {
        if (!this.isDragging || !this.selectedPiece) return;
        
        // Проверяем snap-to-grid
        this.checkPiecePosition(this.selectedPiece);
        
        this.selectedPiece = null;
        this.isDragging = false;
        
        this.draw();
        this.checkWin();
    }
    
    /**
     * Настройка обработчиков событий
     */
    setupEventListeners() {
        // Pointer Events (основной путь - единый ввод)
        if (window.PointerEvent) {
            this.canvas.addEventListener('pointerdown', this.pointerDownHandler, { passive: false });
            this.canvas.addEventListener('pointermove', this.pointerMoveHandler, { passive: false });
            this.canvas.addEventListener('pointerup', this.pointerUpHandler, { passive: false });
            this.canvas.addEventListener('pointercancel', this.pointerCancelHandler, { passive: false });
        } else {
            // Fallback для старых браузеров
            // Touch события
            this.canvas.addEventListener('touchstart', this.touchStartHandler, { passive: false });
            this.canvas.addEventListener('touchmove', this.touchMoveHandler, { passive: false });
            this.canvas.addEventListener('touchend', this.touchEndHandler, { passive: false });
            this.canvas.addEventListener('touchcancel', this.touchEndHandler, { passive: false });
            
            // Mouse события
            this.canvas.addEventListener('mousedown', this.mouseDownHandler);
            this.canvas.addEventListener('mousemove', this.mouseMoveHandler);
            this.canvas.addEventListener('mouseup', this.mouseUpHandler);
            this.canvas.addEventListener('mouseleave', this.mouseUpHandler);
        }
        
        // Кнопка Restart
        document.getElementById('restartBtn').addEventListener('click', () => {
            this.restart();
        });
        
        document.getElementById('restartWinBtn').addEventListener('click', () => {
            this.hideWinOverlay();
            this.restart();
        });
        
        // Выбор сложности
        document.getElementById('difficultySelect').addEventListener('change', (e) => {
            this.gridSize = parseInt(e.target.value, 10);
            localStorage.setItem('puzzleDifficulty', this.gridSize);
            this.restart();
        });
    }
    
    /**
     * Перезапуск игры
     */
    restart() {
        this.selectedPiece = null;
        this.isDragging = false;
        this.activePointerId = null;
        this.hideWinOverlay();
        
        if (this.imageLoaded) {
            this.createPuzzle();
        }
    }
}

// Инициализация игры при загрузке страницы
window.addEventListener('DOMContentLoaded', () => {
    new PuzzleGame();
});

