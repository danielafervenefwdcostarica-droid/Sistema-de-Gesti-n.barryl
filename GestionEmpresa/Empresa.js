class Empresa {
    constructor(nombre) {
        this.nombre = nombre;
        // Cargamos los departamentos guardados, si no hay, inicializamos array vacío
        // Tal como hizo el profe con "habitaciones" en tu imagen
        this.departamentos = JSON.parse(localStorage.getItem("departamentos")) || [];
    }

    agregarDepartamento(nombreDepto) {
        let depto = new Departamento(nombreDepto);
        this.departamentos.push(depto);
        
        // Guardamos en el almacenamiento local
        localStorage.setItem("departamentos", JSON.stringify(this.departamentos));
        console.log("El departamento ha sido agregado con éxito");
    }

    registrarEmpleado(indiceDepto, nombreEmp, puestoEmp) {
        let nuevoEmpleado = new Empleado(nombreEmp, puestoEmp);
        
        // Entramos al departamento seleccionado por el usuario y metemos al empleado
        this.departamentos[indiceDepto].empleados.push(nuevoEmpleado);
        
        // Actualizamos el localStorage igual que el método registrarCliente del Hotel
        localStorage.setItem("departamentos", JSON.stringify(this.departamentos));
        console.log("El empleado se registró correctamente");
    }

    mostrarInformacion() {
        console.clear();
        console.log(`*** EMPRESA: ${this.nombre} ***`);
        
        this.departamentos.forEach((depto) => {
            console.log(`Departamento: ${depto.nombre}`);
            
            if (depto.empleados.length === 0) {
                console.log("   (Sin empleados registrados)");
            } else {
                depto.empleados.forEach((emp) => {
                    // Re-creamos el objeto empleado para usar su método si es necesario
                    // o lo mostramos directo como un estudiante práctico
                    console.log(`   - Nombre: ${emp.nombre} | Puesto: ${emp.puesto}`);
                });
            }
        });
    }
}

// --- SECCIÓN DE EJECUCIÓN (Dentro del mismo archivo Empresa.js) ---

const miEmpresa = new Empresa("SoftDev Solutions");

function iniciarMenu() {
    let opcion = prompt(
        "SISTEMA DE GESTIÓN\n" +
        "1. Crear Departamento\n" +
        "2. Agregar Empleado a Departamento\n" +
        "3. Mostrar Información Completa\n" +
        "4. Salir"
    );

    if (opcion === "1") {
        let nombreD = prompt("Nombre del nuevo departamento:");
        if (nombreD) miEmpresa.agregarDepartamento(nombreD);
        iniciarMenu();
    } 
    else if (opcion === "2") {
        if (miEmpresa.departamentos.length === 0) {
            alert("Debe crear al menos un departamento primero.");
        } else {
            let lista = "Seleccione el índice del departamento:\n";
            miEmpresa.departamentos.forEach((d, i) => {
                lista += `${i}. ${d.nombre}\n`;
            });
            let idx = prompt(lista);
            
            if (miEmpresa.departamentos[idx]) {
                let nEmp = prompt("Nombre del empleado:");
                let pEmp = prompt("Puesto del empleado:");
                miEmpresa.registrarEmpleado(idx, nEmp, pEmp);
            } else {
                alert("Departamento no válido.");
            }
        }
        iniciarMenu();
    } 
    else if (opcion === "3") {
        miEmpresa.mostrarInformacion();
        alert("La información se mostró en la consola (F12).");
        iniciarMenu();
    } 
    else if (opcion === "4") {
        console.log("Cerrando sistema...");
    }
}

// Arrancar el programa automáticamente al cargar
iniciarMenu();
