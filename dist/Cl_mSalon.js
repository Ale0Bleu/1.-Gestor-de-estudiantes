export default class Cl_mSalon {
    constructor({ nombre, edad, }) {
        this._nombre = "";
        this._edad = 0;
        this.nombre = nombre;
        this.edad = edad;
    }
    set nombre(nombre) {
        this._nombre = nombre.trim().toUpperCase();
    }
    get nombre() {
        return this._nombre;
    }
    set edad(edad) {
        this._edad = edad;
    }
    get edad() {
        return this._edad;
    }
    error() {
        // Validaciones
        if (this._nombre.length === 0) {
            return "El nombre no puede estar vacío.";
        }
        if (this._edad <= 0) {
            return "La edad debe ser un número positivo.";
        }
        return false;
    }
    toJSON() {
        return {
            nombre: this._nombre,
            edad: this._edad,
        };
    }
}
