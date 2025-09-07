// Visualization Module for Vectors in Circle
class VectorVisualization {
    constructor(svgElementId) {
        this.svg = document.getElementById(svgElementId);
        this.centerX = 250;
        this.centerY = 250;
        this.radius = 200;
        this.tooltip = document.getElementById('tooltip');
        
        this.initializeChart();
    }

    initializeChart() {
        // Clear existing content
        this.svg.innerHTML = '';
        
        // Create definitions for gradients and effects
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        
        // Radial gradient for center
        const centerGradient = document.createElementNS('http://www.w3.org/2000/svg', 'radialGradient');
        centerGradient.setAttribute('id', 'centerGradient');
        centerGradient.innerHTML = `
            <stop offset="0%" style="stop-color:#40E0D0;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#008080;stop-opacity:0.8" />
        `;
        defs.appendChild(centerGradient);
        
        // Glow filter
        const glowFilter = document.createElementNS('http://www.w3.org/2000/svg', 'filter');
        glowFilter.setAttribute('id', 'glow');
        glowFilter.innerHTML = `
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge> 
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
            </feMerge>
        `;
        defs.appendChild(glowFilter);
        
        this.svg.appendChild(defs);
        
        // Draw outer circle (background)
        const outerCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        outerCircle.setAttribute('cx', this.centerX);
        outerCircle.setAttribute('cy', this.centerY);
        outerCircle.setAttribute('r', this.radius);
        outerCircle.setAttribute('fill', 'none');
        outerCircle.setAttribute('stroke', '#40E0D0');
        outerCircle.setAttribute('stroke-width', '2');
        outerCircle.setAttribute('stroke-opacity', '0.3');
        outerCircle.setAttribute('stroke-dasharray', '5,5');
        this.svg.appendChild(outerCircle);
        
        // Draw center point
        this.drawCenter();
    }

    drawCenter() {
        // Center circle with glow effect
        const centerCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        centerCircle.setAttribute('cx', this.centerX);
        centerCircle.setAttribute('cy', this.centerY);
        centerCircle.setAttribute('r', '12');
        centerCircle.setAttribute('fill', 'url(#centerGradient)');
        centerCircle.setAttribute('filter', 'url(#glow)');
        centerCircle.setAttribute('class', 'center-point');
        this.svg.appendChild(centerCircle);
        
        // Center label
        const centerLabel = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        centerLabel.setAttribute('x', this.centerX);
        centerLabel.setAttribute('y', this.centerY - 25);
        centerLabel.setAttribute('class', 'center-label');
        centerLabel.textContent = 'Акаша / Душа';
        this.svg.appendChild(centerLabel);
    }

    // Convert angle from degrees to radians
    degToRad(degrees) {
        return degrees * Math.PI / 180;
    }

    // Calculate end point of vector
    calculateEndPoint(angle, length) {
        const radian = this.degToRad(angle);
        const vectorLength = length * this.radius;
        
        return {
            x: this.centerX + Math.cos(radian) * vectorLength,
            y: this.centerY + Math.sin(radian) * vectorLength
        };
    }

    // Draw a single vector
    drawVector(vector, index) {
        const endPoint = this.calculateEndPoint(vector.angle, vector.length);
        
        // Create vector group for easier manipulation
        const vectorGroup = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        vectorGroup.setAttribute('class', `vector-group vector-${index}`);
        
        // Draw vector line
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', this.centerX);
        line.setAttribute('y1', this.centerY);
        line.setAttribute('x2', endPoint.x);
        line.setAttribute('y2', endPoint.y);
        line.setAttribute('stroke', vector.color);
        line.setAttribute('class', 'vector-line');
        
        // Special styling for different vectors
        if (vector.name === 'Moon/Sun') {
            // Create wavy line effect
            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            const wavyPath = this.createWavyPath(this.centerX, this.centerY, endPoint.x, endPoint.y);
            path.setAttribute('d', wavyPath);
            path.setAttribute('stroke', vector.color);
            path.setAttribute('stroke-width', '3');
            path.setAttribute('fill', 'none');
            path.setAttribute('class', 'vector-line');
            vectorGroup.appendChild(path);
        } else if (vector.name === 'Akashi/Soul') {
            // Dotted line for spiritual connection
            line.setAttribute('stroke-dasharray', '4,2');
            line.setAttribute('stroke-opacity', '0.8');
            vectorGroup.appendChild(line);
        } else {
            vectorGroup.appendChild(line);
        }
        
        // Draw endpoint marker
        const endpoint = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        endpoint.setAttribute('cx', endPoint.x);
        endpoint.setAttribute('cy', endPoint.y);
        endpoint.setAttribute('r', '6');
        endpoint.setAttribute('fill', vector.color);
        endpoint.setAttribute('stroke', '#fff');
        endpoint.setAttribute('stroke-width', '2');
        endpoint.setAttribute('class', 'vector-endpoint');
        vectorGroup.appendChild(endpoint);
        
        // Draw vector label
        const labelDistance = 20;
        const labelPoint = this.calculateEndPoint(vector.angle, vector.length + labelDistance / this.radius);
        
        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        label.setAttribute('x', labelPoint.x);
        label.setAttribute('y', labelPoint.y);
        label.setAttribute('fill', vector.color);
        label.setAttribute('class', 'vector-label');
        label.textContent = vector.name.split('/')[0]; // Use first part of name
        vectorGroup.appendChild(label);
        
        // Add event listeners for interactivity
        this.addVectorInteractivity(vectorGroup, vector);
        
        this.svg.appendChild(vectorGroup);
    }

    // Create wavy path for Moon/Sun vector
    createWavyPath(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const length = Math.sqrt(dx * dx + dy * dy);
        const waves = 3;
        const amplitude = 8;
        
        let path = `M ${x1} ${y1}`;
        
        for (let i = 0; i <= waves * 4; i++) {
            const t = i / (waves * 4);
            const x = x1 + dx * t;
            const y = y1 + dy * t;
            
            // Add wave offset
            const waveOffset = Math.sin(t * Math.PI * waves * 2) * amplitude * (1 - t);
            const perpX = -dy / length * waveOffset;
            const perpY = dx / length * waveOffset;
            
            if (i === 0) {
                path += ` L ${x + perpX} ${y + perpY}`;
            } else {
                path += ` L ${x + perpX} ${y + perpY}`;
            }
        }
        
        return path;
    }

    // Add interactivity to vectors
    addVectorInteractivity(vectorGroup, vector) {
        vectorGroup.addEventListener('mouseenter', (e) => {
            this.showTooltip(e, vector);
            vectorGroup.style.filter = 'brightness(1.3)';
        });
        
        vectorGroup.addEventListener('mouseleave', () => {
            this.hideTooltip();
            vectorGroup.style.filter = 'none';
        });
        
        vectorGroup.addEventListener('mousemove', (e) => {
            this.updateTooltipPosition(e);
        });
    }

    // Show tooltip with vector information
    showTooltip(event, vector) {
        const tooltip = this.tooltip;
        tooltip.innerHTML = `
            <strong>${vector.name}</strong><br>
            Значение: ${vector.value}<br>
            Длина: ${(vector.length * 100).toFixed(1)}%<br>
            <em>${vector.description}</em>
        `;
        tooltip.classList.add('visible');
        this.updateTooltipPosition(event);
    }

    // Hide tooltip
    hideTooltip() {
        this.tooltip.classList.remove('visible');
    }

    // Update tooltip position
    updateTooltipPosition(event) {
        const tooltip = this.tooltip;
        const rect = this.svg.getBoundingClientRect();
        
        let x = event.clientX + 10;
        let y = event.clientY - 10;
        
        // Prevent tooltip from going off screen
        if (x + tooltip.offsetWidth > window.innerWidth) {
            x = event.clientX - tooltip.offsetWidth - 10;
        }
        if (y - tooltip.offsetHeight < 0) {
            y = event.clientY + 10;
        }
        
        tooltip.style.left = x + 'px';
        tooltip.style.top = y + 'px';
    }

    // Animate vector drawing
    animateVector(vectorElement, delay = 0) {
        const lines = vectorElement.querySelectorAll('.vector-line');
        const endpoints = vectorElement.querySelectorAll('.vector-endpoint');
        const labels = vectorElement.querySelectorAll('.vector-label');
        
        // Initially hide elements
        lines.forEach(line => {
            line.style.strokeDasharray = line.getTotalLength ? line.getTotalLength() + ' ' + line.getTotalLength() : '100 100';
            line.style.strokeDashoffset = line.getTotalLength ? line.getTotalLength() : 100;
            line.style.opacity = '0';
        });
        
        endpoints.forEach(ep => ep.style.opacity = '0');
        labels.forEach(label => label.style.opacity = '0');
        
        // Animate after delay
        setTimeout(() => {
            lines.forEach(line => {
                line.style.transition = 'stroke-dashoffset 0.8s ease, opacity 0.3s ease';
                line.style.strokeDashoffset = '0';
                line.style.opacity = '1';
            });
            
            setTimeout(() => {
                endpoints.forEach(ep => {
                    ep.style.transition = 'opacity 0.5s ease';
                    ep.style.opacity = '1';
                });
                
                labels.forEach(label => {
                    label.style.transition = 'opacity 0.5s ease';
                    label.style.opacity = '1';
                });
            }, 400);
        }, delay);
    }

    // Render complete visualization
    renderVectors(results) {
        // Clear previous vectors (keep center and outer circle)
        const existingVectors = this.svg.querySelectorAll('.vector-group');
        existingVectors.forEach(vector => vector.remove());
        
        // Draw all vectors
        results.vectors.forEach((vector, index) => {
            this.drawVector(vector, index);
            
            // Animate vector appearance
            setTimeout(() => {
                const vectorElement = this.svg.querySelector(`.vector-${index}`);
                if (vectorElement) {
                    this.animateVector(vectorElement, index * 200);
                }
            }, 100);
        });
    }

    // Update chart size for responsiveness
    updateSize(width, height) {
        this.svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
        this.centerX = width / 2;
        this.centerY = height / 2;
        this.radius = Math.min(width, height) * 0.4;
    }
}

// Global visualization instance
let visualization;