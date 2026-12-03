const tarjetas = [
  { numero: "01", texto: "MISIÓN" },
  { numero: "02", texto: "Valore las diferencias. Verifique las suposiciones. Genere soluciones." },
  { numero: "03", texto: "Demuestre transparencia. Hable con valentía. Asuma la responsabilidad del resultado." },
  { numero: "04", texto: "Enfóquese en el cliente. Genere claridad. Mejore todos los días." },
  { numero: "05", texto: "DEMUESTRE QUE LE IMPORTA" },
  { numero: "06", texto: "Mejorar la vida de las personas impulsando un mundo más próspero." },
  { numero: "07", texto: "Comience con la seguridad. Construya relaciones. Celebre el éxito." },
  { numero: "08", texto: "NUESTRAS PROMESAS" },
  { numero: "09", texto: "PROMUEVA LA DIVERSIDAD Y LA INCLUSIÓN" },
  { numero: "10", texto: "ACTÚE CON INTEGRIDAD" },
  { numero: "11", texto: "Crear valor para nuestra gente, nuestros clientes y nuestras comunidades y nuestros inversionistas a través de la innovación y la ejecución confiable." },
  { numero: "12", texto: "ENTREGUEMOS JUNTOS LA EXCELENCIA" }
];

const tablero = document.getElementById("tablero");

tarjetas.forEach(item => {

  const carta = document.createElement("div");

  carta.className = "tarjeta";

  carta.innerHTML = `
  <div class="numero">${item.numero}</div>
  
  <div class="logo-cummins">
      <div class="logo-text">
          THE POWER<br>OF CUMMINS
      </div>

      <div class="cuadro amarillo"></div>
      <div class="cuadro rojo"></div>
      <div class="cuadro gris"></div>
      <div class="cuadro azul"></div>
  </div>
`;

  carta.dataset.numero = item.numero;
  carta.dataset.texto = item.texto;

  carta.addEventListener("click", function () {

    if (this.classList.contains("abierta")) {

      this.classList.remove("abierta");
      this.innerHTML = `
    <div class="numero">${this.dataset.numero}</div>

    <div class="logo-cummins">
        <div class="logo-text">
            THE POWER<br>OF CUMMINS
        </div>

        <div class="cuadro amarillo"></div>
        <div class="cuadro rojo"></div>
        <div class="cuadro gris"></div>
        <div class="cuadro azul"></div>
    </div>
`;

    } else {

      this.classList.add("abierta");
      this.innerHTML = this.dataset.texto;

    }

  });

  tablero.appendChild(carta);

});
