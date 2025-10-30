// Wave Simulation Engine
class WaveSimulator {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.time = 0;
        this.gridSize = 20;
        this.vertices = [];
        this.faces = [];
        this.normals = [];
        
        this.config = {
            amplitude: 1.5,
            frequency: 0.1,
            speed: 1,
            waveCount: 5,
            waterOpacity: 0.8,
            waterColor: '#1a5f7a',
            foamColor: '#ffffff',
            bgColor: '#87ceeb',
            showGrid: true,
            showParticles: true,
            enableLighting: true
        };
        
        this.generateGrid();
    }

    generateGrid() {
        this.vertices = [];
        this.faces = [];
        this.normals = [];

        const rows = Math.ceil(this.height / this.gridSize);
        const cols = Math.ceil(this.width / this.gridSize);

        for (let y = 0; y <= rows; y++) {
            for (let x = 0; x <= cols; x++) {
                this.vertices.push({
                    x: (x / cols) * this.width - this.width / 2,
                    y: 0,
                    z: (y / rows) * this.height - this.height / 2,
                    originalZ: (y / rows) * this.height - this.height / 2
                });
            }
        }

        for (let y = 0; y < rows; y++) {
            for (let x = 0; x < cols; x++) {
                const a = y * (cols + 1) + x;
                const b = a + 1;
                const c = a + cols + 1;
                const d = c + 1;

                this.faces.push([a, b, c]);
                this.faces.push([b, d, c]);
            }
        }
    }

    update(deltaTime) {
        this.time += deltaTime * this.config.speed;
        
        this.vertices.forEach((vertex, index) => {
            let totalY = 0;
            
            for (let i = 0; i < this.config.waveCount; i++) {
                const wavelength = 50 + i * 20;
                const amplitude = this.config.amplitude * (1 - i * 0.1);
                const phase = this.time * 2 + i;
                const distance = Math.abs(vertex.x) + Math.abs(vertex.z);
                
                totalY += amplitude * Math.sin((distance / wavelength) * Math.PI * 2 + phase) * 
                          Math.cos((vertex.z / 100) * Math.PI * 2 + phase * 0.5);
            }

            vertex.y = totalY;
        });

        this.computeNormals();
    }

    computeNormals() {
        this.normals = Array(this.vertices.length).fill(null).map(() => ({ x: 0, y: 0, z: 0 }));

        this.faces.forEach(face => {
            const v0 = this.vertices[face[0]];
            const v1 = this.vertices[face[1]];
            const v2 = this.vertices[face[2]];

            const e1 = { x: v1.x - v0.x, y: v1.y - v0.y, z: v1.z - v0.z };
            const e2 = { x: v2.x - v0.x, y: v2.y - v0.y, z: v2.z - v0.z };

            const normal = {
                x: e1.y * e2.z - e1.z * e2.y,
                y: e1.z * e2.x - e1.x * e2.z,
                z: e1.x * e2.y - e1.y * e2.x
            };

            const length = Math.sqrt(normal.x * normal.x + normal.y * normal.y + normal.z * normal.z);
            if (length > 0) {
                normal.x /= length;
                normal.y /= length;
                normal.z /= length;
            }

            face.forEach(i => {
                this.normals[i].x += normal.x;
                this.normals[i].y += normal.y;
                this.normals[i].z += normal.z;
            });
        });

        this.normals.forEach(normal => {
            const length = Math.sqrt(normal.x * normal.x + normal.y * normal.y + normal.z * normal.z);
            if (length > 0) {
                normal.x /= length;
                normal.y /= length;
                normal.z /= length;
            }
        });
    }

    setPreset(presetName) {
        const presets = {
            calm: {
                amplitude: 0.5,
                frequency: 0.05,
                speed: 0.5,
                waveCount: 2
            },
            moderate: {
                amplitude: 1.5,
                frequency: 0.1,
                speed: 1,
                waveCount: 5
            },
            stormy: {
                amplitude: 3,
                frequency: 0.15,
                speed: 2,
                waveCount: 8
            },
            tsunami: {
                amplitude: 5,
                frequency: 0.2,
                speed: 3,
                waveCount: 12
            }
        };

        if (presets[presetName]) {
            Object.assign(this.config, presets[presetName]);
        }
    }

    getWaveHeight(x, z) {
        let height = 0;
        
        for (let i = 0; i < this.config.waveCount; i++) {
            const wavelength = 50 + i * 20;
            const amplitude = this.config.amplitude * (1 - i * 0.1);
            const phase = this.time * 2 + i;
            const distance = Math.abs(x) + Math.abs(z);
            
            height += amplitude * Math.sin((distance / wavelength) * Math.PI * 2 + phase);
        }

        return height;
    }
}
