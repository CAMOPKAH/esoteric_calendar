// Main Application Logic
class EsotericProfileApp {
    constructor() {
        this.initializeApp();
        this.setupEventListeners();
    }

    initializeApp() {
        // Initialize visualization
        visualization = new VectorVisualization('vectorChart');
        
        // Set default date to today for easier testing
        const today = new Date();
        const dateInput = document.getElementById('birthDate');
        
        // Set max date to today
        dateInput.max = today.toISOString().split('T')[0];
        
        console.log('Esoteric Profile App initialized');
    }

    setupEventListeners() {
        // Calculate button event listener
        const calculateBtn = document.getElementById('calculateBtn');
        calculateBtn.addEventListener('click', () => this.calculateProfile());
        
        // Enter key support for date input
        const dateInput = document.getElementById('birthDate');
        dateInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.calculateProfile();
                
            }
        });
        
        // Auto-calculate when date is fully entered
        dateInput.addEventListener('change', () => {
            if (dateInput.value) {
                this.calculateProfile();
            }
        });
        
        // Window resize handler for responsive design
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }

    validateInput() {
        const dateInput = document.getElementById('birthDate');
        const errorDiv = document.getElementById('errorMessage');
        
        // Clear previous errors
        errorDiv.textContent = '';
        
        if (!dateInput.value) {
            throw new Error('Пожалуйста, введите дату вашего рождения');
        }
        
        const selectedDate = new Date(dateInput.value);
        const today = new Date();
        
        if (selectedDate > today) {
            throw new Error('Дата рождения не может быть в будущем');
        }
        
        if (selectedDate.getFullYear() < 1900) {
            throw new Error('Дата рождения должна быть после 1900 года');
        }
        
        return dateInput.value;
    }

    displayError(message) {
        const errorDiv = document.getElementById('errorMessage');
        errorDiv.textContent = message;
        errorDiv.style.color = '#ff6b6b';
    }

        displayResults(results) {
        // Display raw calculated values
        const rawResultsDiv = document.getElementById('rawResults');
        if (!rawResultsDiv) {
            console.error('rawResults element not found');
            return;
        }
        
        rawResultsDiv.innerHTML = '';
        
        const resultItems = [
            { label: 'Квадрат Пифагора (Жизненный Путь)', value: results.rawValues.pythagorean },
            { label: 'Магический Квадрат (Энергия)', value: results.rawValues.magicSquare },
            { label: 'Матрица/Карма', value: results.rawValues.matrixKarma },
            { label: 'Луна/Солнце (Небесное)', value: results.rawValues.moonSun },
            { label: 'Акаши/Душа', value: results.rawValues.akashiSoul }
        ];
        
        resultItems.forEach(item => {
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item';
            resultItem.innerHTML = `
                <span class="result-label">${item.label}:</span>
                <span class="result-value">${item.value}</span>
            `;
            rawResultsDiv.appendChild(resultItem);
        });
        
                        // Display interpretation
        const interpretationDiv = document.getElementById('interpretation');
        if (!interpretationDiv) {
            console.error('interpretation element not found');
            return;
        }
        
        const interpretation = calculator.generateInterpretation(results);
        
        // Ensure the interpretation div has the correct classes
        if (!interpretationDiv.classList.contains('panel-content')) {
            interpretationDiv.classList.add('panel-content', 'expanded');
        }
        
        interpretationDiv.innerHTML = interpretation; // Use innerHTML since it's now HTML formatted
        
                // Render visualization
        if (visualization && typeof visualization.renderVectors === 'function') {
            visualization.renderVectors(results);
        } else {
            console.warn('Visualization not available or renderVectors method not found');
        }
    }

    calculateProfile() {
        try {
            // Validate input
            const birthDate = this.validateInput();
            
            // Show loading state
            const calculateBtn = document.getElementById('calculateBtn');
            const originalText = calculateBtn.textContent;
            calculateBtn.textContent = 'Рассчитываем...';
            calculateBtn.disabled = true;
            
                    // Clear previous results
        const rawResultsDiv = document.getElementById('rawResults');
        const interpretationDiv = document.getElementById('interpretation');
        
        if (rawResultsDiv) {
            rawResultsDiv.innerHTML = '';
        }
        if (interpretationDiv) {
            interpretationDiv.innerHTML = '';
        }
            
                        // Hide GigaChat enhancement button (if it exists)
            const enhanceBtn = document.getElementById('enhanceBtn');
            if (enhanceBtn) {
                enhanceBtn.style.display = 'none';
            }
            
            // Perform calculations
            setTimeout(() => {
                try {
                    const results = calculator.calculateProfile(birthDate);
                    
                    // Store results globally for GigaChat integration
                    window.lastCalculationResults = results;
                    
                    // Display results
                    this.displayResults(results);
                    
                                        // Show GigaChat enhancement button (if it exists)
                    const enhanceBtn = document.getElementById('enhanceBtn');
                    if (enhanceBtn) {
                        enhanceBtn.style.display = 'inline-block';
                    }
                    
                                        // Log results for debugging
                    console.log('Calculation Results:', results);
                    
                    // Call GigaChat enhancement if function exists
                    if (typeof window.enhanceWithGigaChat === 'function') {
                        window.enhanceWithGigaChat(window.lastCalculationResults);
                    }
                    
                } catch (calcError) {
                    this.displayError(calcError.message);
                    console.error('Calculation Error:', calcError);
                } finally {
                    // Reset button state
                    calculateBtn.textContent = originalText;
                    calculateBtn.disabled = false;
                }
            }, 300); // Small delay for better UX
            
        } catch (error) {
            this.displayError(error.message);
            console.error('Input Error:', error);
            
            // Reset button if it was changed
            const calculateBtn = document.getElementById('calculateBtn');
            calculateBtn.textContent = 'Рассчитать Профиль';
            calculateBtn.disabled = false;
        }
        
    }

    handleResize() {
        // Update visualization for responsive design
        if (visualization) {
            const container = document.querySelector('.chart-container');
            if (container) {
                const rect = container.getBoundingClientRect();
                const size = Math.min(rect.width, rect.height, 500);
                visualization.updateSize(size, size);
            }
        }
    }

        // Method to demonstrate with example data
    loadExample() {
        const dateInput = document.getElementById('birthDate');
        dateInput.value = '1990-08-15'; // Example: 15.08.1990
        this.calculateProfile();
        
    }

    // Method to toggle collapsible panels
    togglePanel(panelId) {
        const panel = document.getElementById(panelId);
        const icon = document.getElementById(panelId + '-icon');
        
        if (!panel || !icon) {
            console.error('Panel or icon not found:', panelId);
            return;
        }
        
        const isExpanded = panel.classList.contains('expanded');
        
        if (isExpanded) {
            // Collapse the panel
            panel.classList.remove('expanded');
            panel.classList.add('collapsed');
            icon.classList.add('collapsed');
            icon.textContent = '▶'; // Right arrow for collapsed state
        } else {
            // Expand the panel
            panel.classList.remove('collapsed');
            panel.classList.add('expanded');
            icon.classList.remove('collapsed');
            icon.textContent = '▼'; // Down arrow for expanded state
        }
        
        // Add a subtle animation effect
        panel.style.transition = 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease';
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new EsotericProfileApp();
    
    // Global function for calculate button (also accessible from HTML)
    window.calculateProfile = () => app.calculateProfile();
    
    // Global function for loading example
    window.loadExample = () => app.loadExample();
    
    // Global function for toggling panels
    window.togglePanel = (panelId) => app.togglePanel(panelId);
    
    console.log('DOM loaded, app initialized');
});

// Global error handler
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    const errorDiv = document.getElementById('errorMessage');
    if (errorDiv) {
        errorDiv.textContent = 'Произошла неожиданная ошибка. Пожалуйста, обновите страницу и попробуйте снова.';
    }
});