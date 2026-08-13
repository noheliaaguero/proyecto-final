document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("formSolicitud");
    const resultado = document.getElementById("resultado");

    formulario.addEventListener("submit", function (evento) {
        evento.preventDefault();

        if (!formulario.checkValidity()) {
            formulario.reportValidity();
            return;
        }

        const nombre = document.getElementById("nombre").value.trim();
        const tipo = document.getElementById("tipo").value;
        const correo = document.getElementById("correo").value.trim();

        resultado.innerHTML =
            "<strong>Solicitud capturada correctamente.</strong><br>" +
            "Solicitante: " + nombre + "<br>" +
            "Tipo de solicitud: " + tipo + "<br>" +
            "Correo: " + correo;

        resultado.style.display = "block";
        resultado.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    formulario.addEventListener("reset", function () {
        resultado.style.display = "none";
        resultado.innerHTML = "";
    });
});
