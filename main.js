// Main Application
class OceanWaveSimulator {
    constructor() {
        const canvas = document.getElementById('waveCanvas');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        this.simulator = new WaveSimulator(canvas.width, canvas.height);
        this.renderer = new WaveRenderer(canvas, canvas.width, canvas.height);
        this.ui = new UIController(this.simulator, this.renderer);

        this.lastFrameTime = Date.now();
        this.frameCount = 0;
        this.fps = 60;
        this.totalTime = 0;

        window.addEventListener('resize', () => this.onResize());
        this.animate();
    }

    animate() {
        const now = Date.now();
        const deltaTime = (now - this.lastFrameTime) / 1000;
        this.lastFrameTime = now;

        if (!this.ui.isPaused) {
            this.simulator.update(deltaTime);
            this.totalTime += deltaTime * 1000;
        }

        this.renderer.render(this.simulator);

        this.frameCount++;
        if (this.frameCount % 10 === 0) {
            this.fps = 1 / deltaTime;
            this.ui.updateStats(
                this.fps,
                this.simulator.vertices.length,
                this.totalTime
            );
        }

        requestAnimationFrame(() => this.animate());
    }

    onResize() {
        const canvas = document.getElementById('waveCanvas');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    new OceanWaveSimulator();
});
