export default class Cl_mEstudiante {
    constructor() {
        this.estudiantes = [];
    }
    agregarEstudiante({ salon, callback, }) {
        // validar que el registro del estudiante tiene sentido
        let error = salon.error();
        if (error) {
            callback(error);
            return;
        }
        // validar que el estudiante no se repita
        let existe = this.estudiantes.find((e) => e.nombre === salon.nombre);
        if (existe) {
            callback("El estudiante ya está registrado.");
            return;
        }
        this.estudiantes.push(salon);
        callback(false);
    }
    listar() {
        let lista = [];
        this.estudiantes.forEach((salon) => {
            lista.push(salon.toJSON());
        });
        return lista;
    }
    PromEdad() {
        let acumEdad = 0, cntEstudiantes = 0;
        this.estudiantes.forEach((salon) => {
            acumEdad += salon.edad;
            cntEstudiantes++;
        });
        if (cntEstudiantes === 0)
            return 0;
        return acumEdad / cntEstudiantes;
    }
    EncimaPromedio() {
        let promedio = this.PromEdad();
        return this.estudiantes.filter(e => e.edad > promedio);
    }
    EdadMayor() {
        let mayor = 0;
        this.estudiantes.forEach(e => {
            if (e.edad > mayor) {
                mayor = e.edad;
            }
        });
        return mayor;
    }
}
