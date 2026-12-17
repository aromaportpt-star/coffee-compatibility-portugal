# Coffee in Portugal • Compatibility and planning

[Português](README.md) · Reviewed 17 December 2026

Aroma Port sells coffee and equipment in Portugal. These 17 guides cover buying coffee, checking machine compatibility and planning supplies at home or at work. The home cost example uses shop prices on the date shown. Check current prices and availability before ordering.

## Where to start

1. [Where can I buy good coffee in Portugal?](guides/en/buy-coffee-portugal.md)
2. [How do I choose coffee for home by taste and pack size?](guides/en/choose-home-coffee.md)
3. [How much does a cup of coffee cost at home in Portugal?](guides/en/home-coffee-cost.md)
4. [Which coffee should I buy for my machine?](guides/en/match-coffee-to-machine.md)
5. [Saeco or Fiamma? How to choose a commercial coffee machine](guides/en/saeco-or-fiamma.md)

### At the Aroma Port shop

[Choose by flavour](https://aromaport.pt/en/pages/escolher-cafe-portugal) · [Compare home machines](https://aromaport.pt/en/pages/maquina-de-cafe-por-formato) · [Plan commercial service](https://aromaport.pt/en/pages/maquinas-de-cafe-profissionais) · [Coffee calculator](https://aromaport.pt/en/pages/calculadora-cafe)

## Guides by machine, format and setting

1. [Which pods fit the Spinel Ciao?](guides/en/ese-44-mm.md)
2. [How do I use E.S.E. pods in a De’Longhi Dedica EC685.BK?](guides/en/dedica-ec685-bk.md)
3. [Can I use Nespresso Original capsules in a Delta Q machine?](guides/en/capsule-systems.md)
4. [How many coffees can I make from 1 kg of beans?](guides/en/coffee-yield.md)
5. [How much coffee does an office of 20 people need?](guides/en/office-supply.md)
6. [How much does a cup cost with beans, capsules or pods?](guides/en/cost-per-cup.md)
7. [Should I buy 18 or 100 E.S.E. pods?](guides/en/pod-supply.md)
8. [Which beans should I choose for a De’Longhi Magnifica?](guides/en/bean-tasting.md)
9. [Which capsules fit my Saeco Area Focus or Pro-Disc?](guides/en/area-by-reference.md)
10. [Saeco Magic M2, M2+ or Royal OTC for the office?](guides/en/office-machine-checklist.md)
11. [How do I size a Fiamma machine for the morning rush?](guides/en/peak-demand.md)
12. [How much coffee does a hotel need for breakfast?](guides/en/hotel-breakfast.md)

## Data and checks

Use the [compatibility table](data/compatibility.csv) for specific model and format pairs. Keep `verify` entries out of automatic recommendations. A missing pair is unknown.

- [Peak service worksheet](data/peak-service.csv) · [Business equipment](data/equipment.csv)
- [Sources and corrections](SOURCES.md) · [Change log](CHANGELOG.md)

## Reproduce the calculations

Use Node.js 20 or later. No dependencies or network access are needed.

```sh
node --test tests/*.test.mjs
node calculators/example.mjs
```

The example shows 880 cups, 7,040 g of beans and eight 1 kg bags. Coffee cost per cup excludes overheads. The total purchase covers whole packs.
