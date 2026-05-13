//Diego González Basanta
//FUNCIONALIDAD DEL MENÚ DESPLEGABLE

//Primero guardo en CONSTANTES el botón y el menú para que JavaScript sepa quiénes son.
//Uso el ID que les puse en el HTML.
const botonMenu = document.getElementById('btn-menu');
const menuDesplegable = document.getElementById('menu-desplegable');

// Le digo al botón que esté atento a cuando alguien le haga un 'click'.
botonMenu.addEventListener('click', function() {
    //El 'toggle' es como un interruptor de la luz.
    //Si tiene la clase 'activo' se la quita, si no la tiene se la pone
    menuDesplegable.classList.toggle('activo');
});


//LA GALERÍA(CON INTERCAMBIO DE FOTOS)

//Capturamos la imagen grande usando su clase
const imagenPrincipal = document.querySelector('.img-principal');
//Capturamos TODAS las imágenes pequeñas dentro de galeria-secundaria(parecido a un Array)
const miniaturas = document.querySelectorAll('.galeria-secundaria img');

/*Como tengo varias fotos pequeñas, uso un 'forEach' para que JavaScript le ponga un "vigilante" de clicks a cada una de ellas por separado.*/
miniaturas.forEach(function(miniatura) {
    miniatura.addEventListener('click', function(event) {
        
        //Algoritmo de intercambio de atributos

        // 1. Guardamos la ruta de la imagen principal obteniendo el atributo 'src'
        const rutaArriba = imagenPrincipal.getAttribute('src');
        
        // 2.Guardamos la ruta de la foto pequeña que acabamos de pinchar con 'event.target'
        const rutaAbajo = event.target.getAttribute('src');
        
        // 3.Hago el intercambio
        //La foto de arriba ahora será la que hemos pinchado
        imagenPrincipal.setAttribute('src', rutaAbajo);
        //La foto pequeña que hemos pinchado ahora será la que estaba arriba
        event.target.setAttribute('src', rutaArriba);

        //Se fuerza el ancho de la imagen grande a 300px para que no se deforme
        imagenPrincipal.style.width = "300px";
        imagenPrincipal.style.height = "auto";
    });
});


//LA CALCULADORA(CON IVA)
const formulario = document.getElementById('form-calculadora');
const inputCantidad = document.getElementById('cantidad');
const selectTipo = document.getElementById('tipo');
const divResultado = document.getElementById('resultado-texto');

//Saber cuando el usuario le da al botón de "Calcular Total"
formulario.addEventListener('submit', function(event) {
    
    //Esto es para que la página no se recargue sola al darle al botón
    event.preventDefault();

    //Convertimos los textos en números para poder calcular
    //'parseInt' los convierte en números reales
    const cantidad = parseInt(inputCantidad.value);
    //'parseFloat' se usa si el precio tiene decimales
    const precioBase = parseFloat(selectTipo.value);

    //Compruebo que no hayan puesto letras o números negativos
    if (isNaN(cantidad) || cantidad <= 0) {
        divResultado.innerHTML = "Introduce una cantidad válida.";
        return; //Si hay error, se detiene aquí
    }

    //Calculo el total(multiplico por 1.21 para sumar el 21% de IVA)
    const subtotal = cantidad * precioBase;
    const totalConIva = subtotal * 1.21;

    //Escribo el resultado en el HTML.
    //'.toFixed(2)' es para que solo salgan dos decimales(los céntimos)
    divResultado.innerHTML = `Total con IVA: ${totalConIva.toFixed(2)}€`;
});


//REGISTRO
const formRegistro = document.getElementById('form-registro');
const inputNombre = document.getElementById('nombre');

//El evento 'submit' SOLO llega aquí si el correo es válido(HTML5 bloquea si falta la '@')
formRegistro.addEventListener('submit', function(event) {
    
    //Cojo el nombre y le quito los espacios vacíos con '.trim()'.
    const nombre = inputNombre.value.trim();

    //Compruebo si el nombre tiene menos de 3 letras con '.length'.
    if (nombre.length < 3) {
        event.preventDefault(); //Si es muy corto, cancelo el envío del formulario
        alert("El nombre debe tener al menos 3 caracteres."); //Popup de aviso
        return; //Paro la ejecución
    }

    //Si todo ha ido bien (el correo lo comprueba el HTML solo con el '@'), aviso de que se ha enviado y limpio las cajas del formulario
    event.preventDefault(); //Evitamos que la página se recargue
    
    //Mostramos el mensaje de éxito
    alert("¡Registro enviado con éxito!");
    
    //Borro lo que haya escrito el usuario para dejarlo limpio
    formRegistro.reset();
});

