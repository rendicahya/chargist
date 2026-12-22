<script>
  import { DEFAULTS, EV_PRESETS, HOME_TARIFFS, SPKLU_TARIFF } from './lib/constants.js';
  import { validateShared, validateTarget, validateTime } from './lib/validation.js';
  import SharedInputs from './components/SharedInputs.svelte';
  import ModeTarget from './components/ModeTarget.svelte';
  import ModeTime from './components/ModeTime.svelte';
  import ModeBudget from './components/ModeBudget.svelte';
  import ModeEnergy from './components/ModeEnergy.svelte';
  import ModeEfficiency from './components/ModeEfficiency.svelte';
  import { PBJT_TL_RATE } from './lib/constants.js';
  import { persisted, persist } from './lib/persist.js';
  import { CHARGING_EFFICIENCY } from './lib/constants.js';
  import { sanitizeStateValue, stateToUrl, urlToState } from './lib/url.js';
  import { langStore, t } from './lib/i18n.js';
  import HistoryTab from './components/HistoryTab.svelte';
  import SaveSessionButton from './components/SaveSessionButton.svelte';
  import { onMount } from 'svelte';
  import { watchForUpdate } from './lib/updateCheck.js';

  let updateAvailable = false;
  onMount(() => watchForUpdate(() => updateAvailable = true));

  // Tema awal sudah dipasang oleh skrip di index.html (simpanan atau preferensi sistem)
  let dark = document.documentElement.classList.contains('dark');
  function toggleTheme() {
    dark = !dark;
    document.documentElement.classList.toggle('dark', dark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0f172a' : '#10b981');
    persist('theme', dark ? 'dark' : 'light');
  }

  // Isian di URL hanya dipakai sekali per URL. Shortcut layar utama HP menyimpan URL
  // saat dipasang; tanpa ini, URL lama itu menimpa isian terakhir setiap kali app dibuka.
  const search = window.location.search;
  const freshUrl = search.length > 1 && search !== persisted('appliedUrl');
  const urlState = freshUrl ? urlToState({}) : {};
  if (freshUrl) persist('appliedUrl', search);
  // URL diutamakan, lalu localStorage; nilai yang tidak valid jatuh ke default
  const g = (key, def) => urlState[key] ?? sanitizeStateValue(key, persisted(key)) ?? def;

  let activeTab        = g('tab', 'target');
  let location         = g('location', 'spklu');
  let batteryCapacity  = g('batteryCapacity', DEFAULTS.batteryCapacity);
  let currentBattery   = g('currentBattery', DEFAULTS.currentBattery);
  let chargerPower     = g('chargerPower', DEFAULTS.chargerPower);
  let targetBattery    = g('targetBattery', DEFAULTS.targetBattery);
  let availableHours   = g('availableHours', DEFAULTS.availableHours);
  let availableMinutes = g('availableMinutes', DEFAULTS.availableMinutes);
  let budget           = g('budget', DEFAULTS.budget);
  let energyKwh        = g('energyKwh', DEFAULTS.energyKwh);
  let meterStart       = g('meterStart', DEFAULTS.meterStart);
  let meterEnd         = g('meterEnd', DEFAULTS.meterEnd);
  let socStart         = g('socStart', DEFAULTS.socStart);
  let meterTarget      = g('meterTarget', DEFAULTS.meterTarget);
  let energyInput      = g('energyInput', 'kwh');
  let efficiency       = g('efficiency', CHARGING_EFFICIENCY);
  let selectedEV       = g('selectedEV', 'custom');
  let homeDaya         = g('homeDaya', HOME_TARIFFS[2].label);
  let lang = 'id';
  let sessionResult = null;

  // Preset EV harus cocok dengan kapasitasnya; jika tidak, anggap custom agar kapasitas bisa diedit
  const initialEV = EV_PRESETS.find(p => p.label === selectedEV);
  if (initialEV && initialEV.capacity !== batteryCapacity) selectedEV = 'custom';

  langStore.subscribe(l => lang = l);

  $: T = t(lang);
  $: tariffPerKwh = location === 'spklu'
    ? SPKLU_TARIFF
    : HOME_TARIFFS.find(h => h.label === homeDaya).tariff;
  $: shared = validateShared({ batteryCapacity, chargerPower, currentBattery }, T);
  $: targetBatteryError = validateTarget({ targetBattery, currentBattery }, T);
  $: timeErrors = validateTime({ availableHours, availableMinutes }, T);
  $: sharedValid = Object.values(shared).every(e => e === '');
  $: activePBJTRate = location === 'spklu' ? PBJT_TL_RATE : 0;
  
  $: {
    persist('tab', activeTab);
    persist('location', location);
    persist('batteryCapacity', batteryCapacity);
    persist('currentBattery', currentBattery);
    persist('chargerPower', chargerPower);
    persist('targetBattery', targetBattery);
    persist('availableHours', availableHours);
    persist('availableMinutes', availableMinutes);
    persist('budget', budget);
    persist('energyKwh', energyKwh);
    persist('meterStart', meterStart);
    persist('meterEnd', meterEnd);
    persist('socStart', socStart);
    persist('meterTarget', meterTarget);
    persist('energyInput', energyInput);
    persist('efficiency', efficiency);
    persist('selectedEV', selectedEV);
    persist('homeDaya', homeDaya);
  }

  $: stateToUrl({
    tab: activeTab,
    location,
    batteryCapacity,
    currentBattery,
    chargerPower,
    targetBattery,
    availableHours,
    availableMinutes,
    budget,
    energyKwh,
    meterStart,
    meterEnd,
    socStart,
    meterTarget,
    energyInput,
    efficiency,
    selectedEV,
    homeDaya,
  });
  
  $: tabs = [
    { id: 'target',  icon: '🎯', label: T.tabTarget,  tooltip: T.tooltipTarget  },
    { id: 'time',    icon: '⏱️', label: T.tabTime,    tooltip: T.tooltipTime    },
    { id: 'budget',  icon: '💰', label: T.tabBudget,  tooltip: T.tooltipBudget  },
    { id: 'energy',  icon: '⚡', label: T.tabEnergy,  tooltip: T.tooltipEnergy  },
    { id: 'efficiency', icon: '📊', label: T.tabEfficiency, tooltip: T.tooltipEfficiency },
    { id: 'history', icon: '📋', label: T.tabHistory, tooltip: T.tooltipHistory },
  ];

  $: activeTabInfo = tabs.find(t => t.id === activeTab);
  $: modeTitle = activeTabInfo ? `${activeTabInfo.icon} ${activeTabInfo.label}` : '';

  function onModeResult(data) {
    sessionResult = data;
  }

  function onTabChange(tabId) {
    activeTab = tabId;
    sessionResult = null;   // reset manual saat ganti tab
  }
</script>

<div class="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-emerald-100 font-sans">

  <header class="bg-white/80 backdrop-blur border-b border-emerald-100 shadow-sm sticky top-0 z-10">
    <div class="max-w-2xl mx-auto px-4 py-4 flex items-center gap-3">
      <div class="bg-emerald-500 text-white rounded-xl p-2 shadow">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </div>
      <div>
        <h1 class="text-lg font-bold text-slate-800 leading-tight">{T.appTitle}</h1>
        <p class="text-xs text-slate-400">{T.appSubtitle}</p>
      </div>
      <button type="button"
        on:click={toggleTheme}
        aria-label={dark ? T.themeLight : T.themeDark}
        title={dark ? T.themeLight : T.themeDark}
        class="ml-auto p-1.5 rounded-xl border border-slate-200 bg-white text-slate-600
               hover:bg-slate-50 transition-colors">
        {#if dark}
          <!-- Matahari: pindah ke mode terang -->
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path stroke-linecap="round" d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          </svg>
        {:else}
          <!-- Bulan: pindah ke mode gelap -->
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
          </svg>
        {/if}
      </button>
      <button
        on:click={() => langStore.toggle()}
        class="px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200
               bg-white text-slate-600 hover:bg-slate-50 transition-colors">
        {lang === 'id' ? 'EN' : 'ID'}
      </button>
    </div>
  </header>

  {#if updateAvailable}
    <div class="fixed bottom-4 inset-x-4 z-20 max-w-md mx-auto flex items-center gap-3
                bg-slate-800 text-white rounded-2xl shadow-lg px-4 py-3" role="status">
      <p class="text-sm flex-1">{T.updateAvailable}</p>
      <button type="button"
        class="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-sm font-semibold transition-colors"
        on:click={() => window.location.reload()}>
        {T.updateButton}
      </button>
    </div>
  {/if}

  <main class="max-w-2xl mx-auto px-4 py-8 space-y-6">

    <SharedInputs
      bind:batteryCapacity bind:currentBattery bind:chargerPower
      bind:location bind:selectedEV bind:efficiency bind:homeDaya
      batteryCapacityError={shared.batteryCapacityError}
      chargerPowerError={shared.chargerPowerError}
      currentBatteryError={shared.currentBatteryError}
      currentBatteryLabel={activeTab === 'efficiency' ? T.socEndLabel : null}
      {T}
    />

  <!-- Tab Switcher -->
    <!-- HP: 3 kolom × 2 baris supaya label tidak berdesakan; layar lebar: 6 kolom -->
    <div class="bg-white rounded-2xl shadow-md border border-slate-100 p-1.5 sm:p-2 grid grid-cols-3 sm:grid-cols-6 gap-1.5">
      {#each tabs as tab}
        <button
          class="min-w-0 py-2.5 px-2 rounded-xl text-sm font-semibold transition-all duration-200
            flex flex-row sm:flex-col items-center justify-center gap-1.5 sm:gap-0.5
            {activeTab === tab.id ? 'bg-emerald-500 text-white shadow' : 'text-slate-500 bg-slate-50 sm:bg-transparent hover:bg-slate-100'}"
          aria-pressed={activeTab === tab.id}
          title={tab.tooltip}
          on:click={() => onTabChange(tab.id)}>
          <span aria-hidden="true">{tab.icon}</span>
          <span class="truncate max-w-full">{tab.label}</span>
        </button>
      {/each}
    </div>

    <!-- Card Mode -->
    <div class="bg-white rounded-2xl shadow-md border border-slate-100 overflow-hidden">
      <div class="bg-slate-800 px-6 py-4">
        <h2 class="text-white font-semibold text-base tracking-wide">
          {modeTitle}
        </h2>
        <!-- Penjelasan mode (dulu tooltip "?" di tiap tab, yang tidak bisa di-hover di HP) -->
        {#if activeTabInfo?.tooltip}
          <p class="text-xs text-slate-300 mt-1">{activeTabInfo.tooltip}</p>
        {/if}
      </div>
      <div class="p-6 space-y-5">
        {#if activeTab === 'target'}
          <ModeTarget
            {batteryCapacity} {currentBattery} {chargerPower} {tariffPerKwh}
            bind:targetBattery {targetBatteryError} {sharedValid}
            pbjt_rate={activePBJTRate}
            {selectedEV}
            {efficiency}
            {T}
            onResult={onModeResult}
          />
        {:else if activeTab === 'time'}
          <ModeTime
            {batteryCapacity} {currentBattery} {chargerPower} {tariffPerKwh} {selectedEV} {efficiency}
            bind:availableHours bind:availableMinutes
            availableHoursError={timeErrors.availableHoursError}
            availableMinutesError={timeErrors.availableMinutesError}
            timeError={timeErrors.timeError}
            {sharedValid}
            pbjt_rate={activePBJTRate}
            {T}
            onResult={onModeResult}
          />
        {:else if activeTab === 'budget'}
          <ModeBudget
            {batteryCapacity} {currentBattery} {chargerPower} {tariffPerKwh} {selectedEV} {efficiency}
            bind:budget
            {sharedValid}
            pbjt_rate={activePBJTRate}
            {T}
            onResult={onModeResult}
          />
        {:else if activeTab === 'energy'}
          <ModeEnergy
            {batteryCapacity} {currentBattery} {chargerPower} {tariffPerKwh} {selectedEV} {efficiency}
            bind:energyKwh bind:energyInput bind:meterStart bind:meterTarget
            {sharedValid}
            pbjt_rate={activePBJTRate}
            {T}
            onResult={onModeResult}
          />
        {:else if activeTab === 'efficiency'}
          <ModeEfficiency
            {batteryCapacity} {currentBattery} {tariffPerKwh}
            bind:meterStart bind:meterEnd bind:socStart bind:efficiency
            {sharedValid}
            pbjt_rate={activePBJTRate}
            {T}
            onResult={onModeResult}
          />
        {:else if activeTab === 'history'}
          <HistoryTab {T} />
        {/if}
      </div>
    </div>

    {#if sessionResult && activeTab !== 'history'}
      <SaveSessionButton {T}
        sessionData={{
          evModel: selectedEV !== 'custom' ? selectedEV : null,
          batteryCapacity,
          // Mode Efisiensi diisi setelah mengisi daya, jadi SOC awalnya dilaporkan sendiri
          batteryStart: sessionResult.batteryStart ?? currentBattery,
          batteryEnd: Math.round(sessionResult.batteryEnd * 10) / 10,
          energyFromGrid: sessionResult.energyFromGrid,
          cost: sessionResult.cost,
          location,
        }}
      />
    {/if}

    <p class="text-center text-xs text-slate-400 pb-2">{T.footer}</p>

  </main>
</div>