import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// EJERCICIO 1: Clasificación de Notas
function clasificarNota(nota: number): string {
  if (nota >= 9 && nota <= 10) {
    return "Excelente";
  } else if (nota >= 7 && nota < 9) {
    return "Bueno";
  } else if (nota >= 6 && nota < 7) {
    return "Regular";
  } else if (nota < 6) {
    return "Reprobado";
  } else {
    return "Nota fuera de rango (debe estar entre 0 y 10)";
  }
}

function ejercicio1(): void {
  rl.question("\n=== EJERCICIO 1: Clasificación de Notas ===\nIngrese la nota del estudiante (0 - 10): ", (input: string) => {
    const nota: number = parseFloat(input);

    if (isNaN(nota)) {
      console.log("Error: Debe ingresar un número válido.");
    } else {
      const estado: string = clasificarNota(nota);
      console.log(`Nota ingresada: ${nota}`);
      console.log(`Estado académico: ${estado}`);
    }

    mostrarMenu();
  });
}

// EJERCICIO 2: Sistema de Autenticación
interface Usuario {
  usuario: string;
  contraseña: string;
  rol: number;
  rolNombre: string;
}

const usuariosRegistrados: Usuario[] = [
  { usuario: "admin", contraseña: "123456", rol: 1, rolNombre: "Administrador" },
  { usuario: "cliente", contraseña: "pass123", rol: 2, rolNombre: "Cliente" },
  { usuario: "invitado", contraseña: "guest", rol: 3, rolNombre: "Invitado" },
];

function obtenerRol(rol: number): string {
  switch (rol) {
    case 1:
      return "Administrador";
    case 2:
      return "Cliente";
    case 3:
      return "Invitado";
    default:
      return "Rol desconocido";
  }
}

function autenticar(usuario: string, contraseña: string): Usuario | null {
  const usuarioEncontrado = usuariosRegistrados.find(
    (u) => u.usuario === usuario && u.contraseña === contraseña
  );
  return usuarioEncontrado || null;
}

function ejercicio2(): void {
  rl.question("\n=== EJERCICIO 2: Sistema de Autenticación ===\nIngrese usuario: ", (usuario: string) => {
    rl.question("Ingrese contraseña: ", (contraseña: string) => {
      const usuarioAutenticado = autenticar(usuario, contraseña);

      if (usuarioAutenticado) {
        console.log(`\n¡Bienvenido ${usuarioAutenticado.usuario}!`);
        console.log(`Rol: ${obtenerRol(usuarioAutenticado.rol)}`);
      } else {
        console.log("\nError: Usuario o contraseña incorrecto.");
      }

      mostrarMenu();
    });
  });
}

// MENÚ PRINCIPAL
function mostrarMenu(): void {
  rl.question(
    "\n=== MENÚ PRINCIPAL ===\n1. Ejercicio 1 - Clasificación de Notas\n2. Ejercicio 2 - Sistema de Autenticación\n3. Salir\nSeleccione una opción (1-3): ",
    (opcion: string) => {
      switch (opcion) {
        case "1":
          ejercicio1();
          break;
        case "2":
          ejercicio2();
          break;
        case "3":
          console.log("\n¡Hasta luego!");
          rl.close();
          break;
        default:
          console.log("Opción no válida. Intente de nuevo.");
          mostrarMenu();
      }
    }
  );
}

// Iniciar el menú
mostrarMenu();