# Micro Interface P5 - Visualizador de Parâmetros

## 1. Introdução à Proposta

Interface interativa em p5.js para manipular parâmetros de um modelo financeiro. Permite ajustar valores de risco, limites e taxas através de sliders verticais, observando o impacto no retorno total.

**Parâmetros**:
- Interchange (0 a 0.05)
- LGD (0 a 1)
- Limite Máximo (R$ 1.000 a R$ 100.000)
- Baseline Inadimplência (0 a 0.2)
- Taxa de Uso (0 a 1)

---

## 2. Rascunhos Iniciais

![Rascunho Inicial](./assets/rascunho.jpeg)

---

## 3. Resultado Obtido

![Resultado Final](./assets/final.png)

### Características
- **5 Sliders Verticais**: 50x200px com indicador dinâmico
- **Cores**: Gradiente azul --> laranja conforme o nível
- **Interatividade**: Clique e arraste para ajustar valores
- **Retorno Total**: Atualizado em tempo real (na interface do projeto, não será em tempo real, pois o algoritmo não é instantâneo)

### Como Usar
1. Abra `index.html` no navegador
2. Ajuste os sliders verticalmente
3. Veja o "Retorno Total" mudar em tempo real