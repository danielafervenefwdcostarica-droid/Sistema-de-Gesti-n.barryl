class Empleado {
    constructor(nombre, puesto) {
        this.nombre = nombre;
        this.puesto = puesto;
    }

    mostrarEmpleado() {
        console.log(`   - Nombre: ${this.nombre} | Puesto: ${this.puesto}`);
    }
}