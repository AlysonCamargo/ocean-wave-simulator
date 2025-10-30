// 3D Renderer with Canvas
class WaveRenderer {
    constructor(canvas, width, height) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = width;
        this.height = height;
        
        this.camera = {
            x: 0,
            y: 50,
            z: -100,
            rotationX: -30 * Math.PI / 180,
            rotationY: 0,
            zoom: 2
        };

        this.light = {
            x: 100,
            y: 100,
            z: -100,
            color: { r: 255, g: 255, b: 255 }
        };

        this.autoRotate = false;
        this.particles = [];
        this.generateParticles();
    }

    generateParticles() {
        this.particles = [];
        for (let i = 0; i < 100; i++) {
            this.particles.push({
                x: (Math.random() - 0.5) * this.width,
                y: Math.random() * 30 + 10,
                z: (Math.random() - 0.5) * this.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: -Math.random() * 0.3,
                vz: (Math.random() - 0.5) * 0.5,
                life: 1,
                opacity: 0.5
            });
        }
    }

    project3D(vertex) {
        let x = vertex.x;
        let y = vertex.y;
        let z = vertex.z - this.camera.z;

        // Rotation X
        let y1 = y * Math.cos(this.camera.rotationX) - z * Math.sin(this.camera.rotationX);
        let z1 = y * Math.sin(this.camera.rotationX) + z * Math.cos(this.camera.rotationX);

        // Rotation Y
        let x1 = x * Math.cos(this.camera.rotationY) + z1 * Math.sin(this.camera.rotationY);
        z1 = -x * Math.sin(this.camera.rotationY) + z1 * Math.cos(this.camera.rotationY);

        const distance = Math.max(10, z1 + 100);
        const scale = (this.width / 2) / distance * this.camera.zoom;

        return {
            x: this.width / 2 + x1 * scale,
            y: this.height / 2 - y1 * scale,
            z: z1
        };
    }

    getLightning(normal) {
        const lightDir = {
            x: this.light.x - this.camera.x,
            y: this.light.y - this.camera.y,
            z: this.light.z - this.camera.z
        };

        const length = Math.sqrt(lightDir.x ** 2 + lightDir.y ** 2 + lightDir.z ** 2);
        if (length > 0) {
            lightDir.x /= length;
            lightDir.y /= length;
            lightDir.z /= length;
        }

        const dot = Math.max(0, normal.x * lightDir.x + normal.y * lightDir.y + normal.z * lightDir.z);
        return 0.3 + dot * 0.7;
    }

    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 26, g: 95, b: 122 };
    }

    render(simulator) {
        this.ctx.fillStyle = simulator.config.bgColor;
        this.ctx.fillRect(0, 0, this.width, this.height);

        if (this.autoRotate) {
            this.camera.rotationY += 0.005;
        }

        // Project and sort faces
        let projectedFaces = [];

        simulator.faces.forEach(face => {
            const p0 = this.project3D(simulator.vertices[face[0]]);
            const p1 = this.project3D(simulator.vertices[face[1]]);
            const p2 = this.project3D(simulator.vertices[face[2]]);

            const avgZ = (p0.z + p1.z + p2.z) / 3;

            projectedFaces.push({
                face: face,
                projected: [p0, p1, p2],
                avgZ: avgZ,
                normal: simulator.normals[face[0]]
            });
        });

        // Sort by depth
        projectedFaces.sort((a, b) => a.avgZ - b.avgZ);

        const waterColor = this.hexToRgb(simulator.config.waterColor);
        const foamColor = this.hexToRgb(simulator.config.foamColor);

        // Draw faces
        projectedFaces.forEach(item => {
            const [p0, p1, p2] = item.projected;

            let brightness = 1;
            if (simulator.config.enableLighting) {
                brightness = this.getLightning(item.normal);
            }

            const r = Math.floor(waterColor.r * brightness);
            const g = Math.floor(waterColor.g * brightness);
            const b = Math.floor(waterColor.b * brightness);

            this.ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${simulator.config.waterOpacity})`;
            this.ctx.strokeStyle = simulator.config.showGrid ? 
                `rgba(255, 255, 255, 0.1)` : `rgba(0, 0, 0, 0)`;
            this.ctx.lineWidth = 1;

            this.ctx.beginPath();
            this.ctx.moveTo(p0.x, p0.y);
            this.ctx.lineTo(p1.x, p1.y);
            this.ctx.lineTo(p2.x, p2.y);
            this.ctx.closePath();
            this.ctx.fill();
            this.ctx.stroke();

            // Draw foam
            if (simulator.vertices[item.face[0]].y > simulator.config.amplitude * 0.7) {
                this.ctx.fillStyle = `rgba(${foamColor.r}, ${foamColor.g}, ${foamColor.b}, 0.3)`;
                this.ctx.fill();
            }
        });

        // Draw particles
        if (simulator.config.showParticles) {
            this.updateAndDrawParticles();
        }
    }

    updateAndDrawParticles() {
        this.particles.forEach((particle, index) => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.z += particle.vz;
            particle.life -= 0.01;
            particle.opacity *= 0.99;

            if (particle.life <= 0) {
                this.particles.splice(index, 1);
            } else {
                const projected = this.project3D(particle);
                this.ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
                this.ctx.beginPath();
                this.ctx.arc(projected.x, projected.y, 3, 0, Math.PI * 2);
                this.ctx.fill();
            }
        });

        if (this.particles.length < 80) {
            for (let i = 0; i < 5; i++) {
                this.particles.push({
                    x: (Math.random() - 0.5) * this.width,
                    y: Math.random() * 30 + 10,
                    z: (Math.random() - 0.5) * this.height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: -Math.random() * 0.3,
                    vz: (Math.random() - 0.5) * 0.5,
                    life: 1,
                    opacity: 0.5
                });
            }
        }
    }
}
