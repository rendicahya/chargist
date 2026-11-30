<script>
  export let T;
  export let finalBattery;
  export let label = null;
</script>

<div class="flex items-center gap-3 bg-blue-50 border border-blue-100 rounded-xl px-4 py-4">
  <div class="bg-blue-100 text-blue-600 rounded-lg p-2">
    <!-- Ikon baterai: badan, kutub, dan dua bar isi -->
    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"
      stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2" y="7" width="17" height="10" rx="2"/>
      <path d="M22 11v2M6 10v4M10 10v4"/>
    </svg>
  </div>
  <div>
    <p class="text-xs text-slate-500 font-medium">{label ?? T.batteryFinal}</p>
    <p class="text-xl font-bold text-slate-800">{finalBattery.toFixed(1)} <span class="text-sm font-normal text-slate-500">%</span></p>
  </div>
</div>