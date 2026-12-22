import {
  parseSavegameFile,
  scanModZipFile,
  scanModFileList,
  scanDirectoryHandle,
  loadModFromHttpDirectory,
  saveDirectoryHandle,
  loadDirectoryHandle
} from './parser.js';

import {
  buildEffectiveDb,
  calculateAllCountries,
  computeDatabaseDiff,
  createDemoSaveData
} from './calculator.js';

import {
  COMBAT_I18N,
  initCombatSimulator,
  setCombatLanguage,
  setAvailableCountries,
  setUnitDatabase,
  stopCombatPlay,
  onCombatViewShown
} from './combat.js';

/* =========================================================================
   1. I18N DICTIONARY (EN DEFAULT, INSTANT SWITCH TO DE)
   ========================================================================= */

const I18N = {
  en: {
    appTitle: 'EU4 Nation Overview',
    toggleSetup: 'Hide Setup',
    showSetup: 'Show Setup',
    step1Title: 'Load Savegame or Demo',
    step1Desc: 'Compressed & uncompressed .eu4 files supported',
    saveDropMain: 'Drop .eu4 savegame here or click to browse',
    saveDropSub: 'Reads gamestate & meta locally in your browser',
    btnDemo: 'Load Demo Mode',
    step2Title: 'Vanilla EU4 Base Data',
    step2Desc: 'Built-in 1.37 baseline + optional local common/ folder',
    vanillaBuiltinActive: 'Built-in Vanilla 1.37 + Fallback JSON active',
    btnVanillaFolder: 'Select Local EU4 common/ Folder',
    btnReset: 'Reset',
    step3Title: 'Mod Data & Pinguin Mod',
    step3Desc: 'Preloaded directly from data/Pinguin/ (#3598616100)',
    pinguCheckboxLabel: 'Use Paradoxe Pinguine Mod (#3598616100)',
    workshopPathLabel: 'Steam Workshop path:',
    btnPinguUpdate: '1-Click Workshop Update Check',
    btnPinguZip: 'Check Mod .zip',
    btnOpenDiff: 'Open Diff View',
    btnApplyWorkshop: 'Apply Workshop Data',
    btnDownloadPinguJson: 'Download JSON',
    noCustomMod: 'Optional additional mod: none',
    btnCustomFolder: '+ Mod Folder',
    btnCustomZip: '+ Mod .zip',
    btnClear: 'Clear',
    tabOverview: 'Nation Overview & Ranking',
    tabCompare: 'Head-to-Head',
    tabInspector: 'Country Inspector',
    tabModDiff: 'Mod Diff',
    tabExport: 'CSV / JSON Export',
    includeAvgDrill: 'Include Avg. Drill',
    searchPlaceholder: 'Search nation, tag or player...',
    filterAll: 'All Nations',
    filterPlayers: 'Players Only',
    filterGP: 'Great Powers',
    hideOpms: 'Hide dead',
    colNation: 'Nation',
    colIncome: 'Income',
    colManpower: 'Manpower',
    colForcelimit: 'Forcelimit',
    colMorale: 'Morale',
    colDiscipline: 'Discipline',
    colFireDmg: 'Fire Dmg',
    colShockDmg: 'Shock Dmg',
    colMoraleDmg: 'Morale Dmg',
    colFireDmgRecv: 'Fire Dmg Recv.',
    colShockDmgRecv: 'Shock Dmg Recv.',
    colMoraleDmgRecv: 'Morale Dmg Recv.',
    colResMoraleDmgRecv: 'Backline Morale Recv.',
    colInfCA: 'Inf. CA',
    colCavCA: 'Cav. CA',
    colArtCA: 'Art. CA',
    subtabMain: 'Main',
    subtabMilitary: 'Military',
    subtabEconomy: 'Economy',
    subtabUnits: 'Units',
    colUnitGroup: 'Unit Group',
    colInfUnit: 'Infantry Unit',
    colCavUnit: 'Cavalry Unit',
    colArtUnit: 'Artillery Unit',
    colProvinces: 'Provinces',
    colAvgDev: 'Avg. Dev',
    colTax: 'Tax',
    colProd: 'Prod.',
    colTrade: 'Trade',
    colGold: 'Gold',
    colBalance: 'Balance',
    colTreasury: 'Treasury',
    colLoans: 'Loans',
    colInflation: 'Inflation',
    colAutonomy: 'Autonomy',
    colGovCap: 'Gov. Cap',
    colBuildingValue: 'Building Value',
    buildingsUnit: 'buildings',
    colInnov: 'Innov.',
    expenses: 'Monthly Expenses',
    colDev: 'Dev',
    colAutonomyDev: 'Dev (autonomy adjusted)',
    colDebt: 'Debt',
    colArmy: 'Army',
    colNavy: 'Navy',
    colTactics: 'Tactics',
    colSiege: 'Siege',
    colMpRecov: 'MP Recov.',
    colArmyTrad: 'Army Trad.',
    colProf: 'Prof.',
    colAvgDrill: 'Avg. Drill',
    nationA: 'Nation A',
    nationB: 'Nation B',
    btnSwap: 'Swap',
    selectCountry: 'Select Country',
    diffVanillaVsMod: 'Vanilla vs. Active Mod',
    diffPinguUpdate: 'Pinguin Workshop Update Diff',
    diffSearchPlaceholder: 'Filter modifier or key...',
    exportTitle: 'Export Analysis Data',
    exportDesc: 'Download or copy structured CSV and JSON data for spreadsheets or external tools.',
    exportScope: 'Scope',
    scopeFiltered: 'Current Filtered Table',
    scopeAll: 'All Active Countries',
    btnDownloadCsv: 'Download CSV',
    btnCopyCsv: 'Copy CSV',
    btnDownloadJson: 'Download JSON',
    btnCopyJson: 'Copy JSON',
    exportPreviewLabel: 'Live Export Preview',
    allCategories: 'All Categories',
    added: 'Added',
    modified: 'Modified',
    removed: 'Removed',
    noDiffItems: 'No differences found for the selected filter.',
    noUpdateScanned: 'Run "1-Click Workshop Update Check" or "Check Mod .zip" under Step 3 to compare against your local Steam Workshop folder (steamapps\\workshop\\content\\236850\\3598616100).',
    pinguDisabledInfo: 'Pinguin Mod (#3598616100) is disabled. Using Vanilla data only.',
    pinguBuiltinLoaded: 'Loaded data/Pinguin/',
    pinguWorkshopApplied: 'Applied local Workshop #3598616100 scan',
    demoBanner: 'Demo Campaign',
    countriesCount: 'Nations',
    playersCount: 'Players',
    avgDiscipline: 'Avg. Disc.',
    maxMorale: 'Top Morale',
    armyComposition: 'Army Composition',
    navyComposition: 'Fleet Composition',
    economyAndDebt: 'Economy & Total Debt',
    estatesTitle: 'Estates & Land Share',
    crownland: 'Crownland',
    monumentsTitle: 'Active Monuments (Tier 1-3)',
    specialUnits: 'Special Units',
    infantry: 'Infantry',
    cavalry: 'Cavalry',
    artillery: 'Artillery',
    mercenaries: 'Mercenaries',
    avgDrill: 'Avg. Drill',
    heavyShips: 'Heavy Ships',
    lightShips: 'Light Ships',
    galleys: 'Galleys',
    transports: 'Transports',
    totalDebt: 'Total Debt',
    loans: 'Loans',
    estateLoans: 'Estate Loans',
    avgInterest: 'Avg. Interest',
    monthlyIncome: 'Monthly Income',
    tactics: 'Military Tactics',
    siegeAbility: 'Siege Ability',
    manpowerRecovery: 'MP Recovery',
    backrowArt: 'Backrow Art. Dmg',
    mercDiscipline: 'Merc. Discipline',
    armyTradition: 'Army Tradition',
    professionalism: 'Professionalism',
    absolutism: 'Absolutism',
    loyalty: 'Loyalty',
    influence: 'Influence',
    landShare: 'Land Share',
    privileges: 'Privileges',
    noMonuments: 'No active monuments (Tier 1-3)',
    noEstates: 'No estates data',
    unresolvedNote: 'Unmapped custom event/mission modifiers (no combat data in loaded mod DB):',
    copied: 'Copied!',
    workshopCopiedHint: 'Path copied to clipboard — select folder:',
    updateClean: 'Local data/Pinguin/ matches Workshop folder (0 differences).',
    updateFound: '{total} differences found ({modified} modified, {added} added, {removed} removed).',
    noSaveLoaded: 'No savegame loaded',
    demoActiveStatus: 'Demo active ({count} nations)',
    emptyNoSave: 'No savegame loaded yet. Drop a .eu4 file under Step 1 or click "Load Demo Mode".',
    emptyNoFilterMatch: 'No nations match current filters.',
    ...COMBAT_I18N.en
  },
  de: {
    appTitle: 'EU4 Nation Overview',
    toggleSetup: 'Setup ausblenden',
    showSetup: 'Setup einblenden',
    step1Title: 'Savegame oder Demo laden',
    step1Desc: 'Komprimierte & unkomprimierte .eu4-Dateien unterstützt',
    saveDropMain: '.eu4-Savegame hier ablegen oder klicken',
    saveDropSub: 'Liest gamestate & meta lokal im Browser',
    btnDemo: 'Demo-Modus laden',
    step2Title: 'Vanilla EU4-Basisdaten',
    step2Desc: 'Integrierte 1.37-Basis + optionaler lokaler common/-Ordner',
    vanillaBuiltinActive: 'Integrierte Vanilla-1.37-Daten + Fallback-JSON aktiv',
    btnVanillaFolder: 'Lokalen EU4 common/-Ordner wählen',
    btnReset: 'Zurücksetzen',
    step3Title: 'Mod-Daten & Pinguin Mod',
    step3Desc: 'Standardmäßig direkt aus data/Pinguin/ (#3598616100) geladen',
    pinguCheckboxLabel: 'Paradoxe Pinguine Mod (#3598616100) verwenden',
    workshopPathLabel: 'Steam-Workshop-Pfad:',
    btnPinguUpdate: '1-Klick-Workshop-Update-Check',
    btnPinguZip: 'Mod-.zip prüfen',
    btnOpenDiff: 'Diff-Ansicht öffnen',
    btnApplyWorkshop: 'Workshop-Daten übernehmen',
    btnDownloadPinguJson: 'JSON herunterladen',
    noCustomMod: 'Optionale Zusatz-Mod: keine',
    btnCustomFolder: '+ Mod-Ordner',
    btnCustomZip: '+ Mod-.zip',
    btnClear: 'Entfernen',
    tabOverview: 'Nationen-Übersicht & Ranking',
    tabCompare: 'Direktvergleich',
    tabInspector: 'Länder-Inspektor',
    tabModDiff: 'Mod Diff',
    tabExport: 'CSV / JSON-Export',
    includeAvgDrill: 'Ø-Drill einbeziehen',
    searchPlaceholder: 'Nation, Tag oder Spieler suchen...',
    filterAll: 'Alle Nationen',
    filterPlayers: 'Nur Spieler',
    filterGP: 'Großmächte',
    hideOpms: 'Tote ausblenden',
    colNation: 'Nation',
    colIncome: 'Income',
    colManpower: 'Manpower',
    colForcelimit: 'Forcelimit',
    colMorale: 'Moral',
    colDiscipline: 'Disziplin',
    colFireDmg: 'Fire Dmg',
    colShockDmg: 'Shock Dmg',
    colMoraleDmg: 'Morale Dmg',
    colFireDmgRecv: 'Fire Dmg Recv.',
    colShockDmgRecv: 'Shock Dmg Recv.',
    colMoraleDmgRecv: 'Morale Dmg Recv.',
    colResMoraleDmgRecv: 'Backline Morale Recv.',
    colInfCA: 'Inf. CA',
    colCavCA: 'Cav. CA',
    colArtCA: 'Art. CA',
    subtabMain: 'Main',
    subtabMilitary: 'Militär',
    subtabEconomy: 'Wirtschaft',
    subtabUnits: 'Einheiten',
    colUnitGroup: 'Einheitengruppe',
    colInfUnit: 'Infanterie-Einheit',
    colCavUnit: 'Kavallerie-Einheit',
    colArtUnit: 'Artillerie-Einheit',
    colProvinces: 'Provinzen',
    colAvgDev: 'Ø Entw.',
    colTax: 'Steuern',
    colProd: 'Prod.',
    colTrade: 'Handel',
    colGold: 'Gold',
    colBalance: 'Bilanz',
    colTreasury: 'Schatz',
    colLoans: 'Kredite',
    colInflation: 'Inflation',
    colAutonomy: 'Ø Auton.',
    colGovCap: 'Reg.-Kap.',
    colBuildingValue: 'Gebäudewert',
    buildingsUnit: 'Gebäude',
    colInnov: 'Innov.',
    expenses: 'Monatsausgaben',
    colDev: 'Entw.',
    colAutonomyDev: 'Entw. (autonomiebereinigt)',
    colDebt: 'Schulden',
    colArmy: 'Armee',
    colNavy: 'Flotte',
    colTactics: 'Taktik',
    colSiege: 'Belag.',
    colMpRecov: 'MP-Erh.',
    colArmyTrad: 'Armeetrad.',
    colProf: 'Prof.',
    colAvgDrill: 'Ø-Drill',
    nationA: 'Nation A',
    nationB: 'Nation B',
    btnSwap: 'Tauschen',
    selectCountry: 'Nation wählen',
    diffVanillaVsMod: 'Vanilla vs. Aktive Mod',
    diffPinguUpdate: 'Pinguin-Workshop-Update-Diff',
    diffSearchPlaceholder: 'Modifier oder Key filtern...',
    exportTitle: 'Analysedaten exportieren',
    exportDesc: 'Strukturierte CSV- und JSON-Daten für Tabellenkalkulation oder Tools herunterladen/kopieren.',
    exportScope: 'Umfang',
    scopeFiltered: 'Aktuell gefilterte Tabelle',
    scopeAll: 'Alle aktiven Nationen',
    btnDownloadCsv: 'CSV herunterladen',
    btnCopyCsv: 'CSV kopieren',
    btnDownloadJson: 'JSON herunterladen',
    btnCopyJson: 'JSON kopieren',
    exportPreviewLabel: 'Live-Export-Vorschau',
    allCategories: 'Alle Kategorien',
    added: 'Hinzugefügt',
    modified: 'Geändert',
    removed: 'Entfernt',
    noDiffItems: 'Keine Unterschiede für den gewählten Filter gefunden.',
    noUpdateScanned: 'Klicke unter Schritt 3 auf „1-Klick-Workshop-Update-Check“ oder „Mod-.zip prüfen“, um gegen deinen lokalen Steam-Workshop-Ordner (steamapps\\workshop\\content\\236850\\3598616100) zu prüfen.',
    pinguDisabledInfo: 'Pinguin Mod (#3598616100) deaktiviert. Nur Vanilla-Daten aktiv.',
    pinguBuiltinLoaded: 'data/Pinguin/ geladen',
    pinguWorkshopApplied: 'Lokaler Workshop-Scan #3598616100 aktiv',
    demoBanner: 'Demo-Kampagne',
    countriesCount: 'Nationen',
    playersCount: 'Spieler',
    avgDiscipline: 'Ø Disziplin',
    maxMorale: 'Top-Moral',
    armyComposition: 'Armee-Zusammensetzung',
    navyComposition: 'Flotten-Zusammensetzung',
    economyAndDebt: 'Wirtschaft & Gesamtschulden',
    estatesTitle: 'Stände & Landanteil',
    crownland: 'Kronland',
    monumentsTitle: 'Aktive Monumente (Stufe 1–3)',
    specialUnits: 'Spezialeinheiten',
    infantry: 'Infanterie',
    cavalry: 'Kavallerie',
    artillery: 'Artillerie',
    mercenaries: 'Söldner',
    avgDrill: 'Ø-Drill',
    heavyShips: 'Großschiffe',
    lightShips: 'Leichte Schiffe',
    galleys: 'Galeeren',
    transports: 'Transporter',
    totalDebt: 'Gesamtschulden',
    loans: 'Darlehen',
    estateLoans: 'Stände-Darlehen',
    avgInterest: 'Ø Zins',
    monthlyIncome: 'Monatseinkommen',
    tactics: 'Militärtaktik',
    siegeAbility: 'Belagerungsfähigkeit',
    manpowerRecovery: 'Manpower-Erholung',
    backrowArt: 'Hinterreihe Art.-Schaden',
    mercDiscipline: 'Söldner-Disziplin',
    armyTradition: 'Armeetradition',
    professionalism: 'Professionalität',
    absolutism: 'Absolutismus',
    loyalty: 'Loyalität',
    influence: 'Einfluss',
    landShare: 'Landanteil',
    privileges: 'Privilegien',
    noMonuments: 'Keine aktiven Monumente (Stufe 1–3)',
    noEstates: 'Keine Stände-Daten',
    unresolvedNote: 'Nicht zugeordnete Event-/Missions-Modifier (keine Kampfwerte in geladener Mod-DB):',
    copied: 'Kopiert!',
    workshopCopiedHint: 'Pfad in Zwischenablage kopiert — Ordner wählen:',
    updateClean: 'Lokaler Ordner data/Pinguin/ ist aktuell gegenüber dem Workshop-Ordner (0 Unterschiede).',
    updateFound: '{total} Unterschiede gefunden ({modified} geändert, {added} neu, {removed} entfernt).',
    noSaveLoaded: 'Kein Savegame geladen',
    demoActiveStatus: 'Demo aktiv ({count} Nationen)',
    emptyNoSave: 'Noch kein Savegame geladen. Ziehe eine .eu4-Datei in Schritt 1 oder klicke auf „Demo-Modus laden“.',
    emptyNoFilterMatch: 'Keine Nationen entsprechen dem aktuellen Filter.',
    ...COMBAT_I18N.de
  }
};

/* =========================================================================
   2. APPLICATION STATE
   ========================================================================= */

const WORKSHOP_IDB_KEY = 'pingu_workshop_3598616100';
const WORKSHOP_REL_PATH = 'steamapps\\workshop\\content\\236850\\3598616100';

const state = {
  lang: 'en',
  activeTool: 'overview',
  activeTab: 'overview',
  setupCollapsed: false,
  saveData: null,
  vanillaFallback: null,
  vanillaUnits: null,
  localVanillaDb: null,
  builtInPinguDb: null,
  scannedWorkshopDb: null,
  appliedWorkshopDb: null,
  usePinguMod: true,
  customModDb: null,
  vanillaDb: null,
  activeDb: null,
  countries: [],
  includeDrill: false,
  search: '',
  overviewSubtab: 'main',
  filterMode: 'players',
  hideTiny: true,
  sortKey: 'forcelimit',
  sortDir: 'desc',
  compareTagA: '',
  compareTagB: '',
  inspectorTag: '',
  diffMode: 'vanilla',
  diffCategory: 'all',
  diffSearch: '',
  exportScope: 'filtered',
  updateDiffResult: null
};

const LOWER_IS_BETTER = new Set(['fireDmgRecv', 'shockDmgRecv', 'moraleDmgRecv', 'landMaintenance', 'totalDebt', 'loanCount', 'inflation', 'avgAutonomy']);

/* =========================================================================
   3. HELPERS & FORMATTING
   ========================================================================= */

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtSignedPct(val, decimals = 1) {
  const num = Number(val || 0);
  const abs = Math.abs(num) < 1e-6 ? 0 : num;
  const sign = abs > 0 ? '+' : '';
  return `${sign}${abs.toFixed(decimals)}%`;
}

function fmtManpower(men) {
  const v = Number(men || 0);
  if (v >= 1000000) return `${(v / 1000000).toFixed(2)}M`;
  if (v >= 1000) return `${(v / 1000).toFixed(1)}k`;
  return `${Math.round(v)}`;
}

function fmtDucats(val) {
  return Number(val || 0).toLocaleString(state.lang === 'de' ? 'de-DE' : 'en-US', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  });
}

function getValueClass(val, inverseBetter = false) {
  if (Math.abs(val) < 0.05) return 'val-muted';
  const good = inverseBetter ? val < 0 : val > 0;
  return good ? 'val-pos' : 'val-neg';
}

const OVERVIEW_COLUMNS = {
  development: {
    labelKey: 'colDev',
    getValue: (c) => Number(c.development || 0),
    render: (c) => `${Math.round(c.development || 0)}`,
    title: (c) => ((c.taxDev + c.prodDev + c.mpDev) > 0 ? `Tax ${c.taxDev} / Prod ${c.prodDev} / MP ${c.mpDev}` : '')
  },
  autonomyDevelopment: {
    labelKey: 'colAutonomyDev',
    getValue: (c) => Number(c.autonomyDevelopment ?? c.development ?? 0),
    render: (c) => `${Math.round(c.autonomyDevelopment ?? c.development ?? 0)}`,
    title: (c) => (c.development > 0
      ? `${((Number(c.autonomyDevelopment ?? c.development ?? 0) / c.development) * 100).toFixed(1)}%`
      : '')
  },
  provincesCount: { labelKey: 'colProvinces', getValue: (c) => Number(c.provincesCount || 0), render: (c) => `${c.provincesCount}`, cls: () => 'val-gold' },
  avgDev: { labelKey: 'colAvgDev', getValue: (c) => Number(c.avgDev || 0), render: (c) => c.avgDev.toFixed(1) },
  taxIncome: { labelKey: 'colTax', getValue: (c) => Number(c.taxIncome || 0), render: (c) => fmtDucats(c.taxIncome) },
  prodIncome: { labelKey: 'colProd', getValue: (c) => Number(c.prodIncome || 0), render: (c) => fmtDucats(c.prodIncome) },
  tradeIncome: { labelKey: 'colTrade', getValue: (c) => Number(c.tradeIncome || 0), render: (c) => fmtDucats(c.tradeIncome) },
  goldIncome: { labelKey: 'colGold', getValue: (c) => Number(c.goldIncome || 0), render: (c) => fmtDucats(c.goldIncome) },
  netIncome: {
    labelKey: 'colBalance',
    getValue: (c) => Number(c.netIncome || 0),
    render: (c) => `${c.netIncome >= 0 ? '+' : ''}${fmtDucats(c.netIncome)}`,
    cls: (c) => (c.netIncome >= 0 ? 'val-pos' : 'val-neg'),
    title: (c) => `${t('expenses')}: ${fmtDucats(c.monthlyExpense)}`
  },
  treasury: { labelKey: 'colTreasury', getValue: (c) => Number(c.treasury || 0), render: (c) => fmtDucats(c.treasury) },
  loanCount: { labelKey: 'colLoans', getValue: (c) => Number(c.debt?.loanCount || 0), render: (c) => `${c.debt?.loanCount || 0}` },
  inflation: { labelKey: 'colInflation', getValue: (c) => Number(c.inflation || 0), render: (c) => `${c.inflation.toFixed(2)}%`, cls: (c) => (c.inflation >= 2 ? 'val-neg' : '') },
  avgAutonomy: { labelKey: 'colAutonomy', getValue: (c) => Number(c.avgAutonomy || 0), render: (c) => `${c.avgAutonomy.toFixed(1)}%` },
  usedGovCap: { labelKey: 'colGovCap', getValue: (c) => Number(c.usedGovCap || 0), render: (c) => `${Math.round(c.usedGovCap)}` },
  buildingValue: {
    labelKey: 'colBuildingValue',
    getValue: (c) => Number(c.buildingValue || 0),
    render: (c) => `${Math.round(c.buildingValue || 0).toLocaleString(state.lang === 'de' ? 'de-DE' : 'en-US')}`,
    title: (c) => `${c.buildingCount || 0} ${t('buildingsUnit')}`
  },
  innovativeness: { labelKey: 'colInnov', getValue: (c) => Number(c.innovativeness || 0), render: (c) => c.innovativeness.toFixed(1) },
  income: { labelKey: 'colIncome', getValue: (c) => Number(c.income || 0), render: (c) => fmtDucats(c.income) },
  totalDebt: {
    labelKey: 'colDebt',
    getValue: (c) => Number(c.debt?.totalDebt || 0),
    render: (c) => `${fmtDucats(c.debt?.totalDebt || 0)}`,
    cls: (c) => ((c.debt?.totalDebt || 0) > 0 ? 'val-neg' : 'val-muted'),
    title: (c) => `${c.debt?.loanCount || 0} ${t('loans')} (${c.debt?.estateLoanCount || 0} ${t('estateLoans')})`
  },
  manpower: { labelKey: 'colManpower', getValue: (c) => Number(c.manpower || 0), render: (c) => fmtManpower(c.manpower) },
  forcelimit: { labelKey: 'colForcelimit', getValue: (c) => Number(c.forcelimit || 0), render: (c) => `${Math.floor(c.forcelimit)}`, cls: () => 'val-gold', title: (c) => c.forcelimit.toFixed(1) },
  armyTotal: {
    labelKey: 'colArmy',
    getValue: (c) => Number(c.army?.total || 0),
    render: (c) => `${c.army?.total || 0}`,
    title: (c) => `Inf ${c.army?.infantry || 0} / Cav ${c.army?.cavalry || 0} / Art ${c.army?.artillery || 0} (${t('mercenaries')}: ${c.army?.mercenaries || 0})`
  },
  navyTotal: {
    labelKey: 'colNavy',
    getValue: (c) => Number(c.navy?.total || 0),
    render: (c) => `${c.navy?.total || 0}`,
    title: (c) => `H ${c.navy?.heavy || 0} / L ${c.navy?.light || 0} / G ${c.navy?.galley || 0} / T ${c.navy?.transport || 0}`
  },
  morale: { labelKey: 'colMorale', getValue: (c) => Number(c.morale || 0), render: (c) => c.morale.toFixed(2), cls: () => 'val-gold' },
  discipline: { labelKey: 'colDiscipline', getValue: (c) => Number(c.discipline || 0), render: (c) => `${c.discipline.toFixed(1)}%`, cls: (c) => (c.discipline >= 110 ? 'val-pos' : '') },
  tactics: { labelKey: 'colTactics', getValue: (c) => Number(c.tactics || 0), render: (c) => c.tactics.toFixed(2) },
  fireDmg: { labelKey: 'colFireDmg', getValue: (c) => Number(c.fireDmg || 0), render: (c) => fmtSignedPct(c.fireDmg), cls: (c) => getValueClass(c.fireDmg) },
  shockDmg: { labelKey: 'colShockDmg', getValue: (c) => Number(c.shockDmg || 0), render: (c) => fmtSignedPct(c.shockDmg), cls: (c) => getValueClass(c.shockDmg) },
  moraleDmg: { labelKey: 'colMoraleDmg', getValue: (c) => Number(c.moraleDmg || 0), render: (c) => fmtSignedPct(c.moraleDmg), cls: (c) => getValueClass(c.moraleDmg) },
  fireDmgRecv: { labelKey: 'colFireDmgRecv', getValue: (c) => Number(c.fireDmgRecv || 0), render: (c) => fmtSignedPct(c.fireDmgRecv), cls: (c) => getValueClass(c.fireDmgRecv, true) },
  shockDmgRecv: { labelKey: 'colShockDmgRecv', getValue: (c) => Number(c.shockDmgRecv || 0), render: (c) => fmtSignedPct(c.shockDmgRecv), cls: (c) => getValueClass(c.shockDmgRecv, true) },
  moraleDmgRecv: { labelKey: 'colMoraleDmgRecv', getValue: (c) => Number(c.moraleDmgRecv || 0), render: (c) => fmtSignedPct(c.moraleDmgRecv), cls: (c) => getValueClass(c.moraleDmgRecv, true) },
  reserveMoraleDmgRecv: { labelKey: 'colResMoraleDmgRecv', getValue: (c) => -(Number(c.reservesOrganisation || 0)), render: (c) => fmtSignedPct(-(Number(c.reservesOrganisation || 0))), cls: (c) => getValueClass(-(Number(c.reservesOrganisation || 0)), true) },
  infCA: { labelKey: 'colInfCA', getValue: (c) => Number(c.infCA || 0), render: (c) => fmtSignedPct(c.infCA), cls: (c) => getValueClass(c.infCA) },
  cavCA: { labelKey: 'colCavCA', getValue: (c) => Number(c.cavCA || 0), render: (c) => fmtSignedPct(c.cavCA), cls: (c) => getValueClass(c.cavCA) },
  artCA: { labelKey: 'colArtCA', getValue: (c) => Number(c.artCA || 0), render: (c) => fmtSignedPct(c.artCA), cls: (c) => getValueClass(c.artCA) },
  siegeAbility: { labelKey: 'colSiege', getValue: (c) => Number(c.siegeAbility || 0), render: (c) => fmtSignedPct(c.siegeAbility), cls: (c) => getValueClass(c.siegeAbility) },
  manpowerRecovery: { labelKey: 'colMpRecov', getValue: (c) => Number(c.manpowerRecovery || 0), render: (c) => fmtSignedPct(c.manpowerRecovery), cls: (c) => getValueClass(c.manpowerRecovery) },
  armyTradition: { labelKey: 'colArmyTrad', getValue: (c) => Number(c.armyTradition || 0), render: (c) => c.armyTradition.toFixed(1) },
  armyProfessionalism: { labelKey: 'colProf', getValue: (c) => Number(c.armyProfessionalism || 0), render: (c) => `${c.armyProfessionalism.toFixed(1)}%` },
  avgDrill: { labelKey: 'colAvgDrill', getValue: (c) => Number(c.avgDrill || 0), render: (c) => `${c.avgDrill.toFixed(1)}%` },
  unitType: { labelKey: 'colUnitGroup', getValue: (c) => String(c.unitType || ''), render: (c) => escapeHtml(formatUnitName(c.unitType || c.technologyGroup || '')) },
  infUnit: { labelKey: 'colInfUnit', isHtml: true, getValue: (c) => String(c.selectedUnits?.infantry || ''), render: (c) => renderUnitCell(c.selectedUnits?.infantry || '') },
  cavUnit: { labelKey: 'colCavUnit', isHtml: true, getValue: (c) => String(c.selectedUnits?.cavalry || ''), render: (c) => renderUnitCell(c.selectedUnits?.cavalry || '') },
  artUnit: { labelKey: 'colArtUnit', isHtml: true, getValue: (c) => String(c.selectedUnits?.artillery || ''), render: (c) => renderUnitCell(c.selectedUnits?.artillery || '') }
};

function getResolvedUnitPips(id) {
  if (!id) return null;
  const modUnit = state.activeDb?.categories?.units?.[id];
  if (modUnit && typeof modUnit === 'object') {
    return {
      fOff: Number(modUnit.offensive_fire || 0),
      fDef: Number(modUnit.defensive_fire || 0),
      sOff: Number(modUnit.offensive_shock || 0),
      sDef: Number(modUnit.defensive_shock || 0),
      mOff: Number(modUnit.offensive_morale || 0),
      mDef: Number(modUnit.defensive_morale || 0)
    };
  }
  const vUnit = state.vanillaUnits?.[id];
  if (!vUnit) return null;
  return {
    fOff: Number(vUnit.fOff || 0),
    fDef: Number(vUnit.fDef || 0),
    sOff: Number(vUnit.sOff || 0),
    sDef: Number(vUnit.sDef || 0),
    mOff: Number(vUnit.mOff || 0),
    mDef: Number(vUnit.mDef || 0)
  };
}

function renderPipDots(count, cls) {
  const n = Math.max(0, Math.min(6, Math.round(Number(count || 0))));
  let html = '';
  for (let i = 0; i < n; i++) html += `<span class="eu4-pip ${cls}"></span>`;
  return html;
}

function renderUnitCell(id) {
  const name = formatUnitName(id);
  const pips = getResolvedUnitPips(id);
  if (!pips) return `<div class="unit-cell"><span class="unit-cell-name">${escapeHtml(name)}</span></div>`;
  const tip = `Fire: ${pips.fOff}/${pips.fDef} | Shock: ${pips.sOff}/${pips.sDef} | Morale: ${pips.mOff}/${pips.mDef}`;
  const group = (label, off, def) => `
    <div class="eu4-pip-group" title="${escapeHtml(label)}">
      <div class="eu4-pip-row">${renderPipDots(off, 'is-off')}</div>
      <div class="eu4-pip-row">${renderPipDots(def, 'is-def')}</div>
    </div>
  `;
  return `
    <div class="unit-cell" title="${escapeHtml(tip)}">
      <span class="unit-cell-name">${escapeHtml(name)}</span>
      <div class="eu4-pip-grid">
        ${group(`Fire: ${pips.fOff} / ${pips.fDef}`, pips.fOff, pips.fDef)}
        ${group(`Shock: ${pips.sOff} / ${pips.sDef}`, pips.sOff, pips.sDef)}
        ${group(`Morale: ${pips.mOff} / ${pips.mDef}`, pips.mOff, pips.mDef)}
      </div>
    </div>
  `;
}

function formatUnitName(id) {
  const s = String(id || '').trim();
  if (!s) return '—';
  const info = state.vanillaUnits && state.vanillaUnits[s];
  if (info) return (state.lang === 'de' ? info.de : info.en) || info.en || s;
  return s
    .split('_')
    .filter(Boolean)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(' ');
}

const OVERVIEW_SUBVIEWS = {
  main: [
    'development', 'income', 'totalDebt', 'manpower', 'forcelimit',
    'armyTotal', 'navyTotal', 'morale', 'discipline', 'tactics', 'avgDrill'
  ],
  military: [
    'forcelimit', 'armyTotal', 'morale', 'discipline', 'tactics',
    'fireDmg', 'shockDmg', 'moraleDmg',
    'fireDmgRecv', 'shockDmgRecv', 'moraleDmgRecv', 'reserveMoraleDmgRecv',
    'infCA', 'cavCA', 'artCA',
    'siegeAbility', 'manpowerRecovery', 'armyTradition', 'armyProfessionalism', 'avgDrill'
  ],
  economy: [
    'provincesCount', 'development', 'autonomyDevelopment', 'avgDev', 'income', 'taxIncome', 'prodIncome',
    'tradeIncome', 'goldIncome', 'netIncome', 'treasury', 'totalDebt', 'loanCount',
    'inflation', 'avgAutonomy', 'usedGovCap', 'buildingValue', 'innovativeness'
  ],
  units: [
    'unitType', 'infUnit', 'cavUnit', 'artUnit'
  ]
};

function getActiveOverviewColKeys() {
  return OVERVIEW_SUBVIEWS[state.overviewSubtab] || OVERVIEW_SUBVIEWS.main;
}

function getFilteredSortedCountries() {
  const q = state.search.trim().toLowerCase();
  const list = state.countries.filter((c) => {
    if (state.hideTiny && c.numCities <= 0 && !c.isDemo) return false;
    if (state.filterMode === 'players' && !c.human) return false;
    if (state.filterMode === 'gp' && !c.isGreatPower) return false;
    if (q) {
      const hay = `${c.tag} ${c.name} ${c.playerNames.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const dir = state.sortDir === 'asc' ? 1 : -1;
  const key = state.sortKey;
  const colDef = OVERVIEW_COLUMNS[key];
  list.sort((a, b) => {
    if (key === 'name') {
      return a.name.localeCompare(b.name) * dir;
    }
    const av = colDef ? colDef.getValue(a) : Number(a[key] ?? 0);
    const bv = colDef ? colDef.getValue(b) : Number(b[key] ?? 0);
    if (av !== bv) return (av - bv) * dir;
    return a.name.localeCompare(b.name);
  });

  return list;
}

function downloadTextFile(filename, content, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

async function copyText(str) {
  try {
    await navigator.clipboard.writeText(str);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = str;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
}

/* =========================================================================
   4. RECOMPUTE & RENDER DISPATCH
   ========================================================================= */

function rebuildDatabasesAndRecalculate() {
  const pinguSource = state.appliedWorkshopDb || state.builtInPinguDb;
  const { vanillaDb, activeDb } = buildEffectiveDb({
    vanillaFallback: state.vanillaFallback,
    localVanillaDb: state.localVanillaDb,
    pinguModDb: pinguSource,
    usePinguMod: state.usePinguMod,
    customModDb: state.customModDb
  });

  state.vanillaDb = vanillaDb;
  state.activeDb = activeDb;
  state.countries = calculateAllCountries(state.saveData, activeDb, {
    includeDrill: state.includeDrill,
    lang: state.lang
  });

  syncCountrySelectors();
  updateTopBadges();
  const saveKey = state.saveData
    ? `${state.saveData.isDemo ? 'demo' : (state.saveData.filename || 'save')}:${state.saveData.date || ''}`
    : null;
  setCombatLanguage(state.lang);
  setAvailableCountries(state.countries, saveKey);
  renderAll();
}

function syncCountrySelectors() {
  const sortedByStrength = [...state.countries]
    .filter((c) => c.numCities > 0 || c.human)
    .sort((a, b) => (b.human - a.human) || (b.forcelimit - a.forcelimit));

  const tags = new Set(sortedByStrength.map((c) => c.tag));
  if (!tags.has(state.compareTagA)) {
    state.compareTagA = sortedByStrength[0]?.tag || '';
  }
  if (!tags.has(state.compareTagB) || state.compareTagB === state.compareTagA) {
    state.compareTagB = sortedByStrength[1]?.tag || sortedByStrength[0]?.tag || '';
  }
  if (!tags.has(state.inspectorTag)) {
    state.inspectorTag = sortedByStrength[0]?.tag || '';
  }

  const optionsHtml = sortedByStrength.map((c) => {
    const playerPart = c.playerNames.length > 0 ? ` [${c.playerNames.join(', ')}]` : '';
    return `<option value="${escapeHtml(c.tag)}">${escapeHtml(c.name)} (${escapeHtml(c.tag)})${escapeHtml(playerPart)}</option>`;
  }).join('');

  const selA = document.getElementById('compareSelectA');
  const selB = document.getElementById('compareSelectB');
  const selInsp = document.getElementById('inspectorSelect');
  if (selA) { selA.innerHTML = optionsHtml; selA.value = state.compareTagA; }
  if (selB) { selB.innerHTML = optionsHtml; selB.value = state.compareTagB; }
  if (selInsp) { selInsp.innerHTML = optionsHtml; selInsp.value = state.inspectorTag; }
}

function updateTopBadges() {
  const campBadge = document.getElementById('campaignBadge');
  const modBadge = document.getElementById('activeModBadge');
  const pinguStatus = document.getElementById('pinguDataStatus');
  const saveStatus = document.getElementById('saveStatus');

  if (campBadge) {
    if (state.saveData) {
      const label = state.saveData.isDemo ? t('demoBanner') : state.saveData.filename;
      campBadge.textContent = `${label} • ${state.saveData.date}`;
    } else {
      campBadge.textContent = t('noSaveLoaded');
    }
  }

  if (saveStatus) {
    if (!state.saveData) {
      if (!saveStatus.classList.contains('status-warn') && !saveStatus.classList.contains('status-err')) {
        saveStatus.className = 'status-badge';
        saveStatus.textContent = t('noSaveLoaded');
      }
    } else if (state.saveData.isDemo) {
      saveStatus.className = 'status-badge status-ok';
      saveStatus.textContent = t('demoActiveStatus').replace('{count}', state.saveData.countries.length);
    }
  }

  if (modBadge) {
    const parts = [];
    if (state.usePinguMod) {
      parts.push(state.appliedWorkshopDb ? 'Pinguin Mod #3598616100 (Workshop)' : 'Pinguin Mod #3598616100');
    } else {
      parts.push('Vanilla');
    }
    if (state.customModDb) {
      parts.push(`+ ${state.customModDb.modName || 'Custom Mod'}`);
    }
    modBadge.textContent = parts.join(' ');
  }

  if (pinguStatus) {
    if (!state.usePinguMod) {
      pinguStatus.textContent = t('pinguDisabledInfo');
    } else if (state.appliedWorkshopDb) {
      pinguStatus.textContent = `${t('pinguWorkshopApplied')} (${state.appliedWorkshopDb.scannedFiles || 0} files)`;
    } else if (state.builtInPinguDb) {
      pinguStatus.textContent = `${t('pinguBuiltinLoaded')} (${state.builtInPinguDb.scannedFiles || 0} files, ${state.builtInPinguDb.extractedEntries || 0} entries)`;
    } else {
      pinguStatus.textContent = t('pinguBuiltinLoaded');
    }
  }
}

function applyI18nStatic() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key === 'toggleSetup') {
      el.textContent = state.setupCollapsed ? t('showSetup') : t('toggleSetup');
    } else {
      el.textContent = t(key);
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.setAttribute('placeholder', t(key));
  });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    const txt = t(key);
    el.setAttribute('title', txt);
    el.setAttribute('aria-label', txt);
  });

  document.getElementById('btnLangEn').classList.toggle('active', state.lang === 'en');
  document.getElementById('btnLangDe').classList.toggle('active', state.lang === 'de');

  const mainTitleEl = document.getElementById('appMainTitle');
  const titleText = state.activeTool === 'combat' ? t('toolCombat') : t('toolOverview');
  if (mainTitleEl) mainTitleEl.textContent = titleText;
  document.title = titleText;
}

function renderAll() {
  applyI18nStatic();
  renderOverview();
  renderCompare();
  renderInspector();
  renderModDiff();
  renderExportPreview();
}

/* =========================================================================
   5. RENDER: MAIN OVERVIEW (14 SORTABLE COLUMNS + STICKY NATION)
   ========================================================================= */

function renderOverview() {
  const thead = document.getElementById('overviewThead');
  const tbody = document.getElementById('overviewTbody');
  const colKeys = getActiveOverviewColKeys();

  document.querySelectorAll('.subtab-btn[data-subtab]').forEach((btn) => {
    const active = btn.getAttribute('data-subtab') === state.overviewSubtab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const sortIndicator = (key) => (key === state.sortKey ? (state.sortDir === 'asc' ? '▲' : '▼') : '');
  const headerCells = [
    `<th class="col-sticky sortable ${state.sortKey === 'name' ? 'sorted' : ''}" data-sort-key="name">
      <span>${escapeHtml(t('colNation'))}</span>
      <span class="sort-indicator">${sortIndicator('name')}</span>
    </th>`,
    ...colKeys.map((key) => {
      const col = OVERVIEW_COLUMNS[key];
      const sorted = key === state.sortKey;
      return `<th class="num sortable ${sorted ? 'sorted' : ''}" data-sort-key="${escapeHtml(key)}">
        <span>${escapeHtml(t(col.labelKey))}</span>
        <span class="sort-indicator">${sortIndicator(key)}</span>
      </th>`;
    })
  ];
  thead.innerHTML = `<tr>${headerCells.join('')}</tr>`;

  const rows = getFilteredSortedCountries();
  if (rows.length === 0) {
    const emptyMsg = state.saveData ? t('emptyNoFilterMatch') : t('emptyNoSave');
    tbody.innerHTML = `<tr><td colspan="${colKeys.length + 1}" style="text-align:center;padding:28px;color:var(--text-muted);">${escapeHtml(emptyMsg)}</td></tr>`;
    return;
  }

  tbody.innerHTML = rows.map((c) => {
    const playerHtml = c.playerNames.length > 0
      ? `<span class="player-tag">${escapeHtml(c.playerNames.join(', '))}</span>`
      : '';
    const badges = [
      c.religion,
      `MIL ${c.tech.mil}`,
      c.isHreEmperor ? 'HRE' : '',
      c.isMarch ? 'March' : '',
      c.hegemon ? 'Hegemon' : ''
    ].filter(Boolean).join(' • ');

    const metricCells = colKeys.map((key) => {
      const col = OVERVIEW_COLUMNS[key];
      const cls = col.cls ? col.cls(c) : '';
      const titleAttr = col.title ? ` title="${escapeHtml(col.title(c))}"` : '';
      const content = col.isHtml ? col.render(c) : escapeHtml(col.render(c));
      return `<td class="num ${cls}"${titleAttr}>${content}</td>`;
    }).join('');

    return `
      <tr>
        <td class="col-sticky">
          <div class="nation-cell">
            <div class="nation-main">
              <div class="nation-top">
                <button type="button" class="nation-link" data-action="inspect" data-tag="${escapeHtml(c.tag)}" title="${escapeHtml(t('tabInspector'))}">
                  <span class="tag-badge">${escapeHtml(c.tag)}</span>
                  <span class="nation-name">${escapeHtml(c.name)}</span>
                </button>
                ${playerHtml}
              </div>
              <div class="nation-sub">${escapeHtml(badges)}</div>
            </div>
            <div class="row-actions">
              <button type="button" class="mini-btn" data-action="vs" data-tag="${escapeHtml(c.tag)}" title="${escapeHtml(t('tabCompare'))}">VS</button>
            </div>
          </div>
        </td>
        ${metricCells}
      </tr>
    `;
  }).join('');
}

/* =========================================================================
   6. RENDER: HEAD-TO-HEAD COMPARISON
   ========================================================================= */

function renderCompare() {
  const container = document.getElementById('compareContent');
  const a = state.countries.find((c) => c.tag === state.compareTagA);
  const b = state.countries.find((c) => c.tag === state.compareTagB);

  if (!a || !b) {
    const msg = state.saveData ? 'Select two countries to compare.' : t('emptyNoSave');
    container.innerHTML = `<div class="empty-state">${escapeHtml(msg)}</div>`;
    return;
  }

  const metrics = [
    { key: 'income', label: t('colIncome'), fmt: (v) => `${fmtDucats(v)}` },
    { key: 'manpower', label: t('colManpower'), fmt: (v) => fmtManpower(v) },
    { key: 'forcelimit', label: t('colForcelimit'), fmt: (v) => `${Math.floor(v)}` },
    { key: 'morale', label: t('colMorale'), fmt: (v) => v.toFixed(2) },
    { key: 'discipline', label: t('colDiscipline'), fmt: (v) => `${v.toFixed(1)}%` },
    { key: 'tactics', label: t('tactics'), fmt: (v) => v.toFixed(2) },
    { key: 'fireDmg', label: t('colFireDmg'), fmt: (v) => fmtSignedPct(v) },
    { key: 'shockDmg', label: t('colShockDmg'), fmt: (v) => fmtSignedPct(v) },
    { key: 'moraleDmg', label: t('colMoraleDmg'), fmt: (v) => fmtSignedPct(v) },
    { key: 'fireDmgRecv', label: t('colFireDmgRecv'), fmt: (v) => fmtSignedPct(v), inverse: true },
    { key: 'shockDmgRecv', label: t('colShockDmgRecv'), fmt: (v) => fmtSignedPct(v), inverse: true },
    { key: 'moraleDmgRecv', label: t('colMoraleDmgRecv'), fmt: (v) => fmtSignedPct(v), inverse: true },
    { key: 'infCA', label: t('colInfCA'), fmt: (v) => fmtSignedPct(v) },
    { key: 'cavCA', label: t('colCavCA'), fmt: (v) => fmtSignedPct(v) },
    { key: 'artCA', label: t('colArtCA'), fmt: (v) => fmtSignedPct(v) },
    { key: 'siegeAbility', label: t('siegeAbility'), fmt: (v) => fmtSignedPct(v) },
    { key: 'avgDrill', label: t('avgDrill'), fmt: (v) => `${v.toFixed(1)}%` },
    { key: 'armyTotal', label: t('armyComposition'), get: (c) => c.army.total, fmt: (v, c) => `${c.army.infantry} / ${c.army.cavalry} / ${c.army.artillery} (${v})` },
    { key: 'navyTotal', label: t('navyComposition'), get: (c) => c.navy.total, fmt: (v, c) => `${c.navy.heavy}H / ${c.navy.light}L / ${c.navy.galley}G / ${c.navy.transport}T (${v})` },
    { key: 'totalDebt', label: t('totalDebt'), get: (c) => c.debt.totalDebt, fmt: (v, c) => `${fmtDucats(v)} (${c.debt.loanCount})`, inverse: true }
  ];

  const cardHeader = (c, sideCls) => `
    <div class="compare-nation-card ${sideCls}">
      <div class="nation-top">
        <button type="button" class="nation-link" data-action="inspect" data-tag="${escapeHtml(c.tag)}" title="${escapeHtml(t('tabInspector'))}">
          <span class="tag-badge">${escapeHtml(c.tag)}</span>
          <strong class="nation-name" style="font-size:15px;">${escapeHtml(c.name)}</strong>
        </button>
        ${c.playerNames.length ? `<span class="player-tag">${escapeHtml(c.playerNames.join(', '))}</span>` : ''}
      </div>
      <div class="nation-sub" style="margin-top:6px;">
        Dev: ${Math.round(c.development)} &bull; MIL Tech ${c.tech.mil} &bull; ${escapeHtml(c.religion)} &bull; ${escapeHtml(t('avgDrill'))}: ${c.avgDrill.toFixed(1)}%
      </div>
    </div>
  `;

  const rowsHtml = metrics.map((m) => {
    const va = m.get ? m.get(a) : Number(a[m.key] ?? 0);
    const vb = m.get ? m.get(b) : Number(b[m.key] ?? 0);
    const inverse = Boolean(m.inverse || LOWER_IS_BETTER.has(m.key));
    const aWins = inverse ? va < vb : va > vb;
    const bWins = inverse ? vb < va : vb > va;

    const maxAbs = Math.max(Math.abs(va), Math.abs(vb), 1);
    const pctA = inverse
      ? Math.max(12, Math.min(100, ((maxAbs - va) / (maxAbs * 2)) * 100))
      : Math.max(8, Math.min(100, (Math.max(0, va) / maxAbs) * 100));
    const pctB = inverse
      ? Math.max(12, Math.min(100, ((maxAbs - vb) / (maxAbs * 2)) * 100))
      : Math.max(8, Math.min(100, (Math.max(0, vb) / maxAbs) * 100));

    const diff = va - vb;
    const diffText = Math.abs(diff) < 1e-4 ? '=' : `${diff > 0 ? '+' : ''}${Math.abs(diff) >= 100 ? Math.round(diff) : diff.toFixed(1)}`;

    return `
      <div class="compare-row">
        <div class="compare-side left">
          <span class="compare-val ${aWins ? 'winner' : ''}">${escapeHtml(m.fmt(va, a))}</span>
          <div class="compare-bar-track"><div class="compare-bar-fill side-a" style="width:${pctA.toFixed(1)}%"></div></div>
        </div>
        <div class="compare-metric-label">
          <span>${escapeHtml(m.label)}</span>
          <span class="compare-delta val-muted">Δ ${escapeHtml(diffText)}</span>
        </div>
        <div class="compare-side right">
          <span class="compare-val ${bWins ? 'winner' : ''}">${escapeHtml(m.fmt(vb, b))}</span>
          <div class="compare-bar-track"><div class="compare-bar-fill side-b" style="width:${pctB.toFixed(1)}%"></div></div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="compare-header-grid">
      ${cardHeader(a, 'side-a')}
      <div class="vs-badge">VS</div>
      ${cardHeader(b, 'side-b')}
    </div>
    <div class="compare-table-card">${rowsHtml}</div>
  `;
}

/* =========================================================================
   7. RENDER: COUNTRY DETAIL INSPECTOR
   ========================================================================= */

const ESTATE_LABELS = {
  estate_church: { en: 'Clergy', de: 'Klerus' },
  estate_nobles: { en: 'Nobility', de: 'Adel' },
  estate_burghers: { en: 'Burghers', de: 'Bürger' },
  estate_cossacks: { en: 'Cossacks', de: 'Kosaken' },
  estate_dhimmi: { en: 'Dhimmi', de: 'Dhimmi' },
  estate_nomadic_tribes: { en: 'Tribes', de: 'Stämme' },
  estate_brahmins: { en: 'Brahmins', de: 'Brahmanen' },
  estate_maratha: { en: 'Marathas', de: 'Marathen' },
  estate_rajput: { en: 'Rajputs', de: 'Rajputen' },
  estate_vaisyas: { en: 'Vaisyas', de: 'Vaishyas' },
  estate_jains: { en: 'Jains', de: 'Jainas' },
  estate_janissaries: { en: 'Janissaries', de: 'Janitscharen' },
  estate_eunuchs: { en: 'Eunuchs', de: 'Eunuchen' },
  estate_qizilbash: { en: 'Qizilbash', de: 'Kizilbasch' },
  estate_ghulams: { en: 'Ghulams', de: 'Ghulams' }
};

function formatEstateName(type) {
  const entry = ESTATE_LABELS[type];
  if (entry) return entry[state.lang] || entry.en;
  return String(type || '')
    .replace(/^estate_/, '')
    .split('_')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function renderInspector() {
  const badgesEl = document.getElementById('inspectorHeaderBadges');
  const container = document.getElementById('inspectorContent');
  const c = state.countries.find((item) => item.tag === state.inspectorTag);

  if (!c) {
    badgesEl.innerHTML = '';
    const msg = state.saveData ? 'Select a country to inspect.' : t('emptyNoSave');
    container.innerHTML = `<div class="empty-state">${escapeHtml(msg)}</div>`;
    return;
  }

  const headerBadges = [
    `Tech ${c.tech.adm}/${c.tech.dip}/${c.tech.mil}`,
    `Dev ${Math.round(c.development)} (${c.numCities})`,
    c.religion,
    c.governmentType || 'state',
    c.isHreEmperor ? 'HRE Emperor' : '',
    c.isElector ? 'HRE Elector' : '',
    c.isCelestialEmperor ? `Mandate ${c.mandate?.toFixed(0)}` : '',
    c.isDotf ? 'Defender of Faith' : '',
    c.isMarch ? 'March Bonus' : '',
    c.hegemon ? `${c.hegemon.type} (${c.hegemon.progress.toFixed(0)}%)` : ''
  ].filter(Boolean);

  badgesEl.innerHTML = headerBadges.map((b) => `<span class="inspector-badge">${escapeHtml(b)}</span>`).join('');

  const specialList = Object.entries(c.army.specialUnits || {});
  const specialStr = specialList.length ? specialList.map(([k, v]) => `${k}: ${v}`).join(', ') : '—';

  const estateTerritorySum = c.estatesDetail.reduce((sum, e) => sum + Number(e.territory || 0), 0);
  const crownlandPct = Math.max(0, 100 - estateTerritorySum);
  const crownlandHtml = `
    <div class="estate-grid-row crownland-row">
      <span class="estate-name">${escapeHtml(t('crownland'))}</span>
      <span class="estate-state"></span>
      <span class="estate-privs"></span>
      <strong class="estate-row-vals">
        <span></span><span class="sep"></span><span></span><span class="sep"></span><span class="val-gold">${crownlandPct.toFixed(1)}%</span>
      </strong>
    </div>
    <div class="estate-divider"></div>
  `;
  const estatesHtml = c.estatesDetail.length === 0
    ? `${crownlandHtml}<div class="val-muted">${escapeHtml(t('noEstates'))}</div>`
    : `<div class="estates-grid">${crownlandHtml}${c.estatesDetail.map((e) => `
      <div class="estate-grid-row">
        <span class="estate-name">${escapeHtml(formatEstateName(e.type))}</span>
        <span class="estate-state">${escapeHtml(e.state)}</span>
        <span class="estate-privs">${e.privileges.length} ${escapeHtml(t('privileges'))}</span>
        <strong class="estate-row-vals">
          <span>${e.loyalty.toFixed(0)}%</span><span class="sep">/</span><span>${e.influence.toFixed(0)}%</span><span class="sep">/</span><span>${e.territory.toFixed(1)}%</span>
        </strong>
      </div>
    `).join('')}</div>`;

  const monumentsHtml = c.monumentsDetail.length === 0
    ? `<div class="val-muted">${escapeHtml(t('noMonuments'))}</div>`
    : c.monumentsDetail.map((m) => {
      const modStr = Object.entries(m.mods || {}).map(([k, v]) => `${k}: ${v > 0 ? '+' : ''}${v}`).join(', ');
      return `
        <div class="kv-row">
          <span>${escapeHtml(m.key)} (T${m.tier})</span>
          <strong class="val-pos">${escapeHtml(modStr || 'Non-mil')}</strong>
        </div>
      `;
    }).join('');

  const summaryHtml = `
    <div class="inspector-summary-grid">
      <div class="summary-box">
        <h3 class="summary-box-header"><span>${escapeHtml(t('armyComposition'))}</span><span class="summary-total">${c.army.total}</span></h3>
        <div class="kv-list">
          <div class="kv-row"><span>${escapeHtml(t('infantry'))}</span><strong>${c.army.infantry}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('cavalry'))}</span><strong>${c.army.cavalry}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('artillery'))}</span><strong>${c.army.artillery}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('mercenaries'))}</span><strong>${c.army.mercenaries}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('specialUnits'))}</span><strong>${escapeHtml(specialStr)}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('avgDrill'))}</span><strong>${c.avgDrill.toFixed(1)}%</strong></div>
        </div>
      </div>

      <div class="summary-box">
        <h3 class="summary-box-header"><span>${escapeHtml(t('navyComposition'))}</span><span class="summary-total">${c.navy.total}</span></h3>
        <div class="kv-list">
          <div class="kv-row"><span>${escapeHtml(t('heavyShips'))}</span><strong>${c.navy.heavy}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('lightShips'))}</span><strong>${c.navy.light}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('galleys'))}</span><strong>${c.navy.galley}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('transports'))}</span><strong>${c.navy.transport}</strong></div>
        </div>
      </div>

      <div class="summary-box">
        <h3>${escapeHtml(t('economyAndDebt'))}</h3>
        <div class="kv-list">
          <div class="kv-row"><span>${escapeHtml(t('monthlyIncome'))}</span><strong class="val-pos">${fmtDucats(c.income)}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('colProvinces'))}</span><strong>${c.provincesCount}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('colDev'))} / ${escapeHtml(t('colAutonomyDev'))}</span><strong>${Math.round(c.development)} / ${Math.round(c.autonomyDevelopment ?? c.development)}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('colTax'))} / ${escapeHtml(t('colProd'))} / ${escapeHtml(t('colTrade'))}</span><strong>${fmtDucats(c.taxIncome)} / ${fmtDucats(c.prodIncome)} / ${fmtDucats(c.tradeIncome)}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('colBalance'))}</span><strong class="${c.netIncome >= 0 ? 'val-pos' : 'val-neg'}">${c.netIncome >= 0 ? '+' : ''}${fmtDucats(c.netIncome)}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('colTreasury'))}</span><strong>${fmtDucats(c.treasury)}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('colInflation'))}</span><strong>${c.inflation.toFixed(2)}%</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('colGovCap'))}</span><strong>${Math.round(c.usedGovCap)}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('colBuildingValue'))}</span><strong>${Math.round(c.buildingValue || 0).toLocaleString(state.lang === 'de' ? 'de-DE' : 'en-US')} (${c.buildingCount || 0})</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('totalDebt'))}</span><strong class="${c.debt.totalDebt > 0 ? 'val-neg' : 'val-pos'}">${fmtDucats(c.debt.totalDebt)}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('loans'))}</span><strong>${c.debt.loanCount} (${c.debt.estateLoanCount} ${escapeHtml(t('estateLoans'))})</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('avgInterest'))}</span><strong>${c.debt.avgInterest.toFixed(2)}%</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('tactics'))}</span><strong>${c.tactics.toFixed(2)}</strong></div>
          <div class="kv-row"><span>${escapeHtml(t('siegeAbility'))}</span><strong>${fmtSignedPct(c.siegeAbility)}</strong></div>
        </div>
      </div>

      <div class="summary-box">
        <h3>${escapeHtml(t('estatesTitle'))}</h3>
        <div class="kv-list">${estatesHtml}</div>
        <h3 style="margin-top:8px;">${escapeHtml(t('monumentsTitle'))}</h3>
        <div class="kv-list">${monumentsHtml}</div>
      </div>
    </div>
  `;

  const breakdownSpecs = [
    { key: 'land_morale', title: t('colMorale'), total: `${c.morale.toFixed(2)} (${fmtSignedPct(c.moraleBonusPct)})`, isMorale: true },
    { key: 'discipline', title: t('colDiscipline'), total: `${c.discipline.toFixed(1)}%`, isDisc: true },
    { key: 'fire_damage', title: t('colFireDmg'), total: fmtSignedPct(c.fireDmg) },
    { key: 'shock_damage', title: t('colShockDmg'), total: fmtSignedPct(c.shockDmg) },
    { key: 'morale_damage', title: t('colMoraleDmg'), total: fmtSignedPct(c.moraleDmg) },
    { key: 'fire_damage_received', title: t('colFireDmgRecv'), total: fmtSignedPct(c.fireDmgRecv), inverse: true },
    { key: 'shock_damage_received', title: t('colShockDmgRecv'), total: fmtSignedPct(c.shockDmgRecv), inverse: true },
    { key: 'morale_damage_received', title: t('colMoraleDmgRecv'), total: fmtSignedPct(c.moraleDmgRecv), inverse: true },
    { key: 'infantry_power', title: t('colInfCA'), total: fmtSignedPct(c.infCA) },
    { key: 'cavalry_power', title: t('colCavCA'), total: fmtSignedPct(c.cavCA) },
    { key: 'artillery_power', title: t('colArtCA'), total: fmtSignedPct(c.artCA) },
    { key: 'forcelimit_abs', title: t('colForcelimit'), total: `${Math.floor(c.forcelimit)}`, isFlat: true },
    { key: 'global_manpower_modifier', title: `${t('colManpower')} (%)`, total: fmtSignedPct(c.mpModifierPct) }
  ];

  const cardsHtml = breakdownSpecs.map((spec) => {
    const items = c.breakdowns[spec.key] || [];
    const itemsHtml = items.length === 0
      ? `<div class="val-muted" style="font-size:12px;">0.0%</div>`
      : items.map((item) => {
        let valText = '';
        let cls = 'val-pos';
        if (item.isBaseMorale) {
          valText = item.value.toFixed(2);
          cls = '';
        } else if (spec.isFlat) {
          valText = `${item.value >= 0 ? '+' : ''}${item.value.toFixed(1)}`;
          cls = item.value >= 0 ? 'val-pos' : 'val-neg';
        } else if (spec.isDisc && item.category === 'base') {
          valText = '100.0%';
          cls = '';
        } else {
          const pct = item.value * 100;
          valText = fmtSignedPct(pct);
          cls = getValueClass(pct, Boolean(spec.inverse));
        }
        return `
          <div class="breakdown-item">
            <span class="breakdown-source">${escapeHtml(item.source)}<span class="breakdown-cat">[${escapeHtml(item.category)}]</span></span>
            <strong class="mono ${cls}">${escapeHtml(valText)}</strong>
          </div>
        `;
      }).join('');

    return `
      <div class="breakdown-card">
        <div class="breakdown-card-head">
          <span class="breakdown-card-title">${escapeHtml(spec.title)}</span>
          <span class="breakdown-card-total">${escapeHtml(spec.total)}</span>
        </div>
        <div class="breakdown-list">${itemsHtml}</div>
      </div>
    `;
  }).join('');

  const unresolvedHtml = c.unresolvedModifiers.length > 0
    ? `<div class="panel-card"><div class="custom-mod-label">${escapeHtml(t('unresolvedNote'))}</div><div class="mono" style="margin-top:6px;font-size:11.5px;color:var(--text-muted);">${escapeHtml(c.unresolvedModifiers.join(', '))}</div></div>`
    : '';

  container.innerHTML = `${summaryHtml}<div class="breakdown-grid">${cardsHtml}</div>${unresolvedHtml}`;
}

/* =========================================================================
   8. RENDER: MOD DIFF (VANILLA VS MOD & PINGUIN WORKSHOP UPDATE DIFF)
   ========================================================================= */

function formatDiffVal(val) {
  if (val === null || val === undefined) return '—';
  if (typeof val === 'number') return String(Math.round(val * 100000) / 100000);
  return String(val);
}

function renderModDiff() {
  const container = document.getElementById('modDiffContent');
  const catSelect = document.getElementById('diffCategoryFilter');
  const summaryEl = document.getElementById('diffSummaryPills');

  document.getElementById('btnDiffModeVanilla').classList.toggle('active', state.diffMode === 'vanilla');
  document.getElementById('btnDiffModeUpdate').classList.toggle('active', state.diffMode === 'update');

  let diff = null;
  if (state.diffMode === 'vanilla') {
    diff = computeDatabaseDiff(state.vanillaDb, state.activeDb);
  } else {
    if (!state.scannedWorkshopDb) {
      summaryEl.innerHTML = '';
      catSelect.innerHTML = `<option value="all">${escapeHtml(t('allCategories'))}</option>`;
      container.innerHTML = `<div class="empty-state">${escapeHtml(t('noUpdateScanned'))}</div>`;
      return;
    }
    diff = state.updateDiffResult || computeDatabaseDiff(state.builtInPinguDb, state.scannedWorkshopDb);
  }

  const prevCat = state.diffCategory;
  catSelect.innerHTML = [
    `<option value="all">${escapeHtml(t('allCategories'))} (${diff.counts.total})</option>`,
    ...diff.categories.map((cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`)
  ].join('');
  catSelect.value = diff.categories.includes(prevCat) ? prevCat : 'all';
  state.diffCategory = catSelect.value;

  summaryEl.innerHTML = [
    `<span class="diff-badge diff-modified">${escapeHtml(t('modified'))}: ${diff.counts.modified}</span>`,
    `<span class="diff-badge diff-added">${escapeHtml(t('added'))}: ${diff.counts.added}</span>`,
    `<span class="diff-badge diff-removed">${escapeHtml(t('removed'))}: ${diff.counts.removed}</span>`
  ].join('');

  const q = state.diffSearch.trim().toLowerCase();
  const filtered = diff.items.filter((item) => {
    if (state.diffCategory !== 'all' && item.category !== state.diffCategory) return false;
    if (q) {
      const hay = `${item.category} ${item.entry} ${item.path}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state">${escapeHtml(t('noDiffItems'))}</div>`;
    return;
  }

  const maxRows = 450;
  const shown = filtered.slice(0, maxRows);
  const rowsHtml = shown.map((item) => {
    const badgeCls = item.status === 'added' ? 'diff-added' : (item.status === 'removed' ? 'diff-removed' : 'diff-modified');
    const deltaHtml = (typeof item.oldVal === 'number' && typeof item.newVal === 'number')
      ? (() => {
        const d = Math.round((item.newVal - item.oldVal) * 100000) / 100000;
        return `<span class="${d >= 0 ? 'val-pos' : 'val-neg'}">${d >= 0 ? '+' : ''}${d}</span>`;
      })()
      : '—';
    return `
      <tr>
        <td><span class="diff-badge ${badgeCls}">${escapeHtml(t(item.status))}</span></td>
        <td class="mono">${escapeHtml(item.category)}</td>
        <td class="mono">${escapeHtml(item.entry)}</td>
        <td class="mono">${escapeHtml(item.path)}</td>
        <td class="num">${escapeHtml(formatDiffVal(item.oldVal))}</td>
        <td class="num">${escapeHtml(formatDiffVal(item.newVal))}</td>
        <td class="num">${deltaHtml}</td>
      </tr>
    `;
  }).join('');

  container.innerHTML = `
    <div class="table-card">
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Category</th>
              <th>Entry</th>
              <th>Modifier / Key</th>
              <th class="num">Base / Old</th>
              <th class="num">Target / New</th>
              <th class="num">Delta</th>
            </tr>
          </thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </div>
    ${filtered.length > maxRows ? `<div class="custom-mod-label">Showing first ${maxRows} of ${filtered.length} entries. Use the filter above to narrow down.</div>` : ''}
  `;
}

/* =========================================================================
   9. CSV & JSON EXPORT
   ========================================================================= */

function getExportRows() {
  if (state.exportScope === 'all') {
    return state.countries.filter((c) => c.numCities > 0 || c.human);
  }
  return getFilteredSortedCountries();
}

function buildCsvString(rows) {
  const headers = [
    'Tag', 'Name', 'Player', 'Religion', 'MIL_Tech', 'Income', 'Manpower', 'Forcelimit',
    'Morale', 'Discipline_Pct', 'Fire_Dmg_Pct', 'Shock_Dmg_Pct', 'Morale_Dmg_Pct',
    'Fire_Dmg_Recv_Pct', 'Shock_Dmg_Recv_Pct', 'Morale_Dmg_Recv_Pct',
    'Inf_CA_Pct', 'Cav_CA_Pct', 'Art_CA_Pct', 'Avg_Drill_Pct',
    'Infantry', 'Cavalry', 'Artillery', 'Mercenaries', 'Heavy_Ships', 'Light_Ships', 'Galleys', 'Transports',
    'Total_Debt', 'Loans'
  ];
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [headers.join(',')];

  for (const c of rows) {
    lines.push([
      esc(c.tag),
      esc(c.name),
      esc(c.playerNames.join('; ')),
      esc(c.religion),
      c.tech.mil,
      c.income.toFixed(2),
      Math.round(c.manpower),
      Math.round(c.forcelimit),
      c.morale.toFixed(2),
      c.discipline.toFixed(2),
      c.fireDmg.toFixed(2),
      c.shockDmg.toFixed(2),
      c.moraleDmg.toFixed(2),
      c.fireDmgRecv.toFixed(2),
      c.shockDmgRecv.toFixed(2),
      c.moraleDmgRecv.toFixed(2),
      c.infCA.toFixed(2),
      c.cavCA.toFixed(2),
      c.artCA.toFixed(2),
      c.avgDrill.toFixed(1),
      c.army.infantry,
      c.army.cavalry,
      c.army.artillery,
      c.army.mercenaries,
      c.navy.heavy,
      c.navy.light,
      c.navy.galley,
      c.navy.transport,
      c.debt.totalDebt.toFixed(1),
      c.debt.loanCount
    ].join(','));
  }
  return `\uFEFF${lines.join('\r\n')}`;
}

function buildJsonString(rows) {
  return JSON.stringify({
    exportedAt: new Date().toISOString(),
    savegame: state.saveData?.filename || '',
    date: state.saveData?.date || '',
    pinguModEnabled: state.usePinguMod,
    includeAvgDrill: state.includeDrill,
    countries: rows.map((c) => ({
      tag: c.tag,
      name: c.name,
      players: c.playerNames,
      religion: c.religion,
      tech: c.tech,
      income: Number(c.income.toFixed(2)),
      manpower: Math.round(c.manpower),
      forcelimit: Number(c.forcelimit.toFixed(2)),
      morale: Number(c.morale.toFixed(3)),
      discipline: Number(c.discipline.toFixed(2)),
      fireDmgPct: Number(c.fireDmg.toFixed(2)),
      shockDmgPct: Number(c.shockDmg.toFixed(2)),
      moraleDmgPct: Number(c.moraleDmg.toFixed(2)),
      fireDmgRecvPct: Number(c.fireDmgRecv.toFixed(2)),
      shockDmgRecvPct: Number(c.shockDmgRecv.toFixed(2)),
      moraleDmgRecvPct: Number(c.moraleDmgRecv.toFixed(2)),
      infCAPct: Number(c.infCA.toFixed(2)),
      cavCAPct: Number(c.cavCA.toFixed(2)),
      artCAPct: Number(c.artCA.toFixed(2)),
      avgDrillPct: Number(c.avgDrill.toFixed(2)),
      army: c.army,
      navy: c.navy,
      debt: c.debt
    }))
  }, null, 2);
}

function renderExportPreview() {
  const preview = document.getElementById('exportPreview');
  if (!preview) return;
  const rows = getExportRows();
  preview.value = buildCsvString(rows.slice(0, 25));
}

/* =========================================================================
   10. FILE HANDLERS & 1-CLICK WORKSHOP UPDATE CHECK
   ========================================================================= */

async function handleSavegameFile(file) {
  if (!file) return;
  const statusEl = document.getElementById('saveStatus');
  const progWrap = document.getElementById('parseProgressWrap');
  const progLabel = document.getElementById('parseProgressLabel');
  const progPct = document.getElementById('parseProgressPct');
  const progFill = document.getElementById('parseProgressFill');

  try {
    progWrap.classList.add('visible');
    statusEl.className = 'status-badge status-warn';
    statusEl.textContent = `Loading ${file.name}...`;

    const buf = await file.arrayBuffer();
    const parsed = await parseSavegameFile(buf, file.name, (label, pct) => {
      progLabel.textContent = label;
      progPct.textContent = `${Math.round(pct)}%`;
      progFill.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    });

    state.saveData = parsed;
    progWrap.classList.remove('visible');
    statusEl.className = 'status-badge status-ok';
    statusEl.textContent = `${file.name} (${parsed.date}, ${parsed.countries.length} nations)`;
    rebuildDatabasesAndRecalculate();
    setSetupCollapsed(true);
  } catch (err) {
    progWrap.classList.remove('visible');
    statusEl.className = 'status-badge status-err';
    statusEl.textContent = err.message;
  }
}

function processScannedWorkshopDb(scannedDb) {
  scannedDb.modName = 'Pinguin Mod (Workshop #3598616100)';
  scannedDb.workshopId = '3598616100';
  state.scannedWorkshopDb = scannedDb;

  const diff = computeDatabaseDiff(state.builtInPinguDb, scannedDb);
  state.updateDiffResult = diff;

  const banner = document.getElementById('pinguUpdateSummary');
  const textEl = document.getElementById('pinguUpdateText');
  banner.hidden = false;

  if (diff.counts.total === 0) {
    textEl.textContent = t('updateClean');
  } else {
    textEl.textContent = t('updateFound')
      .replace('{total}', diff.counts.total)
      .replace('{modified}', diff.counts.modified)
      .replace('{added}', diff.counts.added)
      .replace('{removed}', diff.counts.removed);
  }

  if (state.activeTab === 'moddiff' && state.diffMode === 'update') {
    renderModDiff();
  }
}

async function runPinguUpdateCheck() {
  const statusEl = document.getElementById('pinguDataStatus');
  try {
    if (typeof window.showDirectoryPicker === 'function') {
      let handle = await loadDirectoryHandle(WORKSHOP_IDB_KEY);
      let granted = false;

      if (handle) {
        try {
          const perm = await handle.queryPermission({ mode: 'read' });
          if (perm === 'granted') {
            granted = true;
          } else {
            const req = await handle.requestPermission({ mode: 'read' });
            granted = req === 'granted';
          }
        } catch {
          granted = false;
        }
      }

      if (!granted) {
        await copyText(WORKSHOP_REL_PATH);
        statusEl.textContent = `${t('workshopCopiedHint')} ${WORKSHOP_REL_PATH}`;
        handle = await window.showDirectoryPicker({ id: 'pingu3598616100', mode: 'read' });
        await saveDirectoryHandle(WORKSHOP_IDB_KEY, handle);
      }

      statusEl.textContent = 'Scanning Workshop #3598616100...';
      const scanned = await scanDirectoryHandle(handle, {
        modName: 'Pinguin Mod (Workshop #3598616100)',
        workshopId: '3598616100'
      }, (msg, pct) => {
        statusEl.textContent = `${msg} (${pct}%)`;
      });
      processScannedWorkshopDb(scanned);
      updateTopBadges();
      return;
    }
  } catch (err) {
    if (err && err.name === 'AbortError') {
      updateTopBadges();
      return;
    }
  }

  // Fallback for browsers without showDirectoryPicker
  await copyText(WORKSHOP_REL_PATH);
  document.getElementById('pinguWorkshopFolderInput').click();
}

/* =========================================================================
   11. EVENT WIRING & INITIALIZATION
   ========================================================================= */

function setSetupCollapsed(collapsed) {
  state.setupCollapsed = Boolean(collapsed);
  const setupEl = document.getElementById('setupSection');
  if (setupEl) setupEl.classList.toggle('collapsed', state.setupCollapsed);
  applyI18nStatic();
}

function switchTool(toolName) {
  const next = toolName === 'combat' ? 'combat' : 'overview';
  state.activeTool = next;

  document.querySelectorAll('#toolSwitcher .tool-switch-btn').forEach((btn) => {
    const active = btn.getAttribute('data-tool') === next;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const overviewView = document.getElementById('tool-view-overview');
  const combatView = document.getElementById('tool-view-combat');
  const overviewMeta = document.getElementById('overviewTopMeta');
  const combatMeta = document.getElementById('combatTopMeta');
  const toggleSetupBtn = document.getElementById('btnToggleSetup');

  if (overviewView) overviewView.hidden = next !== 'overview';
  if (combatView) combatView.hidden = next !== 'combat';
  if (overviewMeta) overviewMeta.hidden = next !== 'overview';
  if (combatMeta) combatMeta.hidden = next !== 'combat';
  if (toggleSetupBtn) toggleSetupBtn.hidden = false;

  if (next === 'combat') {
    onCombatViewShown();
  } else {
    stopCombatPlay();
  }
  applyI18nStatic();
}

function bindEvents() {
  // Top-level tool switcher
  document.querySelectorAll('#toolSwitcher .tool-switch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchTool(btn.getAttribute('data-tool'));
    });
  });

  // Language switcher
  document.getElementById('btnLangEn').addEventListener('click', () => {
    state.lang = 'en';
    rebuildDatabasesAndRecalculate();
  });
  document.getElementById('btnLangDe').addEventListener('click', () => {
    state.lang = 'de';
    rebuildDatabasesAndRecalculate();
  });

  // Setup collapse toggle
  document.getElementById('btnToggleSetup').addEventListener('click', () => {
    setSetupCollapsed(!state.setupCollapsed);
  });

  // Nation Overview Tabs (scoped to #tool-view-overview)
  document.querySelectorAll('#tool-view-overview .tab-btn[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      state.activeTab = targetTab;
      document.querySelectorAll('#tool-view-overview .tab-btn[data-tab]').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('#tool-view-overview .tab-panel').forEach((p) => {
        p.classList.toggle('active', p.id === `tab-${targetTab}`);
      });
      if (targetTab === 'export') renderExportPreview();
      if (targetTab === 'moddiff') renderModDiff();
    });
  });

  // Step 1: Savegame & Demo
  const dropzone = document.getElementById('saveDropzone');
  const saveInput = document.getElementById('saveFileInput');
  dropzone.addEventListener('click', () => saveInput.click());
  dropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      saveInput.click();
    }
  });
  saveInput.addEventListener('change', (e) => {
    if (e.target.files?.[0]) handleSavegameFile(e.target.files[0]);
    saveInput.value = '';
  });
  ['dragenter', 'dragover'].forEach((ev) => {
    dropzone.addEventListener(ev, (e) => { e.preventDefault(); dropzone.classList.add('drag-over'); });
  });
  ['dragleave', 'drop'].forEach((ev) => {
    dropzone.addEventListener(ev, (e) => { e.preventDefault(); dropzone.classList.remove('drag-over'); });
  });
  dropzone.addEventListener('drop', (e) => {
    const file = e.dataTransfer.files?.[0];
    if (file) handleSavegameFile(file);
  });

  document.getElementById('btnLoadDemo').addEventListener('click', async () => {
    const demoPath = './test-saves/mp_Poland1523_01_02.eu4';
    const demoName = 'mp_Poland1523_01_02.eu4';
    const progWrap = document.getElementById('parseProgressWrap');
    const progLabel = document.getElementById('parseProgressLabel');
    const progPct = document.getElementById('parseProgressPct');
    const progFill = document.getElementById('parseProgressFill');
    const statusEl = document.getElementById('saveStatus');
    const btn = document.getElementById('btnLoadDemo');

    btn.disabled = true;
    progWrap.classList.add('visible');
    progLabel.textContent = `Loading ${demoName}...`;
    progPct.textContent = '0%';
    progFill.style.width = '0%';

    try {
      const res = await fetch(demoPath, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = await res.arrayBuffer();
      const parsed = await parseSavegameFile(buf, demoName, (label, pct) => {
        progLabel.textContent = label;
        progPct.textContent = `${Math.round(pct)}%`;
        progFill.style.width = `${Math.min(100, Math.max(0, pct))}%`;
      });
      parsed.isDemo = true;
      state.saveData = parsed;
      statusEl.className = 'status-badge status-ok';
      statusEl.textContent = `Demo: ${demoName} (${parsed.date}, ${parsed.countries.length} nations)`;
      rebuildDatabasesAndRecalculate();
      setSetupCollapsed(true);
    } catch (err) {
      console.warn(`Could not load ${demoPath}, falling back to built-in demo data:`, err);
      state.saveData = createDemoSaveData();
      statusEl.className = 'status-badge status-ok';
      statusEl.textContent = `Demo (${state.saveData.date}, ${state.saveData.countries.length} nations)`;
      rebuildDatabasesAndRecalculate();
      setSetupCollapsed(true);
    } finally {
      progWrap.classList.remove('visible');
      btn.disabled = false;
    }
  });

  // Step 2: Vanilla Folder
  const vanillaInput = document.getElementById('vanillaFolderInput');
  document.getElementById('btnLoadVanillaFolder').addEventListener('click', () => vanillaInput.click());
  vanillaInput.addEventListener('change', async (e) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const scanned = await scanModFileList(e.target.files, { modName: 'Local Vanilla EU4' });
    state.localVanillaDb = scanned;
    document.getElementById('vanillaMetaText').textContent = `Local Vanilla loaded (${scanned.scannedFiles} files, ${scanned.extractedEntries} entries)`;
    vanillaInput.value = '';
    rebuildDatabasesAndRecalculate();
  });
  document.getElementById('btnResetVanilla').addEventListener('click', () => {
    state.localVanillaDb = null;
    document.getElementById('vanillaMetaText').textContent = 'Loaded from data/vanilla_fallback.json';
    rebuildDatabasesAndRecalculate();
  });

  // Step 3: Pinguin Mod Checkbox & 1-Click Update Check
  document.getElementById('chkPinguMod').addEventListener('change', (e) => {
    state.usePinguMod = e.target.checked;
    rebuildDatabasesAndRecalculate();
  });

  document.getElementById('btnPinguUpdateCheck').addEventListener('click', runPinguUpdateCheck);

  const pinguFolderInput = document.getElementById('pinguWorkshopFolderInput');
  pinguFolderInput.addEventListener('change', async (e) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const scanned = await scanModFileList(e.target.files, {
      modName: 'Pinguin Mod (Workshop #3598616100)',
      workshopId: '3598616100'
    });
    processScannedWorkshopDb(scanned);
    pinguFolderInput.value = '';
    updateTopBadges();
  });

  const pinguZipInput = document.getElementById('pinguZipInput');
  document.getElementById('btnPinguZipCheck').addEventListener('click', () => pinguZipInput.click());
  pinguZipInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const scanned = await scanModZipFile(await file.arrayBuffer(), {
      modName: 'Pinguin Mod (Workshop #3598616100)',
      workshopId: '3598616100'
    });
    processScannedWorkshopDb(scanned);
    pinguZipInput.value = '';
    updateTopBadges();
  });

  document.getElementById('btnOpenPinguDiff').addEventListener('click', () => {
    state.diffMode = 'update';
    switchTool('overview');
    document.querySelector('.tab-btn[data-tab="moddiff"]').click();
  });

  document.getElementById('btnApplyWorkshopData').addEventListener('click', () => {
    if (!state.scannedWorkshopDb) return;
    state.appliedWorkshopDb = state.scannedWorkshopDb;
    state.usePinguMod = true;
    document.getElementById('chkPinguMod').checked = true;
    rebuildDatabasesAndRecalculate();
  });

  document.getElementById('btnDownloadUpdatedPinguJson').addEventListener('click', () => {
    const src = state.scannedWorkshopDb || state.builtInPinguDb;
    if (!src) return;
    downloadTextFile('pingu_mod_data.json', JSON.stringify(src), 'application/json;charset=utf-8');
  });

  // Optional custom mod
  const customFolderInput = document.getElementById('customModFolderInput');
  const customZipInput = document.getElementById('customModZipInput');
  document.getElementById('btnLoadCustomModFolder').addEventListener('click', () => customFolderInput.click());
  document.getElementById('btnLoadCustomModZip').addEventListener('click', () => customZipInput.click());

  customFolderInput.addEventListener('change', async (e) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const scanned = await scanModFileList(e.target.files, { modName: 'Custom Folder Mod' });
    state.customModDb = scanned;
    document.getElementById('customModStatus').textContent = `Custom Mod: ${scanned.scannedFiles} files (${scanned.extractedEntries} entries)`;
    document.getElementById('btnClearCustomMod').hidden = false;
    customFolderInput.value = '';
    rebuildDatabasesAndRecalculate();
  });

  customZipInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const scanned = await scanModZipFile(await file.arrayBuffer(), { modName: file.name });
    state.customModDb = scanned;
    document.getElementById('customModStatus').textContent = `Custom Mod: ${file.name} (${scanned.extractedEntries} entries)`;
    document.getElementById('btnClearCustomMod').hidden = false;
    customZipInput.value = '';
    rebuildDatabasesAndRecalculate();
  });

  document.getElementById('btnClearCustomMod').addEventListener('click', () => {
    state.customModDb = null;
    document.getElementById('customModStatus').textContent = t('noCustomMod');
    document.getElementById('btnClearCustomMod').hidden = true;
    rebuildDatabasesAndRecalculate();
  });

  // Global Avg Drill toggle
  document.getElementById('chkIncludeDrill').addEventListener('change', (e) => {
    state.includeDrill = e.target.checked;
    rebuildDatabasesAndRecalculate();
  });

  // Overview search, filters & sorting
  document.getElementById('searchCountry').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderOverview();
  });

  document.querySelectorAll('#tab-overview .pill-btn[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filterMode = btn.getAttribute('data-filter');
      document.querySelectorAll('#tab-overview .pill-btn[data-filter]').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      renderOverview();
    });
  });

  document.getElementById('chkHideTiny').addEventListener('change', (e) => {
    state.hideTiny = e.target.checked;
    renderOverview();
  });

  document.querySelectorAll('.subtab-btn[data-subtab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sub = btn.getAttribute('data-subtab');
      if (!OVERVIEW_SUBVIEWS[sub]) return;
      state.overviewSubtab = sub;
      const validKeys = OVERVIEW_SUBVIEWS[sub];
      if (state.sortKey !== 'name' && !validKeys.includes(state.sortKey)) {
        state.sortKey = sub === 'economy' ? 'income' : (sub === 'units' ? 'name' : 'forcelimit');
        state.sortDir = sub === 'units' ? 'asc' : 'desc';
      }
      renderOverview();
    });
  });

  document.getElementById('overviewThead').addEventListener('click', (e) => {
    const th = e.target.closest('th.sortable');
    if (!th) return;
    const key = th.getAttribute('data-sort-key');
    if (state.sortKey === key) {
      state.sortDir = state.sortDir === 'desc' ? 'asc' : 'desc';
    } else {
      state.sortKey = key;
      state.sortDir = key === 'name' ? 'asc' : (LOWER_IS_BETTER.has(key) ? 'asc' : 'desc');
    }
    renderOverview();
  });

  // Row quick actions (Inspect / VS)
  document.getElementById('overviewTbody').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const tag = btn.getAttribute('data-tag');
    if (action === 'inspect') {
      state.inspectorTag = tag;
      document.getElementById('inspectorSelect').value = tag;
      renderInspector();
      document.querySelector('.tab-btn[data-tab="inspector"]').click();
    } else if (action === 'vs') {
      if (state.compareTagA === tag) {
        document.querySelector('.tab-btn[data-tab="compare"]').click();
        return;
      }
      state.compareTagB = state.compareTagA;
      state.compareTagA = tag;
      syncCountrySelectors();
      renderCompare();
      document.querySelector('.tab-btn[data-tab="compare"]').click();
    }
  });

  // Head-to-Head controls
  document.getElementById('compareContent').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action="inspect"]');
    if (!btn) return;
    const tag = btn.getAttribute('data-tag');
    state.inspectorTag = tag;
    document.getElementById('inspectorSelect').value = tag;
    renderInspector();
    document.querySelector('.tab-btn[data-tab="inspector"]').click();
  });
  document.getElementById('compareSelectA').addEventListener('change', (e) => {
    state.compareTagA = e.target.value;
    renderCompare();
  });
  document.getElementById('compareSelectB').addEventListener('change', (e) => {
    state.compareTagB = e.target.value;
    renderCompare();
  });
  document.getElementById('btnSwapCompare').addEventListener('click', () => {
    const tmp = state.compareTagA;
    state.compareTagA = state.compareTagB;
    state.compareTagB = tmp;
    syncCountrySelectors();
    renderCompare();
  });

  // Country Inspector selector
  document.getElementById('inspectorSelect').addEventListener('change', (e) => {
    state.inspectorTag = e.target.value;
    renderInspector();
  });

  // Mod Diff controls
  document.getElementById('btnDiffModeVanilla').addEventListener('click', () => {
    state.diffMode = 'vanilla';
    renderModDiff();
  });
  document.getElementById('btnDiffModeUpdate').addEventListener('click', () => {
    state.diffMode = 'update';
    renderModDiff();
  });
  document.getElementById('diffCategoryFilter').addEventListener('change', (e) => {
    state.diffCategory = e.target.value;
    renderModDiff();
  });
  document.getElementById('diffSearchInput').addEventListener('input', (e) => {
    state.diffSearch = e.target.value;
    renderModDiff();
  });

  // Export controls
  document.getElementById('exportScopeSelect').addEventListener('change', (e) => {
    state.exportScope = e.target.value;
    renderExportPreview();
  });
  document.getElementById('btnExportCsv').addEventListener('click', () => {
    const csv = buildCsvString(getExportRows());
    downloadTextFile('eu4_analysis.csv', csv, 'text/csv;charset=utf-8');
  });
  document.getElementById('btnCopyCsv').addEventListener('click', async (e) => {
    await copyText(buildCsvString(getExportRows()));
    const orig = e.target.textContent;
    e.target.textContent = t('copied');
    setTimeout(() => { e.target.textContent = orig; }, 1400);
  });
  document.getElementById('btnExportJson').addEventListener('click', () => {
    const json = buildJsonString(getExportRows());
    downloadTextFile('eu4_analysis.json', json, 'application/json;charset=utf-8');
  });
  document.getElementById('btnCopyJson').addEventListener('click', async (e) => {
    await copyText(buildJsonString(getExportRows()));
    const orig = e.target.textContent;
    e.target.textContent = t('copied');
    setTimeout(() => { e.target.textContent = orig; }, 1400);
  });
}

async function init() {
  bindEvents();
  initCombatSimulator({ lang: state.lang });
  switchTool('overview');
  const chkDrill = document.getElementById('chkIncludeDrill');
  if (chkDrill) chkDrill.checked = state.includeDrill;

  try {
    const [vanillaRes, pinguRes, unitsRes] = await Promise.all([
      fetch('./data/vanilla_fallback.json'),
      fetch('./data/pingu_mod_data.json'),
      fetch('./data/vanilla_units.json').catch(() => null)
    ]);
    if (vanillaRes.ok) state.vanillaFallback = await vanillaRes.json();
    if (pinguRes.ok) state.builtInPinguDb = await pinguRes.json();
    if (unitsRes && unitsRes.ok) {
      state.vanillaUnits = await unitsRes.json();
      setUnitDatabase(state.vanillaUnits);
    }
  } catch (err) {
    console.error('Failed to preload Vanilla/Pinguin mod data:', err);
  }

  rebuildDatabasesAndRecalculate();
}

init();
