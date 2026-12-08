#!/usr/bin/env bash
# Pruebas de la API de Yokais con curl (antes de usar Postman).
# Uso: bash test_api.sh   (con el servidor ya corriendo en el puerto 8080)

B=http://localhost:8080/Yokais

echo "=== 1. GET /Yokais  (listar todos, esperado: 200) ==="
curl -s -o /tmp/get_all.json -w "HTTP %{http_code}\n" "$B"
head -c 1500 /tmp/get_all.json; echo

echo
echo "=== 2. GET /Yokais/Jibanyan  (buscar uno, esperado: 200) ==="
curl -s -w "\nHTTP %{http_code}\n" "$B/Jibanyan"

echo
echo "=== 3. GET /Yokais/Inexistente  (no existe, esperado: 404) ==="
curl -s -w "\nHTTP %{http_code}\n" "$B/Inexistente"

echo
echo "=== 4. POST /Yokais  (añadir 'Testimon', esperado: 201) ==="
curl -s -w "\nHTTP %{http_code}\n" -X POST "$B" \
  -H 'Content-Type: application/json' \
  -d '{"Nombre":"Testimon","Tribu":"Prueba","Rango":"B","FechaAnadido":"08-12-2026","Animaximum":null,"Numero":"999","Altura":"1.00 m","Legendario":false}'

echo
echo "=== 5. POST /Yokais sin Nombre  (esperado: 400) ==="
curl -s -w "\nHTTP %{http_code}\n" -X POST "$B" \
  -H 'Content-Type: application/json' \
  -d '{"Tribu":"Prueba"}'

echo
echo "=== 6. PUT /Yokais/Testimon  (actualizar, esperado: 200) ==="
curl -s -w "\nHTTP %{http_code}\n" -X PUT "$B/Testimon" \
  -H 'Content-Type: application/json' \
  -d '{"Nombre":"Testimon","Tribu":"Prueba","Rango":"S","FechaAnadido":"08-12-2026","Animaximum":"Fuerza Total","Numero":"999","Altura":"2.00 m","Legendario":"true"}'

echo
echo "=== 7. PUT /Yokais/Inexistente  (no existe, esperado: 404) ==="
curl -s -w "\nHTTP %{http_code}\n" -X PUT "$B/Inexistente" \
  -H 'Content-Type: application/json' \
  -d '{"Nombre":"Inexistente","Tribu":"X"}'

echo
echo "=== 8. DELETE /Yokais/Testimon  (borrar, esperado: 204) ==="
curl -s -w "HTTP %{http_code}\n" -X DELETE "$B/Testimon"

echo
echo "=== 9. DELETE /Yokais/Testimon de nuevo  (ya no existe, esperado: 404) ==="
curl -s -w "\nHTTP %{http_code}\n" -X DELETE "$B/Testimon"

echo
echo "=== 10. GET /Yokais  (final: Testimon debe haber desaparecido) ==="
curl -s -o /tmp/get_all2.json -w "HTTP %{http_code}\n" "$B"
echo "Numeros presentes: $(grep -o '"Numero":"[0-9]*"' /tmp/get_all2.json | sort | tr '\n' ' ')"
grep -c 'Testimon' /tmp/get_all2.json | sed 's/^/Apariciones de Testimon: /'
