"use strict";
// upop.ts
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirm = exports.toast = exports.alert = void 0;
function crearModal(mensaje, _a) {
    var _b = _a === void 0 ? {} : _a, _c = _b.tipo, tipo = _c === void 0 ? "info" : _c, _d = _b.botonTexto, botonTexto = _d === void 0 ? "Aceptar" : _d, _e = _b.onClose, onClose = _e === void 0 ? function () { } : _e;
    if (document.querySelector(".alerta-overlay"))
        return;
    var overlay = document.createElement("div");
    overlay.className = "alerta-overlay";
    var modal = document.createElement("div");
    modal.className = "alerta-modal alerta-".concat(tipo);
    var texto = document.createElement("p");
    texto.textContent = mensaje;
    var boton = document.createElement("button");
    boton.textContent = botonTexto;
    boton.className = "alerta-boton";
    boton.onclick = function () {
        overlay.remove();
        onClose();
    };
    modal.appendChild(texto);
    modal.appendChild(boton);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    setTimeout(function () { return overlay.classList.add("visible"); }, 0);
}
function crearToast(mensaje, tipo, duracion, posicion) {
    if (tipo === void 0) { tipo = "info"; }
    if (duracion === void 0) { duracion = 3000; }
    if (posicion === void 0) { posicion = "top-right"; }
    var contenedor = document.querySelector(".alerta-contenedor.".concat(posicion)) ||
        crearContenedor(posicion);
    var alerta = document.createElement("div");
    alerta.className = "alerta alerta-".concat(tipo);
    alerta.textContent = mensaje;
    contenedor.appendChild(alerta);
    setTimeout(function () { return alerta.classList.add("visible"); }, 50);
    setTimeout(function () {
        alerta.classList.remove("visible");
        alerta.addEventListener("transitionend", function () { return alerta.remove(); });
    }, duracion);
}
function crearContenedor(posicion) {
    if (posicion === void 0) { posicion = "top-right"; }
    var contenedor = document.createElement("div");
    contenedor.className = "alerta-contenedor ".concat(posicion);
    document.body.appendChild(contenedor);
    return contenedor;
}
function crearConfirm(mensaje, _a) {
    var _b = _a === void 0 ? {} : _a, _c = _b.tipo, tipo = _c === void 0 ? "info" : _c, _d = _b.textoAceptar, textoAceptar = _d === void 0 ? "Aceptar" : _d, _e = _b.textoCancelar, textoCancelar = _e === void 0 ? "Cancelar" : _e, _f = _b.onConfirm, onConfirm = _f === void 0 ? function () { } : _f, _g = _b.onCancel, onCancel = _g === void 0 ? function () { } : _g;
    if (document.querySelector(".alerta-overlay"))
        return;
    var overlay = document.createElement("div");
    overlay.className = "alerta-overlay";
    var modal = document.createElement("div");
    modal.className = "alerta-modal alerta-".concat(tipo);
    var texto = document.createElement("p");
    texto.textContent = mensaje;
    var botones = document.createElement("div");
    botones.className = "alerta-botones";
    var btnCancelar = document.createElement("button");
    btnCancelar.textContent = textoCancelar;
    btnCancelar.className = "alerta-boton cancelar";
    btnCancelar.onclick = function () {
        overlay.remove();
        onCancel();
    };
    var btnAceptar = document.createElement("button");
    btnAceptar.textContent = textoAceptar;
    btnAceptar.className = "alerta-boton aceptar";
    btnAceptar.onclick = function () {
        overlay.remove();
        onConfirm();
    };
    botones.appendChild(btnCancelar);
    botones.appendChild(btnAceptar);
    modal.appendChild(texto);
    modal.appendChild(botones);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    setTimeout(function () { return overlay.classList.add("visible"); }, 0);
}
// ===== Exports =====
exports.alert = {
    info: function (msg, opts) {
        if (opts === void 0) { opts = {}; }
        return crearModal(msg, __assign(__assign({}, opts), { tipo: "info" }));
    },
    success: function (msg, opts) {
        if (opts === void 0) { opts = {}; }
        return crearModal(msg, __assign(__assign({}, opts), { tipo: "exito" }));
    },
    error: function (msg, opts) {
        if (opts === void 0) { opts = {}; }
        return crearModal(msg, __assign(__assign({}, opts), { tipo: "error" }));
    },
    warning: function (msg, opts) {
        if (opts === void 0) { opts = {}; }
        return crearModal(msg, __assign(__assign({}, opts), { tipo: "advertencia" }));
    }
};
exports.toast = {
    info: function (msg, dur, pos) {
        return crearToast(msg, "info", dur, pos);
    },
    success: function (msg, dur, pos) {
        return crearToast(msg, "exito", dur, pos);
    },
    error: function (msg, dur, pos) {
        return crearToast(msg, "error", dur, pos);
    },
    warning: function (msg, dur, pos) {
        return crearToast(msg, "advertencia", dur, pos);
    }
};
exports.confirm = {
    info: function (msg, opts) {
        if (opts === void 0) { opts = {}; }
        return crearConfirm(msg, __assign(__assign({}, opts), { tipo: "info" }));
    },
    success: function (msg, opts) {
        if (opts === void 0) { opts = {}; }
        return crearConfirm(msg, __assign(__assign({}, opts), { tipo: "exito" }));
    },
    error: function (msg, opts) {
        if (opts === void 0) { opts = {}; }
        return crearConfirm(msg, __assign(__assign({}, opts), { tipo: "error" }));
    },
    warning: function (msg, opts) {
        if (opts === void 0) { opts = {}; }
        return crearConfirm(msg, __assign(__assign({}, opts), { tipo: "advertencia" }));
    }
};
exports.default = {
    alert: exports.alert,
    toast: exports.toast,
    confirm: exports.confirm
};
