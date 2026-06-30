// Confirma que JavaScript está disponible para habilitar el menú interactivo.
document.documentElement.classList.remove("no-js");

// Control accesible del menú de navegación para dispositivos móviles.
const menuToggle = document.querySelector(".navbar__toggle");
const primaryMenu = document.querySelector("#primary-menu");
const mobileBreakpoint = window.matchMedia("(min-width: 48rem)");

/** Cierra el menú y sincroniza sus atributos accesibles. */
const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú de navegación");
    primaryMenu.classList.remove("is-open");
};

/** Alterna el menú móvil desde el botón hamburguesa. */
menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Abrir menú de navegación" : "Cerrar menú de navegación"
    );
    primaryMenu.classList.toggle("is-open", !isOpen);
});

// Al navegar a una sección, el menú deja libre la vista en pantallas pequeñas.
primaryMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
});

// Permite cerrar el menú con el teclado y devuelve el foco al botón.
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuToggle.focus();
    }
});

// Cierra el desplegable al pulsar fuera de la navegación.
document.addEventListener("click", (event) => {
    const navbar = event.target.closest(".navbar");

    if (!navbar && menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
    }
});

// Restablece el estado si la ventana cambia al diseño de escritorio.
mobileBreakpoint.addEventListener("change", (event) => {
    if (event.matches) {
        closeMenu();
    }
});
