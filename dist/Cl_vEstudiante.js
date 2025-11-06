import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";
export default class Cl_vEstudiante extends Cl_vGeneral {
    constructor() {
        super({ formName: "estudiante" });
        this.btAgregarEstudiante = this.crearHTMLButtonElement("btAgregarEstudiante", {
            onclick: () => this.agregarEstudiante(),
        });
        this.divEstudiantesRegistrados = this.crearHTMLElement("divEstudiantesRegistrados", {
            type: tHTMLElement.CONTAINER,
            refresh: () => this.mostrarEstudiantesRegistrados(),
        });
    }
    mostrarEstudiantesRegistrados() {
        var _a;
        this.divEstudiantesRegistrados.innerHTML = "";
        let estudiante = (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.listarEstudiantes();
        if (!estudiante)
            return;
        estudiante.forEach((estudiante) => {
            this.divEstudiantesRegistrados.innerHTML += `<tr>
                <td>${estudiante.nombre}</td>
                <td>${estudiante.edad}</td>
            </tr>`;
        });
    }
    agregarEstudiante() {
        let nombre = prompt("Ingrese el nombre del estudiante:");
        if (!nombre)
            return;
        let edad = prompt("Ingrese la edad del estudiante:");
        if (!edad)
            return;
        this.controlador.agregarEstudiante({
            estudianteData: {
                nombre: nombre,
                edad: edad,
            },
            callback: (error) => {
                if (error)
                    alert(error);
                this.refresh();
            },
        });
    }
}
