export const translations = {
  id: {
    // Header
    appTitle: 'Chargist',
    appSubtitle: 'Hitung biaya & waktu pengisian daya',

    // Shared Inputs
    cardVehicleTitle: '🚗 Data Kendaraan & Charging',
    locationLabel: 'Lokasi Charging',
    locationHome: '🏠 Rumah',
    locationSpklu: '⚡ SPKLU',
    spkluInfo: 'Tarif SPKLU: Rp2.466,78/kWh + PBJT-TL 10%',
    homeDayaLabel: 'Daya Listrik Rumah',
    homeInfo: (tariff) => `Tarif: Rp${tariff}/kWh · Tanpa PBJT-TL`,
    evModelLabel: 'Pilih Model EV',
    evCustom: '✏️ Custom',
    batteryCapacityLabel: 'Kapasitas Baterai EV',
    currentBatteryLabel: 'Baterai Saat Ini',
    chargerTypeLabel: 'Tipe Charger',
    chargerPowerLabel: 'Daya Charger',
    efficiencyLabel: 'Efisiensi Pengisian',
    efficiencyConservative: '60% (konservatif)',
    efficiencyOptimal: '95% (optimal)',

    // Tab labels & tooltips
    tabTarget: 'Target',
    tabTime: 'Waktu',
    tabBudget: 'Anggaran',
    tabEnergy: 'Energi',
    tabHistory: 'Riwayat',
    tooltipTarget: 'Tentukan target % baterai yang ingin dicapai. App akan menghitung energi, waktu, dan biaya yang dibutuhkan.',
    tooltipTime: 'Masukkan berapa lama waktu yang tersedia untuk mengisi daya. App akan menghitung seberapa penuh baterai dan biayanya.',
    tooltipBudget: 'Masukkan anggaran biaya yang dimiliki. App akan menghitung energi dan % baterai yang bisa didapat.',
    tooltipEnergy: 'Masukkan jumlah kWh yang tertera di SPKLU atau meteran. App akan menghitung biaya, waktu, dan % baterai yang didapat.',
    tooltipHistory: 'Lihat log pengisian dan statistik penggunaan listrik kamu.',
    tabEfficiency: 'Efisiensi',
    tooltipEfficiency: 'Ukur efisiensi pengisian sebenarnya dari angka meter PLN dan % baterai sebelum dan sesudah mengisi.',

    // Save session
    saveSession: 'Simpan Sesi',
    saveSessionTitle: 'Konfirmasi Sesi Pengisian',
    saveSessionConfirm: 'Simpan',
    saveSessionCancel: 'Batal',
    saveSessionSuccess: 'Sesi berhasil disimpan!',
    evModelNameLabel: 'Nama Kendaraan',
    sessionDate: 'Tanggal',
    sessionTime: 'Jam',

    // History tab
    historyTitle: 'Riwayat Pengisian',
    historyEmpty: 'Belum ada riwayat pengisian.',
    historyEmptyHint: 'Simpan sesi dari tab kalkulasi untuk mulai mencatat.',
    statsTitle: 'Statistik',
    statsTotalSessions: 'Total Sesi',
    statsTotalKwh: 'Total Energi',
    statsTotalCost: 'Total Biaya',
    statsAvgPerDay: 'Rata-rata/hari',
    statsAvgPerWeek: 'Rata-rata/minggu',
    statsAvgPerMonth: 'Rata-rata/bulan',
    statsAvgCostPerSession: 'Rata-rata biaya/sesi',
    colDate: 'Tanggal',
    colEV: 'Kendaraan',
    colBattery: 'Baterai',
    colEnergy: 'Energi',
    colCost: 'Biaya',
    colLocation: 'Lokasi',
    colActions: 'Aksi',
    editEntry: 'Edit',
    deleteEntry: 'Hapus',
    deleteConfirm: 'Hapus entri ini?',

    // Mode Target
    targetBatteryLabel: 'Baterai Target',
    energyFromGrid: 'Energi dari PLN',
    energyToBattery: 'Energi ke Baterai',
    chargingTime: 'Waktu Pengisian',
    dragToReorder: 'Seret untuk mengubah urutan (atau tekan panah atas/bawah)',
    estimatedRange: 'Estimasi Jarak',
    basedOnBattery: (pct) => `Berdasarkan ${pct}% baterai`,

    // Mode Time
    chargingTimeLabel: 'Waktu Pengisian',
    jamUnit: 'jam',
    menitUnit: 'menit',
    lessThanOneMinute: '< 1 menit',
    batteryFinal: 'Baterai Akhir',
    chargeCompleteMsg: (time) => `Baterai akan penuh dalam ${time}, lebih cepat dari waktu yang tersedia.`,

    // Mode Budget
    budgetLabel: 'Biaya yang Tersedia',
    budgetPbjtInfo: 'Sudah termasuk PBJT-TL 10%',
    chargingTimeEst: 'Waktu Pengisian',

    // Mode Energi
    energyKwhLabel: 'Energi dari PLN',
    energyKwhInfo: 'Angka kWh yang tertera di layar SPKLU atau meteran',
    energyInputKwh: 'Jumlah kWh',
    energyInputMeter: 'Target meter PLN',
    meterNowLabel: 'Meter PLN Sekarang',
    meterTargetLabel: 'Meter PLN Target',
    meterTargetInfo: (kwh) => `Selisih ${kwh} kWh. Isi SOC sebelum mengisi di "Baterai Saat Ini". Meter token prabayar yang angkanya turun juga bisa.`,
    stopAtSoc: 'Hentikan pengisian di SOC',
    stopAtSocNote: (pct) => `Perkiraan memakai efisiensi pengisian ${pct}%. Ukur efisiensi mobil Anda di tab Efisiensi agar lebih tepat.`,
    errorMeterTargetSame: 'Meter target masih sama dengan meter sekarang.',
    warningEnergyOverCapacity: 'Energi ini melebihi sisa kapasitas baterai. Baterai akan penuh sebelum seluruh energi terpakai.',

    // Mode Efisiensi
    meterStartLabel: 'Meter PLN Awal',
    meterEndLabel: 'Meter PLN Akhir',
    meterInfo: 'Meter pascabayar bertambah, sisa kWh token prabayar berkurang. Keduanya bisa dipakai.',
    socStartLabel: 'SOC Awal (sebelum mengisi)',
    socEndLabel: 'SOC Akhir',
    socEndNote: (pct) => `SOC akhir diisi di slider "SOC Akhir" di atas (${pct}%), yaitu % baterai setelah mengisi.`,
    measuredEfficiency: 'Efisiensi Terukur',
    effRatingHigh: 'Sangat efisien',
    effRatingNormal: 'Normal',
    effRatingLow: 'Rendah',
    effLosses: (kwh) => `${kwh} kWh hilang sebagai panas`,
    effPrecisionHint: 'Rentang ± lebar karena % baterai dibulatkan. Ukur sesi pengisian yang lebih panjang agar lebih akurat.',
    effApply: (pct) => `Pakai ${pct}% sebagai efisiensi pengisian`,
    effApplied: '✓ Sudah dipakai sebagai efisiensi pengisian',
    effOver100: 'Hasil di atas 100% tidak mungkin. Periksa angka meter, % baterai, dan kapasitas baterai (pakai kapasitas usable, bukan gross).',
    effOutOfSliderRange: 'Hasil ini di luar rentang slider efisiensi (60–95%), jadi tidak bisa dipakai otomatis. Periksa kembali angka yang dimasukkan.',

    // Result
    costBreakdown: 'Rincian Biaya',
    energyCostLabel: 'Biaya Energi',
    pbjtLabel: 'PBJT-TL',
    pbjtDesc: '10% dari biaya energi',
    totalCostLabel: 'Total Biaya',

    // Validation errors
    errorCapacity: 'Kapasitas harus lebih dari 0 kWh.',
    errorChargerPower: 'Daya charger harus lebih dari 0 kW.',
    errorCurrentBattery: 'Baterai saat ini harus antara 0–100%.',
    errorTargetRange: 'Target baterai harus antara 0–100%.',
    errorTargetMin: 'Target harus lebih besar dari baterai saat ini.',
    errorHours: 'Jam tidak boleh negatif.',
    errorMinutes: 'Menit harus antara 0–59.',
    errorTimeEmpty: 'Masukkan waktu yang tersedia.',
    errorBudgetZero: 'Biaya harus lebih dari Rp0.',
    errorBatteryFull: 'Baterai sudah penuh.',
    errorEnergyZero: 'Energi harus lebih dari 0 kWh.',
    errorMeterInvalid: 'Isi kedua angka meter dengan angka 0 atau lebih.',
    errorMeterSame: 'Angka meter awal dan akhir masih sama. Isi angka meter setelah mengisi daya.',
    errorSocStartMax: 'SOC awal harus lebih kecil dari SOC akhir.',

    // Misc
    progressBarLabel: 'Segmen berwarna = energi yang akan diisi',

    rangeBeforeLabel: 'Sebelum Pengisian',
    rangeAfterLabel: 'Setelah Pengisian',
    rangeGainedLabel: 'Penambahan Range',
    bbmCompareTitle: 'Perbandingan dengan BBM',
    bbmEfficiency: '(asumsi 12 km/liter)',
    bbmPertalite: 'Pertalite',
    bbmPertamax: 'Pertamax',
    evSaves: (amount) => `EV hemat ${amount}`,
    bbmSaves: (amount) => `BBM hemat ${amount}`,
    bbmEfficiencyValue: '12',
    energyLabel: 'Energi',

    footer: 'Dibuat dengan ❤️ untuk komunitas EV Indonesia',
    updateAvailable: 'Versi baru tersedia',
    updateButton: 'Perbarui',
    themeDark: 'Mode gelap',
    themeLight: 'Mode terang',
  },

  en: {
    // Header
    appTitle: 'Chargist',
    appSubtitle: 'Calculate charging cost & time',

    // Shared Inputs
    cardVehicleTitle: '🚗 Vehicle & Charging Data',
    locationLabel: 'Charging Location',
    locationHome: '🏠 Home',
    locationSpklu: '⚡ SPKLU',
    spkluInfo: 'SPKLU rate: Rp2,466.78/kWh + PBJT-TL 10%',
    homeDayaLabel: 'Home Power Capacity',
    homeInfo: (tariff) => `Rate: Rp${tariff}/kWh · No PBJT-TL`,
    evModelLabel: 'Select EV Model',
    evCustom: '✏️ Custom',
    batteryCapacityLabel: 'EV Battery Capacity',
    currentBatteryLabel: 'Current Battery',
    chargerTypeLabel: 'Charger Type',
    chargerPowerLabel: 'Charger Power',
    efficiencyLabel: 'Charging Efficiency',
    efficiencyConservative: '60% (conservative)',
    efficiencyOptimal: '95% (optimal)',

    // Tab labels & tooltips
    tabTarget: 'Target',
    tabTime: 'Time',
    tabBudget: 'Budget',
    tabEnergy: 'Energy',
    tabHistory: 'History',
    tooltipTarget: 'Set a target battery %. The app will calculate the energy, time, and cost needed.',
    tooltipTime: 'Enter how long you have to charge. The app will calculate how full the battery gets and the cost.',
    tooltipBudget: 'Enter your budget. The app will calculate how much energy and battery % you can get.',
    tooltipEnergy: 'Enter the kWh shown on the charging station or meter. The app will calculate the cost, time, and battery % gained.',
    tooltipHistory: 'View your charging log and electricity usage statistics.',
    tabEfficiency: 'Efficiency',
    tooltipEfficiency: 'Measure your real charging efficiency from the electricity meter and battery % before and after charging.',

        // Save session
    saveSession: 'Save Session',
    saveSessionTitle: 'Confirm Charging Session',
    saveSessionConfirm: 'Save',
    saveSessionCancel: 'Cancel',
    saveSessionSuccess: 'Session saved!',
    evModelNameLabel: 'Vehicle Name',
    sessionDate: 'Date',
    sessionTime: 'Time',

    // History tab
    historyTitle: 'Charging History',
    historyEmpty: 'No charging history yet.',
    historyEmptyHint: 'Save a session from the calculator tabs to start logging.',
    statsTitle: 'Statistics',
    statsTotalSessions: 'Total Sessions',
    statsTotalKwh: 'Total Energy',
    statsTotalCost: 'Total Cost',
    statsAvgPerDay: 'Avg/day',
    statsAvgPerWeek: 'Avg/week',
    statsAvgPerMonth: 'Avg/month',
    statsAvgCostPerSession: 'Avg cost/session',
    colDate: 'Date',
    colEV: 'Vehicle',
    colBattery: 'Battery',
    colEnergy: 'Energy',
    colCost: 'Cost',
    colLocation: 'Location',
    colActions: 'Actions',
    editEntry: 'Edit',
    deleteEntry: 'Delete',
    deleteConfirm: 'Delete this entry?',

    // Mode Target
    targetBatteryLabel: 'Target Battery',
    energyFromGrid: 'Energy from Grid',
    energyToBattery: 'Energy to Battery',
    chargingTime: 'Charging Time',
    dragToReorder: 'Drag to reorder (or press up/down arrow)',
    estimatedRange: 'Est. Range',
    basedOnBattery: (pct) => `Based on ${pct}% battery`,

    // Mode Time
    chargingTimeLabel: 'Charging Time',
    jamUnit: 'hr',
    menitUnit: 'min',
    lessThanOneMinute: '< 1 min',
    batteryFinal: 'Final Battery',
    chargeCompleteMsg: (time) => `Battery will be full in ${time}, faster than the available time.`,

    // Mode Budget
    budgetLabel: 'Available Budget',
    budgetPbjtInfo: 'Includes PBJT-TL 10%',
    chargingTimeEst: 'Charging Time',

    // Mode Energy
    energyKwhLabel: 'Energy from Grid',
    energyKwhInfo: 'The kWh shown on the charging station or meter display',
    energyInputKwh: 'kWh amount',
    energyInputMeter: 'Meter target',
    meterNowLabel: 'Meter Reading Now',
    meterTargetLabel: 'Target Meter Reading',
    meterTargetInfo: (kwh) => `Difference: ${kwh} kWh. Set the SOC before charging in "Current Battery". Prepaid token meters that count down also work.`,
    stopAtSoc: 'Stop charging at SOC',
    stopAtSocNote: (pct) => `Estimated with a ${pct}% charging efficiency. Measure your car's efficiency in the Efficiency tab for a closer estimate.`,
    errorMeterTargetSame: 'The target reading is the same as the current reading.',
    warningEnergyOverCapacity: 'This energy exceeds the remaining battery capacity. The battery will be full before all of it is used.',

    // Mode Efficiency
    meterStartLabel: 'Meter Start',
    meterEndLabel: 'Meter End',
    meterInfo: 'A postpaid meter counts up and a prepaid token meter counts down. Either works.',
    socStartLabel: 'Start SOC (before charging)',
    socEndLabel: 'End SOC',
    socEndNote: (pct) => `End SOC is set with the "End SOC" slider above (${pct}%), i.e. the battery % after charging.`,
    measuredEfficiency: 'Measured Efficiency',
    effRatingHigh: 'Very efficient',
    effRatingNormal: 'Normal',
    effRatingLow: 'Low',
    effLosses: (kwh) => `${kwh} kWh lost as heat`,
    effPrecisionHint: 'The ± range is wide because battery % is rounded. Measure a longer charging session for better accuracy.',
    effApply: (pct) => `Use ${pct}% as charging efficiency`,
    effApplied: '✓ Now used as charging efficiency',
    effOver100: 'A result above 100% is not possible. Check the meter readings, battery %, and battery capacity (use usable, not gross capacity).',
    effOutOfSliderRange: 'This result is outside the efficiency slider range (60–95%), so it can\'t be applied automatically. Double-check the numbers you entered.',

    // Result
    costBreakdown: 'Cost Breakdown',
    energyCostLabel: 'Energy Cost',
    pbjtLabel: 'PBJT-TL',
    pbjtDesc: '10% of energy cost',
    totalCostLabel: 'Total Cost',

    // Validation errors
    errorCapacity: 'Capacity must be greater than 0 kWh.',
    errorChargerPower: 'Charger power must be greater than 0 kW.',
    errorCurrentBattery: 'Current battery must be between 0–100%.',
    errorTargetRange: 'Target battery must be between 0–100%.',
    errorTargetMin: 'Target must be greater than current battery.',
    errorHours: 'Hours cannot be negative.',
    errorMinutes: 'Minutes must be between 0–59.',
    errorTimeEmpty: 'Please enter the available charging time.',
    errorBudgetZero: 'Budget must be greater than Rp0.',
    errorBatteryFull: 'Battery is already full.',
    errorEnergyZero: 'Energy must be greater than 0 kWh.',
    errorMeterInvalid: 'Enter both meter readings as 0 or more.',
    errorMeterSame: 'The start and end meter readings are the same. Enter the reading after charging.',
    errorSocStartMax: 'Start SOC must be lower than end SOC.',

    // Misc
    progressBarLabel: 'Colored segment = energy to be charged',

    rangeBeforeLabel: 'Before Charging',
    rangeAfterLabel: 'After Charging',
    rangeGainedLabel: 'Range Gained',
    bbmCompareTitle: 'Compared to Gasoline',
    bbmEfficiency: '(assumes 12 km/liter)',
    bbmPertalite: 'Pertalite',
    bbmPertamax: 'Pertamax',
    evSaves: (amount) => `EV saves ${amount}`,
    bbmSaves: (amount) => `Gas saves ${amount}`,
    bbmEfficiencyValue: '12',
    energyLabel: 'Energy',

    footer: 'Made with ❤️ for the Indonesian EV community',
    updateAvailable: 'A new version is available',
    updateButton: 'Update',
    themeDark: 'Dark mode',
    themeLight: 'Light mode',
  },
};

// localStorage bisa melempar error (private mode, storage diblokir), jadi jangan sampai app gagal dimuat
function readLang() {
  try {
    const stored = localStorage.getItem('lang');
    return stored in translations ? stored : 'id';
  } catch {
    return 'id';
  }
}

function writeLang(lang) {
  try {
    localStorage.setItem('lang', lang);
  } catch {
    // abaikan kegagalan tulis
  }
}

export const langStore = (() => {
  let _lang = readLang();
  let _subscribers = [];

  return {
    subscribe(fn) {
      _subscribers.push(fn);
      fn(_lang);
      return () => { _subscribers = _subscribers.filter(s => s !== fn); };
    },
    toggle() {
      _lang = _lang === 'id' ? 'en' : 'id';
      writeLang(_lang);
      _subscribers.forEach(s => s(_lang));
    },
    get() { return _lang; }
  };
})();

export function t(lang) {
  return translations[lang] ?? translations['id'];
}