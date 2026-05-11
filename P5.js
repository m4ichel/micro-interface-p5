let parametros = {
  interchange: 0.0175,
  lgd: 0.60,
  limite_maximo: 25000.0,
  baseline_inadimplencia_financeira: 0.0553,
  taxa_uso: 0.70
};

let sliders = {
  interchange: { min: 0, max: 0.05, x: 60, label: 'Interchange' },
  lgd: { min: 0, max: 1, x: 140, label: 'LGD' },
  baseline_inadimplencia_financeira: { min: 0, max: 0.2, x: 220, label: 'Baseline DPfin' },
  taxa_uso: { min: 0, max: 1, x: 300, label: 'Taxa Uso' },
  limite_maximo: { min: 1000, max: 100000, x: 380, label: 'Limite Máximo' }
};

function setup() {
  createCanvas(600, 450);
}

function draw() {
  background(240);
  
  fill(0);
  textSize(24);
  textAlign(LEFT);
  text('Parâmetros do Modelo', 20, 30);
  
  for (let key in sliders) {
    drawSlider(key);
  }
  
  let retorno_total = calcularRetorno();
  fill(0);
  textSize(20);
  textStyle(BOLD);
  text("Retorno Total: R$ " + retorno_total.toFixed(2), 200, 350);
  
  noStroke();
}

function drawSlider(key) {
  let slider = sliders[key];
  let value = parametros[key];
  let normalized = (value - slider.min) / (slider.max - slider.min);
  
  let y = 80;
  
  // Retângulo cinza claro (background 50x200)
  fill(230, 230, 230);
  noStroke();
  rect(slider.x - 25, y, 50, 200);
  
  // Calcular altura do slider (A) - máximo 200
  let sliderHeight = normalized * 200;
  
  // Gradiente de cor: azul escuro (pequeno) para laranja (grande)
  let r = map(normalized, 0, 1, 0, 255);
  let g = map(normalized, 0, 1, 0, 1);
  let b = map(normalized, 0, 1, 255, 0);
  fill(r, g, b);
  
  // Retângulo 25xA centralizado horizontalmente e fixado embaixo
  rect(slider.x - 12.5, y + (200 - sliderHeight), 25, sliderHeight);
  
  // Detectar clique e arrastar
  if (mouseX > slider.x - 25 && mouseX < slider.x + 25 &&
      mouseY > y && mouseY < y + 200 &&
      mouseIsPressed) {
    let clickPos = mouseY - y;
    normalized = 1 - (clickPos / 200);
    normalized = constrain(normalized, 0, 1);
    parametros[key] = slider.min + normalized * (slider.max - slider.min);
  }
  
  // Labels
  fill(0);
  textSize(10);
  textAlign(CENTER);
  text(slider.label, slider.x, y - 8);
  text(formatValue(key, value), slider.x, y + 220);
}

function formatValue(key, value) {
  if (key === 'interchange') return value.toFixed(4);
  if (key === 'baseline_inadimplencia_financeira') return value.toFixed(4);
  if (key === 'limite_maximo') return 'R$ ' + value.toFixed(0);
  return value.toFixed(2);
}

function calcularRetorno() {
    // Puramente ilustrativo, não representa qualquer cálculo real
  return (parametros.interchange * 50000) +
    (parametros.lgd * 5000) +
    (parametros.limite_maximo / 10) +
    (parametros.baseline_inadimplencia_financeira * 30000) +
    (parametros.taxa_uso * 3000);
}
