export interface iSalon {
    nombre: string;
    edad: number;
}
export default class Cl_mSalon {
    private _nombre: string = "";
    private _edad: number = 0;

    constructor({
        nombre,
        edad,
    }: {
        nombre: string;
        edad: number;
    }) {
        this.nombre = nombre;
        this.edad = edad;
    }
    set nombre(nombre: string) {
        this._nombre = nombre.trim().toUpperCase();
    }
    get nombre(): string {
        return this._nombre;
    }
    set edad(edad: number) {
        this._edad = edad;
    }
    get edad(): number {
        return this._edad;
    }
    error(): string | false {
        // Validaciones
        if (this._nombre.length === 0) {
            return "El nombre no puede estar vacío.";
        }
        if (this._edad <= 0) {
            return "La edad debe ser un número positivo.";
        }
        return false;
    }
    toJSON(): iSalon {
        return {
            nombre: this._nombre,
            edad: this._edad,
        };
    }
}