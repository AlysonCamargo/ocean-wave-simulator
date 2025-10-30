// UI Controller
class UIController {
    constructor(simulator, renderer) {
        this.simulator = simulator;
        this.renderer = renderer;
        this.isPaused = false;
        
        this.setupEventListeners();
        this.updateAllValues();
    }

    setupEventListeners() {
        // Preset buttons
        document.querySelectorAll('.preset-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.simulator.setPreset(e.target.dataset.preset);
                this.updateAllValues();
            });
        });

        // Range inputs
        document.getElementById('amplitude').addEventListener('input', (e) => {
            this.simulator.config.amplitude = parseFloat(e.target.value);
            document.getElementById('amplitudeValue').textContent = e.target.value;
        });

        document.getElementById('frequency').addEventListener('input', (e) => {
            this.simulator.config.frequency = parseFloat(e.target.value);
            document.getElementById('frequencyValue').textContent = e.target.value;
        });

        document.getElementById('speed').addEventListener('input', (e) => {
            this.simulator.config.speed = parseFloat(e.target.value);
            document.getElementById('speedValue').textContent = e.target.value;
        });

        document.getElementById('waveCount').addEventListener('input', (e) => {
            this.simulator.config.waveCount = parseInt(e.target.value);
            document.getElementById('waveCountValue').textContent = e.target.value;
        });

        document.getElementById('waterOpacity').addEventListener('input', (e) => {
            this.simulator.config.waterOpacity = parseFloat(e.target.value);
            document.getElementById('waterOpacityValue').textContent = e.target.value;
        });

        document.getElementById('rotationX').addEventListener('input', (e) => {
            this.renderer.camera.rotationX = parseFloat(e.target.value) * Math.PI / 180;
            document.getElementById('rotationXValue').textContent = e.target.value + '°';
        });

        document.getElementById('rotationY').addEventListener('input', (e) => {
            this.renderer.camera.rotationY = parseFloat(e.target.value) * Math.PI / 180;
            document.getElementById('rotationYValue').textContent = e.target.value + '°';
        });

        document.getElementById('zoom').addEventListener('input', (e) => {
            this.renderer.camera.zoom = parseFloat(e.target.value);
            document.getElementById('zoomValue').textContent = e.target.value;
        });

        // Color inputs
        document.getElementById('waterColor').addEventListener('input', (e) => {
            this.simulator.config.waterColor = e.target.value;
        });

        document.getElementById('foamColor').addEventListener('input', (e) => {
            this.simulator.config.foamColor = e.target.value;
        });

        document.getElementById('bgColor').addEventListener('input', (e) => {
            this.simulator.config.bgColor = e.target.value;
        });

        // Checkboxes
        document.getElementById('showGrid').addEventListener('change', (e) => {
            this.simulator.config.showGrid = e.target.checked;
        });

        document.getElementById('showParticles').addEventListener('change', (e) => {
            this.simulator.config.showParticles = e.target.checked;
        });

        document.getElementById('enableLighting').addEventListener('change', (e) => {
            this.simulator.config.enableLighting = e.target.checked;
        });

        // Buttons
        document.getElementById('autoRotateBtn').addEventListener('click', () => {
            this.renderer.autoRotate = !this.renderer.autoRotate;
            document.getElementById('autoRotateBtn').style.background = 
                this.renderer.autoRotate ? 'linear-gradient(135deg, #00dd99 0%, #00aa66 100%)' : 
                'linear-gradient(135deg, var(--primary), var(--primary-dark))';
        });

        document.getElementById('saveBtn').addEventListener('click', () => this.saveConfig());
        document.getElementById('loadBtn').addEventListener('click', () => this.loadConfig());
        document.getElementById('resetBtn').addEventListener('click', () => this.reset());
        document.getElementById('downloadBtn').addEventListener('click', () => this.downloadImage());

        // Panel toggle
        document.getElementById('togglePanel').addEventListener('click', () => {
            document.querySelector('.ui-panel').classList.toggle('hidden');
        });

        // Info panel
        document.querySelector('.info-header').addEventListener('click', () => {
            document.querySelector('.info-panel').classList.toggle('visible');
        });

        // Keyboard
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                this.isPaused = !this.isPaused;
            }
            if (e.code === 'KeyR') {
                this.renderer.camera.rotationX = -30 * Math.PI / 180;
                this.renderer.camera.rotationY = 0;
            }
        });

        // Mouse controls
        let mouseDown = false;
        let mouseX = 0;
        let mouseY = 0;

        document.getElementById('waveCanvas').addEventListener('mousedown', (e) => {
            mouseDown = true;
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        document.addEventListener('mousemove', (e) => {
            if (mouseDown) {
                const deltaX = e.clientX - mouseX;
                const deltaY = e.clientY - mouseY;

                this.renderer.camera.rotationY += deltaX * 0.01;
                this.renderer.camera.rotationX += deltaY * 0.01;

                document.getElementById('rotationXValue').textContent = 
                    Math.round(this.renderer.camera.rotationX * 180 / Math.PI) + '°';
                document.getElementById('rotationYValue').textContent = 
                    Math.round(this.renderer.camera.rotationY * 180 / Math.PI) + '°';

                mouseX = e.clientX;
                mouseY = e.clientY;
            }
        });

        document.addEventListener('mouseup', () => {
            mouseDown = false;
        });

        document.getElementById('waveCanvas').addEventListener('wheel', (e) => {
            e.preventDefault();
            const delta = e.deltaY > 0 ? 1.05 : 0.95;
            this.renderer.camera.zoom *= delta;
            this.renderer.camera.zoom = Math.max(0.5, Math.min(5, this.renderer.camera.zoom));
            document.getElementById('zoomValue').textContent = this.renderer.camera.zoom.toFixed(1);
        });
    }

    updateAllValues() {
        document.getElementById('amplitudeValue').textContent = this.simulator.config.amplitude;
        document.getElementById('frequencyValue').textContent = this.simulator.config.frequency;
        document.getElementById('speedValue').textContent = this.simulator.config.speed;
        document.getElementById('waveCountValue').textContent = this.simulator.config.waveCount;
    }

    saveConfig() {
        localStorage.setItem('waveConfig', JSON.stringify(this.simulator.config));
        this.showNotification('Configuração salva!');
    }

    loadConfig() {
        const saved = localStorage.getItem('waveConfig');
        if (saved) {
            Object.assign(this.simulator.config, JSON.parse(saved));
            this.updateAllValues();
            this.showNotification('Configuração carregada!');
        }
    }

    reset() {
        this.simulator.setPreset('moderate');
        this.renderer.camera.rotationX = -30 * Math.PI / 180;
        this.renderer.camera.rotationY = 0;
        this.renderer.camera.zoom = 2;
        this.updateAllValues();
        document.getElementById('rotationXValue').textContent = '-30°';
        document.getElementById('rotationYValue').textContent = '0°';
        document.getElementById('zoomValue').textContent = '2';
    }

    downloadImage() {
        const link = document.createElement('a');
        link.href = document.getElementById('waveCanvas').toDataURL();
        link.download = 'ocean-wave-' + Date.now() + '.png';
        link.click();
        this.showNotification('Imagem baixada!');
    }

    showNotification(message) {
        const tooltip = document.getElementById('tooltip');
        tooltip.textContent = message;
        tooltip.classList.remove('hidden');
        setTimeout(() => tooltip.classList.add('hidden'), 2000);
    }

    updateStats(fps, vertexCount, time) {
        document.getElementById('fpsCounter').textContent = fps.toFixed(0);
        document.getElementById('vertexCounter').textContent = vertexCount;
        document.getElementById('timeCounter').textContent = (time / 1000).toFixed(1) + 's';
    }
}
