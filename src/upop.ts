// upop.ts

type Tipo = "info" | "exito" | "error" | "advertencia";
type Posicion = "top-right" | "top-left" | "bottom-right" | "bottom-left";

interface ModalOptions {
    tipo?: Tipo;
    botonTexto?: string;
    onClose?: () => void;
}

interface ConfirmOptions {
    tipo?: Tipo;
    textoAceptar?: string;
    textoCancelar?: string;
    onConfirm?: () => void;
    onCancel?: () => void;
}

function crearModal(
    mensaje: string,
    {
        tipo = "info",
        botonTexto = "Aceptar",
        onClose = () => {}
    }: ModalOptions = {}
): void {
    if (document.querySelector(".alerta-overlay")) return;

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

function crearToast(
    mensaje: string,
    tipo: Tipo = "info",
    duracion: number = 3000,
    posicion: Posicion = "top-right"
): void {
    const contenedor =
        (document.querySelector(`.alerta-contenedor.${posicion}`) as HTMLElement) ||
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

function crearContenedor(posicion: Posicion = "top-right"): HTMLElement {
    const contenedor = document.createElement("div");
    contenedor.className = `alerta-contenedor ${posicion}`;
    document.body.appendChild(contenedor);
    return contenedor;
}

function crearConfirm(
    mensaje: string,
    {
        tipo = "info",
        textoAceptar = "Aceptar",
        textoCancelar = "Cancelar",
        onConfirm = () => {},
        onCancel = () => {}
    }: ConfirmOptions = {}
): void {
    if (document.querySelector(".alerta-overlay")) return;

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
    info: (msg: string, opts: Omit<ModalOptions, "tipo"> = {}) =>
        crearModal(msg, { ...opts, tipo: "info" }),
    success: (msg: string, opts: Omit<ModalOptions, "tipo"> = {}) =>
        crearModal(msg, { ...opts, tipo: "exito" }),
    error: (msg: string, opts: Omit<ModalOptions, "tipo"> = {}) =>
        crearModal(msg, { ...opts, tipo: "error" }),
    warning: (msg: string, opts: Omit<ModalOptions, "tipo"> = {}) =>
        crearModal(msg, { ...opts, tipo: "advertencia" })
};

export const toast = {
    info: (msg: string, dur?: number, pos?: Posicion) =>
        crearToast(msg, "info", dur, pos),
    success: (msg: string, dur?: number, pos?: Posicion) =>
        crearToast(msg, "exito", dur, pos),
    error: (msg: string, dur?: number, pos?: Posicion) =>
        crearToast(msg, "error", dur, pos),
    warning: (msg: string, dur?: number, pos?: Posicion) =>
        crearToast(msg, "advertencia", dur, pos)
};

export const confirm = {
    info: (msg: string, opts: Omit<ConfirmOptions, "tipo"> = {}) =>
        crearConfirm(msg, { ...opts, tipo: "info" }),
    success: (msg: string, opts: Omit<ConfirmOptions, "tipo"> = {}) =>
        crearConfirm(msg, { ...opts, tipo: "exito" }),
    error: (msg: string, opts: Omit<ConfirmOptions, "tipo"> = {}) =>
        crearConfirm(msg, { ...opts, tipo: "error" }),
    warning: (msg: string, opts: Omit<ConfirmOptions, "tipo"> = {}) =>
        crearConfirm(msg, { ...opts, tipo: "advertencia" })
};

export default {
    alert,
    toast,
    confirm
};
