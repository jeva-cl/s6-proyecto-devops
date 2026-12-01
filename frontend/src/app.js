const listaDocumentos = document.getElementById("documentos");
const estadoServicio = document.getElementById("estado");

async function cargarDocumentos() {
    try {
        const respuesta = await fetch("/api/documentos");

        if (!respuesta.ok) {
            throw new Error("Error al obtener los documentos");
        }

        const documentos = await respuesta.json();

        listaDocumentos.innerHTML = "";

        documentos.forEach(documento => {
            const elemento = document.createElement("li");
            elemento.textContent = `${documento.nombre} - ${documento.categoria}`;
            listaDocumentos.appendChild(elemento);
        });
    } catch (error) {
        listaDocumentos.textContent = "No fue posible cargar los documentos.";
    }
}

async function comprobarEstado() {
    try {
        const respuesta = await fetch("/health");
        estadoServicio.textContent = respuesta.ok
            ? "Servicio disponible"
            : "Servicio no disponible";
    } catch (error) {
        estadoServicio.textContent = "Error de conexión con el servicio";
    }
}

cargarDocumentos();
comprobarEstado();