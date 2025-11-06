import { iSalon } from "./Cl_mSalon.js";
import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";

export default class Cl_vEstudiante extends Cl_vGeneral {
    private btAgregarEstudiante: HTMLButtonElement;
    private divEstudiantesRegistrados: HTMLDivElement;

    constructor() {
        super({ formName: "estudiante" });
        this.btAgregarEstudiante = this.crearHTMLButtonElement("btAgregarEstudiante", {
            onclick: () => this.agregarEstudiante(),
        });
        this.divEstudiantesRegistrados = this.crearHTMLElement(
            "divEstudiantesRegistrados",
            {
                type: tHTMLElement.CONTAINER,
                refresh: () => this.mostrarEstudiantesRegistrados(),
            }
        ) as HTMLDivElement;
    }
    mostrarEstudiantesRegistrados() {
        this.divEstudiantesRegistrados.innerHTML = "";
        let estudiante = this.controlador?.listarEstudiantes();
        if (!estudiante) return;
        estudiante.forEach((estudiante: iSalon) => {
            this.divEstudiantesRegistrados.innerHTML += `<tr>
                <td>${estudiante.nombre}</td>
                <td>${estudiante.edad}</td>
            </tr>`;
        });
    }
    agregarEstudiante() {
        let nombre = prompt("Ingrese el nombre del estudiante:");
        if (!nombre) return;
        let edad = prompt("Ingrese la edad del estudiante:");
        if (!edad) return;
        this.controlador!.agregarEstudiante({
            estudianteData: {
                nombre: nombre,
                edad: edad as unknown as number,
            },
            callback: (error: string | false) => {
                if (error) alert(error);
                this.refresh();
            },
        });
    }
}
