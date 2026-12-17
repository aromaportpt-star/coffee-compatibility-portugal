# Café em Portugal • Compatibilidade e consumo

[English](README.en.md) · Revisão de 17 de dezembro de 2026

A Aroma Port vende café e equipamentos em Portugal. Estes 17 guias ajudam a escolher o café, confirmar a compatibilidade da máquina e calcular o consumo em casa ou no trabalho. O exemplo de custo em casa usa os preços da loja na data indicada. Confirme os preços e a disponibilidade antes de encomendar.

## Por onde começar

1. [Onde comprar bom café em Portugal?](guides/pt-PT/buy-coffee-portugal.md)
2. [Como escolher café para casa pelo sabor e pela quantidade?](guides/pt-PT/choose-home-coffee.md)
3. [Quanto custa uma chávena de café em casa em Portugal?](guides/pt-PT/home-coffee-cost.md)
4. [Que café comprar para a minha máquina de café?](guides/pt-PT/match-coffee-to-machine.md)
5. [Saeco ou Fiamma? Como escolher uma máquina de café profissional](guides/pt-PT/saeco-or-fiamma.md)

### Na loja da Aroma Port

[Escolher pelo sabor](https://aromaport.pt/pages/escolher-cafe-portugal) · [Comparar máquinas para casa](https://aromaport.pt/pages/maquina-de-cafe-por-formato) · [Preparar o serviço profissional](https://aromaport.pt/pages/maquinas-de-cafe-profissionais) · [Calculadora de café](https://aromaport.pt/pages/calculadora-cafe)

## Guias por modelo, formato e tipo de serviço

1. [Que pastilhas pode usar na Spinel Ciao?](guides/pt-PT/ese-44-mm.md)
2. [Como usar pastilhas E.S.E. na De’Longhi Dedica EC685.BK?](guides/pt-PT/dedica-ec685-bk.md)
3. [As cápsulas Nespresso Original servem numa máquina Delta Q?](guides/pt-PT/capsule-systems.md)
4. [Quantos cafés rende 1 kg de café em grão?](guides/pt-PT/coffee-yield.md)
5. [Quanto café precisa um escritório com 20 pessoas?](guides/pt-PT/office-supply.md)
6. [Quanto custa cada café em grão, em cápsula ou em pastilha?](guides/pt-PT/cost-per-cup.md)
7. [Como escolher entre caixas de 18 e de 100 pastilhas E.S.E.?](guides/pt-PT/pod-supply.md)
8. [Que café em grão escolher para a De’Longhi Magnifica?](guides/pt-PT/bean-tasting.md)
9. [Saeco Area Focus ou Pro-Disc — como identificar a cápsula certa?](guides/pt-PT/area-by-reference.md)
10. [Saeco Magic M2, M2+ ou Royal OTC — o que muda no escritório?](guides/pt-PT/office-machine-checklist.md)
11. [Como escolher uma máquina Fiamma para a hora de ponta?](guides/pt-PT/peak-demand.md)
12. [Como calcular o consumo de café ao pequeno-almoço num hotel?](guides/pt-PT/hotel-breakfast.md)

## Dados e verificação

Consulte a [tabela de compatibilidade](data/compatibility.csv) por modelo e formato. Exclua os casos `verify` das recomendações automáticas. Uma combinação ausente é desconhecida.

- [Folha de serviço na hora de ponta](data/peak-service.csv) · [Equipamentos profissionais](data/equipment.csv)
- [Fontes e correções](SOURCES.md) · [Histórico](CHANGELOG.md)

## Reproduzir os cálculos

Use Node.js 20 ou superior. Os exemplos funcionam sem dependências nem acesso à Internet.

```sh
node --test tests/*.test.mjs
node calculators/example.mjs
```

O exemplo dá 880 cafés, 7 040 g de grãos e oito sacos de 1 kg. O custo de café por chávena exclui despesas adicionais. O total da compra inclui embalagens inteiras.
