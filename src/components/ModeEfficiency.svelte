<script>
  import { calcEfficiency } from '../lib/calc.js';
  import { validateEfficiency } from '../lib/validation.js';
  import NumberInput from './NumberInput.svelte';
  import SliderInput from './SliderInput.svelte';
  import ProgressBar from './ProgressBar.svelte';
  import EnergyInfo from './EnergyInfo.svelte';
  import CostBreakdown from './CostBreakdown.svelte';
  import ReorderList from './ReorderList.svelte';

  export let batteryCapacity, currentBattery, tariffPerKwh;
  // Diukur setelah mengisi daya: "Baterai Saat Ini" = SOC akhir, slider di sini = SOC awal
  export let meterStart, meterEnd, socStart;
  $: socEnd = currentBattery;
  export let efficiency; // efisiensi pengisian di Data Kendaraan; bisa diisi dari hasil ukur
  export let sharedValid;
  export let pbjt_rate;
  export let T;
  export let onResult = null;

  // Batas slider efisiensi di Data Kendaraan
  const EFF_MIN = 0.6;
  const EFF_MAX = 0.95;

  $: errors = validateEfficiency({ meterStart, meterEnd, socStart, socEnd }, T);
  $: result = calcEfficiency({ meterStart, meterEnd, socStart, socEnd, batteryCapacity, tariffPerKwh, pbjt_rate });
  $: showResult = sharedValid && !errors.meterError && !errors.socError;
  $: pct = result.efficiency * 100;
  $: impossible = result.efficiency > 1;
  $: rating = pct >= 90 ? T.effRatingHigh : pct >= 80 ? T.effRatingNormal : T.effRatingLow;
  $: ratingClass = pct >= 90 ? 'bg-emerald-100 text-emerald-700'
    : pct >= 80 ? 'bg-sky-100 text-sky-700' : 'bg-amber-100 text-amber-700';
  $: measured = Math.round(result.efficiency * 100) / 100;
  $: canApply = showResult && measured >= EFF_MIN && measured <= EFF_MAX;
  $: applied = canApply && Math.abs(efficiency - measured) < 0.005;

  function applyEfficiency() {
    efficiency = measured;
  }

  $: if (onResult) {
    onResult(showResult && !impossible ? {
      energyFromGrid: result.energyFromGrid,
      cost: result.totalCost,
      batteryStart: socStart,
      batteryEnd: socEnd,
    } : null);
  }
</script>

<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
  <NumberInput id="meterStart" label={T.meterStartLabel} bind:value={meterStart}
    min={0} max={9999999} step={0.01} unit="kWh" />
  <NumberInput id="meterEnd" label={T.meterEndLabel} bind:value={meterEnd}
    min={0} max={9999999} step={0.01} unit="kWh" />
</div>
{#if errors.meterError}
  <p class="text-xs text-red-500 -mt-2">{errors.meterError}</p>
{:else}
  <p class="text-xs text-slate-400 -mt-2">{T.meterInfo}</p>
{/if}

<SliderInput
  id="socStart"
  label={T.socStartLabel}
  bind:value={socStart}
  min={0} max={100} unit="%"
  tickMin="0%" tickMid="50%" tickMax="100%"
  secondaryValue={batteryCapacity > 0 ? `${(batteryCapacity * socStart / 100).toFixed(1)} kWh` : null}
/>
<p class="text-xs text-slate-400 -mt-3">{T.socEndNote(socEnd)}</p>
{#if errors.socError}<p class="text-xs text-red-500 -mt-3">{errors.socError}</p>{/if}

<ProgressBar mode="target" currentBattery={socStart} targetBattery={socEnd} {T} />

{#if showResult}
  <ReorderList {T} storageKey="order-efficiency" ids={['measured', 'energy', 'cost']} let:item>
  {#if item === 'measured'}
  <div class="space-y-3">
    <div class="bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-4 space-y-3">
      <div class="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p class="text-xs text-slate-500 font-medium">{T.measuredEfficiency}</p>
          <p class="text-3xl font-bold text-slate-800">
            {pct.toFixed(1)}<span class="text-base font-normal text-slate-500">%</span>
            <span class="text-sm font-normal text-slate-400">± {(result.uncertainty * 100).toFixed(1)}%</span>
          </p>
        </div>
        {#if !impossible}
          <span class="text-xs font-semibold px-2.5 py-1 rounded-lg {ratingClass}">{rating}</span>
        {/if}
      </div>
      <p class="text-xs text-slate-500">
        {result.energyToBattery.toFixed(2)} kWh ÷ {result.energyFromGrid.toFixed(2)} kWh
        {#if !impossible} · {T.effLosses(result.losses.toFixed(2))}{/if}
      </p>
      {#if result.uncertainty > 0.05}
        <p class="text-xs text-slate-400">{T.effPrecisionHint}</p>
      {/if}

      {#if canApply}
        <button type="button" on:click={applyEfficiency} disabled={applied}
          class="w-full py-2 rounded-xl text-xs font-semibold transition-colors
            {applied ? 'bg-emerald-100 text-emerald-700' : 'bg-emerald-500 text-white hover:bg-emerald-400'}">
          {applied ? T.effApplied : T.effApply(Math.round(measured * 100))}
        </button>
      {/if}
    </div>

    {#if impossible || (!canApply && pct > 0)}
      <div class="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-amber-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
        </svg>
        <p class="text-xs text-amber-700">{impossible ? T.effOver100 : T.effOutOfSliderRange}</p>
      </div>
    {/if}
  </div>
  {:else if item === 'energy'}
    <EnergyInfo
      {T}
      energyFromGrid={result.energyFromGrid}
      energyToBattery={result.energyToBattery}
      efficiency={result.efficiency}
      capped={impossible}
    />
  {:else if item === 'cost'}
    <CostBreakdown
      {T}
      energyFromGrid={result.energyFromGrid}
      {tariffPerKwh}
      energyCost={result.energyCost}
      pbjt={result.pbjt}
      {pbjt_rate}
      totalCost={result.totalCost}
    />
  {/if}
  </ReorderList>
{/if}
