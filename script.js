const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    siteNav.classList.toggle("is-open", !isExpanded);
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      siteNav.classList.remove("is-open");
    }
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());

const orderForm = document.querySelector("#order-form");
const photoInput = document.querySelector("#photos");
const imagePreview = document.querySelector("#image-preview");
const playlistInput = document.querySelector("#playlist-url");
const formStatus = document.querySelector("#form-status");
const finishOrderLink = document.querySelector("#finish-order");

if (orderForm && photoInput && imagePreview && playlistInput && formStatus && finishOrderLink) {
  photoInput.addEventListener("change", () => {
    for (const preview of imagePreview.querySelectorAll("img")) {
      URL.revokeObjectURL(preview.src);
    }
    imagePreview.replaceChildren();
    const files = Array.from(photoInput.files || []);

    if (files.length > 4) {
      photoInput.setCustomValidity("Selecciona un máximo de 4 fotografías.");
    } else if (files.some((file) => !["image/jpeg", "image/png"].includes(file.type))) {
      photoInput.setCustomValidity("Las fotografías deben estar en formato JPG o PNG.");
    } else {
      photoInput.setCustomValidity("");
      for (const file of files) {
        const preview = document.createElement("img");
        preview.src = URL.createObjectURL(file);
        preview.alt = `Vista previa: ${file.name}`;
        imagePreview.append(preview);
      }
    }
  });

  playlistInput.addEventListener("input", () => playlistInput.setCustomValidity(""));

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!/^https:\/\/open\.spotify\.com\/playlist\/[A-Za-z0-9]+(?:[?#].*)?$/.test(playlistInput.value.trim())) {
      playlistInput.setCustomValidity("Ingresa un enlace válido a una playlist pública de Spotify.");
      playlistInput.reportValidity();
      return;
    }

    const files = Array.from(photoInput.files || []);
    if (files.length < 1 || files.length > 4) {
      photoInput.setCustomValidity("Selecciona entre 1 y 4 fotografías.");
      photoInput.reportValidity();
      return;
    }

    const formData = new FormData(orderForm);
    const photoNames = files.map((file) => `- ${file.name}`).join("\n");
    const body = [
      "Hola, quiero completar mi pedido de HitsterMyPlaylist.",
      "",
      `Correo: ${formData.get("email")}`,
      `Nombre o título para la caja: ${formData.get("hitsterName")}`,
      `Playlist de Spotify: ${formData.get("spotifyUrl")}`,
      `Texto o dedicatoria: ${formData.get("note")}`,
      `Es un regalo: ${formData.has("gift") ? "Sí" : "No"}`,
      "",
      "Fotografías que adjunto:",
      photoNames,
      "",
      "Adjunto las fotografías a este correo."
    ].join("\n");
    const mailto = `mailto:admin@hitstermyplaylist.com?subject=${encodeURIComponent("Pedido HitsterMyPlaylist")}&body=${encodeURIComponent(body)}`;

    formStatus.textContent = "Se abrirá tu aplicación de correo. Adjunta las fotografías y envía el mensaje; después vuelve aquí para terminar.";
    finishOrderLink.hidden = false;
    window.location.href = mailto;
  });
}