// Constantes
const PESO_APF1 = 0.2;
const PESO_APF2 = 0.2;
const PESO_APF3 = 0.2;
const PESO_EXP = 0.4;
const NOTA_MINIMA_APROBATORIA = 12;

function calcularPromedio() {
    // Limpía los mensajes de error antes de calcular el promedio...
    limpiarErrores();

    // Declarar las variables de entrada
    let apf1, apf2, apf3, exp; // Para el cálculo matemático
    let apf1Texto, apf2Texto, apf3Texto, expTexto; // Para validación individual

    // Declarar las variables de proceso y salida
    let promedio, estado, categoria, salida;
    let errorNota1, errorNota2, errorNota3, errorNota4, flagError;

    // Fase 1: Entrada de datos

    // Obteniendo los datos de las notas como texto para validación
    apf1Texto = document.getElementById("apf1").value;
    apf2Texto = document.getElementById("apf2").value;
    apf3Texto = document.getElementById("apf3").value;
    expTexto = document.getElementById("exp").value;

    // Validar notas individualmente
    errorNota1 = validarNota(apf1Texto);
    errorNota2 = validarNota(apf2Texto);
    errorNota3 = validarNota(apf3Texto);
    errorNota4 = validarNota(expTexto);

    // Evaluar el resultado de la validación de notas
    flagError=false;
    if(errorNota1!="") {
        flagError=true;
        document.getElementById("errorNota1").textContent = errorNota1;
    }
    if(errorNota2!="") {
        flagError=true;
        document.getElementById("errorNota2").textContent = errorNota2;
    }
    if(errorNota3!="") {
        flagError=true;
        document.getElementById("errorNota3").textContent = errorNota3;
    }
    if(errorNota4!="") {
        flagError=true;
        document.getElementById("errorNota4").textContent = errorNota4;
    }

    // Si encontró al menos un error...
    if(flagError) {
        document.getElementById("erroresGenerales").textContent =
            "¡Corrija los errores antes de calcular el promedio!";
        
        // No continua con el resto del programa si hay notas incorrectas
        return;
    }

    // Fase 2: Proceso de datos (despúes de la validación)

    // Convertir las notas de texto en valor numérico
    apf1 = parseFloat(apf1Texto);
    apf2 = parseFloat(apf2Texto);
    apf3 = parseFloat(apf3Texto);
    exp = parseFloat(expTexto);

    // Calcular el promedio
    promedio =
        apf1 * PESO_APF1 +
        apf2 * PESO_APF2 +
        apf3 * PESO_APF3 +
        exp * PESO_EXP;

    // Hallar el estado (APROBADO o DESAPROBADO)
    estado = "";
    if(promedio >= NOTA_MINIMA_APROBATORIA) {
        estado="APROBADO";
    } else {
        estado="DESAPROBADO";
    }

    // Hallar la categoría de desempeño (según rango)
    categoria="";
    if(promedio < 12) {
        // Debe mejorar
        categoria="DEBE MEJORAR";
    } else if(promedio < 15) {
        // Regular
        categoria="REGULAR";
    } else if(promedio < 17) {
        // BUENO
        categoria="BUENO";
    } else if(promedio < 19) {
        // MUY BIEN
        categoria="MUY BIEN";
    } else {
        // EXCELENTE
        categoria="EXCELENTE"
    }

    // Depurar errores
    console.log("apf1: "+apf1);
    console.log("apf2: "+apf2);
    console.log("apf3: "+apf3);
    console.log("exp: "+exp);
    console.log("promedio: "+promedio);
    console.log("estado: "+estado);
    console.log("categoria: "+categoria);

    // Fase 3: Salida de datos

    // alert(
    //     "RESULTADO DE LA EVALUACIÓN\n\n" +
    //     "Nota de APF1 : " +apf1 +"\n" +
    //     "Nota de APF2 : " +apf2 +"\n" +
    //     "Nota de APF3 : " +apf3 +"\n" +
    //     "Nota de Exposición : " +exp +"\n\n"+
    //     "PROMEDIO FINAL : "+promedio.toFixed(0)+"\n"+
    //     "ESTADO : "+estado+"\n"+
    //     "CATEGORIA: "+categoria
    // );
    
    // Construye el HTML de salida para el div resultado
    salida =
        "<h1>Resultado de la Evaluación</h1>" +
        "<b>Promedio final: </b>"+promedio.toFixed(2)+"<br>" +
        "<b>Estado final: </b>"+estado+"<br>"+
        "<b>Desempeño: </b>"+categoria;

    // Envía el HTML de salida al div resultado
    document.getElementById("resultado").innerHTML = salida;
}


// Crear la función de proceso: validarNota
// Esta función devuelve un mensaje de error si la nota es inválida.
// Si la nota es válida devuelve una cadena vacía ("").
function validarNota(notaTexto) {
    // Comprobación 1: Si es campo esta vacio
    let dato = notaTexto.trim(); // Elimina los espacios en blanco
    if(dato==null || dato=="") {
        return "El campo no puede estar vacío."; // Devuelve mensaje y cancela el resto
    }

    // Comprobación 2: Si el dato no es un valor numérico
    let valorNumerico = parseFloat(notaTexto);
    if(isNaN(valorNumerico)) { // Not as Number
        return "Debe ingresar un número válido.";
    }

    // Comprobación 3: Si el valor numerico no está en 
    // el rango de notas válido (0..20)
    if(valorNumerico<0 || valorNumerico>20) {
        return "La nota debe estar entre 0 y 20";
    }

    // Si pasó todas las comprobaciones devuelve una cadena vacía
    return "";
}

// Limpiar los mensajes de error
function limpiarErrores() {
    document.getElementById("errorNota1").textContent="";
    document.getElementById("errorNota2").textContent="";
    document.getElementById("errorNota3").textContent="";
    document.getElementById("errorNota4").textContent="";
    document.getElementById("erroresGenerales").textContent="";
    document.getElementById("resultado").textContent="";
}