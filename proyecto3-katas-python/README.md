# Memoria del Proyecto: Katas de Python

Este documento recoge los pasos seguidos, la justificación de los bloques de código y el análisis de los puntos clave o de mayor dificultad durante la resolución de las 40 katas de Python.

## 1. Bloque de Programación Funcional (`map`, `filter`, `reduce`)
Uno de los núcleos del proyecto es la sustitución de bucles tradicionales `for` por herramientas de orden superior.

* **Uso de `map()` (Ejercicios 2, 4, 7, 12, 13, 33):** Se aplicó para transformar colecciones de datos elemento a elemento sin mutar la lista original. 
    * *Desafío superado:* En el **Ejercicio 7** (`tuplas_a_strings`), el reto fue combinar `map` con `join`. Se solucionó pasando una función lambda que toma cada tupla `x` y aplica `" ".join(x)`. En el **Ejercicio 13**, se garantizó la unicidad de los caracteres transformando primero la cadena en un `set()` antes de mapear las tuplas `(mayúscula, minúscula)`.
* **Uso de `filter()` (Ejercicios 9, 14, 16, 18, 20):** Se utilizó para cribar colecciones bajo una condición booleana (predicado).
    * *Desafío superado:* En el **Ejercicio 18** (filtrar estudiantes), la dificultad radicaba en que los elementos eran diccionarios. La función lambda resolvió esto accediendo limpiamente a la clave: `lambda e: e["calificacion"] >= 90`.
* **Uso de `reduce()` (Ejercicios 17, 22, 23, 24):** Importada desde `functools`, sirvió para acumular valores de forma consecutiva.
    * *Análisis del Ejercicio 17 (`lista_a_numero`):* Este fue uno de los ejercicios más interesantes. Para convertir `[5, 7, 2]` en `572` de forma matemática sin transformarlo a string, la operación acumulativa `x * 10 + y` resultó sumamente eficiente: `((5 * 10) + 7) * 10 + 2 = 572`.

## 2. Gestión de Excepciones y Flujos de Control
Se desarrollaron estructuras robustas capaces de anticipar errores en tiempo de ejecución (especialmente inputs del usuario) y flujos basados en condiciones lógicas.

* **Excepciones personalizadas (Ejercicio 10):** Se creó la clase `ListaVaciaError` heredando de `Exception`. Esto permite un control semántico del código, separando los errores nativos de Python de los errores de lógica de negocio (como intentar promediar una lista sin datos).
* **Validaciones (Ejercicios 8, 11, 31):** Se implementaron capturas dobles (`ValueError` y `ZeroDivisionError`) para asegurar que el programa no se interrumpa abruptamente ante datos corruptos o divisiones imposibles.
* **Condicionales complejos (Ejercicios 37, 38, 39, 40):** Se aplicó el control de flujo utilizando operadores relacionales encadenados (`6 <= hora < 12`), lo que hace que el código sea más legible y pitónico que usar operadores `and`. En el **Ejercicio 39**, se utilizó el desempaquetado de tuplas dinámico en los argumentos de los datos de las figuras (ej. `(radio,) = datos`), evitando índices duros como `datos[0]`.

## 3. Programación Orientada a Objetos (POO)
Se diseñaron dos clases con lógica de estado interna y métodos mutadores.

* **Clase Arbol (Ejercicio 34):** El mayor reto fue coordinar las mutaciones de la lista de ramas. Para `crecer_ramas` se optó por una comprensión de listas (`[rama + 1 for rama in self.ramas]`), lo que reasigna la lista con los valores actualizados de manera limpia. Además, en `quitar_rama` se añadió una estructura condicional de seguridad (`if posicion < len(self.ramas)`) para evitar que el programa lance un `IndexError`.
* **Clase UsuarioBanco (Ejercicio 35):** Aquí se trabajó la interacción entre múltiples instancias de la misma clase. El método `transferir_dinero` recibe como parámetro a `otro_usuario` (otra instancia de `UsuarioBanco`), permitiendo restar saldo de `self` y sumarlo en el objeto destino de forma atómica, tras verificar que existen fondos suficientes.

## 4. Funciones con Argumentos Variables (Ejercicio 36)
La función `procesar_texto` requirió el uso de empaquetado de argumentos (`*args`). Esto permite que la función principal acepte un número indeterminado de parámetros y los delegue dinámicamente mediante el operador de desempaquetado (`*args`) a las funciones secundarias (`reemplazar_palabras` o `eliminar_palabra`), logrando una arquitectura de código modular y muy escalable.