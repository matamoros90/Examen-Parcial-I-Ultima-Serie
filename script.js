// Opción 1: Cuadrado
function calcCuadrado() {
  let lado = parseFloat(document.getElementById("ladoCuad").value);
  if (isNaN(lado) || lado <= 0) {
    alert("Ingrese un número válido para el lado.");
    return;
  }
  let area = lado * lado;
  let perimetro = 4 * lado;
  document.getElementById("resCuad").innerText =
    "Área: " + area + "\nPerímetro: " + perimetro;
}

// Opción 2: Rectángulo
function calcRectangulo() {
  let base = parseFloat(document.getElementById("baseRec").value);
  let altura = parseFloat(document.getElementById("altRec").value);
  if (isNaN(base) || base <= 0 || isNaN(altura) || altura <= 0) {
    alert("Ingrese números válidos para base y altura.");
    return;
  }
  let area = base * altura;
  let perimetro = 2 * (base + altura);
  document.getElementById("resRec").innerText =
    "Área: " + area + "\nPerímetro: " + perimetro;
}

// Opción 3: Triángulo (área = (base * altura) / 2)
function calcTriangulo() {
  let base = parseFloat(document.getElementById("baseTri").value);
  let altura = parseFloat(document.getElementById("altTri").value);
  if (isNaN(base) || base <= 0 || isNaN(altura) || altura <= 0) {
    alert("Ingrese números válidos para base y altura.");
    return;
  }
  let area = (base * altura) / 2;
  document.getElementById("resTri").innerText = "Área: " + area;
}

// Opción 4: Esfera (área = 4πr²)
function calcEsfera() {
  let radio = parseFloat(document.getElementById("radioEsf").value);
  if (isNaN(radio) || radio <= 0) {
    alert("Ingrese un número válido para el radio.");
    return;
  }
  let area = 4 * Math.PI * radio * radio;
  document.getElementById("resEsf").innerText = "Área: " + area.toFixed(2);
}

// Opción 5: Vector (pedir 10 números y mostrar inverso)
function cargarVector() {
  let numeros = [];
  for (let i = 1; i <= 10; i++) {
    let num = parseFloat(prompt("Ingrese el número " + i + ":"));
    if (isNaN(num)) {
      alert("Valor inválido. Intente de nuevo.");
      i--; // repetir esta posición
    } else {
      numeros.push(num);
    }
  }
  let inverso = numeros.slice().reverse();
  document.getElementById("resVec").innerText =
    "Vector original: " + numeros.join(", ") +
    "\nVector inverso: " + inverso.join(", ");
}