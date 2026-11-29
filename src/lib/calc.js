import { BBM_EFFICIENCY, BBM_PRICES } from './constants.js';

export function formatRupiah(val) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', minimumFractionDigits: 2,
  }).format(val);
}

// Bulatkan ke menit terdekat dulu supaya tidak muncul "1 jam 60 menit"
export function splitHours(timeHours) {
  const totalMinutes = Math.round(timeHours * 60);
  return { hours: Math.floor(totalMinutes / 60), minutes: totalMinutes % 60 };
}

export function calcTarget({ batteryCapacity, currentBattery, targetBattery, chargerPower, tariffPerKwh, pbjt_rate, efficiency = 0.90 }) {
  const energyNeeded = Math.max(0, ((targetBattery - currentBattery) / 100) * batteryCapacity);
  const energyFromGrid = energyNeeded / efficiency; // energi dari PLN lebih besar karena losses
  const chargingTime = chargerPower > 0 ? energyFromGrid / chargerPower : 0;
  const { hours: chargingHours, minutes: chargingMinutes } = splitHours(chargingTime);
  const energyCost = energyFromGrid * tariffPerKwh;
  const pbjt = energyCost * pbjt_rate;
  const totalCost = energyCost + pbjt;
  return { energyNeeded, energyFromGrid, chargingHours, chargingMinutes, energyCost, pbjt, totalCost };
}

export function calcTime({ batteryCapacity, currentBattery, chargerPower, availableHours, availableMinutes, tariffPerKwh, pbjt_rate, efficiency = 0.90 }) {
  const availableTimeHours = availableHours + availableMinutes / 60;
  const maxEnergy = batteryCapacity * (1 - currentBattery / 100);

  // Energi yang masuk ke baterai = daya charger × waktu × efisiensi
  const energyFromGrid = chargerPower * availableTimeHours;
  const energyToBattery = Math.min(energyFromGrid * efficiency, maxEnergy);

  const batteryGained = batteryCapacity > 0 ? (energyToBattery / batteryCapacity) * 100 : 0;
  const finalBattery = Math.min(100, currentBattery + batteryGained);

  // Waktu aktual berdasarkan energi ke baterai yang dibutuhkan
  const actualEnergyFromGrid = Math.min(energyFromGrid, maxEnergy / efficiency);
  const actualTimeHours = chargerPower > 0 ? actualEnergyFromGrid / chargerPower : 0;
  const { hours: actualHours, minutes: actualMinutes } = splitHours(actualTimeHours);

  const energyCost = actualEnergyFromGrid * tariffPerKwh;
  const pbjt = energyCost * pbjt_rate;
  const totalCost = energyCost + pbjt;

  return { energyToBattery, energyFromGrid: actualEnergyFromGrid, batteryGained, finalBattery, actualHours, actualMinutes, energyCost, pbjt, totalCost };
}

export function calcBudget({ budget, tariffPerKwh, chargerPower, batteryCapacity, currentBattery, pbjt_rate, efficiency = 0.90 }) {
  const maxEnergyToBattery = batteryCapacity * (1 - currentBattery / 100);
  // Energi ke baterai dari anggaran, setelah PBJT-TL dan efisiensi
  const rawEnergyFromGrid = budget / (tariffPerKwh * (1 + pbjt_rate));
  const rawEnergyToBattery = rawEnergyFromGrid * efficiency;
  const energyToBattery = Math.min(rawEnergyToBattery, maxEnergyToBattery);
  if (energyToBattery <= 0) return null;
  const energyFromGrid = energyToBattery / efficiency;
  const chargingTime = chargerPower > 0 ? energyFromGrid / chargerPower : 0;
  const { hours: chargingHours, minutes: chargingMinutes } = splitHours(chargingTime);
  const batteryGained = batteryCapacity > 0 ? (energyToBattery / batteryCapacity) * 100 : 0;
  const finalBattery = Math.min(100, currentBattery + batteryGained);
  const energyCost = energyFromGrid * tariffPerKwh;
  const pbjt = energyCost * pbjt_rate;
  const actualCost = energyCost + pbjt;
  return { energyToBattery, energyFromGrid, chargingHours, chargingMinutes, batteryGained, finalBattery, energyCost, pbjt, actualCost };
}

// energyKwh = kWh yang tertera di SPKLU/meteran (sisi PLN), jadi biaya dihitung dari angka ini apa adanya
export function calcEnergy({ energyKwh, batteryCapacity, currentBattery, chargerPower, tariffPerKwh, pbjt_rate, efficiency = 0.90 }) {
  const maxEnergyToBattery = batteryCapacity * (1 - currentBattery / 100);
  const rawEnergyToBattery = energyKwh * efficiency;
  const energyToBattery = Math.min(rawEnergyToBattery, maxEnergyToBattery);
  const exceedsCapacity = rawEnergyToBattery > maxEnergyToBattery;
  const chargingTime = chargerPower > 0 ? energyKwh / chargerPower : 0;
  const { hours: chargingHours, minutes: chargingMinutes } = splitHours(chargingTime);
  const batteryGained = batteryCapacity > 0 ? (energyToBattery / batteryCapacity) * 100 : 0;
  const finalBattery = Math.min(100, currentBattery + batteryGained);
  const energyCost = energyKwh * tariffPerKwh;
  const pbjt = energyCost * pbjt_rate;
  const totalCost = energyCost + pbjt;
  return { energyFromGrid: energyKwh, energyToBattery, exceedsCapacity, chargingHours, chargingMinutes, batteryGained, finalBattery, energyCost, pbjt, totalCost };
}

// Efisiensi aktual dari dua bacaan meter PLN dan SOC awal/akhir.
// Selisih meter diambil nilai mutlaknya: meter pascabayar naik, sisa kWh token prabayar turun.
// Angka SOC di dashboard biasanya bulat ke 1%, jadi energi baterai bisa meleset ±1% kapasitas
// (dua bacaan × ±0,5%); itu yang dijadikan rentang ketidakpastian efisiensi.
export function calcEfficiency({ meterStart, meterEnd, socStart, socEnd, batteryCapacity, tariffPerKwh, pbjt_rate }) {
  const energyFromGrid = Math.abs(meterEnd - meterStart);
  const energyToBattery = batteryCapacity * (socEnd - socStart) / 100;
  const efficiency = energyFromGrid > 0 ? energyToBattery / energyFromGrid : 0;
  const uncertainty = energyFromGrid > 0 ? (batteryCapacity * 0.01) / energyFromGrid : 0;
  const losses = energyFromGrid - energyToBattery;
  const energyCost = energyFromGrid * tariffPerKwh;
  const pbjt = energyCost * pbjt_rate;
  const totalCost = energyCost + pbjt;
  return { energyFromGrid, energyToBattery, efficiency, uncertainty, losses, energyCost, pbjt, totalCost };
}

export function calcRange(fullRange, batteryPercent) {
  return Math.round(fullRange * batteryPercent / 100);
}

// Teks ekuivalen untuk slider baterai, mis. "30.0 kWh · ~150 km" (range hanya jika ada preset EV)
export function batteryEquivalent(capacity, batteryPercent, evPreset) {
  if (!(capacity > 0)) return null;
  const kwh = `${(capacity * batteryPercent / 100).toFixed(1)} kWh`;
  return evPreset ? `${kwh} · ~${calcRange(evPreset.range, batteryPercent)} km` : kwh;
}

export function calcBBMCost(distanceKm) {
  const litersNeeded = distanceKm / BBM_EFFICIENCY;
  return {
    pertalite: litersNeeded * BBM_PRICES.pertalite,
    pertamax: litersNeeded * BBM_PRICES.pertamax,
    liters: litersNeeded,
  };
}