
function Dibuja_Linea(ctx, Orig_x, Orig_y, Fin_x, Fin_y, Color, Grosor, TipoL1, TipoL2) {
  ctx.beginPath();
  ctx.strokeStyle = Color;
  ctx.lineWidth = Grosor;
  ctx.setLineDash([TipoL1, TipoL2]);
  ctx.moveTo(Orig_x, Orig_y);
  ctx.lineTo(Fin_x, Fin_y);
  ctx.stroke();
  ctx.closePath;
}

function Corte_rectas(y1, x1, m1, q_d1, y2, x2, m2, q_d2) {
  var Corte_x, Corte_y
  if (q_d1 == 90) {
    Corte_x = x1;
    Corte_y = y2 - m2 * (x1 - x2);
  } else {
    if ((q_d2 == 90)) {
      Corte_x = x2;
      Corte_y = y1 - m1 * (x2 - x1);
    } else {
      Corte_x = (y2 - y1 + m1 * x1 - m2 * x2) / (m1 - m2);
      Corte_y = y1 - m1 * (Corte_x - x1);
    }
  }
  return { Corte_x, Corte_y }
}

// Esto se llama al actualizar el form, le he puesto valores por defecto pero puedes cambiarlos/quitarlos
let ultimo_dibujo = null;   // ultimos datos dibujados, para repintar al cambiar el tamaño de la ventana
function redraw(h0_c, b0_c, t_c, h0_d1, b0_d1, t_d1, h0_d2, b0_d2, t_d2, g, q_d1, q_d2, j_c, j_d1, j_d2, ee, d_solapa) {
  ultimo_dibujo = arguments;

  const canvas = document.querySelector("canvas");
  const ctx = canvas.getContext("2d");

  //canvas.style.position = "absolute";
  canvas.width = 600;
  canvas.height = 400;

  const Ang1 = q_d1 * Math.PI / 180;
  const Ang2 = q_d2 * Math.PI / 180;

  const Coef_lon_cordon = 0.45 * canvas.width;
  const Coef_lon_diag = 0.45 * canvas.width;

  //const Anchura_dibujo = Math.max (g + h0_d1/Math.cos(Math.PI/2-Ang1) + Coef_lon_diag*Math.cos(Ang1) + h0_d2/Math.sin(Ang2) + Coef_lon_diag*Math.cos(Ang2),canvas.width*0.90);

  //const Anchura_dibujo = Math.max(2*Math.max (g/2 + h0_d1/Math.cos(Math.PI/2-Ang1) + Coef_lon_diag*Math.cos(Ang1), g/2 + h0_d2/Math.sin(Ang2) + Coef_lon_diag*Math.cos(Ang2)),canvas.width*0.90);  
  var Anchura_dibujo = Math.max(g / 2 + h0_d1 / 2 / Math.cos(Math.PI / 2 - Ang1) + Coef_lon_diag * Math.cos(Ang1) + h0_d1 / 2 * Math.sin(Ang1), canvas.width * 0.45);
  Anchura_dibujo = 2 * Math.max(Anchura_dibujo, Math.max(g / 2 + h0_d2 / 2 / Math.sin(Ang2) + Coef_lon_diag * Math.cos(Ang2) + h0_d2 / 2 * Math.sin(Ang2), canvas.width * 0.45));

  const Altura_dibujo = h0_c + Math.max(Coef_lon_diag * Math.sin(Ang1) + h0_d1 / 2 * Math.sin(Math.PI / 2 - Ang1), Coef_lon_diag * Math.sin(Ang2) + h0_d2 / 2 * Math.cos(Ang2)) + canvas.height / 10;

  const K1 = canvas.width * 0.90 / Anchura_dibujo;
  const K2 = canvas.height * 0.90 / Altura_dibujo;
  const K = Math.min(K1, K2);

  const Cx = canvas.width / 2;
  const Cy = 0.90 * canvas.height;

  const Gx = Cx;
  const Gy = Cy - K * h0_c;

  const c_izq_x = Cx - Coef_lon_cordon;
  const c_izq_y = Cy - K * h0_c / 2;
  const c_der_x = Cx + Coef_lon_cordon;
  const c_der_y = Cy - K * h0_c / 2;

  const d1_despI_x = K * h0_d1 / 2 / Math.cos(Math.PI / 2 - Ang1);
  const d2_despI_x = K * h0_d2 / 2 / Math.sin(Ang2);

  const d1_despS_x = K * h0_d1 / 2 * Math.cos(Math.PI / 2 - Ang1);
  const d1_despS_y = K * h0_d1 / 2 * Math.sin(Math.PI / 2 - Ang1);

  const d2_despS_x = K * h0_d2 / 2 * Math.sin(Ang2);
  const d2_despS_y = K * h0_d2 / 2 * Math.cos(Ang2);

  const d1_inf_x = Gx - K * g / 2 - d1_despI_x;
  const d1_inf_y = Gy;

  const d2_inf_x = Gx + K * g / 2 + d2_despI_x;
  const d2_inf_y = Gy;


  if (K1 > K2) { K3 = K2 } else { K3 = K1 }

  const d1_sup_x = d1_inf_x - K3 * Coef_lon_diag * Math.cos(Ang1);
  const d1_sup_y = d1_inf_y - K3 * Coef_lon_diag * Math.sin(Ang1);

  const d2_sup_x = d2_inf_x + K3 * Coef_lon_diag * Math.cos(Ang2);
  const d2_sup_y = d2_inf_y - K3 * Coef_lon_diag * Math.sin(Ang2);


  // Dibuja recuadro de ventana gráfica
  /* Dibuja_Linea (ctx, 0, 0, canvas.width, 0, "rgb(25, 25, 212)", 1, 0, 0)
   Dibuja_Linea (ctx, canvas.width, 0, canvas.width, canvas.height, "rgb(25, 25, 212)", 1, 0, 0);
   Dibuja_Linea (ctx, canvas.width, canvas.height, 0, canvas.height, "rgb(25, 25, 212)", 1, 0, 0);
   Dibuja_Linea (ctx, 0, canvas.height, 0, 0, "rgb(25, 25, 212)", 1, 0, 0)
   */


  // Dibuja cordón
  Dibuja_Linea(ctx, c_izq_x, c_izq_y + h0_c / 2 * K, c_der_x, c_der_y + h0_c / 2 * K, "#000000", 2, 0, 0);
  Dibuja_Linea(ctx, c_izq_x, c_izq_y - h0_c / 2 * K, c_der_x, c_der_y - h0_c / 2 * K, "#000000", 2, 0, 0);
  Dibuja_Linea(ctx, c_izq_x, c_izq_y + 1.5 * h0_c / 2 * K, c_izq_x, c_izq_y - 1.5 * h0_c / 2 * K, "#4B4B4B", 1, 6, 4);
  Dibuja_Linea(ctx, c_der_x, c_der_y + 1.5 * h0_c / 2 * K, c_der_x, c_der_y - 1.5 * h0_c / 2 * K, "#4B4B4B", 1, 6, 4);

  ctx.beginPath();
  ctx.fillStyle = "#054205";
  ctx.font = "15px Arial";
  ctx.textAlign = "right";
  ctx.fillText(c_perf, c_der_x - 5, c_der_y + h0_c / 2 * K - 5);

  ctx.save();
  ctx.textAlign = "left";
  ctx.translate(d1_sup_x - d1_despS_x + 5 * Math.cos(Math.PI / 4 - Ang1), d1_sup_y + d1_despS_y - 5 * Math.sin(Math.PI / 4 - Ang1));
  ctx.rotate(Ang1);
  ctx.fillText(d1_perf, 0, 0);
  ctx.restore();


  ctx.save();
  ctx.textAlign = "right";
  ctx.translate(d2_sup_x + d2_despS_x - 5 * Math.cos(Math.PI / 4 - Ang2), d2_sup_y + d2_despS_y - 5 * Math.sin(Math.PI / 4 - Ang2));
  ctx.rotate(-Ang2);
  ctx.fillText(d2_perf, 0, 0);
  ctx.restore();

  ctx.closePath;


  // DIBUJA DIAGONALES
  // Corte ejes de barras
  y1 = d1_inf_y;
  x1 = d1_inf_x;
  m1 = Math.tan(Math.PI - Ang1);
  y2 = d2_inf_y;
  x2 = d2_inf_x;
  m2 = Math.tan(Ang2);
  Corte_rectas(y1, x1, m1, q_d1, y2, x2, m2, q_d2);
  var { Corte_x: Corte_Ejes_x, Corte_y: Corte_Ejes_y } = Corte_rectas(y1, x1, m1, q_d1, y2, x2, m2, q_d2);


  // Dibuja ejes de diagonales
  Dibuja_Linea(ctx, c_izq_x, c_izq_y, c_der_x, c_der_y, "#000000", 1, 12, 6);
  Dibuja_Linea(ctx, Corte_Ejes_x, Corte_Ejes_y, d1_sup_x, d1_sup_y, "#000000", 1, 12, 6);
  Dibuja_Linea(ctx, Corte_Ejes_x, Corte_Ejes_y, d2_sup_x, d2_sup_y, "#000000", 1, 12, 6);


  // Corte de diagonales
  y1 = d1_inf_y;
  x1 = d1_inf_x + d1_despI_x;
  m1 = Math.tan(Math.PI - Ang1);
  y2 = d2_inf_y;
  x2 = d2_inf_x - d2_despI_x;
  m2 = Math.tan(Ang2);
  Corte_rectas(y1, x1, m1, q_d1, y2, x2, m2, q_d2);
  var { Corte_x: Corte_diag_x, Corte_y: Corte_diag_y } = Corte_rectas(y1, x1, m1, q_d1, y2, x2, m2, q_d2);


  // Dibuja diagonales
  if (g >= 0) {
    // Dibuja diagonal 1 
    Dibuja_Linea(ctx, d1_inf_x + d1_despI_x, d1_inf_y, d1_sup_x + d1_despS_x, d1_sup_y - d1_despS_y, 0, 2, 0, 0);
    Dibuja_Linea(ctx, d1_inf_x - d1_despI_x, d1_inf_y, d1_sup_x - d1_despS_x, d1_sup_y + d1_despS_y, 0, 2, 0, 0);

    // Dibuja diagonal 2 
    Dibuja_Linea(ctx, d2_inf_x - d2_despI_x, d2_inf_y, d2_sup_x - d2_despS_x, d2_sup_y - d2_despS_y, 0, 2, 0, 0);
    Dibuja_Linea(ctx, d2_inf_x + d2_despI_x, d2_inf_y, d2_sup_x + d2_despS_x, d2_sup_y + d2_despS_y, 0, 2, 0, 0);
  } else {
    switch (d_solapa) {
      case "d1_solapa_d2":
        // Dibuja diagonal 1 
        Dibuja_Linea(ctx, Corte_diag_x, Corte_diag_y, d1_sup_x + d1_despS_x, d1_sup_y - d1_despS_y, 0, 2, 0, 0);
        Dibuja_Linea(ctx, d1_inf_x + d1_despI_x, d1_inf_y, Corte_diag_x, Corte_diag_y, 0, 1, 4, 2);
        Dibuja_Linea(ctx, d1_inf_x - d1_despI_x, d1_inf_y, d1_sup_x - d1_despS_x, d1_sup_y + d1_despS_y, 0, 2, 0, 0);

        // Dibuja diagonal 2 
        Dibuja_Linea(ctx, d2_inf_x - d2_despI_x, d2_inf_y, d2_sup_x - d2_despS_x, d2_sup_y - d2_despS_y, 0, 2, 0, 0);
        Dibuja_Linea(ctx, d2_inf_x + d2_despI_x, d2_inf_y, d2_sup_x + d2_despS_x, d2_sup_y + d2_despS_y, 0, 2, 0, 0);
        break;
      case "d2_solapa_d1":
        // Dibuja diagonal 1 
        Dibuja_Linea(ctx, d1_inf_x + d1_despI_x, d1_inf_y, d1_sup_x + d1_despS_x, d1_sup_y - d1_despS_y, 0, 2, 0, 0);
        Dibuja_Linea(ctx, d1_inf_x - d1_despI_x, d1_inf_y, d1_sup_x - d1_despS_x, d1_sup_y + d1_despS_y, 0, 2, 0, 0);

        // Dibuja diagonal 2 
        Dibuja_Linea(ctx, Corte_diag_x, Corte_diag_y, d2_sup_x - d2_despS_x, d2_sup_y - d2_despS_y, 0, 2, 0, 0);
        Dibuja_Linea(ctx, d2_inf_x - d2_despI_x, d2_inf_y, Corte_diag_x, Corte_diag_y, 0, 1, 4, 2);
        Dibuja_Linea(ctx, d2_inf_x + d2_despI_x, d2_inf_y, d2_sup_x + d2_despS_x, d2_sup_y + d2_despS_y, 0, 2, 0, 0);
        break;
    }
  }

  Dibuja_Linea(ctx, d1_sup_x - 1.5 * d1_despS_x, d1_sup_y + 1.5 * d1_despS_y, d1_sup_x + 1.5 * d1_despS_x, d1_sup_y - 1.5 * d1_despS_y, "#4B4B4B", 1, 6, 4);
  Dibuja_Linea(ctx, d2_sup_x + 1.5 * d2_despS_x, d2_sup_y + 1.5 * d2_despS_y, d2_sup_x - 1.5 * d2_despS_x, d2_sup_y - 1.5 * d2_despS_y, "#4B4B4B", 1, 6, 4);


  // Dibuja pìe de cuadro
  ctx.beginPath();
  ctx.textAlign = "center";
  ctx.fillStyle = "#000000";
  ctx.font = "25px Arial";
  if ((q_d1 == 90) || (q_d2 == 90)) {
    ctx.fillText("Unión en N", canvas.width / 2, canvas.height * 0.98);
  } else {
    ctx.fillText("Unión en K", canvas.width / 2, canvas.height * 0.98);
  }
  ctx.closePath;


  // Circulos con ángulos
  ctx.beginPath();
  ctx.lineWidth = 1;
  ctx.setLineDash([]);
  ctx.arc(d1_inf_x - d1_despI_x, d1_inf_y, 30, Math.PI, Math.PI + Ang1);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(d2_inf_x + d2_despI_x, d2_inf_y, 30, -Ang2, 0);
  ctx.stroke();

  ctx.font = "20px Arial";
  ctx.textAlign = "right";
  ctx.fillText(q_d1 + "°", d1_inf_x - d1_despI_x - 35, d1_inf_y - 5);
  ctx.textAlign = "left";
  ctx.fillText(q_d2 + "°", d2_inf_x + d2_despI_x + 35, d2_inf_y - 5);
  ctx.closePath;

  // Cota de holgura
  ctx.beginPath();
  Dibuja_Linea(ctx, Gx - K * g / 2, Gy - 50, Gx + K * g / 2, Gy - 50, "rgb(10, 10, 173)", 2, 0, 0);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(Gx - K * g / 2, Gy - 50, 3, 0, 2 * Math.PI);
  ctx.arc(Gx + K * g / 2, Gy - 50, 3, 0, 2 * Math.PI);
  ctx.fill();

  Dibuja_Linea(ctx, Gx - K * g / 2, Gy, Gx - K * g / 2, Gy - 50, "rgb(10, 10, 173)", 1, 4, 3);
  Dibuja_Linea(ctx, Gx + K * g / 2, Gy, Gx + K * g / 2, Gy - 50, "rgb(10, 10, 173)", 1, 4, 3);

  ctx.font = "20px Arial";
  ctx.fillStyle = "rgb(10, 10, 173)";
  ctx.textAlign = "center";
  if (g) {
    ctx.fillText(g.toFixed(0), Gx, Gy - 55);
  }
  ctx.stroke();
  ctx.closePath;


  // Cota de excentricidad
  ctx.beginPath();
  ctx.fillStyle = "#8B0000";
  Dibuja_Linea(ctx, Corte_Ejes_x + 75, Corte_Ejes_y, Corte_Ejes_x + 75, c_der_y, "#8B0000", 2, 0, 0);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(Corte_Ejes_x, Corte_Ejes_y, 3, 0, 2 * Math.PI);
  ctx.fill();
  ctx.closePath;

  ctx.beginPath();
  ctx.arc(Corte_Ejes_x + 75, Corte_Ejes_y, 3, 0, 2 * Math.PI);
  ctx.arc(Corte_Ejes_x + 75, c_der_y, 3, 0, 2 * Math.PI);
  ctx.fill();

  Dibuja_Linea(ctx, Corte_Ejes_x, Corte_Ejes_y, Corte_Ejes_x + 75, Corte_Ejes_y, "#8B0000", 1, 4, 3);
  //Dibuja_Linea (ctx, Corte_Ejes_x,c_der_y, Corte_Ejes_x+75, c_der_y, "#8B0000", 1, 4, 3);

  ctx.font = "20px Arial";
  ctx.fillStyle = "#8B0000";
  if (ee) {
    ctx.fillText(ee.toFixed(0), Corte_Ejes_x + 95, (Corte_Ejes_y + c_der_y) / 2 + 8);
  }
  // ctx.stroke();
}


(function () {
  const $win = $("#canvasWindow");
  const $titlebar = $win.find(".window-titlebar");
  const $canvas = $("#myCanvas");

  // ---- Canvas setup (crisp rendering with devicePixelRatio) ----
  function resizeCanvasToCssSize() {
    const dpr = window.devicePixelRatio || 1;
    const rect = $canvas[0].getBoundingClientRect();
    $canvas[0].width = Math.round(rect.width);
    $canvas[0].height = Math.round(rect.height);
    const ctx = $canvas[0].getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (ultimo_dibujo) redraw(...ultimo_dibujo);
  }


  window.addEventListener("resize", resizeCanvasToCssSize);
  resizeCanvasToCssSize();

  // ---- Minimize / Close ----
  $("#minBtn").on("click", function () {
    $win.toggleClass("minimized");
  });

  $("#closeBtn").on("click", function () {
    $win.hide();
  });

  // ---- Bring to front on click (simple z-index bump) ----
  let topZ = 1080;
  $win.on("mousedown touchstart", function () {
    topZ += 1;
    $win.css("z-index", topZ);
  });

  // ---- Dragging (mouse + touch) ----
  let dragging = false;
  let startX = 0, startY = 0;
  let originLeft = window.contentW0, originTop = 0;

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function pointerPosition(e) {
    const oe = e.originalEvent;
    if (oe.touches && oe.touches.length) {
      return { x: oe.touches[0].clientX, y: oe.touches[0].clientY };
    }
    return { x: e.clientX, y: e.clientY };
  }

  $titlebar.on("mousedown touchstart", function (e) {
    // Don't start drag when clicking buttons
    if ($(e.target).closest("button").length) return;

    dragging = true;
    const pos = pointerPosition(e);
    startX = pos.x;
    startY = pos.y;

    const offset = $win.offset();
    originLeft = offset.left - $(window).scrollLeft();
    originTop = offset.top - $(window).scrollTop();

    e.preventDefault();
  });

  $(document).on("mousemove touchmove", function (e) {
    if (!dragging) return;

    const pos = pointerPosition(e);
    const dx = pos.x - startX;
    const dy = pos.y - startY;

    const winW = $win.outerWidth();
    const winH = $win.outerHeight();
    const maxLeft = window.innerWidth - winW;
    const maxTop = window.innerHeight - winH;

    const newLeft = clamp(originLeft + dx, 0, Math.max(0, maxLeft));
    const newTop = clamp(originTop + dy, 0, Math.max(0, maxTop));

    $win.css({ left: newLeft + "px", top: newTop + "px" });
    e.preventDefault();
  });

  $(document).on("mouseup touchend touchcancel", function () {
    dragging = false;
  });
})();
