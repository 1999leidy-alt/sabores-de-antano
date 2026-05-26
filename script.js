function cambiarIdioma(idioma) {
    document.documentElement.lang = idioma;
    // Guardamos la elección del usuario en la memoria del navegador
    localStorage.setItem('idiomaPreferido', idioma);

    const traducciones = {
        en: {
            nav_menu: "MENU \u25BE",
            nav_platos: "TRADITIONAL DISHES",
            nav_ingre: "TRADITIONAL INGREDIENTS",
            saludo_mañana: "Hello! Welcome to the Mexican gastronomic experience.",
            saludo_tarde: "!Ready! To discover the taste of Mexico.",
            saludo_noche: "!Come on! Try the delicious food of Mexico.",
            
            tit_inicio: "Mexican Culture & Flavor",
            sub_inicio: "The Living Heritage of Mexico",
            
            tit_platos: "Ancient Flavors",
            tit_ingre: "Sacred Treasures",
            t1: "Al Pastor Tacos: The Crown Jewel",
            t2: "Poblano Mole: Flavor Alchemy",
            i1: "Corn: Heart of Life",
            i2: "Chili: Identity and Pantheon of Flavors",
            i3: "Beans: Nutritional Pillar"
        },
        es: {
            nav_menu: "MENÚ \u25BE",
            nav_platos: "PLATOS TRADICIONALES",
            nav_ingre: "INGREDIENTES TRADICIONALES",
            saludo_mañana: "¡Hola! Bienvenidos a la experiencia gastronómica mexicana.",
            saludo_tarde: "¡¡Listos! Para descubrir el sabor de México.",
            saludo_noche: "¡¡vamos! prueba lo rico de mexico ",
            
            tit_inicio: "Cultura y Sabor Mexicano",
            sub_inicio: "El Patrimonio Vivo de México",
            tit_platos: "Sabores de Antaño",
            tit_ingre: "Tesoros de la Tierra",
            t1: "Tacos al Pastor: La Joya de la Corona",
            t2: "Mole Poblano: Alquimia de Sabores",
            i1: "El Maíz: Corazón de la Vida",
            i2: "El Chile: Identidad y Panteón de Sabores",
            i3: "El Frijol: Pilar Nutricional"
        }
    };

    const t = traducciones[idioma];

    // --- TRADUCCIÓN DEL MENÚ ---
    const btnMenu = document.getElementById("btn-menu-texto");
    if (btnMenu) btnMenu.innerHTML = t.nav_menu;

    // Traduce los enlaces dentro del submenú
    const linkPlatos = document.getElementById("link-platos");
    if (linkPlatos) linkPlatos.innerText = t.nav_platos;

    const linkIngre = document.getElementById("link-ingredientes");
    if (linkIngre) linkIngre.innerText = t.nav_ingre;

    // --- SALUDO DINÁMICO ---
    const saludoElem = document.getElementById("saludo-dinamico");
    if (saludoElem) {
        const hora = new Date().getHours();
        if (hora < 12) saludoElem.innerText = t.saludo_mañana;
        else if (hora < 18) saludoElem.innerText = t.saludo_tarde;
        else saludoElem.innerText = t.saludo_noche;
    }

    // --- TÍTULOS Y CONTENIDO ---
    const h1 = document.getElementById("tituloPagina");
    if (h1) {
        if (document.getElementById("subtitulo")) h1.innerText = t.tit_inicio;
        else if (document.getElementById("t1")) h1.innerText = t.tit_platos;
        else if (document.getElementById("i1")) h1.innerText = t.tit_ingre;
    }

    if (document.getElementById("subtitulo")) document.getElementById("subtitulo").innerText = t.sub_inicio;
    if (document.getElementById("t1")) document.getElementById("t1").innerText = t.t1;
    if (document.getElementById("t2")) document.getElementById("t2").innerText = t.t2;
    if (document.getElementById("i1")) document.getElementById("i1").innerText = t.i1;
    if (document.getElementById("i2")) document.getElementById("i2").innerText = t.i2;
    if (document.getElementById("i3")) document.getElementById("i3").innerText = t.i3;
}

window.onload = function() {
    const main = document.querySelector('main');
    if (main) {
        const p = document.createElement('p');
        p.id = "saludo-dinamico";
        p.style = "text-align: center; color: #8b1509; font-weight: bold; margin: 20px 0; font-family: 'Poppins', sans-serif;";
        main.prepend(p);
        
        // CORRECCIÓN: Busca si hay un idioma guardado, si no, usa 'es' por defecto.
        const idiomaGuardado = localStorage.getItem('idiomaPreferido') || 'es';
        cambiarIdioma(idiomaGuardado); 
    }

    // CORRECCIÓN MÍNIMA: Cambiado a addEventListener para asegurar compatibilidad en Inicio
    const itemMenu = document.getElementById('item-menu-principal');
    const submenu = document.getElementById('submenu-principal');
    if (itemMenu && submenu) {
        itemMenu.addEventListener('mouseover', () => {
            submenu.style.display = 'block';
        });
        itemMenu.addEventListener('mouseout', () => {
            submenu.style.display = 'none';
        });
    }

    // SLIDER AUTOMÁTICO (Solo se ejecuta si existe la clase .slides en el documento)
    if (document.querySelector('.slides')) {
        setInterval(() => {
            moverSlider(1);
        }, 3000); 
    }
};

let currentSlide = 0;
function moverSlider(direccion) {
    const slides = document.querySelector('.slides');
    if (slides) {
        const total = document.querySelectorAll('.slide-img').length;
        if (total > 0) {
            currentSlide = (currentSlide + direccion + total) % total;
            slides.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
    }
}