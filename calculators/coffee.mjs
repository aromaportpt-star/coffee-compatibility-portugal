// people, cups per person/day, days, grams/cup, extra %, pack grams, price per pack
export function coffee(people, cups, days, grams, extra, size, price) {
  const values = [people,cups,days,grams,extra,size,price]
  if (!values.every(Number.isFinite) || people <= 0 || cups <= 0 || days <= 0 ||
      !Number.isInteger(people) || !Number.isInteger(days) || grams <= 0 ||
      extra < 0 || size <= 0 || price < 0) return null
  const servings = people * cups * days
  const needed = servings * grams * (100 + extra) / 100
  const packs = Math.ceil(Number((needed / size).toPrecision(14)))
  const perCup = grams * price / size
  const spend = packs * price
  if (![servings,needed,packs,perCup,spend].every(Number.isFinite) || !Number.isSafeInteger(packs)) return null
  return {servings,needed,packs,perCup,spend}
}

export function yieldCups(weight, dose, loss = 0) {
  if (![weight,dose,loss].every(Number.isFinite) || weight < 0 || dose <= 0 || loss < 0 || loss > 100) return null
  return Math.floor(Number((weight * (100-loss) / (100*dose)).toPrecision(14)))
}

export function pricePerServing(boxPrice, servings) {
  if (!Number.isFinite(boxPrice) || boxPrice < 0 || !Number.isSafeInteger(servings) || servings <= 0) return null
  return boxPrice / servings
}

export function breakfasts(rooms, occupancy, guestsPerRoom, attendance, cups) {
  if (![rooms,occupancy,guestsPerRoom,attendance,cups].every(Number.isFinite) ||
      !Number.isSafeInteger(rooms) || rooms < 0 || occupancy < 0 || occupancy > 1 ||
      guestsPerRoom < 0 || attendance < 0 || attendance > 1 || cups < 0) return null
  return rooms * occupancy * guestsPerRoom * attendance * cups
}
