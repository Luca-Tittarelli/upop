// upop.ts
function crearModal(mensaje, { tipo = "info", botonTexto = "Aceptar", onClose = () => { } } = {}) {
    if (document.querySelector(".alerta-overlay"))
        return;
    const overlay = document.createElement("div");
    overlay.className = "alerta-overlay";
    const modal = document.createElement("div");
    modal.className = `alerta-modal alerta-${tipo}`;
    const texto = document.createElement("p");
    texto.textContent = mensaje;
    const boton = document.createElement("button");
    boton.textContent = botonTexto;
    boton.className = "alerta-boton";
    boton.onclick = () => {
        overlay.remove();
        onClose();
    };
    modal.appendChild(texto);
    modal.appendChild(boton);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    setTimeout(() => overlay.classList.add("visible"), 0);
}
function crearToast(mensaje, tipo = "info", duracion = 3000, posicion = "top-right") {
    const contenedor = document.querySelector(`.alerta-contenedor.${posicion}`) ||
        crearContenedor(posicion);
    const alerta = document.createElement("div");
    alerta.className = `alerta alerta-${tipo}`;
    alerta.textContent = mensaje;
    contenedor.appendChild(alerta);
    setTimeout(() => alerta.classList.add("visible"), 50);
    setTimeout(() => {
        alerta.classList.remove("visible");
        alerta.addEventListener("transitionend", () => alerta.remove());
    }, duracion);
}
function crearContenedor(posicion = "top-right") {
    const contenedor = document.createElement("div");
    contenedor.className = `alerta-contenedor ${posicion}`;
    document.body.appendChild(contenedor);
    return contenedor;
}
function crearConfirm(mensaje, { tipo = "info", textoAceptar = "Aceptar", textoCancelar = "Cancelar", onConfirm = () => { }, onCancel = () => { } } = {}) {
    if (document.querySelector(".alerta-overlay"))
        return;
    const overlay = document.createElement("div");
    overlay.className = "alerta-overlay";
    const modal = document.createElement("div");
    modal.className = `alerta-modal alerta-${tipo}`;
    const texto = document.createElement("p");
    texto.textContent = mensaje;
    const botones = document.createElement("div");
    botones.className = "alerta-botones";
    const btnCancelar = document.createElement("button");
    btnCancelar.textContent = textoCancelar;
    btnCancelar.className = "alerta-boton cancelar";
    btnCancelar.onclick = () => {
        overlay.remove();
        onCancel();
    };
    const btnAceptar = document.createElement("button");
    btnAceptar.textContent = textoAceptar;
    btnAceptar.className = "alerta-boton aceptar";
    btnAceptar.onclick = () => {
        overlay.remove();
        onConfirm();
    };
    botones.appendChild(btnCancelar);
    botones.appendChild(btnAceptar);
    modal.appendChild(texto);
    modal.appendChild(botones);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    setTimeout(() => overlay.classList.add("visible"), 0);
}
// ===== Exports =====
export const alert = {
    info: (msg, opts = {}) => crearModal(msg, Object.assign(Object.assign({}, opts), { tipo: "info" })),
    success: (msg, opts = {}) => crearModal(msg, Object.assign(Object.assign({}, opts), { tipo: "exito" })),
    error: (msg, opts = {}) => crearModal(msg, Object.assign(Object.assign({}, opts), { tipo: "error" })),
    warning: (msg, opts = {}) => crearModal(msg, Object.assign(Object.assign({}, opts), { tipo: "advertencia" }))
};
export const toast = {
    info: (msg, dur, pos) => crearToast(msg, "info", dur, pos),
    success: (msg, dur, pos) => crearToast(msg, "exito", dur, pos),
    error: (msg, dur, pos) => crearToast(msg, "error", dur, pos),
    warning: (msg, dur, pos) => crearToast(msg, "advertencia", dur, pos)
};
export const confirm = {
    info: (msg, opts = {}) => crearConfirm(msg, Object.assign(Object.assign({}, opts), { tipo: "info" })),
    success: (msg, opts = {}) => crearConfirm(msg, Object.assign(Object.assign({}, opts), { tipo: "exito" })),
    error: (msg, opts = {}) => crearConfirm(msg, Object.assign(Object.assign({}, opts), { tipo: "error" })),
    warning: (msg, opts = {}) => crearConfirm(msg, Object.assign(Object.assign({}, opts), { tipo: "advertencia" }))
};
export default {
    alert,
    toast,
    confirm
};
