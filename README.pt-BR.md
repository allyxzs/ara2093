# Future Sports with Robots Lab · ARA 2093

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Ligas novas, exoesqueletos, portões de segurança justos.**

Um laboratório local que classifica atletas robôs (e jogadores com exoesqueleto) para ligas esportivas do futuro: nota de potência transparente de velocidade, agilidade, durabilidade e bateria, portão de segurança rígido que corta a nota pela metade abaixo de 60 e alertas de bateria baixa e construção frágil.

![print](assets/print.png)

## O que faz

- Nota de potência ponderada por velocidade/agilidade/durabilidade/bateria
- Portão de segurança: abaixo de 60 a nota cai pela metade e é sinalizada
- Tabela da liga ordenada com o campeão no topo
- Demo determinística e gráfico SVG gerado pelo próprio código
- Interface trilíngue (EN/PT/ES), painel rosa de arena robótica

## Demo e exemplo

```bash
./bin/ara2093 demo
./bin/ara2093 league exemplo/robos.json
./bin/ara2093 grafico > assets/grafico.svg
./bin/ara2093 serve   # http://127.0.0.1:20930
```

A demo fixa offline escala quatro robôs fictícios (Bolt-9, Tortoise Titan, Glass Sprinter, Orbit Keeper); o Glass Sprinter reprova no portão de segurança (nota da demo: **66.9**).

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
- `POST /api/league` — corpo `{"robots":[...]}` → nota da liga, itens classificados e alertas

## Como rodar

Node 22+ (type stripping nativo de TypeScript), zero dependências.

```bash
make check
make serve
```

## Testes

`make check` roda a suíte Node (matemática do núcleo, portão de segurança, API HTTP, paridade de chaves i18n, links dos READMEs), regenera o gráfico e compara, e executa demo + liga do exemplo.

## Privacidade

Escuta só em 127.0.0.1:20930. Sem rede externa, telemetria ou contas.

## Limites honestos

Uma heurística de classificação para inventar jogos, não certificação de engenharia ou segurança para robôs ou exoesqueletos reais. Máquinas reais exigem avaliação de risco, proteções, paradas de emergência e supervisão qualificada antes de qualquer pessoa jogar perto delas.

## Licença

MIT © 2026 allyxzs
