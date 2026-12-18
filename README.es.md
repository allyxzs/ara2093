# Future Sports with Robots Lab · ARA 2093

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Ligas nuevas, exoesqueletos, puertas de seguridad justas.**

Un laboratorio local que clasifica atletas robots (y jugadores con exoesqueleto) para ligas deportivas del futuro: nota de potencia transparente de velocidad, agilidad, durabilidad y batería, puerta de seguridad estricta que reduce la nota a la mitad bajo 60 y alertas de batería baja y construcción frágil.

![print](assets/print.png)

## Qué hace

- Nota de potencia ponderada por velocidad/agilidad/durabilidad/batería
- Puerta de seguridad: bajo 60 la nota se reduce a la mitad y se señala
- Tabla de la liga ordenada con el campeón arriba
- Demo determinística y gráfico SVG generado por el propio código
- Interfaz trilingüe (EN/PT/ES), panel rosa de arena robótica

## Demo y ejemplo

```bash
./bin/ara2093 demo
./bin/ara2093 league exemplo/robos.json
./bin/ara2093 grafico > assets/grafico.svg
./bin/ara2093 serve   # http://127.0.0.1:20930
```

La demo fija sin conexión alinea cuatro robots ficticios (Bolt-9, Tortoise Titan, Glass Sprinter, Orbit Keeper); Glass Sprinter no pasa la puerta de seguridad (nota de la demo: **66.9**).

```json
{
  "robots": [
    {
      "name": "Bolt-9",
      "speed": 92,
      "agility": 85,
      "durability": 70,
      "battery": 64,
      "safety": 88
    },
    {
      "name": "Tortoise Titan",
      "speed": 45,
      "agility": 50,
      "durability": 98,
      "battery": 90,
      "safety": 95
    }
  ]
}
```

![grafico](assets/grafico.svg)

## API

- `GET /api/health` → `{"ok":true,"agente":"ara2093","porta":20930}`
- `GET /api/demo`
- `POST /api/league` — cuerpo `{"robots":[...]}` → nota de la liga, ítems clasificados y alertas

## Cómo ejecutar

Node 22+ (type stripping nativo de TypeScript), cero dependencias.

```bash
make check
make serve
```

## Pruebas

`make check` ejecuta la suite Node (matemática del núcleo, puerta de seguridad, API HTTP, paridad de claves i18n, enlaces de los README), regenera el gráfico y lo compara, y ejecuta demo + liga del ejemplo.

## Privacidad

Escucha solo en 127.0.0.1:20930. Sin red externa, telemetría ni cuentas.

## Límites honestos

Una heurística de clasificación para inventar juegos, no una certificación de ingeniería o seguridad para robots o exoesqueletos reales. Las máquinas reales necesitan evaluación de riesgos, protecciones, paradas de emergencia y supervisión calificada antes de que alguien juegue cerca de ellas.

## Licencia

MIT © 2026 allyxzs
