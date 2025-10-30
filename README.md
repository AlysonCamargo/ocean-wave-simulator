# 🌊 Ocean Wave Simulator - Interactive 3D

Um simulador 3D em tempo real de ondas oceânicas com renderização em Canvas HTML5, interatividade completa e customização visual avançada.

## ✨ Características

- **🌊 Simulação em Tempo Real**: Ondas 3D renderizadas com algoritmo Gerstner
- **🎨 Customização Visual**: Cores, opacidade, iluminação ajustável
- **🎯 4 Presets**: Calmo, Moderado, Tempestade, Tsunami
- **📷 Câmera Interativa**: Arraste para rotacionar, scroll para zoom
- **✨ Efeitos Especiais**: Partículas, espuma, iluminação realista
- **💾 Salvamento**: Salve suas configurações no LocalStorage
- **📊 Estatísticas em Tempo Real**: FPS, vértices, tempo decorrido
- **📥 Export**: Baixe imagens da simulação

## 🚀 Como Usar

1. Abra `index.html` em um navegador moderno
2. Ajuste os controles na painel esquerdo
3. Use o mouse para rotacionar a câmera
4. Role o mouse para fazer zoom

## 🎮 Controles

| Ação | Controle |
|------|----------|
| Rotacionar | Arraste com mouse |
| Zoom | Mouse scroll |
| Pausar | Espaço |
| Resetar câmera | R |
| Salvar config | Botão "Salvar Config" |

## 📊 Simulação Matemática

O simulador usa a equação de Gerstner Wave: y = A * sin(kx - ωt + φ)


Onde:
- **A**: Amplitude (altura da onda)
- **k**: Número de onda (frequência espacial)
- **ω**: Frequência angular (velocidade)
- **φ**: Fase

Múltiplas ondas são superpostas para criar padrões complexos.

## 🎨 Presets

- **Calmo**: Amplitude 0.5, 2 ondas, velocidade lenta
- **Moderado**: Amplitude 1.5, 5 ondas, velocidade normal
- **Tempestade**: Amplitude 3, 8 ondas, velocidade rápida
- **Tsunami**: Amplitude 5, 12 ondas, velocidade muito rápida

## 💻 Requisitos

- Navegador moderno com suporte a Canvas HTML5
- JavaScript habilitado
- ~5MB de memória RAM

## 📱 Compatibilidade

✅ Chrome 60+
✅ Firefox 55+
✅ Safari 12+
✅ Edge 79+

## 🔧 Customização

### Adicionar Novo Preset

Em `waves.js`, adicione à função `setPreset()`:
myPreset: {
amplitude: 2,
frequency: 0.12,
speed: 1.5,
waveCount: 6
}


### Ajustar Resolução da Grade

Em `waves.js`, modifique:
this.gridSize = 20; // Tamanho das células


## 📈 Performance

- Renderiza em **60 FPS** em navegadores modernos
- Usa **depth sorting** para renderização correta
- Cálculo de normais **por frame** para iluminação realista

## 🎓 Aprendizado

Este projeto demonstra:

- ✅ Simulação de física em tempo real
- ✅ Renderização 3D em Canvas 2D
- ✅ Câmera 3D interativa
- ✅ Transformações matemáticas (rotação, projeção)
- ✅ Gerenciamento de estado em WebGL
- ✅ Otimização de performance

## 📄 Licença

MIT - Livre para usar e modificar

---

**Divirta-se explorando as ondas! 🌊✨**


