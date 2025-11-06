import Cl_mSalon, { iSalon } from "./Cl_mSalon.js";

export default class Cl_mEstudiante {
    private estudiantes: Cl_mSalon[] = [];

    agregarEstudiante({
        salon,
        callback,
    }: {
        salon: Cl_mSalon;
        callback: (error: string | false) => void;
    }): void {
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
    listar(): iSalon[] {
        let lista: iSalon[] = [];
        this.estudiantes.forEach((salon) => {
            lista.push(salon.toJSON());
        });
        return lista;
    }
    PromEdad(): number {
        let acumEdad = 0, cntEstudiantes = 0;
        this.estudiantes.forEach((salon) => {
            acumEdad += salon.edad;
            cntEstudiantes++;
        });
        if (cntEstudiantes === 0) return 0;
        return acumEdad / cntEstudiantes;
    }
    EncimaPromedio(){
        let promedio = this.PromEdad();
        return this.estudiantes.filter(e=>e.edad > promedio);
    }
    EdadMayor(): number {
        let mayor = 0;
        this.estudiantes.forEach(e=>{
            if (e.edad > mayor) {
                mayor = e.edad;
            }
        })
        return mayor;
    }
}