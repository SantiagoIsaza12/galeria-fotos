window.onload = function() {
  console.log("Página cargada. Añadiendo tabindex a las imágenes...");
  addTabIndex();
};

function addTabIndex() {
  const figuras = document.querySelectorAll('#galeria figure');
  for (let i = 0; i < figuras.length; i++) {
    figuras[i].setAttribute('tabindex', '0');

    figuras[i].onmouseover = function() {
      console.log("Mouse sobre: " + figuras[i].innerText);
    };

    figuras[i].onmouseleave = function() {
      console.log("Mouse salió de: " + figuras[i].innerText);
    };

    figuras[i].onfocus = function() {
      console.log("En foco: " + figuras[i].innerText);
    };

    figuras[i].onblur = function() {
      console.log("Sin foco: " + figuras[i].innerText);
    };
  }
}
