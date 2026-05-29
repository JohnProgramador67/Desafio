// script.js - logica principal del desafio web
// Fibonacci y Numeros Primos

let modoActual = "combinado";

// cambia entre los tres modos de la calculadora
function seleccionarModo(modo) {
  modoActual = modo;

  const botones = document.getElementsByClassName("mode-btn");
  for (let i = 0; i < botones.length; i++) {
    botones[i].classList.remove("active");
  }
  document.getElementById("btn-" + modo).classList.add("active");

  // oculto todos los campos y muestro solo el del modo actual
  document.getElementById("grupo-terminos").style.display = "none";
  document.getElementById("grupo-numero").style.display = "none";
  document.getElementById("grupo-meses").style.display = "none";

  if (modo === "combinado") {
    document.getElementById("grupo-terminos").style.display = "flex";
  } else if (modo === "primo") {
    document.getElementById("grupo-numero").style.display = "flex";
  } else if (modo === "ahorro") {
    document.getElementById("grupo-meses").style.display = "flex";
  }

  document.getElementById("resultado").innerHTML = "";
}

// verifica si un numero es primo contando sus divisores
function esPrimo(numero) {
  let contador = 0;
  for (let i = 1; i <= numero; i++) {
    if (numero % i == 0) {
      contador++;
    }
  }
  return contador == 2;
}

// genera la serie de fibonacci hasta n terminos
function generarFibonacci(n) {
  let secuencia = [];
  let a = 0;
  let b = 1;
  let c;

  if (n <= 0) return secuencia;
  if (n === 1) return [0];

  secuencia.push(a);
  secuencia.push(b);

  for (let i = 2; i < n; i++) {
    c = a + b;
    secuencia.push(c);
    a = b;
    b = c;
  }
  return secuencia;
}

function calcularCombinado() {
  let n = parseInt(document.getElementById("terminos").value);

  if (isNaN(n) || n < 2) {
    mostrarError("Ingresa un número de términos mayor o igual a 2.");
    return;
  }
  if (n > 50) {
    mostrarError("Máximo 50 términos para mejor visualización.");
    return;
  }

  let secuencia = generarFibonacci(n);
  let primos = [];
  let totalPrimos = 0;
  let htmlNums = "";

  for (let i = 0; i < secuencia.length; i++) {
    let num = secuencia[i];
    let esPri = esPrimo(num);

    if (esPri) {
      primos.push(num);
      totalPrimos++;
      htmlNums += `<div class="seq-num is-prime" title="Fibonacci primo: ${num}">
                     <span class="idx">#${i+1}</span>${num}
                   </div>`;
    } else {
      htmlNums += `<div class="seq-num normal" title="Fibonacci: ${num}">
                     <span class="idx">#${i+1}</span>${num}
                   </div>`;
    }
  }

  let porcentaje = Math.round((totalPrimos / n) * 100);

  document.getElementById("resultado").innerHTML = `
    <div class="result-box">
      <div class="result-title">▶ Resultado — Fibonacci × Primos</div>
      <div class="stats-row">
        <div class="stat-chip">
          <span class="val">${n}</span>
          <span class="lbl">Términos</span>
        </div>
        <div class="stat-chip">
          <span class="val">${totalPrimos}</span>
          <span class="lbl">Primos detectados</span>
        </div>
        <div class="stat-chip">
          <span class="val">${porcentaje}%</span>
          <span class="lbl">Son primos</span>
        </div>
      </div>
      <div class="sequence-grid">
        ${htmlNums}
      </div>
      <div class="legend">
        <span><span class="legend-dot fib"></span>Fibonacci normal</span>
        <span><span class="legend-dot prime"></span>Fibonacci primo ★</span>
      </div>
    </div>`;
}

function calcularPrimo() {
  let num = parseInt(document.getElementById("numero").value);

  if (isNaN(num) || num < 1) {
    mostrarError("Ingresa un número entero positivo.");
    return;
  }
  if (num > 9999999) {
    mostrarError("Número demasiado grande. Ingresa uno menor a 10,000,000.");
    return;
  }

  let resultado = esPrimo(num);
  let divisores = [];

  for (let i = 1; i <= num; i++) {
    if (num % i == 0) divisores.push(i);
  }

  let divTexto = divisores.length <= 8
    ? divisores.join(", ")
    : divisores.slice(0, 6).join(", ") + " ...";

  let verdictHtml = resultado
    ? `<p class="verdict-yes">✔ ES PRIMO — Clave segura ✓</p>`
    : `<p class="verdict-no">✘ NO es primo — divisores: ${divTexto}</p>`;

  let descripcion = resultado
    ? `El número <strong>${num}</strong> solo es divisible entre 1 y sí mismo, lo que lo hace ideal para sistemas de seguridad y generación de claves.`
    : `El número <strong>${num}</strong> tiene ${divisores.length} divisores (${divTexto}), por lo que no es primo.`;

  document.getElementById("resultado").innerHTML = `
    <div class="result-box">
      <div class="result-title">▶ Resultado — Verificación de Número Primo</div>
      <div class="prime-result">
        <span class="big-num">${num.toLocaleString()}</span>
        ${verdictHtml}
        <p style="font-size:0.8rem; color:#64748b; margin-top:12px;">${descripcion}</p>
      </div>
    </div>`;
}

function calcularAhorro() {
  let meses = parseInt(document.getElementById("meses").value);

  if (isNaN(meses) || meses < 1) {
    mostrarError("Ingresa al menos 1 mes.");
    return;
  }
  if (meses > 30) {
    mostrarError("Máximo 30 meses para el plan de ahorro.");
    return;
  }

  let secuencia = generarFibonacci(meses);
  if (secuencia[0] === 0) secuencia[0] = 1;

  let totalAcumulado = 0;
  let filas = "";

  for (let i = 0; i < secuencia.length; i++) {
    let deposito = secuencia[i];
    totalAcumulado += deposito;
    filas += `<tr>
      <td class="mes-col">Mes ${i + 1}</td>
      <td class="fib-col">Bs. ${deposito}</td>
      <td class="total-col">Bs. ${totalAcumulado}</td>
    </tr>`;
  }

  document.getElementById("resultado").innerHTML = `
    <div class="result-box">
      <div class="result-title">▶ Resultado — Plan de Ahorro Fibonacci</div>
      <div class="stats-row">
        <div class="stat-chip">
          <span class="val">${meses}</span>
          <span class="lbl">Meses</span>
        </div>
        <div class="stat-chip">
          <span class="val">Bs. ${secuencia[secuencia.length - 1]}</span>
          <span class="lbl">Último depósito</span>
        </div>
      </div>
      <div style="overflow-x:auto;">
        <table class="saving-table">
          <thead>
            <tr>
              <th>Mes</th>
              <th>Depósito (Bs.)</th>
              <th>Total acumulado</th>
            </tr>
          </thead>
          <tbody>
            ${filas}
          </tbody>
        </table>
      </div>
      <div class="total-ahorro">
        <div>
          <div class="lbl-t">Total ahorrado en ${meses} mes${meses > 1 ? 'es' : ''}</div>
        </div>
        <div class="val-t">Bs. ${totalAcumulado}</div>
      </div>
    </div>`;
}

// decide que funcion llamar segun el modo activo
function calcular() {
  if (modoActual === "combinado") {
    calcularCombinado();
  } else if (modoActual === "primo") {
    calcularPrimo();
  } else if (modoActual === "ahorro") {
    calcularAhorro();
  }
}

function mostrarError(mensaje) {
  document.getElementById("resultado").innerHTML = `
    <div style="background:rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.3);
                border-radius:10px; padding:16px 20px; color:#f87171; font-size:0.85rem;">
      ⚠ ${mensaje}
    </div>`;
}

// también se puede presionar Enter para calcular
document.addEventListener("keydown", function(e) {
  if (e.key === "Enter") calcular();
});

window.onload = function() {
  seleccionarModo("combinado");
};
