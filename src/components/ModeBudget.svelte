<script>
  import { validateBudget } from '../lib/validation.js';
  import ProgressBar from './ProgressBar.svelte';
  import { calcBudget } from '../lib/calc.js';
  import { EV_PRESETS } from '../lib/constants.js';
  import RangeInfo from './RangeInfo.svelte';
  import BBMCompare from './BBMCompare.svelte';
  import EnergyInfo from './EnergyInfo.svelte';
  import CostBreakdown from './CostBreakdown.svelte';
  import BatteryFinalBox from './BatteryFinalBox.svelte';
  import ChargingTimeBox from './ChargingTimeBox.svelte';
  import NumberInput from './NumberInput.svelte';
  import ReorderList from './ReorderList.svelte';

  export let batteryCapacity, currentBattery, chargerPower, tariffPerKwh;
  export let budget;
  export let sharedValid;
  export let pbjt_rate;
  export let selectedEV = 'custom';
  export let efficiency;
  export let T;
  export let onResult = null;

  $: budgetError = validateBudget({ budget }, T);
  $: result = !budgetError ? calcBudget({ budget, tariffPerKwh, chargerPower, batteryCapacity, currentBattery, pbjt_rate, efficiency }) : null;
  $: evPreset = selectedEV !== 'custom' ? EV_PRESETS.find(p => p.label === selectedEV) : null;
  $: batteryFull = sharedValid && currentBattery >= 100;
  $: showResult = sharedValid && !budgetError && result !== null && result.energyToBattery > 0;

  $: timeLabel = result
    ? ((result.chargingHours > 0 ? `${result.chargingHours} ${T.jamUnit}` : '') +
      (result.chargingMinutes > 0 ? ` ${result.chargingMinutes} ${T.menitUnit}` : '')).trim() || T.lessThanOneMinute
    : '';

  // Kirim null saat hasil tidak valid supaya data sesi lama tidak ikut tersimpan
  $: if (onResult) {
    onResult(showResult ? {
      energyFromGrid: result.energyFromGrid,
      cost: result.actualCost,
      batteryEnd: result.finalBattery,
    } : null);
  }
</script>

<NumberInput
  id="budget"
  label={T.budgetLabel}
  bind:value={budget}
  min={0} max={99999999} step={1000} prefix="Rp"
  error={budgetError}
/>
{#if !budgetError && pbjt_rate > 0}
  <p class="text-xs text-slate-400 -mt-1">{T.budgetPbjtInfo}</p>
{/if}
{#if batteryFull}<p class="text-xs text-red-500 -mt-1">{T.errorBatteryFull}</p>{/if}

{#if result}
  <ProgressBar
    mode="time"
    {currentBattery}
    finalBattery={result.finalBattery}
    batteryGained={result.batteryGained}
    {T}
  />
{:else}
  <ProgressBar mode="time" {currentBattery} finalBattery={currentBattery} batteryGained={0} {T} />
{/if}

{#if showResult}
  <ReorderList {T} storageKey="order-budget" ids={['energy', 'range', 'final', 'time', 'cost', 'bbm']} let:item>
    {#if item === 'energy'}
      <EnergyInfo
        {T}
        energyFromGrid={result.energyFromGrid}
        energyToBattery={result.energyToBattery}
        {efficiency}
      />
    {:else if item === 'range'}
      <RangeInfo
        {T} {evPreset}
        batteryStart={currentBattery}
        batteryEnd={result.finalBattery}
      />
    {:else if item === 'final'}
      <BatteryFinalBox {T} finalBattery={result.finalBattery} />
    {:else if item === 'time'}
      <ChargingTimeBox {T} {timeLabel} />
    {:else if item === 'cost'}
      <CostBreakdown
        {T}
        energyFromGrid={result.energyFromGrid}
        {tariffPerKwh}
        energyCost={result.energyCost}
        pbjt={result.pbjt}
        {pbjt_rate}
        totalCost={result.actualCost}
      />
    {:else if item === 'bbm'}
      <BBMCompare
        {T} {evPreset}
        batteryStart={currentBattery}
        batteryEnd={result.finalBattery}
        totalCost={result.actualCost}
      />
    {/if}
  </ReorderList>
{/if}