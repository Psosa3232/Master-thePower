# =========================================================
# KATAS PYTHON - PROYECTO FINAL
# =========================================================

from functools import reduce
import math

# =========================================================
# 1. Escribe una función que reciba una cadena de texto como 
# parámetro y devuelva un diccionario con las frecuencias de 
# cada letra en la cadena. Los espacios no deben ser considerados.
# =========================================================

def frecuencia_letras(texto):
    frecuencias = {}
    # Pasamos a minúsculas y eliminamos espacios para limpiar los datos
    for letra in texto.replace(" ", "").lower():
        if letra in frecuencias:
            frecuencias[letra] += 1
        else:
            frecuencias[letra] = 1
    return frecuencias

print("1. Frecuencia de letras:", frecuencia_letras("Hola Mundo"))


# =========================================================
# 2. Dada una lista de números, obtén una nueva lista con 
# el doble de cada valor. Usa la función map().
# =========================================================

def doblar_numeros(lista):
    # map() aplica la función lambda a cada elemento de la lista de forma eficiente
    return list(map(lambda x: x * 2, lista))

print("2. Doble de números:", doblar_numeros([1, 2, 3]))


# =========================================================
# 3. Escribe una función que tome una lista de palabras y 
# una palabra objetivo como parámetros. La función debe 
# devolver una lista con todas las palabras de la lista 
# original que contengan la palabra objetivo.
# =========================================================

def buscar_palabras(lista, objetivo):
    # List comprehension: método compacto y muy "pitónico" para filtrar
    return [palabra for palabra in lista if objetivo in palabra]

print("3. Buscar palabras:", buscar_palabras(["casa", "casamiento", "perro"], "casa"))


# =========================================================
# 4. Genera una función que calcule la diferencia entre 
# los valores de dos listas. Usa la función map().
# =========================================================

def diferencia_listas(lista1, lista2):
    # map() puede recibir más de una lista si la función acepta múltiples argumentos
    return list(map(lambda x, y: x - y, lista1, lista2))

print("4. Diferencia de listas:", diferencia_listas([10, 20, 30], [1, 2, 3]))


# =========================================================
# 5. Escribe una función que tome una lista de números como 
# parámetro y un valor opcional nota_aprobado (por defecto 5). 
# La función debe calcular la media de los números en la lista 
# y determinar si la media es mayor o igual que nota_aprobado. 
# Devuelve una tupla que contenga la media y el estado.
# =========================================================

def calcular_nota(lista, nota_aprobado=5):
    media = sum(lista) / len(lista)
    estado = "aprobado" if media >= nota_aprobado else "suspenso"
    return (media, estado)

print("5. Media y aprobado:", calcular_nota([5, 8, 7]))


# =========================================================
# 6. Escribe una función que calcule el factorial de un 
# número de manera recursiva.
# =========================================================

def factorial(n):
    # Caso base imprescindible para evitar un bucle de recursión infinito
    if n == 0:
        return 1
    return n * factorial(n - 1)

print("6. Factorial (5):", factorial(5))


# =========================================================
# 7. Genera una función que convierta una lista de tuplas 
# a una lista de strings. Usa la función map().
# =========================================================

def tuplas_a_strings(lista):
    # Usamos .join() dentro de map para unir los elementos de cada tupla por un espacio
    return list(map(lambda x: " ".join(x), lista))

print("7. Tuplas a strings:", tuplas_a_strings([("Hola", "Mundo"), ("Python", "Katas")]))


# =========================================================
# 8. Escribe un programa que pida al usuario dos números e 
# intente dividirlos. Si el usuario ingresa un valor no numérico 
# o intenta dividir por cero, maneja esas excepciones de 
# manera adecuada.
# =========================================================

print("--- Ejecución Ejercicio 8 ---")
try:
    num1 = float(input("Introduce el primer número: "))
    num2 = float(input("Introduce el segundo número: "))
    resultado = num1 / num2
    print("División exitosa:", resultado)
except ValueError:
    print("Error: Debes introducir números válidos.")
except ZeroDivisionError:
    print("Error: No se puede dividir entre cero.")


# =========================================================
# 9. Escribe una función que tome una lista de nombres de 
# mascotas como parámetro y devuelva una nueva lista excluyendo 
# ciertas mascotas prohibidas en España. Usa la función filter().
# =========================================================

def filtrar_mascotas(lista):
    prohibidas = ["Mapache", "Tigre", "Serpiente Pitón", "Cocodrilo", "Oso"]
    # filter() conserva los elementos donde la condición devuelve True
    return list(filter(lambda mascota: mascota not in prohibidas, lista))

print("\n9. Filtrar mascotas:", filtrar_mascotas(["Perro", "Oso", "Gato"]))


# =========================================================
# 10. Escribe una función que reciba una lista de números y 
# calcule su promedio. Si la lista está vacía, lanza una 
# excepción personalizada y maneja el error adecuadamente.
# =========================================================

class ListaVaciaError(Exception):
    """Excepción personalizada para controlar listas sin elementos."""
    pass

def promedio(lista):
    if len(lista) == 0:
        raise ListaVaciaError("La lista está vacía, no se puede promediar.")
    return sum(lista) / len(lista)

try:
    print("10. Promedio:", promedio([]))
except ListaVaciaError as error:
    print("10. Excepción controlada:", error)


# =========================================================
# 11. Escribe un programa que pida al usuario que introduzca 
# su edad. Si el usuario ingresa un valor no numérico o fuera 
# del rango esperado (0-120), maneja las excepciones.
# =========================================================

print("--- Ejecución Ejercicio 11 ---")
try:
    edad = int(input("Introduce tu edad: "))
    if edad < 0 or edad > 120:
        raise ValueError("Edad fuera de rango (0-120)")
    print("Edad válida.")
except ValueError as error:
    print("Error:", error)


# =========================================================
# 12. Genera una función que, al recibir una frase, devuelva 
# una lista con la longitud de cada palabra. Usa la función map().
# =========================================================

def longitud_palabras(frase):
    palabras = frase.split()
    # Pasamos la función nativa len directamente como argumento a map
    return list(map(len, palabras))

print("\n12. Longitud palabras:", longitud_palabras("Hola mundo Python"))


# =========================================================
# 13. Genera una función que, para un conjunto de caracteres, 
# devuelva una lista de tuplas con cada letra en mayúsculas y 
# minúsculas. Las letras no pueden estar repetidas. Usa map().
# =========================================================

def letras_tuplas(conjunto):
    # Convertir a set fuerza a eliminar cualquier duplicado de la cadena
    letras_unicas = set(conjunto)
    return list(map(lambda x: (x.upper(), x.lower()), letras_unicas))

print("13. Letras tuplas:", letras_tuplas("pythonnnnn"))


# =========================================================
# 14. Crea una función que retorne las palabras de una lista 
# que comiencen con una letra en específico. Usa filter().
# =========================================================

def palabras_por_letra(lista, letra):
    return list(filter(lambda palabra: palabra.startswith(letra), lista))

print("14. Palabras por letra m:", palabras_por_letra(["manzana", "pera", "melón"], "m"))


# =========================================================
# 15. Crea una función lambda que sume 3 a cada número de una lista dada.
# =========================================================

sumar_tres = lambda lista: list(map(lambda x: x + 3, lista))

print("15. Lambda sumar tres:", sumar_tres([1, 2, 3]))


# =========================================================
# 16. Escribe una función que tome una cadena de texto y un 
# número entero n como parámetros y devuelva una lista de 
# todas las palabras que sean más largas que n. Usa filter().
# =========================================================

def palabras_largas(texto, n):
    palabras = texto.split()
    return list(filter(lambda palabra: len(palabra) > n, palabras))

print("16. Palabras más largas que 5:", palabras_largas("Hola mundo maravilloso", 5))


# =========================================================
# 17. Crea una función que tome una lista de dígitos y 
# devuelva el número correspondiente. Usa la función reduce().
# =========================================================

def lista_a_numero(lista):
    # Operación acumulativa matemática: x actúa como el acumulador acumulado * 10
    return reduce(lambda x, y: x * 10 + y, lista)

print("17. Lista a número:", lista_a_numero([5, 7, 2]))


# =========================================================
# 18. Crea una lista de diccionarios con información de 
# estudiantes y use filter para extraer a los estudiantes 
# con una calificación mayor o igual a 90.
# =========================================================

estudiantes = [
    {"nombre": "Ana", "edad": 20, "calificacion": 95},
    {"nombre": "Luis", "edad": 22, "calificacion": 80},
    {"nombre": "María", "edad": 19, "calificacion": 90}
]

aprobados = list(filter(lambda e: e["calificacion"] >= 90, estudiantes))
print("18. Estudiantes excelentes:", aprobados)


# =========================================================
# 19. Crea una función lambda que filtre los números impares de una lista.
# =========================================================

impares = lambda lista: list(filter(lambda x: x % 2 != 0, lista))

print("19. Filtrar impares:", impares([1, 2, 3, 4, 5]))


# =========================================================
# 20. Para una lista con elementos de tipo integer y string, 
# obtén una nueva lista solo con los valores int. Usa filter().
# =========================================================

def solo_enteros(lista):
    # isinstance comprueba el tipo de dato de forma segura
    return list(filter(lambda x: isinstance(x, int), lista))

print("20. Solo enteros:", solo_enteros([1, "hola", 3, "python"]))


# =========================================================
# 21. Crea una función que calcule el cubo de un número 
# dado mediante una función lambda.
# =========================================================

cubo = lambda x: x ** 3

print("21. Cubo de 3:", cubo(3))


# =========================================================
# 22. Dada una lista numérica, obtén el producto total de 
# los valores. Usa la función reduce().
# =========================================================

def producto_total(lista):
    return reduce(lambda x, y: x * y, lista)

print("22. Producto total:", producto_total([1, 2, 3, 4]))


# =========================================================
# 23. Concatena una lista de palabras. Usa la función reduce().
# =========================================================

def concatenar(lista):
    return reduce(lambda x, y: x + " " + y, lista)

print("23. Concatenar palabras:", concatenar(["Hola", "mundo"]))


# =========================================================
# 24. Calcula la diferencia total en los valores de una lista. 
# Usa la función reduce().
# =========================================================

def diferencia_total(lista):
    return reduce(lambda x, y: x - y, lista)

print("24. Diferencia total reduce:", diferencia_total([100, 20, 10]))


# =========================================================
# 25. Crea una función que cuente el número de caracteres 
# en una cadena de texto dada.
# =========================================================

def contar_caracteres(texto):
    return len(texto)

print("25. Contar caracteres:", contar_caracteres("Python"))


# =========================================================
# 26. Crea una función lambda que calcule el resto de la 
# división entre dos números dados.
# =========================================================

resto = lambda x, y: x % y

print("26. Resto de división:", resto(10, 3))


# =========================================================
# 27. Crea una función que calcule el promedio de una lista de números.
# =========================================================

def promedio_lista(lista):
    return sum(lista) / len(lista)

print("27. Promedio de lista:", promedio_lista([1, 2, 3]))


# =========================================================
# 28. Crea una función que busque y devuelva el primer 
# elemento duplicado en una lista dada.
# =========================================================

def primer_duplicado(lista):
    vistos = set()  # Buscar en un set() tiene una complejidad O(1), es ultra rápido
    for elemento in lista:
        if elemento in vistos:
            return elemento
        vistos.add(elemento)
    return None

print("28. Primer duplicado:", primer_duplicado([1, 2, 3, 2, 5]))


# =========================================================
# 29. Crea una función que convierta una variable en una 
# cadena de texto y enmascare todos los caracteres con el 
# carácter '#' excepto los últimos cuatro.
# =========================================================

def enmascarar(texto):
    texto = str(texto)
    # Multiplica el '#' por el tamaño total menos 4, y concatena los últimos 4 mediante slicing
    return "#" * (len(texto) - 4) + texto[-4:]

print("29. Enmascarar texto:", enmascarar("123456789"))


# =========================================================
# 30. Crea una función que determine si dos palabras son 
# anagramas (mismas letras en diferente orden).
# =========================================================

def son_anagramas(p1, p2):
    # Al ordenar alfabéticamente las letras, si son anagramas, los resultados deben ser idénticos
    return sorted(p1.lower()) == sorted(p2.lower())

print("30. ¿Son anagramas?:", son_anagramas("roma", "amor"))


# =========================================================
# 31. Crea una función que solicite al usuario ingresar una 
# lista de nombres y luego un nombre para buscar en esa lista. 
# Si el nombre no está, lanza una excepción.
# =========================================================

def buscar_nombre():
    nombres = input("Introduce nombres separados por comas: ").split(",")
    # Limpiamos los espacios en blanco sobrantes que pueda dejar el usuario
    nombres = [n.strip() for n in nombres]
    buscar = input("Nombre a buscar: ").strip()

    if buscar in nombres:
        print("Nombre encontrado")
    else:
        # Corrección: Lanzamos ValueError en lugar de un Exception genérico
        raise ValueError("Nombre no encontrado en la lista dada.")

# buscar_nombre() # Descomentar para probar en interactivo


# =========================================================
# 32. Crea una función que tome un nombre completo y una lista 
# de empleados, busque el nombre en la lista y devuelva el puesto 
# del empleado si se encuentra.
# =========================================================

def buscar_empleado(nombre, empleados):
    for empleado in empleados:
        if empleado["nombre"] == nombre:
            return empleado["puesto"]
    return "La persona no trabaja aquí"

empleados = [
    {"nombre": "Ana", "puesto": "Diseñadora"},
    {"nombre": "Luis", "puesto": "Programador"}
]

print("32. Buscar empleado:", buscar_empleado("Ana", empleados))


# =========================================================
# 33. Crea una función lambda que sume elementos correspondientes de dos listas.
# =========================================================

sumar_listas = lambda l1, l2: list(map(lambda x, y: x + y, l1, l2))

print("33. Sumar listas lambda:", sumar_listas([1, 2], [3, 4]))


# =========================================================
# 34. Crea la clase Arbol (Tronco, ramas y métodos de crecimiento).
# =========================================================

class Arbol:
    def __init__(self):
        self.tronco = 1
        self.ramas = []

    def crecer_tronco(self):
        self.tronco += 1

    def nueva_rama(self):
        self.ramas.append(1)

    def crecer_ramas(self):
        # List comprehension para incrementar todas de golpe
        self.ramas = [rama + 1 for rama in self.ramas]

    def quitar_rama(self, posicion):
        # Añadida validación para evitar que el programa rompa si la posición no existe
        if posicion < len(self.ramas):
            self.ramas.pop(posicion)

    def info_arbol(self):
        return {
            "tronco": self.tronco,
            "numero_ramas": len(self.ramas),
            "ramas": self.ramas
        }

print("34. Caso de uso Árbol:")
arbol = Arbol()
arbol.crecer_tronco()
arbol.nueva_rama()
arbol.crecer_ramas()
arbol.nueva_rama()
arbol.nueva_rama()
arbol.quitar_rama(2)
print(arbol.info_arbol())


# =========================================================
# 35. Crea la clase UsuarioBanco (Operaciones transaccionales).
# =========================================================

class UsuarioBanco:
    def __init__(self, nombre, saldo, cuenta_corriente):
        self.nombre = nombre
        self.saldo = saldo
        self.cuenta_corriente = cuenta_corriente

    def retirar_dinero(self, cantidad):
        if cantidad > self.saldo:
            raise ValueError("Saldo insuficiente")
        self.saldo -= cantidad

    def transferir_dinero(self, otro_usuario, cantidad):
        if cantidad > self.saldo:
            raise ValueError(f"Saldo insuficiente para que {self.nombre} transfiera.")
        self.saldo -= cantidad
        otro_usuario.saldo += cantidad

    def agregar_dinero(self, cantidad):
        self.saldo += cantidad


print("35. Caso de uso Banco:")
alicia = UsuarioBanco("Alicia", 100, True)
bob = UsuarioBanco("Bob", 50, True)

bob.agregar_dinero(20) # Bob sube a 70

# Metemos en try-except porque el caso de uso pide transferir 80 (y tiene 70)
try:
    bob.transferir_dinero(alicia, 80)
except ValueError as e:
    print(f"   [Control de riesgo] {e}")

alicia.retirar_dinero(50)
print("    Saldo Alicia:", alicia.saldo)
print("    Saldo Bob:", bob.saldo)


# =========================================================
# 36. Crea una función llamada procesar_texto con *args dinámicos.
# =========================================================

def contar_palabras(texto):
    palabras = texto.split()
    resultado = {}
    for palabra in palabras:
        resultado[palabra] = resultado.get(palabra, 0) + 1
    return resultado

def reemplazar_palabras(texto, original, nueva):
    return texto.replace(original, nueva)

def eliminar_palabra(texto, palabra):
    return texto.replace(palabra, "").replace("  ", " ").strip()

def procesar_texto(texto, opcion, *args):
    # El uso de *args permite flexibilizar los parámetros requeridos por cada sub-función
    if opcion == "contar":
        return contar_palabras(texto)
    elif opcion == "reemplazar":
        return reemplazar_palabras(texto, *args)
    elif opcion == "eliminar":
        return eliminar_palabra(texto, *args)

texto_ejemplo = "hola mundo hola"
print("36. Procesar texto (contar):", procesar_texto(texto_ejemplo, "contar"))
print("36. Procesar texto (reemplazar):", procesar_texto(texto_ejemplo, "reemplazar", "hola", "adios"))
print("36. Procesar texto (eliminar):", procesar_texto(texto_ejemplo, "eliminar", "mundo"))


# =========================================================
# 37. Genera un programa que nos indique si es de noche, de 
# día o de tarde según la hora proporcionada por el usuario.
# =========================================================

print("--- Ejecución Ejercicio 37 ---")
try:
    hora = int(input("Introduce la hora (0-23): "))
    if 0 <= hora < 24:
        if 6 <= hora < 12:
            print("Es de día")
        elif 12 <= hora < 20:
            print("Es de tarde")
        else:
            print("Es de noche")
    else:
        print("Hora no válida.")
except ValueError:
    print("Por favor, introduce un número entero.")


# =========================================================
# 38. Escribe un programa que determine qué calificación en 
# texto tiene un alumno según su calificación numérica.
# =========================================================

print("--- Ejecución Ejercicio 38 ---")
try:
    nota = int(input("Introduce la nota (0-100): "))
    if 0 <= nota <= 69:
        print("Insuficiente")
    elif 70 <= nota <= 79:
        print("Bien")
    elif 80 <= nota <= 89:
        print("Muy bien")
    elif 90 <= nota <= 100:
        print("Excelente")
    else:
        print("Nota inválida")
except ValueError:
    print("Entrada incorrecta.")


# =========================================================
# 39. Escribe una función que tome dos parámetros: figura y 
# datos (tupla con datos necesarios para el área).
# =========================================================

def calcular_area(figura, datos):
    if figura == "rectangulo":
        base, altura = datos  # Desempaquetado explícito
        return base * altura
    elif figura == "circulo":
        (radio,) = datos      # Desempaquetado de tupla de un solo elemento
        return math.pi * radio ** 2
    elif figura == "triangulo":
        base, altura = datos
        return (base * altura) / 2

print("\n39. Área Rectángulo:", calcular_area("rectangulo", (5, 4)))
print("39. Área Círculo:", calcular_area("circulo", (3,)))
print("39. Área Triángulo:", calcular_area("triangulo", (6, 2)))


# =========================================================
# 40. Escribe un programa en Python que utilice condicionales 
# para determinar el monto final de una compra en una tienda en 
# línea, después de aplicar un descuento.
# =========================================================

print("--- Ejecución Ejercicio 40 ---")
try:
    precio = float(input("Introduce el precio original: "))
    cupon = input("¿Tienes cupón? (si/no): ").strip().lower()

    if cupon == "si":
        descuento = float(input("Introduce el valor del cupón de descuento: "))
        if descuento > 0:
            precio_final = precio - descuento
        else:
            print("Cupón no válido (debe ser mayor a 0).")
            precio_final = precio
    else:
        precio_final = precio

    print("Precio final de la compra:", max(0.0, precio_final))
except ValueError:
    print("Error en los datos numéricos introducidos.")