import Cl_mSalon from "./Cl_mSalon.js";
export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    agregarEstudiante({ estudianteData, callback, }) {
        this.modelo.agregarEstudiante({
            salon: new Cl_mSalon(estudianteData),
            callback: (error) => {
                callback(error);
            },
        });
    }
    listarEstudiantes() {
        return this.modelo.listar();
    }
}
