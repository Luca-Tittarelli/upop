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
export declare const alert: {
    info: (msg: string, opts?: Omit<ModalOptions, "tipo">) => void;
    success: (msg: string, opts?: Omit<ModalOptions, "tipo">) => void;
    error: (msg: string, opts?: Omit<ModalOptions, "tipo">) => void;
    warning: (msg: string, opts?: Omit<ModalOptions, "tipo">) => void;
};
export declare const toast: {
    info: (msg: string, dur?: number, pos?: Posicion) => void;
    success: (msg: string, dur?: number, pos?: Posicion) => void;
    error: (msg: string, dur?: number, pos?: Posicion) => void;
    warning: (msg: string, dur?: number, pos?: Posicion) => void;
};
export declare const confirm: {
    info: (msg: string, opts?: Omit<ConfirmOptions, "tipo">) => void;
    success: (msg: string, opts?: Omit<ConfirmOptions, "tipo">) => void;
    error: (msg: string, opts?: Omit<ConfirmOptions, "tipo">) => void;
    warning: (msg: string, opts?: Omit<ConfirmOptions, "tipo">) => void;
};
declare const _default: {
    alert: {
        info: (msg: string, opts?: Omit<ModalOptions, "tipo">) => void;
        success: (msg: string, opts?: Omit<ModalOptions, "tipo">) => void;
        error: (msg: string, opts?: Omit<ModalOptions, "tipo">) => void;
        warning: (msg: string, opts?: Omit<ModalOptions, "tipo">) => void;
    };
    toast: {
        info: (msg: string, dur?: number, pos?: Posicion) => void;
        success: (msg: string, dur?: number, pos?: Posicion) => void;
        error: (msg: string, dur?: number, pos?: Posicion) => void;
        warning: (msg: string, dur?: number, pos?: Posicion) => void;
    };
    confirm: {
        info: (msg: string, opts?: Omit<ConfirmOptions, "tipo">) => void;
        success: (msg: string, opts?: Omit<ConfirmOptions, "tipo">) => void;
        error: (msg: string, opts?: Omit<ConfirmOptions, "tipo">) => void;
        warning: (msg: string, opts?: Omit<ConfirmOptions, "tipo">) => void;
    };
};
export default _default;
