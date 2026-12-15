import { coffee, yieldCups, pricePerServing, breakfasts } from './coffee.mjs'

// Prices are examples only.
console.log('Office',coffee(20,2,22,8,0,1000,20))
console.log('With a 10% reserve',coffee(20,2,22,8,10,250,5))
console.table([7,8,10,16].map(dose=>({dose, cups:yieldCups(1000,dose), loss5:yieldCups(1000,dose,5)})))
console.log('Example per capsule',pricePerServing(4,10))
console.log('Example per paper pod',pricePerServing(5.40,18))
console.log('Days per box at two pods per day',[18,100].map(box=>yieldCups(box,2)))
console.log('Hotel drinks',breakfasts(50,0.8,2,0.75,1.5))
