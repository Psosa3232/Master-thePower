-- 1. Escribe una consulta que recupere los Vuelos (flights) y su identificador que figuren con status On Time.
-- NOTA: Añadí flight_id y flight_no para cumplir estrictamente con "los vuelos y su identificador".
SELECT flight_id, flight_no 
FROM flights 
WHERE status = 'On Time';

-- 2. Escribe una consulta que extraiga todas las columnas de la tabla bookings y refleje todas las reservas que han supuesto una cantidad total mayor a 1.000.000.
-- CORRECCIÓN: Se quitan los paréntesis del asterisco.
SELECT * FROM bookings 
WHERE total_amount > 1000000;

-- 3. Escribe una consulta que extraiga todas las columnas de los datos de los modelos de aviones disponibles (aircrafts_data).
SELECT * FROM aircrafts_data;

-- 4. Con el resultado anterior visualizado previamente, escribe una consulta que extraiga los identificadores de vuelo que han volado con un Boeing 737. (Código Modelo Avión = 733)
-- NOTA: ¡Correcto! Usas el código conceptual '733' que te pide el enunciado.
SELECT flight_id 
FROM flights 
WHERE aircraft_code = '733';

-- 5. Escribe una consulta que te muestre la información detallada de los tickets que han comprado las personas que se llaman Irina.
-- CORRECCIÓN: Corregido el (*) y cambiado passenger_id por passenger_name.
SELECT * FROM tickets 
WHERE passenger_name ILIKE '%IRINA%';

-- 6. Mostrar las ciudades con más de un aeropuerto.
-- NOTA: ¡Perfecto uso del GROUP BY y HAVING!
SELECT city 
FROM airports 
GROUP BY city 
HAVING COUNT(airport_code) > 1;

-- 7. Mostrar el número de vuelos por modelo de avión.
-- NOTA: Excelente JOIN.
SELECT ad.model, COUNT(f.flight_id) AS total_vuelos
FROM flights f
INNER JOIN aircrafts_data ad ON f.aircraft_code = ad.aircraft_code
GROUP BY ad.model
ORDER BY total_vuelos DESC;

-- 8. Reservas con más de un billete (varios pasajeros).
-- NOTA: Muy buen planteamiento del HAVING COUNT.
SELECT b.book_ref, b.book_date, b.total_amount
FROM bookings b
INNER JOIN tickets t ON b.book_ref = t.book_ref
GROUP BY b.book_ref, b.book_date, b.total_amount
HAVING COUNT(t.ticket_no) > 1;

-- 9. Vuelos con retraso de salida superior a una hora.
-- CORRECCIÓN: Corregido el (*). La resta de timestamps con INTERVAL es impecable para PostgreSQL.
SELECT * FROM flights 
WHERE actual_departure - scheduled_departure > INTERVAL '1 hour';