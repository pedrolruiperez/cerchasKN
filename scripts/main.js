/*/ var C_HOL_1_d1, C_HOL_1_d1_a, C_HOL_1_d1_b, Comp_HOL_1_d1, Comprobacion_HOL_1_d1, Cumple_HOL_1_d1;
 var C_HOL_1_d2, C_HOL_1_d2_a, C_HOL_1_d2_b, Comp_HOL_1_d2, Comprobacion_HOL_1_d2, Cumple_HOL_1_d2;
 var C_HOL_2_d1_a, C_HOL_2_d1_b, Comp_HOL_2_d1, Cumple_HOL_2_d1, Comprobacion_HOL_2_d1;
 var C_HOL_2_d2_a, C_HOL_2_d2_b, Comp_HOL_2_d2, Cumple_HOL_2_d2, Comprobacion_HOL_2_d2;
 var C_HOL_3_d1, Comp_HOL_3_d1, Cumple_HOL_3_d1, Comprobacion_HOL_3_d1; 
 var C_HOL_3_d2, Comp_HOL_3_d2, Cumple_HOL_3_d2, Comprobacion_HOL_3_d2;
 var C_HOL_3_c, Comp_HOL_3_c, Cumple_HOL_3_c, Comprobacion_HOL_3_c;
 var C_HOL_4_c_a, C_HOL_4_c_b, Comp_HOL_4_c, Cumple_HOL_4_c, Comprobacion_HOL_4_c;
 var C_HOL_5_c, Comp_HOL_5_c, Cumple_HOL_5_c, Comprobacion_HOL_5_c;
 var C_HOL_6_d1, Comp_HOL_6_d1, Cumple_HOL_6_d1, Comprobacion_HOL_6_d1;
 var C_HOL_6_d2, Comp_HOL_6_d2, Cumple_HOL_6_d2, Comprobacion_HOL_6_d2;
 var C_HOL_6_c, Comp_HOL_6_c, Cumple_HOL_6_c, Comprobacion_HOL_6_c;
 
 
 var  C_SOL_1_d1, C_SOL_1_d1_a, C_SOL_1_d1_b, Comp_SOL_1_d1, Cumple_SOL_1_d1, Comprobacion_SOL_1_d1;
 var  C_SOL_1_d2, C_SOL_1_d2_a, C_SOL_1_d2_b, Comp_SOL_1_d2, Cumple_SOL_1_d2, Comprobacion_SOL_1_d2;
 var C_SOL_2_d1_a, C_SOL_2_d1_b, Comp_SOL_2_d1, Cumple_SOL_2_d1, Comprobacion_SOL_2_d1;
 var C_SOL_2_d2_a, C_SOL_2_d2_b, Comp_SOL_2_d2, Cumple_SOL_2_d2, Comprobacion_SOL_2_d2;
 var C_SOL_3_d1, Comp_SOL_3_d1, Cumple_SOL_3_d1, Comprobacion_SOL_3_d1;
 var C_SOL_3_d2, Comp_SOL_3_d2, Cumple_SOL_3_d2, Comprobacion_SOL_3_d2;
 var C_SOL_3_c, Comp_SOL_3_c, Cumple_SOL_3_c, Comprobacion_SOL_3_c;
 var Comp_SOL_4, Cumple_SOL_4, Comprobacion_SOL_4;
 var C_SOL_5_d, Comp_SOL_5_d_a, Comp_SOL_5_d_b, Cumple_SOL_5_d_a, Cumple_SOL_5_d_b, Comprobacion_SOL_5_d_a, Comprobacion_SOL_5_d_b
 */

function callBackGForm(data) {
   function Comprueba_Geom_Holgura() {
      var Comprobado;
      // COMPROBACIONES CON HOLGURA
      // Comprobaciones GEOMETRICAS Tabla A26.7.8: 
      // Comprobacion 1: 
      C_HOL_1_d1 = b0_d1 / b0_c;
      if (perfil_d1 == "CHS") {
         C_HOL_1_d1_a = 0.40;
         C_HOL_1_d1_b = 0.80;
         Comp_HOL_1_d1 = "Diag. 1: 0.40 ≤ Ø<sub>1</sub>/b<sub>0</sub> ≤ 0.80</sub>";
         Comprobacion_HOL_1_d1 = Comp_HOL_1_d1 + " <b> ⟶ </b> " + (C_HOL_1_d1_a.toFixed(2)).toString() + " ≤ <b>" + (C_HOL_1_d1.toFixed(2)).toString() + "</b> ≤ " + (C_HOL_1_d1_b.toFixed(2)).toString();
         Cumple_HOL_1_d1 = (C_HOL_1_d1_a <= C_HOL_1_d1) && (C_HOL_1_d1 <= C_HOL_1_d1_b);
      } else {
         C_HOL_1_d1_a = 0.35;
         C_HOL_1_d1_b = 0.1 + 0.01 * b0_c / t_c;
         Comp_HOL_1_d1 = "Diag. 1: 0.35 ≤ b<sub>1</sub>/b<sub>0</sub> ≥ 0.1+0.01·b<sub>0</sub>/t<sub>0</sub>";
         Comprobacion_HOL_1_d1 = Comp_HOL_1_d1 + " <b> ⟶ </b> " + (C_HOL_1_d1_a.toFixed(2)).toString() + " ≤ <b>" + (C_HOL_1_d1.toFixed(2)).toString() + "</b> ≥ " + (C_HOL_1_d1_b.toFixed(2)).toString();
         Cumple_HOL_1_d1 = (C_HOL_1_d1_a <= C_HOL_1_d1) && (C_HOL_1_d1 >= C_HOL_1_d1_b);
      }

      C_HOL_1_d2 = b0_d2 / b0_c
      if (perfil_d2 == "CHS") {
         C_HOL_1_d2_a = 0.40;
         C_HOL_1_d2_b = 0.80;
         Comp_HOL_1_d2 = "Diag. 2: 0.40 ≤ Ø<sub>2</sub>/b<sub>0</sub> ≤ 0.80</sub>";
         Comprobacion_HOL_1_d2 = Comp_HOL_1_d2 + " <b> ⟶ </b> " + (C_HOL_1_d2_a.toFixed(2)).toString() + " ≤ <b>" + (C_HOL_1_d2.toFixed(2)).toString() + "</b> ≤ " + (C_HOL_1_d2_b.toFixed(2)).toString();
         Cumple_HOL_1_d2 = (C_HOL_1_d2_a <= C_HOL_1_d2) && (C_HOL_1_d2 <= C_HOL_1_d2_b);
      } else {
         C_HOL_1_d2_a = 0.35;
         C_HOL_1_d2_b = 0.1 + 0.01 * b0_c / t_c;
         Comp_HOL_1_d2 = "Diag. 2: 0.35 ≤ b<sub>2</sub>/b<sub>0</sub> ≥ 0.1+0.01·b<sub>0</sub>/t<sub>0</sub>";
         Comprobacion_HOL_1_d2 = Comp_HOL_1_d2 + " <b> ⟶ </b> " + (C_HOL_1_d2_a.toFixed(2)).toString() + " ≤ <b>" + (C_HOL_1_d2.toFixed(2)).toString() + "</b> ≥ " + (C_HOL_1_d2_b.toFixed(2)).toString();
         Cumple_HOL_1_d2 = (C_HOL_1_d2_a <= C_HOL_1_d2) && (C_HOL_1_d2 >= C_HOL_1_d2_b);
      }

      // Comprobacion 2:
      C_HOL_2_d1_a = b0_d1 / t_d1;
      C_HOL_2_d1_b = h0_d1 / t_d1;
      if (Ned_d1 < 0) {
         if (perfil_d1 == "CHS") {
            Comp_HOL_2_d1 = "Diag. 1: COMPRIMIDA y CHS: debe ser Clase 1 <b> ⟶ </b> es Clase <b>" + Clase_d1 + "</b>";
            Cumple_HOL_2_d1 = (Clase_d1 == 1);
            Comprobacion_HOL_2_d1 = Comp_HOL_2_d1;
         } else {
            Comp_HOL_2_d1 = "Diag. 1: COMPRIMIDA b<sub>1</sub>/t<sub>1</sub> ≤ 35 y h<sub>1</sub>/t<sub>1</sub> ≤ 35" + " y ser Clase 1 ó 2)";
            Cumple_HOL_2_d1 = ((C_HOL_2_d1_a <= 35) && (C_HOL_2_d1_b <= 35) && (Clase_d1 < 3));
            Comprobacion_HOL_2_d1 = Comp_HOL_2_d1 + " <b> ⟶  " + C_HOL_2_d1_a.toFixed(2).toString() + "</b> ≤ 35  y <b>" + C_HOL_2_d1_b.toFixed(2).toString() + "</b> ≤ 35 y es Clase <b>" + Clase_d1 + "</b>";
         }
      } else {
         if (perfil_d1 == "CHS") {
            Comp_HOL_2_d1 = "Diag. 1: TRACCIONADA Ø<sub>1</sub>/t<sub>1</sub> ≤ 50";
            Cumple_HOL_2_d1 = (C_HOL_2_d1_a <= 50);
            Comprobacion_HOL_2_d1 = Comp_HOL_2_d1 + " <b> ⟶ " + C_HOL_2_d1_a.toFixed(2).toString() + "</b> ≤ 50";
         } else {
            Comp_HOL_2_d1 = "Diag. 1: TRACCIONADA b<sub>1</sub>/t<sub>1</sub> ≤ 35 y h<sub>1</sub>/t<sub>1</sub> ≤ 35";
            Cumple_HOL_2_d1 = ((C_HOL_2_d1_a <= 35) && (C_HOL_2_d1_b <= 35));
            Comprobacion_HOL_2_d1 = Comp_HOL_2_d1 + " <b> ⟶  " + C_HOL_2_d1_a.toFixed(2).toString() + "</b> ≤ 35  y <b>" + C_HOL_2_d1_b.toFixed(2).toString() + "</b> ≤ 35";
         }
      }

      C_HOL_2_d2_a = b0_d2 / t_d2;
      C_HOL_2_d2_b = h0_d2 / t_d2;
      if (Ned_d2 < 0) {
         if (perfil_d2 == "CHS") {
            Comp_HOL_2_d2 = "Diag. 2: COMPRIMIDA y CHS: debe ser Clase 1 <b> ⟶ </b> es Clase <b>" + Clase_d2 + "</b>";
            Cumple_HOL_2_d2 = (Clase_d2 == 1);
            Comprobacion_HOL_2_d2 = Comp_HOL_2_d2;
         } else {
            Comp_HOL_2_d2 = "Diag. 2: COMPRIMIDA b<sub>2</sub>/t<sub>2</sub> ≤ 35 y h<sub>2</sub>/t<sub>2</sub> ≤ 35 " + " y ser Clase 1 ó 2";
            Cumple_HOL_2_d2 = ((C_HOL_2_d2_a <= 35) && (C_HOL_2_d2_b <= 35) && (Clase_d2 < 3));
            Comprobacion_HOL_2_d2 = Comp_HOL_2_d2 + " <b> ⟶ " + C_HOL_2_d2_a.toFixed(2).toString() + "</b> ≤ 35  y <b>" + C_HOL_2_d2_b.toFixed(2).toString() + "</b> ≤ 35   y es Clase <b>" + Clase_d2.toString() + "</b>";
         }
      } else {
         if (perfil_d2 == "CHS") {
            Comp_HOL_2_d2 = "Diag. 2: TRACCIONADA Ø<sub>2</sub>/t<sub>2</sub> ≤ 50";
            Cumple_HOL_2_d2 = (C_HOL_2_d2_a <= 50);
            Comprobacion_HOL_2_d2 = Comp_HOL_2_d2 + " <b> ⟶ </b> " + C_HOL_2_d2_a.toFixed(2).toString() + "≤ 50";
         } else {
            Comp_HOL_2_d2 = "Diag. 2: TRACCIONADA b<sub>2</sub>/t<sub>2</sub> ≤ 35 y h<sub>2</sub>/t<sub>2</sub> ≤ 35";
            Cumple_HOL_2_d2 = ((C_HOL_2_d2_a <= 35) && (C_HOL_2_d2_b <= 35));
            Comprobacion_HOL_2_d2 = Comp_HOL_2_d2 + " <b> ⟶ " + C_HOL_2_d2_a.toFixed(2).toString() + "</b> ≤ 35  y <b>" + C_HOL_2_d2_b.toFixed(2).toString() + "</b> ≤ 35";
         }
      }

      // Comprobacion 3: 
      C_HOL_3_d1 = h0_d1 / b0_d1;
      if (perfil_d1 == "CHS") {
         Comp_HOL_3_d1 = "Diag. 1: 0.50 ≤ Ø<sub>1</sub>/Ø<sub>1</sub> ≤ 2.00";
      } else {
         Comp_HOL_3_d1 = "Diag. 1: 0.50 ≤ h<sub>1</sub>/b<sub>1</sub> ≤ 2.00";
      }
      Comprobacion_HOL_3_d1 = Comp_HOL_3_d1 + " <b> ⟶ </b> 0.50 ≤ <b>" + (C_HOL_3_d1.toFixed(2)).toString() + "</b> ≤ 2.00";
      Cumple_HOL_3_d1 = (0.50 <= C_HOL_3_d1) && (C_HOL_3_d1 <= 2);

      C_HOL_3_d2 = h0_d2 / b0_d2;
      if (perfil_d2 == "CHS") {
         Comp_HOL_3_d2 = "Diag. 2: 0.50 ≤ Ø<sub>2</sub>/Ø<sub>2</sub> ≤ 2.00";
      } else {
         Comp_HOL_3_d2 = "Diag. 2: 0.50 ≤ h<sub>2</sub>/b<sub>2</sub> ≤ 2.00";
      }
      Comprobacion_HOL_3_d2 = Comp_HOL_3_d2 + " <b> ⟶ </b> 0.50 ≤ <b>" + (C_HOL_3_d2.toFixed(2)).toString() + "</b> ≤ 2.00";
      Cumple_HOL_3_d2 = (0.50 <= C_HOL_3_d2) && (C_HOL_3_d2 <= 2);

      C_HOL_3_c = h0_c / b0_c
      Comp_HOL_3_c = "Cordón: 0.50 ≤ h<sub>0</sub>/b<sub>0</sub> ≤ 2.00";
      Comprobacion_HOL_3_c = Comp_HOL_3_c + " <b> ⟶ </b> 0.50 ≤ <b>" + (C_HOL_3_c.toFixed(2)).toString() + "</b> ≤ 2.00";
      Cumple_HOL_3_c = (0.50 <= C_HOL_3_c) && (C_HOL_3_c <= 2);

      // Comprobacion 4: 
      C_HOL_4_c_a = b0_c / t_c;
      C_HOL_4_c_b = h0_c / t_c;
      Comp_HOL_4_c = "Cordón: b<sub>0</sub>/t<sub>0</sub> ≤ 35  y  h<sub>0</sub>/t<sub>0</sub> ≤ 35 y ser Clase 1 ó 2";
      Comprobacion_HOL_4_c = Comp_HOL_4_c + " <b> ⟶ " + (C_HOL_4_c_a.toFixed(2)).toString() + "</b> ≤ 35  y <b>" + (C_HOL_4_c_b.toFixed(2)).toString() + "</b> ≤ 35 y es Clase <b>" + Clase_c.toString() + "</b>";
      Cumple_HOL_4_c = ((C_HOL_4_c_a <= 35) && (C_HOL_4_c_b <= 35) && (Clase_c < 3));

      // Comprobacion 5: 
      C_HOL_5_c = Math.abs(g) / b0_c;
      Comp_HOL_5_c = "Cordón: 0.50·(1-β) ≤ g/b<sub>0</sub> ≤ 1.50·(1-β)";
      Comprobacion_HOL_5_c = Comp_HOL_5_c + " <b> ⟶ </b> " + (0.50 * (1 - beta)).toFixed(4).toString() + " ≤ <b>" + C_HOL_5_c.toFixed(4).toString() + "</b> ≤ " + (1.50 * (1 - beta)).toFixed(4).toString();
      if ((g > t_d1 + t_d2) && (g / b0_c > 1.50 * (1 - beta))) {
         Comprobacion_HOL_5_c = Comprobacion_HOL_5_c + " ⟶ <b> Tratar la unión como dos T o en Y </b>"


      }
      //Cumple_HOL_5_c = ((0.50*(1-beta) <= C_HOL_5_c ) && (C_HOL_5_c <= 1.50*(1-beta)));
      Cumple_HOL_5_c = ((0.50 * (1 - beta)).toPrecision(5) <= C_HOL_5_c.toPrecision(5)) && (C_HOL_5_c.toPrecision(5) <= (1.50 * (1 - beta)).toPrecision(5))


      // Comprobaciones GEOMETRICAS Tabla A26.7.9: 
      // Comprobacion 6:   
      C_HOL_6_d1 = (b0_d1 + b0_d2) / (2 * b0_d1);
      if (perfil_d1 == "CHS") {
         Comp_HOL_6_d1 = "Diag. 1: 0.60 ≤ (Ø<sub>1</sub>+Ø<sub>2</sub>)/2Ø<sub>1</sub> ≤ 1.30";
      } else {
         Comp_HOL_6_d1 = "Diag. 1: 0.60 ≤ (b<sub>1</sub>+b<sub>2</sub>)/2b<sub>1</sub> ≤ 1.30";
      }
      Comprobacion_HOL_6_d1 = Comp_HOL_6_d1 + " <b> ⟶ </b>  0.60 ≤ <b>" + C_HOL_6_d1.toFixed(2).toString() + "</b> ≤ 1.30";
      Cumple_HOL_6_d1 = ((0.60 <= C_HOL_6_d1) && (C_HOL_6_d1 <= 1.30));

      C_HOL_6_d2 = (b0_d1 + b0_d2) / (2 * b0_d2);
      if (perfil_d2 == "CHS") {
         Comp_HOL_6_d2 = "Diag. 2: 0.60 ≤ (Ø<sub>1</sub>+Ø<sub>2</sub>)/2Ø<sub>2</sub> ≤ 1.30";
      } else {
         Comp_HOL_6_d2 = "Diag. 2: 0.60 ≤ (b<sub>1</sub>+b<sub>2</sub>)/2b<sub>2</sub> ≤ 1.30";
      }
      Comprobacion_HOL_6_d2 = Comp_HOL_6_d2 + " <b> ⟶ </b>  0.60 <b>≤ " + C_HOL_6_d2.toFixed(2).toString() + "</b> ≤ 1.30";
      Cumple_HOL_6_d2 = ((0.60 <= C_HOL_6_d2) && (C_HOL_6_d2 <= 1.30));

      C_HOL_6_c = (b0_c / t_c);
      Comp_HOL_6_c = "Cordón: b<sub>0</sub>/t<sub>0</sub>  ≥ 15";
      Comprobacion_HOL_6_c = Comp_HOL_6_c + " <b> ⟶ " + C_HOL_6_c.toFixed(2).toString() + "</b> ≥ 15";
      Cumple_HOL_6_c = (C_HOL_6_c >= 15);

      var Comprobado = Cumple_HOL_1_d1 && Cumple_HOL_1_d2 && Cumple_HOL_2_d1 && Cumple_HOL_2_d2 && Cumple_HOL_3_d1 && Cumple_HOL_3_d2 && Cumple_HOL_3_c && Cumple_HOL_4_c && Cumple_HOL_5_c;

      if (Apto_tabla2) {
         Comprobado = Comprobado && Cumple_HOL_6_d1 && Cumple_HOL_6_d2 && Cumple_HOL_6_c;
      }
      return Comprobado;
   }


   function Comprueba_Geom_Solape() {
      var Comprobado;
      // COMPROBACIONES CON SOLAPE
      // Comprobaciones GEOMETRICAS Tabla A26.7.8: 
      // Comprobacion 1: 
      C_SOL_1_d1 = b0_d1 / b0_c
      if (perfil_d1 == "CHS") {
         C_SOL_1_d1_a = 0.40;
         C_SOL_1_d1_b = 0.80;
         Comp_SOL_1_d1 = "Diag. 1: 0.40 ≤ Ø<sub>1</sub>/b<sub>0</sub> ≤ 0.80";
         Comprobacion_SOL_1_d1 = Comp_SOL_1_d1 + " <b> ⟶ </b>" + (C_SOL_1_d1_a.toFixed(2)).toString() + " ≤ <b>" + (C_SOL_1_d1.toFixed(2)).toString() + "</b> ≤ " + (C_SOL_1_d1_b.toFixed(2)).toString();
         Cumple_SOL_1_d1 = (C_SOL_1_d1_a <= C_SOL_1_d1) && (C_SOL_1_d1 <= C_SOL_1_d1_b);
      } else {
         C_SOL_1_d1_a = 0.25;
         Comp_SOL_1_d1 = "Diag. 1: 0.25 ≤ b<sub>1</sub>/b<sub>0</sub>";
         Comprobacion_SOL_1_d1 = Comp_SOL_1_d1 + " <b> ⟶ </b>" + (C_SOL_1_d1_a.toFixed(2)).toString() + " ≤ <b>" + (C_SOL_1_d1.toFixed(2)).toString() + "</b>";
         Cumple_SOL_1_d1 = C_SOL_1_d1_a <= C_SOL_1_d1;
      }

      C_SOL_1_d2 = b0_d2 / b0_c;
      if (perfil_d2 == "CHS") {
         C_SOL_1_d2_a = 0.40;
         C_SOL_1_d2_b = 0.80;
         Comp_SOL_1_d2 = "Diag. 2: 0.40 ≤ Ø<sub>2</sub>/b<sub>0</sub> ≤ 0.80";
         Comprobacion_SOL_1_d2 = Comp_SOL_1_d2 + " <b> ⟶ </b>" + (C_SOL_1_d2_a.toFixed(2)).toString() + " ≤ <b>" + (C_SOL_1_d2.toFixed(2)).toString() + "</b> ≤ " + (C_SOL_1_d2_b.toFixed(2)).toString();
         Cumple_SOL_1_d2 = (C_SOL_1_d2_a <= C_SOL_1_d2) && (C_SOL_1_d2 <= C_SOL_1_d2_b);
      } else {
         C_SOL_1_d2_a = 0.25;
         C_SOL_1_d2_b = b0_d2 / b0_c;
         Comp_SOL_1_d2 = "Diag. 2: 0.25 ≤ b<sub>2</sub>/b<sub>0</sub>";
         Comprobacion_SOL_1_d2 = Comp_SOL_1_d2 + " <b> ⟶ </b>" + (C_SOL_1_d2_a.toFixed(2)).toString() + " ≤ <b>" + (C_SOL_1_d2.toFixed(2)).toString() + "</b>";
         Cumple_SOL_1_d2 = C_SOL_1_d2_a <= C_SOL_1_d2;
      }

      // Comprobacion 2:
      C_SOL_2_d1_a = b0_d1 / t_d1;
      C_SOL_2_d1_b = h0_d1 / t_d1;
      if (Ned_d1 < 0) {
         Comp_SOL_2_d1 = "Diag. 1: COMPRIMIDA  Tiene que ser Clase 1";
         Cumple_SOL_2_d1 = (Clase_d1 == 1);
         Comprobacion_SOL_2_d1 = Comp_SOL_2_d1 + " <b> ⟶ </b> Es clase <b>" + Clase_d1.toString() + "</b>";
      } else {
         if (perfil_d1 == "CHS") {
            Comp_SOL_2_d1 = "Diag. 1: TRACCIONADA Ø<sub>1</sub>/t<sub>1</sub> ≤ 50";
            Cumple_SOL_2_d1 = (C_SOL_2_d1_a <= 50);
            Comprobacion_SOL_2_d1 = Comp_SOL_2_d1 + " <b> ⟶ " + C_SOL_2_d1_a.toFixed(2).toString() + "</b> ≤ 50";
         } else {
            Comp_SOL_2_d1 = "Diag. 1: TRACCIONADA b<sub>1</sub>/t<sub>1</sub> ≤ 35 y h<sub>1</sub>/t<sub>1</sub> ≤ 35";
            Cumple_SOL_2_d1 = ((C_SOL_2_d1_a <= 35) && (C_SOL_2_d1_b <= 35));
            Comprobacion_SOL_2_d1 = Comp_SOL_2_d1 + " <b> ⟶ " + C_SOL_2_d1_a.toFixed(2).toString() + "</b> ≤ 35  y <b>" + C_SOL_2_d1_b.toFixed(2).toString() + "</b> ≤ 35";
         }
      }

      C_SOL_2_d2_a = b0_d2 / t_d2;
      C_SOL_2_d2_b = h0_d2 / t_d2;
      if (Ned_d2 < 0) {
         Comp_SOL_2_d2 = "Diag. 2: COMPRIMIDA  Tiene que ser Clase 1";
         Cumple_SOL_2_d2 = (Clase_d2 == 1);
         Comprobacion_SOL_2_d2 = Comp_SOL_2_d2 + " <b> ⟶ </b> Es clase <b>" + Clase_d2.toString() + "</b>";;
      } else {
         if (perfil_d2 == "CHS") {
            Comp_SOL_2_d2 = "Diag. 2: TRACCIONADA Ø<sub>2</sub>/t<sub>2</sub> ≤ 50";
            Cumple_SOL_2_d2 = (C_SOL_2_d2_a <= 50);
            Comprobacion_SOL_2_d2 = Comp_SOL_2_d2 + " <b> ⟶ " + C_SOL_2_d2_a.toFixed(2).toString() + "</b> ≤ 50";
         } else {
            Comp_SOL_2_d2 = "Diag. 2: TRACCIONADA b<sub>2</sub>/t<sub>2</sub> ≤ 35 y h<sub>2</sub>/t<sub>2</sub> ≤ 35";
            Cumple_SOL_2_d2 = ((C_SOL_2_d2_a <= 35) && (C_SOL_2_d2_b <= 35));
            Comprobacion_SOL_2_d2 = Comp_SOL_2_d2 + " <b> ⟶ " + C_SOL_2_d2_a.toFixed(2).toString() + "</b> ≤ 35  y <b>" + C_SOL_2_d2_b.toFixed(2).toString() + "</b> ≤ 35";
         }
      }

      // Comprobacion 3: 
      C_SOL_3_d1 = h0_d1 / b0_d1;
      if (perfil_d1 == "CHS") {
         Comp_SOL_3_d1 = "Diag. 1: 0.50 ≤ Ø<sub>1</sub>/Ø<sub>1</sub> ≤ 2.00";
      } else {
         Comp_SOL_3_d1 = "Diag. 1: 0.50 ≤ h<sub>1</sub>/b<sub>1</sub> ≤ 2.00";
      }
      Comprobacion_SOL_3_d1 = Comp_SOL_3_d1 + " <b> ⟶ </b> 0.50 ≤ <b>" + (C_SOL_3_d1.toFixed(2)).toString() + "</b> ≤ 2.00";
      Cumple_SOL_3_d1 = (0.50 <= C_SOL_3_d1) && (C_SOL_3_d1 <= 2);

      C_SOL_3_d2 = h0_d2 / b0_d2;
      if (perfil_d2 == "CHS") {
         Comp_SOL_3_d2 = "Diag. 2: 0.50 ≤ Ø<sub>2</sub>/Ø<sub>2</sub> ≤ 2.00";
      } else {
         Comp_SOL_3_d2 = "Diag. 2: 0.50 ≤ h<sub>2</sub>/b<sub>2</sub> ≤ 2.00";
      }
      Comprobacion_SOL_3_d2 = Comp_SOL_3_d2 + " <b> ⟶ </b> 0.50 ≤ <b>" + (C_SOL_3_d2.toFixed(2)).toString() + "</b> ≤ 2.00";
      Cumple_SOL_3_d2 = (0.50 <= C_SOL_3_d2) && (C_SOL_3_d2 <= 2);

      C_SOL_3_c = h0_c / b0_c;
      Comp_SOL_3_c = "Cordón: 0.50 ≤ h<sub>0</sub>/b<sub>0</sub> ≤ 2.00";
      Comprobacion_SOL_3_c = Comp_SOL_3_c + " <b> ⟶ </b> 0.50 ≤ <b>" + (C_SOL_3_c.toFixed(2)).toString() + "</b> ≤ 2.00";
      Cumple_SOL_3_c = (0.50 <= C_SOL_3_c) && (C_SOL_3_c <= 2)

      // Comprobacion 4: 
      Comp_SOL_4 = "Cordón: debe ser Clase 1 ó 2";
      Comprobacion_SOL_4 = Comp_SOL_4 + " <b> ⟶ </b> Es Clase <b>" + Clase_c + "</b>";
      Cumple_SOL_4 = (Clase_c < 3);

      // Comprobacion 5: 
      Comp_SOL_5_d_b = "Solape: 25% ≤ λ<sub>ov</sub> ≤ λ<sub>ov,lim</sub>";
      if (d_solapa == "d1_solapa_d2") {
         C_SOL_5_d = b0_d1 / b0_d2;
         if ((perfil_d1 == "CHS") || (perfil_d2 == "CHS")) {
            Comp_SOL_5_d_a = "Diagonales: Ø<sub>1</sub>/Ø<sub>2</sub> ≥ 0.75";
         } else {
            Comp_SOL_5_d_a = "Diagonales: b<sub>1</sub>/b<sub>2</sub> ≥ 0.75";
         }
      } else {
         C_SOL_5_d = b0_d2 / b0_d1;
         if ((perfil_d1 == "CHS") || (perfil_d2 == "CHS")) {
            Comp_SOL_5_d_a = "Diagonales: Ø<sub>2</sub>/Ø<sub>1</sub> ≥ 0.75";
         } else {
            Comp_SOL_5_d_a = "Diagonales: b<sub>2</sub>/b<sub>1</sub> ≥ 0.75";
         }
      }
      Comprobacion_SOL_5_d_a = Comp_SOL_5_d_a + " <b> ⟶ " + C_SOL_5_d.toFixed(2).toString() + "</b> ≥ 0.75";
      Comprobacion_SOL_5_d_b = Comp_SOL_5_d_b + " <b> ⟶ </b> 25% ≤ <b>" + landa_ov.toFixed(2).toString() + "%" + "</b> ≤ " + landa_lim.toFixed(2).toString() + "%";
      Cumple_SOL_5_d_a = (C_SOL_5_d >= 0.75);
      Cumple_SOL_5_d_b = (25 <= landa_ov) && (landa_ov <= landa_lim);

      Comprobado = Cumple_SOL_1_d1 && Cumple_SOL_1_d2 && Cumple_SOL_2_d1 && Cumple_SOL_2_d2 && Cumple_SOL_3_d1 && Cumple_SOL_3_d2 && Cumple_SOL_3_c && Cumple_SOL_4 && Cumple_SOL_5_d_a && Cumple_SOL_5_d_b;

      return Comprobado
   }


   function Texto_Comprobacion_Holgura() {
      var Texto_C_H;
      Texto_C_H = `
                 <div> CON <b>HOLGURA</b> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp e = <b>${ee.toFixed(2).toString()}</b> mm. </div>
                 <hr/>
                 <div> <b> Comprobaciones Tabla A26.7.8: </b> <div>
                 <div> &nbsp&nbsp&nbsp&nbsp <b>· Relación entre anchos de las diagonales y del cordón</b></div>
                 <div class="cumple-flex"><span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_HOL_1_d1} </span><span> ${Cumple_HOL_1_d1 ? cumple : no_cumple}  </span></div>
                 <div class="cumple-flex"><span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_HOL_1_d2} </span><span> ${Cumple_HOL_1_d2 ? cumple : no_cumple}  </span></div>
                 <div> &nbsp&nbsp&nbsp&nbsp <b>· Relación entre anchos y cantos de las diagonales y sus espesores</b></div>
                 <div class="cumple-flex"><span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_HOL_2_d1} </span><span> ${Cumple_HOL_2_d1 ? cumple : no_cumple}  </span></div>
                 <div class="cumple-flex"><span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_HOL_2_d2} </span><span> ${Cumple_HOL_2_d2 ? cumple : no_cumple}  </span></div> 
                 <div> &nbsp&nbsp&nbsp&nbsp<b>· Relación entre cantos y anchos de los perfiles</b></div>
                 <div class="cumple-flex"><span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_HOL_3_d1} </span><span> ${Cumple_HOL_3_d1 ? cumple : no_cumple}  </span></div> 
                 <div class="cumple-flex"><span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_HOL_3_d2} </span><span> ${Cumple_HOL_3_d2 ? cumple : no_cumple}  </span></div> 
                 <div class="cumple-flex"><span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_HOL_3_c}  </span><span> ${Cumple_HOL_3_c ? cumple : no_cumple}  </span></div> 
                 <div> &nbsp&nbsp&nbsp&nbsp<b>· Relación entre canto y ancho del cordón y su espesor</b></div>
                 <div class="cumple-flex"><span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_HOL_4_c}  </span><span> ${Cumple_HOL_4_c ? cumple : no_cumple}  </span></div> 
                 <div> &nbsp&nbsp&nbsp&nbsp<b>· Relación entre g y el ancho del cordón</b></div>
                 <div class="cumple-flex"><span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_HOL_5_c}  </span><span> ${Cumple_HOL_5_c ? cumple : no_cumple}  </span></div> 
                 <br>
                 `

      if (Apto_tabla2) {
         Texto_C_H = Texto_C_H + `
                      <div> <b>Comprobaciones Tabla A26.7.9: </b> (por ser las diagonales CHS o SHS) <div>
                      <div class="cumple-flex"> <span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_HOL_6_d1} </span><span> ${Cumple_HOL_6_d1 ? cumple : no_cumple} </span> </div> 
                      <div class="cumple-flex"> <span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_HOL_6_d2} </span><span> ${Cumple_HOL_6_d2 ? cumple : no_cumple} </span> </div> 
                      <div class="cumple-flex"> <span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_HOL_6_c} </span><span> ${Cumple_HOL_6_c ? cumple : no_cumple} </span> </div> 
                      <hr/>
                      `
      }
      return Texto_C_H;
   }


   function Texto_Comprobacion_Solape() {
      var Texto_C_S;
      if (landa_ov < 25) {
         Texto_C_S = `<div class="cumple-flex"> <span>CON <b>SOLAPE </b> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp e = <b> ${ee.toFixed(2).toString()}  </b> mm. &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp λ<sub>ov</sub> = <b>${landa_ov.toFixed(2).toString()} </b> % < 25% </span><span>` + Solape_INSUF + `</span></div><hr/>`
      };

      if (landa_ov > 80) {
         Texto_C_S = `<div class="cumple-flex">  <span> CON <b>SOLAPE </b> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp e = <b> ${ee.toFixed(2).toString()} </b> mm. &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp λ<sub>ov</sub> = <b>${landa_ov.toFixed(2).toString()} </b> % > 80% </span> <span>` + Solape_EXCES + ` <span></div><hr/>`
      };

      if ((landa_ov >= 25) && (landa_ov <= 80)) {
         Texto_C_S = `<div> CON <b>SOLAPE </b> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp e = <b> ${ee.toFixed(2).toString()} mm. </b> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp λ<sub>ov</sub> = <b>${landa_ov.toFixed(2).toString() + "%"} </b></div>`;
         Texto_C_S = Texto_C_S + `
                        <hr/>
                        <div> <b> Comprobaciones Tabla A26.7.8: </b> </div>
                        <div> &nbsp&nbsp<b>· Relación entre anchos de las diagonales y del cordón</b></div>
                        <div class="cumple-flex"> <span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_SOL_1_d1} </span> <span> ${Cumple_SOL_1_d1 ? cumple : no_cumple}  </span></div>
                        <div class="cumple-flex"> <span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_SOL_1_d2} </span> <span> ${Cumple_SOL_1_d2 ? cumple : no_cumple}  </span></div>
                        <div> &nbsp&nbsp<b>· Relación entre anchos y cantos de las diagonales y sus espesores</b></div>
                        <div class="cumple-flex"> <span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_SOL_2_d1} </span> <span> ${Cumple_SOL_2_d1 ? cumple : no_cumple}  </span></div>
                        <div class="cumple-flex"> <span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_SOL_2_d2} </span> <span> ${Cumple_SOL_2_d2 ? cumple : no_cumple}  </span></div>
                        <div> &nbsp&nbsp<b>· Relación entre cantos y anchos de los perfiles</b></div>
                        <div class="cumple-flex"> <span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_SOL_3_d1} </span> <span> ${Cumple_SOL_3_d1 ? cumple : no_cumple}  </span></div>
                        <div class="cumple-flex"> <span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_SOL_3_d2} </span> <span> ${Cumple_SOL_3_d2 ? cumple : no_cumple}  </span></div>
                        <div class="cumple-flex"> <span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_SOL_3_c} </span> <span>  ${Cumple_SOL_3_c ? cumple : no_cumple}  </span></div>
                        <div> &nbsp&nbsp<b>· Relación entre canto y ancho del cordón y su espesor</b></div>
                        <div class="cumple-flex"> <span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_SOL_4} </span> <span>  ${Cumple_SOL_4 ? cumple : no_cumple}  </span></div>
                        <div> &nbsp&nbsp<b>· Relación entre los anchos de las diagonales y limites del solape</b></div>
                        <div class="cumple-flex"> <span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_SOL_5_d_a} </span> <span> ${Cumple_SOL_5_d_a ? cumple : no_cumple}  </span></div>
                        `

         if (Cumple_SOL_5_d_b) {
            Texto_C_S = Texto_C_S + `<div class="cumple-flex"> <span>&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_SOL_5_d_b} </span> <span> ${Cumple_SOL_5_d_b ? cumple : no_cumple} </span> </div>`;
         } else {
            if (landa_ov < 25) { Texto_C_S = Texto_C_S + `<div class="cumple-flex"> <span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_SOL_5_d_b} </span> <span> ${(landa_ov < 25) ? Solape_INSUF : cumple} </span> </div>` };
            if (landa_ov > landa_lim) { Texto_C_S = Texto_C_S + `<div class="cumple-flex"> <span> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp ${Comprobacion_SOL_5_d_b} </span> <span> ${(landa_ov > landa_lim) ? Solape_EXCES : cumple} </span> </div>` };
         }
      }

      return Texto_C_S;
   }


   function Formulas_Holgura() {
      var Texto_F_H;
      // Formulas de resistencia de calculo con HOLGURA
      Formula_Hol_1_d1 = Math.abs(8.9 * Kn * fy_c * Math.pow(t_c / 10, 2) * Math.sqrt(gamma) / Math.sin(q_d1 * Math.PI / 180) * beta / coef_m5) * (1 + (Math.PI / 4 - 1) * (perfil_d1 == "CHS"));
      Formula_Hol_1_d2 = Math.abs(8.9 * Kn * fy_c * Math.pow(t_c / 10, 2) * Math.sqrt(gamma) / Math.sin(q_d2 * Math.PI / 180) * beta / coef_m5) * (1 + (Math.PI / 4 - 1) * (perfil_d2 == "CHS"));

      Formula_Hol_2_d1 = Math.abs(fy_c * Av / (Math.sqrt(3) * Math.sin(q_d1 * Math.PI / 180)) / coef_m5) /*   * (1 + (Math.PI / 4 - 1) * (perfil_d1 == "CHS"));   REVISAR CON LUIS*/
      Formula_Hol_2_d2 = Math.abs(fy_c * Av / (Math.sqrt(3) * Math.sin(q_d2 * Math.PI / 180)) / coef_m5) /*   * (1 + (Math.PI / 4 - 1) * (perfil_d2 == "CHS"));   REVISAR CON LUIS*/
      Formula_Hol_2_c = Math.abs((A_c - Av) * fy_c + Av * fy_c * Math.sqrt(1 - Math.pow(Ved_c_T / Vrd_c, 2))) / coef_m5;

      Formula_Hol_3_d1 = Math.abs(fy_d1 * (t_d1 / 10) * (2 * h0_d1 / 10 - 4 * t_d1 / 10 + b0_d1 / 10 + beff_d1 / 10) / coef_m5) * (1 + (Math.PI / 4 - 1) * (perfil_d1 == "CHS"));
      Formula_Hol_3_d2 = Math.abs(fy_d2 * (t_d2 / 10) * (2 * h0_d2 / 10 - 4 * t_d2 / 10 + b0_d2 / 10 + beff_d2 / 10) / coef_m5) * (1 + (Math.PI / 4 - 1) * (perfil_d2 == "CHS"));

      Formula_Hol_4_d1 = fy_c * (t_c / 10) / (Math.sqrt(3) * Math.sin(q_d1 * Math.PI / 180)) * (2 * (h0_d1 / 10) / Math.sin(q_d1 * Math.PI / 180) + b0_d1 / 10 + bep_d1 / 10) / coef_m5 * (1 + (Math.PI / 4 - 1) * (perfil_d1 == "CHS"));
      Formula_Hol_4_d2 = fy_c * (t_c / 10) / (Math.sqrt(3) * Math.sin(q_d2 * Math.PI / 180)) * (2 * (h0_d2 / 10) / Math.sin(q_d2 * Math.PI / 180) + b0_d2 / 10 + bep_d2 / 10) / coef_m5 * (1 + (Math.PI / 4 - 1) * (perfil_d2 == "CHS"));

      // Comprobaciones RESISTENCIA con HOLGURA
      Cumple_Formula_Hol_1_d1 = (Formula_Hol_1_d1 >= Math.abs(Ned_d1));
      Compr_Formula_Hol_1_d1 = "&nbsp&nbspN<sub>1,Rd</sub> = <b>" + Formula_Hol_1_d1.toFixed(2).toString() + "</b> kN ≥ " + Math.abs(Ned_d1.toFixed(2)).toString() + " kN&nbsp&nbsp";
      Cumple_Formula_Hol_1_d2 = (Formula_Hol_1_d2 >= Math.abs(Ned_d2));
      Compr_Formula_Hol_1_d2 = "&nbsp&nbspN<sub>2,Rd</sub> = <b>" + Formula_Hol_1_d2.toFixed(2).toString() + "</b> kN ≥ " + Math.abs(Ned_d2.toFixed(2)).toString() + " kN&nbsp&nbsp";

      Cumple_Formula_Hol_2_d1 = (Formula_Hol_2_d1 >= Math.abs(Ned_d1));
      Compr_Formula_Hol_2_d1 = "&nbsp&nbspN<sub>1,Rd</sub> = <b>" + Formula_Hol_2_d1.toFixed(2).toString() + "</b> kN ≥ " + Math.abs(Ned_d1.toFixed(2)).toString() + " kN&nbsp&nbsp";
      Cumple_Formula_Hol_2_d2 = (Formula_Hol_2_d2 >= Math.abs(Ned_d2));
      Compr_Formula_Hol_2_d2 = "&nbsp&nbspN<sub>2,Rd</sub> = <b>" + Formula_Hol_2_d2.toFixed(2).toString() + "</b> kN ≥ " + Math.abs(Ned_d2.toFixed(2)).toString() + " kN&nbsp&nbsp";
      Cumple_Formula_Hol_2_c = (Formula_Hol_2_c >= Math.abs(Ned_c));
      Compr_Formula_Hol_2_c = "&nbsp&nbspN<sub>0,Rd</sub> = <b>" + Formula_Hol_2_c.toFixed(2).toString() + "</b> kN ≥ " + Math.abs(Ned_c.toFixed(2)).toString() + " kN&nbsp&nbsp";

      Cumple_Formula_Hol_3_d1 = (Formula_Hol_3_d1 >= Math.abs(Ned_d1));
      Compr_Formula_Hol_3_d1 = "&nbsp&nbspN<sub>1,Rd</sub> = <b>" + Formula_Hol_3_d1.toFixed(2).toString() + "</b> kN ≥ " + Math.abs(Ned_d1.toFixed(2)).toString() + " kN&nbsp&nbsp";
      Cumple_Formula_Hol_3_d2 = (Formula_Hol_3_d2 >= Math.abs(Ned_d2));
      Compr_Formula_Hol_3_d2 = "&nbsp&nbspN<sub>2,Rd</sub> = <b>" + Formula_Hol_3_d2.toFixed(2).toString() + "</b> kN ≥ " + Math.abs(Ned_d2.toFixed(2)).toString() + " kN&nbsp&nbsp";

      Cumple_Formula_Hol_4_d1 = (Formula_Hol_4_d1 >= Math.abs(Ned_d1));
      Compr_Formula_Hol_4_d1 = "&nbsp&nbspN<sub>1,Rd</sub> = <b>" + Formula_Hol_4_d1.toFixed(2).toString() + "</b> kN ≥ " + Math.abs(Ned_d1.toFixed(2)).toString() + " kN&nbsp&nbsp";
      Cumple_Formula_Hol_4_d2 = (Formula_Hol_4_d2 >= Math.abs(Ned_d2));
      Compr_Formula_Hol_4_d2 = "&nbsp&nbspN<sub>2,Rd</sub> = <b>" + Formula_Hol_4_d2.toFixed(2).toString() + "</b> kN ≥ " + Math.abs(Ned_d2.toFixed(2)).toString() + " kN&nbsp&nbsp";

      Texto_F_H = ` 
                    <div> CON <b>HOLGURA</b> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp e = <b>${ee.toFixed(2).toString()}</b> mm.</div>
                    <hr/>
                    <div> <b> Resistencias de cálculo Tabla ${Apto_tabla2 ? "A26.7.10" : "A26.7.12"}: </b> <div>
                    `
      if (Apto_tabla2) {
         Texto_F_H = Texto_F_H + `<div> &nbsp&nbsp Solo se comprueba la rotura de la cara del cordón por ser las diagonales SHS o CHS y el cordon SHS <div>`
      }
      document.getElementById('eq-holgura1-aux').innerHTML = `
                    <div class="cumple-flex"> <span>  ${Compr_Formula_Hol_1_d1}  </span><span>${Cumple_Formula_Hol_1_d1 ? cumple : no_cumple}  </span></div>
                    <div class="cumple-flex"> <span>  ${Compr_Formula_Hol_1_d2}  </span><span>${Cumple_Formula_Hol_1_d2 ? cumple : no_cumple}  </span></div>
                    `

      document.getElementById("eq-holgura1").style.display = "block";

      if (Apto_tabla2 != true) {
         document.getElementById('eq-holgura2-aux').innerHTML = `
                      <div class="cumple-flex"> <span>  ${Compr_Formula_Hol_2_d1}  </span><span>${Cumple_Formula_Hol_2_d1 ? cumple : no_cumple}  </span></div>
                      <div class="cumple-flex"> <span>  ${Compr_Formula_Hol_2_d2}  </span><span>${Cumple_Formula_Hol_2_d2 ? cumple : no_cumple}  </span></div>
                      `
         document.getElementById("eq-holgura2").style.display = "block";

         document.getElementById('eq-holgura3-aux').innerHTML = `
                      <div class="cumple-flex"> <span>  ${Compr_Formula_Hol_2_c}  </span><span>${Cumple_Formula_Hol_2_c ? cumple : no_cumple}  </span></div>
                      `
         document.getElementById("eq-holgura3").style.display = "block";

         document.getElementById('eq-holgura4-aux').innerHTML = `
                      <div class="cumple-flex"> <span>  ${Compr_Formula_Hol_3_d1}  </span><span>${Cumple_Formula_Hol_3_d1 ? cumple : no_cumple}  </span></div>
                      <div class="cumple-flex"> <span>  ${Compr_Formula_Hol_3_d2}  </span><span>${Cumple_Formula_Hol_3_d2 ? cumple : no_cumple}  </span></div>
                      `
         document.getElementById("eq-holgura4").style.display = "block";

         if (beta <= (1 - 1 / gamma)) {
            document.getElementById('eq-holgura5-aux').innerHTML = `
                         <div class="cumple-flex"> <span>  ${Compr_Formula_Hol_4_d1}  </span><span>${Cumple_Formula_Hol_4_d1 ? cumple : no_cumple}  </span></div>
                         <div class="cumple-flex"> <span>  ${Compr_Formula_Hol_4_d2}  </span><span>${Cumple_Formula_Hol_4_d2 ? cumple : no_cumple}  </span></div>
                         `
            document.getElementById("eq-holgura5").style.display = "block";
         }
      }
      document.getElementById("card_2").style.display = "flex"
      document.getElementById("out_2").innerHTML = Texto_F_H;
   }

   function Formulas_Solape() {
      var Texto_F_S;
      Formula_Sol_1_d1 = fy_d1 * t_d1 / 10 * (beff_d1 + beov + 2 * h0_d1 * landa_ov / 50 - 4 * t_d1) / 10 / coef_m5 * (1 + (Math.PI / 4 - 1) * (perfil_d1 == "CHS"));
      Formula_Sol_1_d2 = fy_d2 * t_d2 / 10 * (beff_d2 + beov + 2 * h0_d2 * landa_ov / 50 - 4 * t_d2) / 10 / coef_m5 * (1 + (Math.PI / 4 - 1) * (perfil_d2 == "CHS"));
      Formula_Sol_2_d1 = fy_d1 * t_d1 / 10 * (beff_d1 + beov + 2 * h0_d1 - 4 * t_d1) / 10 / coef_m5 * (1 + (Math.PI / 4 - 1) * (perfil_d1 == "CHS"));
      Formula_Sol_2_d2 = fy_d2 * t_d2 / 10 * (beff_d2 + beov + 2 * h0_d2 - 4 * t_d2) / 10 / coef_m5 * (1 + (Math.PI / 4 - 1) * (perfil_d2 == "CHS"));
      Formula_Sol_3_d1 = fy_d1 * t_d1 / 10 * (b0_d1 + beov + 2 * h0_d1 - 4 * t_d1) / 10 / coef_m5 * (1 + (Math.PI / 4 - 1) * (perfil_d1 == "CHS"));
      Formula_Sol_3_d2 = fy_d2 * t_d2 / 10 * (b0_d2 + beov + 2 * h0_d2 - 4 * t_d2) / 10 / coef_m5 * (1 + (Math.PI / 4 - 1) * (perfil_d2 == "CHS"));
      // La diagonal solapada (j) tiene la misma eficiencia que la que solapa (i): nota *) de la tabla A26.7.10
      const k12 = (A_d2 * fy_d2) / (A_d1 * fy_d1);
      if (d_solapa == "d1_solapa_d2") {
         Formula_Sol_1_d2 = Formula_Sol_1_d1 * k12;
         Formula_Sol_2_d2 = Formula_Sol_2_d1 * k12;
         Formula_Sol_3_d2 = Formula_Sol_3_d1 * k12;
      } else {
         Formula_Sol_1_d1 = Formula_Sol_1_d2 / k12;
         Formula_Sol_2_d1 = Formula_Sol_2_d2 / k12;
         Formula_Sol_3_d1 = Formula_Sol_3_d2 / k12;
      }

      // Comprobaciones RESISTENCIA con SOLAPE
      Cumple_Formula_Sol_1_d1 = (Formula_Sol_1_d1 >= Math.abs(Ned_d1));
      Compr_Formula_Sol_1_d1 = "&nbsp&nbspN<sub>1,Rd</sub> = <b>" + Formula_Sol_1_d1.toFixed(2).toString() + "</b> kN ≥ " + Math.abs(Ned_d1.toFixed(2)).toString() + " kN&nbsp&nbsp";

      Cumple_Formula_Sol_1_d2 = (Formula_Sol_1_d2 >= Math.abs(Ned_d2));
      Compr_Formula_Sol_1_d2 = "&nbsp&nbspN<sub>2,Rd</sub> = <b>" + Formula_Sol_1_d2.toFixed(2).toString() + "</b> kN ≥ " + Math.abs(Ned_d2.toFixed(2)).toString() + " kN&nbsp&nbsp";

      Cumple_Formula_Sol_2_d1 = (Formula_Sol_2_d1 >= Math.abs(Ned_d1));
      Compr_Formula_Sol_2_d1 = "&nbsp&nbspN<sub>1,Rd</sub> = <b>" + Formula_Sol_2_d1.toFixed(2).toString() + "</b> kN ≥ " + Math.abs(Ned_d1.toFixed(2)).toString() + " kN&nbsp&nbsp";

      Cumple_Formula_Sol_2_d2 = (Formula_Sol_2_d2 >= Math.abs(Ned_d2));
      Compr_Formula_Sol_2_d2 = "&nbsp&nbspN<sub>2,Rd</sub> = <b>" + Formula_Sol_2_d2.toFixed(2).toString() + "</b> kN ≥ " + Math.abs(Ned_d2.toFixed(2)).toString() + " kN&nbsp&nbsp";

      Cumple_Formula_Sol_3_d1 = (Formula_Sol_3_d1 >= Math.abs(Ned_d1));
      Compr_Formula_Sol_3_d1 = "&nbsp&nbspN<sub>1,Rd</sub> = <b>" + Formula_Sol_3_d1.toFixed(2).toString() + "</b> kN ≥ " + Math.abs(Ned_d1.toFixed(2)).toString() + " kN&nbsp&nbsp";

      Cumple_Formula_Sol_3_d2 = (Formula_Sol_3_d2 >= Math.abs(Ned_d2));
      Compr_Formula_Sol_3_d2 = "&nbsp&nbspN<sub>2,Rd</sub> = <b>" + Formula_Sol_3_d2.toFixed(2).toString() + "</b> kN ≥ " + Math.abs(Ned_d2.toFixed(2)).toString() + " kN&nbsp&nbsp";

      Texto_F_S = `<div class="cumple-flex"> <span> CON <b>SOLAPE </b> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp e = <b> ${ee.toFixed(2).toString()} </b> mm. &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp λ<sub>ov</sub> = <b>${landa_ov.toFixed(2).toString() + "%"}`
      if (landa_ov < 25) {
         Texto_F_S = Texto_F_S + ` </b></span><span>${Solape_INSUF}</span></div>`
      };

      if (landa_ov > 80) {
         Texto_F_S = Texto_F_S + ` </b> </span> <span>${Solape_EXCES} </span> </div>`
      };

      if ((landa_ov >= 25) && (landa_ov <= 80)) {
         Texto_F_S = `<div> CON <b>SOLAPE </b> &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp e = <b> ${ee.toFixed(2).toString()} </b> mm. &nbsp&nbsp&nbsp&nbsp&nbsp&nbsp λ<sub>ov</sub> = <b> ${landa_ov.toFixed(2).toString() + "%"} </b>`
      };

      Texto_F_S = Texto_F_S + ` <hr/> `

      if ((25 <= landa_ov) && (landa_ov < 50)) {
         Texto_F_S = Texto_F_S + `
                         <div> <b> Resistencias de cálculo Tabla A26.7.10: </b> <div>
                         <div> &nbsp&nbsp<b>· Rotura del elemento de arriostramiento: </b> </div>
                         <div> &nbsp&nbsp&nbsp&nbsp 25% ≤ <b>${landa_ov.toFixed(2).toString() + "% </b> < 50%"}
                         `

         document.getElementById('eq-solape1-aux').innerHTML = `
                         <div class="cumple-flex"> <span>  ${Compr_Formula_Sol_1_d1}  </span><span>${Cumple_Formula_Sol_1_d1 ? cumple : no_cumple}  </span></div>
                         <div class="cumple-flex"> <span>  ${Compr_Formula_Sol_1_d2}  </span><span>${Cumple_Formula_Sol_1_d2 ? cumple : no_cumple}  </span></div>
                         `
         document.getElementById("eq-solape1").style.display = "flex";
      }

      if ((50 <= landa_ov) && (landa_ov < 80)) {
         Texto_F_S = Texto_F_S + `
                          <div> <b> Resistencias de cálculo Tabla A26.7.10: </b> <div>
                          <div> &nbsp&nbsp<b>· Rotura del elemento de arriostramiento: </b> </div>
                          <div> &nbsp&nbsp&nbsp&nbsp 50% ≤ <b>${landa_ov.toFixed(2).toString() + "% </b> < 80%"}
                          `

         document.getElementById('eq-solape2-aux').innerHTML = `
                          <div class="cumple-flex"> <span>  ${Compr_Formula_Sol_2_d1}  </span><span>${Cumple_Formula_Sol_2_d1 ? cumple : no_cumple}  </span></div>
                          <div class="cumple-flex"> <span>  ${Compr_Formula_Sol_2_d2}  </span><span>${Cumple_Formula_Sol_2_d2 ? cumple : no_cumple}  </span></div>
                          `
         document.getElementById("eq-solape2").style.display = "flex";
      }

      if (80 <= landa_ov) {
         Texto_F_S = Texto_F_S + `
                          <div> <b> Resistencias de cálculo Tabla A26.7.10: </b> <div>
                          <div> &nbsp&nbsp<b>· Rotura del elemento de arriostramiento: </b> </div>
                          <div> &nbsp&nbsp&nbsp&nbsp 80% ≤ <b>${landa_ov.toFixed(2).toString() + "%</b>"}
                          `

         document.getElementById('eq-solape3-aux').innerHTML = `
                          <div class="cumple-flex"> <span>  ${Compr_Formula_Sol_3_d1}  </span><span>${Cumple_Formula_Sol_3_d1 ? cumple : no_cumple}  </span></div>
                          <div class="cumple-flex"> <span>  ${Compr_Formula_Sol_3_d2}  </span><span>${Cumple_Formula_Sol_3_d2 ? cumple : no_cumple}  </span></div>
                          `
         document.getElementById("eq-solape3").style.display = "flex";
      }

      document.getElementById("card_2").style.display = "flex"
      document.getElementById("out_2").innerHTML = Texto_F_S;
   }


   function Texto_Excentricidad() {
      var Texto_exc;
      Texto_exc = `
                  <div> La excentricidad e = <b>${ee.toFixed(2).toString()} </b> mm. es <b> EXCESIVA. </b> </div>
                  <div> No se cumple la condición: &nbsp -0.55 ≤ e/h<sub>0</sub> ≤ 0.25, ya que e/h<sub>0</sub> = <b>${(ee / h0_c).toFixed(3).toString()} </b> </div>
                  <br>
                  <div> Esta excentricidad no es despreciable y hay que considerar el momento generado en el nudo por la misma. </div>
                  `
      if (ee < 0) {
         Texto_exc = Texto_exc + `<div> Para disminuirla, habria que disminuir el canto del cordón o separar mas los perfiles de arriostramiento </div>`
      } else {
         Texto_exc = Texto_exc + `<div> Para disminuirla, habria que aumentar el canto del cordón o juntar mas los perfiles de arriostramiento. </div>`
      }
      return Texto_exc;
   }

   function Muestra_Variables_aux() {
      var Texto_VA;
      Texto_VA = `
                <div> &alpha; = ${alfa.toFixed(4).toString()} <div>
                <div> &beta; = ${beta.toFixed(4).toString()} <div>
                <div> &gamma; = ${gamma.toFixed(4).toString()} <div>
                <div> A<sub>V</sub> = ${Av.toFixed(4).toString()} cm<sup>2</sup> <div>
                <br/>
                <div> b<sub>eff,1</sub> = ${beff_d1.toFixed(4).toString()} mm <div>
                <div> b<sub>eff,2</sub> = ${beff_d2.toFixed(4).toString()} mm <div>
                <div> b<sub>ep,1</sub> = ${bep_d1.toFixed(4).toString()} mm <div>
                <div> b<sub>ep,2</sub> = ${bep_d2.toFixed(4).toString()} mm <div>
                <div> b<sub>eov</sub> = ${beov.toFixed(4).toString()} mm <div>
                <br/>
                <div> N<sub>0, Ed</sub> = ${Ned_c}  kN <div>
                <div> N<sub>0, Rd</sub> = ${Nrd_c}  kN <div>
                <div> V<sub>0, Ed</sub> = ${Ved_c_T.toFixed(2).toString()}  kN <div>
                <div> V<sub>0, Rd</sub> = ${Vrd_c.toFixed(2).toString()}  kN <div>
                <div> M<sub>0, Ed</sub> = ${Med_c.toFixed(2).toString()}  kN·cm <div>
                <div> M<sub>0, Rd</sub>= ${Mrd_c.toFixed(2).toString()}  kN·cm <div>
                <br/>
                <div> n = ${n.toFixed(3).toString()} <div>
                <div> K<sub>n</sub> = ${Kn.toFixed(3).toString()} <div>
                <div> S<sub>1</sub>=  ${So_d1.toFixed(3).toString()} <div>
                <div> S<sub>2</sub>=  ${So_d2.toFixed(3).toString()} <div>
                <div> S<sub>0</sub>=  ${So_c.toFixed(3).toString()} <div>
                `
      document.getElementById("out_4").innerHTML = Texto_VA;
   }

   function Recomendaciones() {
      var Texto_Recom;
      Texto_Recom = "Esta ventana está actualmente en PROCESO";
      if (holgura) {


      }

      document.getElementById("out_3").innerHTML = Texto_Recom;
   }



   // Constantes independientes del input
   const fy_235 = 23.5
   const fy_275 = 27.5
   const fy_355 = 35.5

   // Aquí puedes hacer cualquier operación sobre los inputs del formulario
   const acero_d1 = data.get('d1_acero');    // Tipo acero diagonal 1
   const acero_d2 = data.get('d2_acero');    // Tipo acero diagonal 1
   const acero_c = data.get('c_acero');      // Tipo acero cordon
   const perfil_d1 = data.get('d1_perfil');  // Tipo perfil diagonal 1
   const perfil_d2 = data.get('d2_perfil');  // Tipo perfil diagonal 2
   const perfil_c = data.get('c_perfil');    // Tipo perfil cordon
   const dim_d1 = data.get('d1_dim');        // Perfil diagonal 1
   const dim_d2 = data.get('d2_dim');        // Perfil diagonal 2
   const dim_c = data.get('c_dim');          // Perfil cordon

   let full_perfil_d1 = perfiles[perfil_d1].find(({ perfil }) => perfil == dim_d1); // perfil_d1 es la diagonal 1 con todas la caracteristicas geometricas
   if (!full_perfil_d1) {
      full_perfil_d1 = perfiles[perfil_d1][0];
      document.getElementById("d1_dim").value = full_perfil_d1.perfil;
   }
   let full_perfil_d2 = perfiles[perfil_d2].find(({ perfil }) => perfil == dim_d2) // perfil_d2 es la diagonal 1 con todas la caracteristicas geometricas
   if (!full_perfil_d2) {
      full_perfil_d2 = perfiles[perfil_d2][0];
      document.getElementById("d2_dim").value = full_perfil_d2.perfil;
   }
   let full_perfil_c = perfiles[perfil_c].find(({ perfil }) => perfil == dim_c)    // perfil_c  es el cordon     con todas la caracteristicas geometricas
   if (!full_perfil_c) {
      full_perfil_c = perfiles[perfil_c][0];
      document.getElementById("c_dim").value = full_perfil_c.perfil;
   }
   console.log({ full_perfil_d1, full_perfil_d2, full_perfil_c })

   const q_d1 = parseFloat(data.get('d1_q'));   // angulo θ de la diagonal 1 con el cordon
   const q_d2 = parseFloat(data.get('d2_q'));   // angulo θ de la diagonal 2 con el cordon
   const j_d1 = parseFloat(data.get('d1_j'));   // angulo φ de la seccion de la diagonal 1
   const j_d2 = parseFloat(data.get('d2_j'));   // angulo φ de la seccion de la diagonal 2
   const j_c = parseFloat(data.get('c_j'));     // angulo φ de la seccion del cordon
   const Ned_d1 = parseFloat(data.get('d1_ned'));  // Axil de la diagonal 1
   const Ned_d2 = parseFloat(data.get('d2_ned'));  // Axil de la diagonal 2
   const Ned_c = parseFloat(data.get('c_ned'));    // Axil del cordon
   const Med_d1 = 100 * parseFloat(data.get('d1_med'));  // Momento de la diagonal 1
   const Med_d2 = 100 * parseFloat(data.get('d2_med'));  // Momento de la diagonal 2
   const Med_c = 100 * parseFloat(data.get('c_med'));    // Momento del cordon
   const Ved_d1 = parseFloat(data.get('d1_ved'));  // Cortante de la diagonal 1
   const Ved_d2 = parseFloat(data.get('d2_ved'));  // Cortante de la diagonal 2
   const Ved_c = parseFloat(data.get('c_ved'));    // Cortante del cordon
   const g = parseFloat(data.get('g'));           // Separacion
   const coef_m5 = data.get('coef_m5');           // Coef. seguridad 
   const t_d1 = full_perfil_d1.T;                  // espesor de la diagonal 1
   const t_d2 = full_perfil_d2.T;                  // espesor de la diagonal 
   const t_c = full_perfil_c.T;                    // espesor del cordon
   const h0_d1 = j_d1 == 90 ? full_perfil_d1.B : full_perfil_d1.H;   // intercambia h por b si la diagonal 1 está girada
   const h0_d2 = j_d2 == 90 ? full_perfil_d2.B : full_perfil_d2.H;    // intercambia h por b si la diagonal 2 está girada
   const h0_c = j_c == 90 ? full_perfil_c.B : full_perfil_c.H;       // intercambia h por b si el cordon está girado
   const b0_d1 = j_d1 == 90 ? full_perfil_d1.H : full_perfil_d1.B;  // intercambia b por h si la diagonal 1 está girada
   const b0_d2 = j_d2 == 90 ? full_perfil_d2.H : full_perfil_d2.B;  // intercambia b por h si la diagonal 2 está girada
   const b0_c = j_c == 90 ? full_perfil_c.H : full_perfil_c.B;       // intercambia b por h si el cordon está girado

   const A_d1 = full_perfil_d1.A;                                    // Area seccion de la diagonal 1
   const A_d2 = full_perfil_d2.A;                                    // Area seccion de la diagonal 2
   const A_c = full_perfil_c.A;                                      // Area seccion del cordon
   const So_d1 = j_d1 == 90 ? full_perfil_d1.Welyy : full_perfil_d1.Welxx;                               // Momento elastico de la diagonal 1
   const So_d2 = j_d2 == 90 ? full_perfil_d2.Welyy : full_perfil_d2.Welxx;                               // Momento elastico de la diagonal 2
   const So_c = j_c == 90 ? full_perfil_c.Welyy : full_perfil_c.Welxx;                                 // Momento elastico del cordon
   const ee = (h0_d1 / (2 * Math.sin(q_d1 * Math.PI / 180)) + h0_d2 / (2 * Math.sin(q_d2 * Math.PI / 180)) + g) * Math.sin(q_d1 * Math.PI / 180) * Math.sin(q_d2 * Math.PI / 180) / Math.sin((q_d1 + q_d2) * Math.PI / 180) - h0_c / 2; // excentricidad
   const holgura = (g >= t_d1 + t_d2);
   const exc_exces = (ee / h0_c < -0.55) || (ee / h0_c > 0.25);

   // Este bloque solo se muestra cuando hay solape
   document.getElementById("d1_solapa_d2_block").style.setProperty(
      "display",
      g >= 0 ? "none" : "flex",
      "important"
   );

   const d_solapa = data.get('d_solapa');    // Este value o bien d1_solapa_d2 o d2_solapa_d1  
   const zona_oculta = data.get('zona_oculta') == 'on'; // Vale true cuando el checkbox está clickado      


   var fy_d1, fy_d2, fy_c;
   switch (acero_d1) {
      case "S235":
         fy_d1 = fy_235;
         break;
      case "S275":
         fy_d1 = fy_275;
         break;
      case "S355":
         fy_d1 = fy_355;
         break;
   }

   switch (acero_d2) {
      case "S235":
         fy_d2 = fy_235;
         break;
      case "S275":
         fy_d2 = fy_275;
         break;
      case "S355":
         fy_d2 = fy_355;
         break;
   }

   switch (acero_c) {
      case "S235":
         fy_c = fy_235;
         break;
      case "S275":
         fy_c = fy_275;
         break;
      case "S355":
         fy_c = fy_355;
         break;
   }

   const alfa = ((perfil_d1 != "CHS") && (perfil_d2 != "CHS")) ? Math.sqrt(1 / (1 + 4 * g * g / (3 * t_c * t_c))) : 0;
   const beta = (h0_d1 + b0_d1 + h0_d2 + b0_d2) / (4 * b0_c);
   const gamma = b0_c / (2 * t_c);
   const Av = perfil_c == "CHS" ? 2 * (h0_c / 10) * (t_c / 10) : (2 * (h0_c / 10) + alfa * (b0_c / 10)) * (t_c / 10);
   const beff_d1 = Math.min(10 * fy_c * Math.pow(t_c, 2) / (b0_c * fy_d1 * t_d1) * b0_d1, b0_d1);
   const beff_d2 = Math.min(10 * fy_c * Math.pow(t_c, 2) / (b0_c * fy_d2 * t_d2) * b0_d2, b0_d2);
   const bep_d1 = Math.min(10 * t_c * b0_d1 / b0_c, b0_d1);
   const bep_d2 = Math.min(10 * t_c * b0_d2 / b0_c, b0_d2);

   // Clase de la seccion a compresion (limites de la tabla 5.2 del EC3 parte 1-1). Del lado de la seguridad, se supone toda la seccion comprimida
   function Clase_Seccion(perfil, h, b, t, fy) {
      const eps = Math.sqrt(23.5 / fy);
      let esb, lim;
      if (perfil == "CHS") {
         esb = h / t;                                  // d/t
         lim = [50 * eps * eps, 70 * eps * eps, 90 * eps * eps];
      } else {
         esb = (Math.max(h, b) - 3 * t) / t;           // c/t, con c = h - 3t
         lim = [33 * eps, 38 * eps, 42 * eps];
      }
      if (esb <= lim[0]) return 1;
      if (esb <= lim[1]) return 2;
      if (esb <= lim[2]) return 3;
      return 4;
   }
   const Clase_d1 = Clase_Seccion(perfil_d1, h0_d1, b0_d1, t_d1, fy_d1);
   const Clase_d2 = Clase_Seccion(perfil_d2, h0_d2, b0_d2, t_d2, fy_d2);
   const Clase_c = Clase_Seccion(perfil_c, h0_c, b0_c, t_c, fy_c);
   d1_perf = perfil_d1 + " " + full_perfil_d1.perfil;
   d2_perf = perfil_d2 + " " + full_perfil_d2.perfil;
   c_perf = perfil_c + " " + full_perfil_c.perfil;


   var beov, landa_ov;
   switch (d_solapa) {
      case "d1_solapa_d2":
         beov = Math.min(10 / (b0_d2 / t_d2) * fy_d2 * t_d2 / (fy_d1 * t_d1) * b0_d1, b0_d1);
         landa_ov = Math.abs(g) / (h0_d1 / Math.sin(q_d1 * Math.PI / 180)) * 100;
         break;
      case "d2_solapa_d1":
         beov = Math.min(10 / (b0_d1 / t_d1) * fy_d1 * t_d1 / (fy_d2 * t_d2) * b0_d2, b0_d2)
         landa_ov = Math.abs(g) / (h0_d2 / Math.sin(q_d2 * Math.PI / 180)) * 100;
         break;
   }
   var landa_lim;
   if (zona_oculta) {
      landa_lim = 80
   } else {
      landa_lim = 60
   }

   const Nrd_c = A_c * fy_c;
   const Vrd_c = Av * fy_c / Math.sqrt(3);
   const Mrd_c = So_c * fy_c;
   Ved_c_T = Math.max(Math.abs(Ned_d1) * Math.sin(q_d1 * Math.PI / 180), Math.abs(Ned_d2) * Math.sin(q_d2 * Math.PI / 180)) + Ved_c; // HABLARLO CON LUIS
   const n = (Math.abs(Ned_c) / A_c + Math.abs(Med_c) / So_c) / fy_c;
   if (Ned_c > 0) {
      Kn = 1
   } else {
      Kn = Math.min(1, 1.3 - 0.4 * n / beta)
   }

   const cumple = "<span class='badge bg-success'>CUMPLE </span>";
   const no_cumple = "<span class='badge bg-danger'> NO CUMPLE </span>";
   const Solape_INSUF = "<span class='badge bg-danger'> SOLAPE INSUFICIENTE </span>";
   const Solape_EXCES = "<span class='badge bg-danger'> SOLAPE EXCESIVO </span>";
   const ee_exces = "<span class='badge bg-danger'> EXCENTRICIDAD EXCESIVA </span>";

   // Ejemplo chequeando si d1 y d2 tienen el mismo perfil y poniendo el resultado en el primer panel de contenido
   pretty_print("d1", t_d1, h0_d1, b0_d1, A_d1, So_d1); // ???????????????????????????????
   pretty_print("d2", t_d2, h0_d2, b0_d2, A_d2, So_d2); // ???????????????????????????????
   pretty_print("c", t_c, h0_c, b0_c, A_c, So_c);       // ???????????????????????????????


   var equation_p = document.getElementsByClassName('equation');
   for (i = 0; i < equation_p.length; i++) {
      equation_p[i].style.display = 'none';
   }

   // document.getElementById("card_1").style.display="none"
   document.getElementById("card_2").style.display = "none"


   var Apto_tabla2 = false
   if ((perfil_d1 != "RHS") && (perfil_d2 != "RHS") && perfil_c == "SHS") { Apto_tabla2 = true }; // if ((perfil_c == "SHS") && (perfil_d1 !="RHS") && (perfil_d2 !="RHS")) {Apto_tabla2 = true};

   var Comprobada_GEOMETRIA = false;
   var Comprobada_RESISTENCIA = false;

   if (exc_exces) {
      document.getElementById("out_1").innerHTML = Texto_Excentricidad();
   } else {
      if (g >= 0 && !holgura) {
         document.getElementById("out_1").innerHTML = "<b>HOLGURA INSUFICIENTE:</b> g debe ser al menos t1 + t2 = " + (t_d1 + t_d2).toFixed(2) + " mm " + no_cumple;
      } else if (holgura) {
         Comprobada_GEOMETRIA = Comprueba_Geom_Holgura()
         document.getElementById("out_1").innerHTML = Texto_Comprobacion_Holgura(); // Saca en Card 1 las COMPROBACIONES GEOMETRICAS con HOLGURA     
         if (Comprobada_GEOMETRIA) { Formulas_Holgura(); }
      } else {   // SOLAPE
         Comprobada_GEOMETRIA = Comprueba_Geom_Solape();
         document.getElementById("out_1").innerHTML = Texto_Comprobacion_Solape(); // Saca en Card 1 las COMPROBACIONES GEOMETRICAS con SOLAPE
         if (Comprobada_GEOMETRIA) { Formulas_Solape(); }

      }
   }

   // Card 3 Recomendaciones

   Recomendaciones();

   // Card 4 Variables auxiliares
   Muestra_Variables_aux();





   // repintar el canvas 
   if (window.redraw) { redraw(h0_c, b0_c, t_c, h0_d1, b0_d1, t_d1, h0_d2, b0_d2, t_d2, g, q_d1, q_d2, j_c, j_d1, j_d2, ee, d_solapa); }

}  // acaba callbackGForm sonsoles

