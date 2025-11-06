/*El sistema “Gestor de Estudiantes” permite registrar grupos de alumnos con su nombre y edad.
Debe poder agregarse cada estudiante, calcular el promedio de edades, mostrar los estudiantes que están por encima del promedio y determinar la edad mayor del grupo.

Reglas:

Un estudiante se representa mediante un objeto con nombre y edad.

No se permite agregar estudiantes con nombres vacíos o edades no válidas (negativas o no numéricas).

El promedio se calcula recorriendo todo el arreglo.

Los métodos que devuelven conjuntos de estudiantes retornan arrays filtrados.

Requisitos Técnicos:

Uso obligatorio de arrays, métodos forEach() y filter().

Interacción mediante prompt() y salida con console.log() o tabla HTML.

Clases: Cl_salon y Cl_estudiante.*/
import Cl_controlador from "./Cl_controlador.js";
import Cl_vEstudiante from "./Cl_vEstudiante.js";
import Cl_mEstudiante from "./Cl_mEstudiante.js";

export default class Cl_index {
    public modelo: Cl_mEstudiante;
    public vista: Cl_vEstudiante;

    constructor() {
        this.modelo = new Cl_mEstudiante();
        this.vista = new Cl_vEstudiante();
        let controlador = new Cl_controlador(this.modelo, this.vista);
        this.vista.controlador = controlador;
        this.vista.refresh();
    }
}