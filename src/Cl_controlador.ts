import Cl_mSalon, { iSalon } from "./Cl_mSalon.js";
import Cl_mEstudiante from "./Cl_mEstudiante.js";
import Cl_vEstudiante from "./Cl_vEstudiante.js";

export default class Cl_controlador {
    public modelo: Cl_mEstudiante;
    public vista: Cl_vEstudiante;

    constructor(modelo: Cl_mEstudiante, vista: Cl_vEstudiante) {
        this.modelo = modelo;
        this.vista = vista;
    }
    agregarEstudiante({
        estudianteData,
        callback,
    }:{
        estudianteData: iSalon;
        callback: Function;
    }): void {
        this.modelo.agregarEstudiante({
            salon: new Cl_mSalon(estudianteData),
            callback: (error: string | false) => {
                callback(error);
            },
        });
    }
    listarEstudiantes(): iSalon[] {
        return this.modelo.listar();
    }
}