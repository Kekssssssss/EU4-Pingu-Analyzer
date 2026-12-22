/* =========================================================================
   EU4 COMBAT SIMULATOR & ARMY TOURNAMENT MODULE
   Supports Vanilla EU4 and Paradoxe Pinguine Mod (#3598616100) rulesets,
   live battlefield visualization, Monte-Carlo analysis, ruleset comparison,
   round-robin tournament, and optional import of loaded savegame nations.
   ========================================================================= */

/* =========================================================================
   1. BILINGUAL I18N (EN DEFAULT, DE OPTIONAL)
   ========================================================================= */

export const COMBAT_I18N = {
  en: {
    toolOverview: 'EU4 Nation Overview',
    toolCombat: 'EU4 Combat Simulator',
    combatTabBattle: 'Battle',
    combatTabTourney: 'Tournament',
    combatTabFinder: 'Unit Finder',
    combatRuleVanilla: 'Vanilla EU4',
    combatRulePinguin: 'Paradoxe Pinguine Mod',
    combatRulesDiffBtn: 'Rules Diff',
    combatTerrainLabel: 'Terrain (Defender Advantage)',
    combatTerrain0: 'Plains / Farmland (0)',
    combatTerrain1: 'Woods / Hills / Marsh (-1)',
    combatTerrain2: 'Mountains (-2)',
    combatCrossingLabel: 'Crossing (Attacker Penalty)',
    combatCrossing0: 'No Crossing (0)',
    combatCrossing1: 'River Crossing (-1)',
    combatCrossing2: 'Strait / Amphibious (-2)',
    combatDiceModeLabel: 'Dice Mode (Live Battle)',
    combatDiceRandom: 'Random Dice (EU4 Default)',
    combatDiceFixed: 'Fixed Dice (Deterministic)',
    combatFixedDiceLabel: 'Fixed Dice (A / B)',
    combatQuickMcBtn: 'Monte-Carlo',
    combatSwapBtn: 'Swap Armies',
    combatResHintPre: 'Reserve morale dmg: base',
    combatResHintMid: 'applies in Vanilla & Mod; scalable via',
    combatResHintPost: 'from 0% to -200%.',
    combatRfBothLabel: 'Reinforcement (both, 1–5× CW):',
    combatRfOffBtn: 'Off',
    combatRfOffOpt: 'Off (Unlimited)',
    combatRfMixedOpt: 'Custom (A / B)',
    combatBfTitle: 'Live Battlefield',
    combatDayLabel: 'Day',
    combatDiceLabel: 'Dice',
    combatResetBtn: 'Reset',
    combatStepBtn: '+1 Day',
    combatStartBtn: 'Start',
    combatPauseBtn: 'Pause',
    combatSpeedSlow: 'Slow',
    combatSpeedNormal: 'Normal',
    combatSpeedFast: 'Fast',
    combatToEndBtn: 'To End',
    combatAttackerDefault: 'Attacker',
    combatDefenderDefault: 'Defender',
    combatMenUnit: 'men',
    combatFrontMorale: 'Front Morale',
    combatReserveLabel: 'Reserve',
    combatSupplyShort: 'Supply',
    combatAttBackRow: 'Attacker — Backrow (Artillery)',
    combatAttFrontRow: 'Attacker — Frontrow',
    combatDefFrontRow: 'Defender — Frontrow',
    combatDefBackRow: 'Defender — Backrow (Artillery)',
    combatUnitLegend: 'I = Inf · C = Cav · A = Art',
    combatChartTitle: 'Morale Progression (Front & Reserve)',
    combatLogTitle: 'Combat Log',
    combatLogSub: 'Live daily evaluation',
    combatMcTitle: 'Statistical Monte-Carlo Analysis',
    combatMcDesc: 'Simulates hundreds of random battles for exact win rates, loss distribution & ruleset comparison.',
    combatRuns100: '100 runs',
    combatRuns250: '250 runs',
    combatRuns500: '500 runs',
    combatRuns1000: '1,000 runs',
    combatMcStartBtn: 'Run Simulation',
    combatRulesetCompareBtn: 'Vanilla vs. Pinguin Mod Direct Comparison',
    combatMcEmpty: 'Click "Run Simulation" to compute statistical battle results.',
    combatTourneyTitle: 'Round-Robin Army Tournament',
    combatTourneyDesc: 'Pit 2 to 32 armies against each other and compare win rate, K/D, reserve routs & cost efficiency.',
    combatImportPlayersBtn: 'Import Player Presets',
    combatImportAllNationsBtn: 'Import All Nations Presets',
    combatImportFilterPlaceholder: 'Filter nation or tag...',
    combatLoadImportedTourneyBtn: 'Load Player Presets',
    combatImport1v1Btn: 'Import 1v1 Armies',
    combatStartTourneyBtn: 'Start Tournament',
    combatTRunsLabel: 'Runs per Matchup',
    combatTRuns20: '20 runs (Fast)',
    combatTRuns50: '50 runs (Default)',
    combatTRuns100: '100 runs (Accurate)',
    combatTRuns200: '200 runs (Very accurate)',
    combatTTerrainLabel: 'Terrain (all matchups)',
    combatTCrossingLabel: 'Crossing',
    combatTModeLabel: 'Mode',
    combatTHomeAway: 'Home & Away (A/B swap)',
    combatTAddBtn: '+ Add',
    combatTArmiesLabel: 'Participating Armies',
    combatTArmiesHint: 'All modifiers, reserve morale & reinforcement apply per army.',
    combatLeaderboardTitle: 'Leaderboard & Efficiency',
    combatSortByLabel: 'Sort by:',
    combatSortWinRate: 'Win Rate (%)',
    combatSortKd: 'Avg. K/D Ratio',
    combatSortCostEff: 'Cost Efficiency (Kills/Ducat)',
    combatSortAvgLosses: 'Lowest Avg. Losses',
    combatSortResRouted: 'Lowest Reserve Routs',
    combatThRank: 'Rank',
    combatThArmy: 'Army',
    combatThWinRate: 'Win Rate',
    combatThKd: 'Avg. K/D',
    combatThAvgLosses: 'Avg. Losses',
    combatThResRouted: 'Avg. Res. Rout',
    combatThUpkeep: 'Upkeep/mo',
    combatThCostEff: 'Cost Eff.',
    combatHeatmapTitle: 'Matchup Heatmap (Row vs. Column)',
    combatHeatmapHint: 'Click loads matchup into 1v1',
    combatHmMetricKd: 'K/D',
    combatHmMetricWinRate: 'Win Rate (%)',
    combatExpandHeatmap: 'Enlarge Matchup Heatmap',
    combatCompChartTitle: 'Comparison Chart',
    combatMetricWinRate: 'Win Rate',
    combatMetricKd: 'K/D',
    combatMetricCostEff: 'Efficiency',
    combatRulesModalTitle: 'Rules Diff: Vanilla EU4 vs. Paradoxe Pinguine Mod',
    combatCloseBtn: 'Close',
    combatRulesModalDesc: 'Combat changes extracted directly from mod files (defines/00_dummy.lua, static_modifiers/00_static_modifiers.txt & units/ha_*.txt):',
    combatRulesThDefine: 'Define / Mechanic',
    combatRulesThImpact: 'Combat Impact',
    combatRuleDiceVan: '10 (dice 0–9)',
    combatRuleDiceMod: '6 (dice 0–5)',
    combatRuleDiceImpact: 'Lower randomness; generals, pips & terrain weigh much more heavily.',
    combatRulePhaseVan: '3 days',
    combatRulePhaseMod: '2 days',
    combatRulePhaseImpact: 'Faster alternation between Fire & Shock phases.',
    combatRuleBackVan: '0.40 (40%)',
    combatRuleBackMod: '0.00 (0%)',
    combatRuleBackImpact: 'Backrow artillery takes no morale damage and does not rout.',
    combatRuleDailyVan: '0.01 (1%/day)',
    combatRuleDailyMod: '0.00 (0%/day)',
    combatRuleDailyImpact: 'No passive daily morale decay for active front & backline.',
    combatRuleResVan: '0.02 (2%/day)',
    combatRuleResMod: '0.02 (2%/day, unchanged)',
    combatRuleResImpact: 'Unchanged in 00_dummy.lua — reserves still lose 2%/day.',
    combatRuleHaVan: 'Original High American',
    combatRuleHaMod: 'Nerfed (-1 to -6 pips)',
    combatRuleHaImpact: 'All 8 High American infantry units adjusted (Tech 1–32).',
    combatRulesNoteTitle: 'Note on Drill, Reserve Morale & Reinforcement:',
    combatRulesNoteBody: 'From 00_static_modifiers.txt, 100% regiment drill grants exactly +10% Fire/Shock Damage and -25% Fire/Shock Damage Received. Reserve regiments lose 2% × Enemy Max Morale × (1 + Res. Morale Dmg Rec. % / 100) daily in both Vanilla and Mod (clamped 0% to -200%; at -100% zero loss, below -100% daily morale gain capped at 3× max morale). With Reinforcement enabled, the active reserve is capped at X× combat width; waiting supply troops take 0% morale damage until entering reserve.',
    combatEditModalTitle: 'Edit Tournament Army',
    combatCancelBtn: 'Cancel',
    combatSaveBtn: 'Save',
    combatFinderTitle: 'Unit Finder',
    combatFinderDesc: 'Select a country and test all unit types available at its current MIL Tech against all opponent presets.',
    combatFinderSyncTourneyBtn: 'Use Tournament Pool',
    combatStartFinderBtn: 'Run Unit Finder',
    combatFinderTargetLabel: 'Target Country',
    combatFinderOutdated: 'Include outdated units',
    combatFinderOutdatedHint: 'Also test non-dominated older units from earlier MIL Techs.',
    combatFinderOpponentsLabel: 'Preset Pool & Opponents',
    combatFinderOpponentsHint: 'Only Target vs. each Opponent is simulated; opponents keep their preset unit types.',
    combatFinderLbTitle: 'Unit Type Ranking',
    combatSortAvgKills: 'Highest Avg. Kills',
    combatFinderMatrixTitle: 'Unit Combination vs. Opponent Heatmap'
  },
  de: {
    toolOverview: 'EU4 Nation Overview',
    toolCombat: 'EU4 Kampfsimulator',
    combatTabBattle: 'Schlacht',
    combatTabTourney: 'Turnier',
    combatTabFinder: 'Unit Finder',
    combatRuleVanilla: 'Vanilla EU4',
    combatRulePinguin: 'Paradoxe Pinguine Mod',
    combatRulesDiffBtn: 'Regel-Diff',
    combatTerrainLabel: 'Gelände (Verteidiger-Vorteil)',
    combatTerrain0: 'Ebenen / Farmland (0)',
    combatTerrain1: 'Wald / Hügel / Sumpf (-1)',
    combatTerrain2: 'Gebirge (-2)',
    combatCrossingLabel: 'Überquerung (Angreifer-Malus)',
    combatCrossing0: 'Keine Überquerung (0)',
    combatCrossing1: 'Flussüberquerung (-1)',
    combatCrossing2: 'Meerenge / Amphibisch (-2)',
    combatDiceModeLabel: 'Würfelmodus (Live-Schlacht)',
    combatDiceRandom: 'Zufallswürfel (EU4 Standard)',
    combatDiceFixed: 'Feste Würfel (Deterministisch)',
    combatFixedDiceLabel: 'Feste Würfel (A / B)',
    combatQuickMcBtn: 'Monte-Carlo',
    combatSwapBtn: 'Armeen tauschen',
    combatResHintPre: 'Reserve-Moralschaden: Basis',
    combatResHintMid: 'gilt in Vanilla & Mod; skalierbar über',
    combatResHintPost: 'von 0% bis -200%.',
    combatRfBothLabel: 'Reinforcement (beide, 1–5× CW):',
    combatRfOffBtn: 'Aus',
    combatRfOffOpt: 'Aus (Unbegrenzt)',
    combatRfMixedOpt: 'Individuell (A / B)',
    combatBfTitle: 'Live-Schlachtfeld',
    combatDayLabel: 'Tag',
    combatDiceLabel: 'Würfel',
    combatResetBtn: 'Reset',
    combatStepBtn: '+1 Tag',
    combatStartBtn: 'Start',
    combatPauseBtn: 'Pause',
    combatSpeedSlow: 'Langsam',
    combatSpeedNormal: 'Normal',
    combatSpeedFast: 'Schnell',
    combatToEndBtn: 'Bis Ende',
    combatAttackerDefault: 'Angreifer',
    combatDefenderDefault: 'Verteidiger',
    combatMenUnit: 'Mann',
    combatFrontMorale: 'Front-Moral',
    combatReserveLabel: 'Reserve',
    combatSupplyShort: 'Nachsch.',
    combatAttBackRow: 'Angreifer – Hinterreihe (Artillerie)',
    combatAttFrontRow: 'Angreifer – Frontreihe',
    combatDefFrontRow: 'Verteidiger – Frontreihe',
    combatDefBackRow: 'Verteidiger – Hinterreihe (Artillerie)',
    combatUnitLegend: 'I = Inf · K = Kav · A = Art',
    combatChartTitle: 'Moral-Verlaufskurve (Front & Reserve)',
    combatLogTitle: 'Kampfprotokoll',
    combatLogSub: 'Live-Tagesauswertung',
    combatMcTitle: 'Statistische Monte-Carlo-Analyse',
    combatMcDesc: 'Simuliert hunderte Zufallsschlachten für exakte Siegraten, Verlustverteilung & Regelwerk-Vergleich.',
    combatRuns100: '100 Läufe',
    combatRuns250: '250 Läufe',
    combatRuns500: '500 Läufe',
    combatRuns1000: '1.000 Läufe',
    combatMcStartBtn: 'Simulation starten',
    combatRulesetCompareBtn: 'Vanilla vs. Pinguin Mod Direktvergleich',
    combatMcEmpty: 'Klicke auf „Simulation starten“, um eine statistische Auswertung zu berechnen.',
    combatTourneyTitle: 'Jeder-gegen-Jeden Armee-Turnier',
    combatTourneyDesc: 'Lasse 2 bis 32 Armeen gegeneinander antreten und vergleiche Siegrate, K/D, Reserve-Fluchten & Kosteneffizienz.',
    combatImportPlayersBtn: 'Spieler-Presets importieren',
    combatImportAllNationsBtn: 'Presets aller Nationen importieren',
    combatImportFilterPlaceholder: 'Nation oder Tag filtern...',
    combatLoadImportedTourneyBtn: 'Spieler-Presets laden',
    combatImport1v1Btn: '1v1-Armeen übernehmen',
    combatStartTourneyBtn: 'Turnier starten',
    combatTRunsLabel: 'Läufe je Paarung',
    combatTRuns20: '20 Läufe (Schnell)',
    combatTRuns50: '50 Läufe (Standard)',
    combatTRuns100: '100 Läufe (Genau)',
    combatTRuns200: '200 Läufe (Sehr genau)',
    combatTTerrainLabel: 'Gelände (alle Paarungen)',
    combatTCrossingLabel: 'Überquerung',
    combatTModeLabel: 'Modus',
    combatTHomeAway: 'Hin- & Rückrunde (A/B-Tausch)',
    combatTAddBtn: '+ Hinzufügen',
    combatTArmiesLabel: 'Teilnehmende Armeen',
    combatTArmiesHint: 'Alle Modifikatoren, Reserve-Moral & Reinforcement werden pro Armee berücksichtigt.',
    combatLeaderboardTitle: 'Rangliste & Effizienz',
    combatSortByLabel: 'Sortieren nach:',
    combatSortWinRate: 'Siegrate (%)',
    combatSortKd: 'Ø K/D-Verhältnis',
    combatSortCostEff: 'Kosteneffizienz (Kills/Dukat)',
    combatSortAvgLosses: 'Geringste Ø Verluste',
    combatSortResRouted: 'Geringste Reserve-Fluchten',
    combatThRank: 'Platz',
    combatThArmy: 'Armee',
    combatThWinRate: 'Siegrate',
    combatThKd: 'Ø K/D',
    combatThAvgLosses: 'Ø Verluste',
    combatThResRouted: 'Ø Res.-Flucht',
    combatThUpkeep: 'Unterhalt/Mt',
    combatThCostEff: 'Kosteneffizienz',
    combatHeatmapTitle: 'Matchup-Heatmap (Zeile vs. Spalte)',
    combatHeatmapHint: 'Klick lädt Paarung in 1v1',
    combatHmMetricKd: 'K/D',
    combatHmMetricWinRate: 'Siegrate (%)',
    combatExpandHeatmap: 'Matchup-Heatmap vergrößern',
    combatCompChartTitle: 'Vergleichsdiagramm',
    combatMetricWinRate: 'Siegrate',
    combatMetricKd: 'K/D',
    combatMetricCostEff: 'Effizienz',
    combatRulesModalTitle: 'Regel-Diff: Vanilla EU4 vs. Paradoxe Pinguine Mod',
    combatCloseBtn: 'Schließen',
    combatRulesModalDesc: 'Direkt aus den Mod-Dateien (defines/00_dummy.lua, static_modifiers/00_static_modifiers.txt & units/ha_*.txt) ausgelesene Kampfänderungen:',
    combatRulesThDefine: 'Define / Mechanik',
    combatRulesThImpact: 'Auswirkung im Kampf',
    combatRuleDiceVan: '10 (Würfel 0–9)',
    combatRuleDiceMod: '6 (Würfel 0–5)',
    combatRuleDiceImpact: 'Geringerer Zufall; Generäle, Pips & Gelände wiegen deutlich stärker.',
    combatRulePhaseVan: '3 Tage',
    combatRulePhaseMod: '2 Tage',
    combatRulePhaseImpact: 'Schnellerer Wechsel zwischen Fire- & Shock-Phase.',
    combatRuleBackVan: '0.40 (40%)',
    combatRuleBackMod: '0.00 (0%)',
    combatRuleBackImpact: 'Artillerie in der Hinterreihe erleidet keinen Moralschaden und flieht nicht.',
    combatRuleDailyVan: '0.01 (1%/Tag)',
    combatRuleDailyMod: '0.00 (0%/Tag)',
    combatRuleDailyImpact: 'Kein passiver Moralschwund für aktive Front- & Hinterreihe.',
    combatRuleResVan: '0.02 (2%/Tag)',
    combatRuleResMod: '0.02 (2%/Tag, unverändert)',
    combatRuleResImpact: 'In 00_dummy.lua nicht geändert – Reserven verlieren weiterhin 2%/Tag.',
    combatRuleHaVan: 'Original High American',
    combatRuleHaMod: 'Generft (-1 bis -6 Pips)',
    combatRuleHaImpact: 'Alle 8 High-American-Infanterietypen angepasst (Tech 1–32).',
    combatRulesNoteTitle: 'Hinweis zu Drill, Reserve-Moral & Reinforcement:',
    combatRulesNoteBody: 'Aus 00_static_modifiers.txt wirkt 100% Regiment-Drill exakt mit +10% Fire/Shock Damage und -25% Fire/Shock Damage Received. Reserve-Regimenter verlieren sowohl in Vanilla als auch in der Mod täglich 2% × Gegner-Max-Moral × (1 + Res.-Moral Dmg Rec. % / 100) (begrenzt von 0% bis -200%; bei -100% kein Verlust, unter -100% täglicher Moralgewinn gedeckelt auf 3× Max-Moral). Mit aktivem Reinforcement wird die Reserve auf das X-fache der Gefechtslinie begrenzt; wartende Truppen erleiden erst nach Eintritt in die Reserve Moralschaden.',
    combatEditModalTitle: 'Turnier-Armee bearbeiten',
    combatCancelBtn: 'Abbrechen',
    combatSaveBtn: 'Speichern',
    combatFinderTitle: 'Unit Finder',
    combatFinderDesc: 'Wähle ein Land und teste alle auf dem aktuellen MIL-Tech verfügbaren Einheitentypen gegen alle Gegner-Presets.',
    combatFinderSyncTourneyBtn: 'Turnier-Pool übernehmen',
    combatStartFinderBtn: 'Unit Finder starten',
    combatFinderTargetLabel: 'Zielland',
    combatFinderOutdated: 'Veraltete Einheiten',
    combatFinderOutdatedHint: 'Testet zusätzlich nicht-dominierte ältere Einheiten aus früheren MIL-Techs.',
    combatFinderOpponentsLabel: 'Preset-Pool & Gegner',
    combatFinderOpponentsHint: 'Nur Zielland gegen jeden Gegner wird simuliert; Gegner behalten ihre Preset-Einheiten.',
    combatFinderLbTitle: 'Einheiten-Rangliste',
    combatSortAvgKills: 'Höchste Ø Kills',
    combatFinderMatrixTitle: 'Einheiten-Kombination vs. Gegner Heatmap'
  }
};

/* =========================================================================
   2. RULESETS, MIL TECH TABLE (3-32), HIGH AMERICAN PIPS & PRESETS
   ========================================================================= */

export const RULESETS = {
  vanilla: {
    key: 'vanilla',
    name: 'Vanilla EU4',
    diceSide: 10,
    daysPerPhase: 3,
    backlineMoraleMod: 0.40,
    dailyMoraleDmg: 0.01,
    reserveDailyMoraleRate: 0.02,
    haMod: false
  },
  pinguin: {
    key: 'pinguin',
    name: 'Paradoxe Pinguine Mod',
    diceSide: 6,
    daysPerPhase: 2,
    backlineMoraleMod: 0.0,
    dailyMoraleDmg: 0.0,
    reserveDailyMoraleRate: 0.02,
    haMod: true
  }
};

export const MIL_TECH = {
  3:  { cw: 20, tac: 0.50, morale: 2.5, flank: 0.00, infF: 0.35, infS: 0.50, cavF: 0.0, cavS: 1.0, artF: 0.0, artS: 0.00 },
  4:  { cw: 20, tac: 0.75, morale: 3.0, flank: 0.00, infF: 0.35, infS: 0.50, cavF: 0.0, cavS: 1.0, artF: 0.0, artS: 0.00 },
  5:  { cw: 22, tac: 0.75, morale: 3.0, flank: 0.00, infF: 0.35, infS: 0.65, cavF: 0.0, cavS: 1.2, artF: 0.0, artS: 0.00 },
  6:  { cw: 24, tac: 1.00, morale: 3.0, flank: 0.00, infF: 0.55, infS: 0.95, cavF: 0.0, cavS: 1.2, artF: 0.0, artS: 0.00 },
  7:  { cw: 24, tac: 1.25, morale: 3.0, flank: 0.00, infF: 0.55, infS: 0.95, cavF: 0.0, cavS: 1.2, artF: 1.0, artS: 0.05 },
  8:  { cw: 24, tac: 1.25, morale: 3.0, flank: 0.00, infF: 0.80, infS: 0.95, cavF: 0.0, cavS: 2.0, artF: 1.0, artS: 0.05 },
  9:  { cw: 25, tac: 1.50, morale: 3.0, flank: 0.00, infF: 0.80, infS: 0.95, cavF: 0.0, cavS: 2.0, artF: 1.0, artS: 0.05 },
  10: { cw: 25, tac: 1.50, morale: 3.0, flank: 0.25, infF: 0.80, infS: 0.95, cavF: 0.0, cavS: 2.0, artF: 1.0, artS: 0.05 },
  11: { cw: 27, tac: 1.50, morale: 3.0, flank: 0.25, infF: 0.80, infS: 1.15, cavF: 0.5, cavS: 2.0, artF: 1.0, artS: 0.05 },
  12: { cw: 27, tac: 1.75, morale: 3.0, flank: 0.25, infF: 0.80, infS: 1.15, cavF: 0.5, cavS: 2.0, artF: 1.0, artS: 0.05 },
  13: { cw: 27, tac: 1.75, morale: 3.0, flank: 0.25, infF: 0.80, infS: 1.15, cavF: 0.5, cavS: 2.0, artF: 1.4, artS: 0.15 },
  14: { cw: 29, tac: 1.75, morale: 3.0, flank: 0.25, infF: 1.10, infS: 1.15, cavF: 0.5, cavS: 2.0, artF: 1.4, artS: 0.15 },
  15: { cw: 29, tac: 2.00, morale: 4.0, flank: 0.25, infF: 1.10, infS: 1.15, cavF: 0.5, cavS: 2.0, artF: 1.4, artS: 0.15 },
  16: { cw: 30, tac: 2.00, morale: 4.0, flank: 0.25, infF: 1.10, infS: 1.15, cavF: 0.5, cavS: 2.0, artF: 2.4, artS: 0.25 },
  17: { cw: 30, tac: 2.00, morale: 4.0, flank: 0.25, infF: 1.10, infS: 1.15, cavF: 0.5, cavS: 3.0, artF: 2.4, artS: 0.25 },
  18: { cw: 32, tac: 2.00, morale: 4.0, flank: 0.50, infF: 1.10, infS: 1.15, cavF: 0.5, cavS: 3.0, artF: 2.4, artS: 0.25 },
  19: { cw: 32, tac: 2.25, morale: 4.0, flank: 0.50, infF: 1.10, infS: 1.15, cavF: 0.5, cavS: 3.0, artF: 2.4, artS: 0.25 },
  20: { cw: 34, tac: 2.25, morale: 4.0, flank: 0.50, infF: 1.60, infS: 1.15, cavF: 0.5, cavS: 3.0, artF: 2.4, artS: 0.25 },
  21: { cw: 34, tac: 2.50, morale: 4.0, flank: 0.50, infF: 1.60, infS: 1.65, cavF: 0.5, cavS: 3.0, artF: 2.4, artS: 0.25 },
  22: { cw: 36, tac: 2.50, morale: 4.0, flank: 0.50, infF: 1.60, infS: 1.65, cavF: 1.0, cavS: 3.0, artF: 4.4, artS: 0.35 },
  23: { cw: 36, tac: 2.75, morale: 4.0, flank: 1.00, infF: 1.60, infS: 1.65, cavF: 1.0, cavS: 4.0, artF: 4.4, artS: 0.35 },
  24: { cw: 38, tac: 3.00, morale: 4.0, flank: 1.00, infF: 1.60, infS: 1.65, cavF: 1.0, cavS: 4.0, artF: 4.4, artS: 0.35 },
  25: { cw: 38, tac: 3.00, morale: 4.0, flank: 1.00, infF: 1.60, infS: 1.65, cavF: 1.0, cavS: 4.0, artF: 6.4, artS: 0.45 },
  26: { cw: 40, tac: 3.00, morale: 5.0, flank: 1.00, infF: 1.60, infS: 1.65, cavF: 1.0, cavS: 4.0, artF: 6.4, artS: 0.45 },
  27: { cw: 40, tac: 3.00, morale: 5.0, flank: 1.00, infF: 2.10, infS: 1.65, cavF: 1.0, cavS: 4.0, artF: 6.4, artS: 0.45 },
  28: { cw: 40, tac: 3.00, morale: 5.0, flank: 1.25, infF: 2.10, infS: 2.15, cavF: 1.0, cavS: 4.0, artF: 6.4, artS: 0.45 },
  29: { cw: 40, tac: 3.00, morale: 5.0, flank: 1.25, infF: 2.10, infS: 2.15, cavF: 1.0, cavS: 4.0, artF: 6.4, artS: 0.45 },
  30: { cw: 40, tac: 3.25, morale: 6.0, flank: 1.50, infF: 2.10, infS: 2.15, cavF: 1.0, cavS: 4.0, artF: 6.4, artS: 0.45 },
  31: { cw: 40, tac: 3.25, morale: 6.0, flank: 1.50, infF: 3.10, infS: 2.15, cavF: 1.0, cavS: 5.0, artF: 6.4, artS: 0.45 },
  32: { cw: 40, tac: 3.50, morale: 6.0, flank: 1.50, infF: 3.10, infS: 2.15, cavF: 1.0, cavS: 5.0, artF: 8.4, artS: 0.55 }
};

export const TECH_GROUPS = [
  'Western', 'Eastern', 'Anatolian', 'Muslim', 'Indian',
  'Chinese', 'Nomadic', 'Sub-Saharan', 'New World', 'High American'
];

export const HIGH_AMERICAN_UNITS = [
  {
    min: 1, max: 4, name: 'Xantican Warrior',
    vanilla: { fOff: 2, fDef: 0, sOff: 0, sDef: 1, mOff: 1, mDef: 0 },
    pinguin: { fOff: 1, fDef: 0, sOff: 0, sDef: 1, mOff: 1, mDef: 0 }
  },
  {
    min: 5, max: 8, name: 'Reformed Xantican Warrior',
    vanilla: { fOff: 0, fDef: 1, sOff: 2, sDef: 2, mOff: 2, mDef: 0 },
    pinguin: { fOff: 0, fDef: 1, sOff: 1, sDef: 1, mOff: 1, mDef: 0 }
  },
  {
    min: 9, max: 11, name: 'Xiuhtecuhtli Soldier',
    vanilla: { fOff: 3, fDef: 2, sOff: 2, sDef: 2, mOff: 2, mDef: 1 },
    pinguin: { fOff: 2, fDef: 1, sOff: 0, sDef: 0, mOff: 2, mDef: 1 }
  },
  {
    min: 12, max: 14, name: 'Xiuhtecuhtlian Infantry',
    vanilla: { fOff: 3, fDef: 3, sOff: 2, sDef: 2, mOff: 3, mDef: 3 },
    pinguin: { fOff: 2, fDef: 2, sOff: 1, sDef: 1, mOff: 3, mDef: 2 }
  },
  {
    min: 15, max: 18, name: 'Xoloti',
    vanilla: { fOff: 4, fDef: 3, sOff: 3, sDef: 3, mOff: 4, mDef: 2 },
    pinguin: { fOff: 3, fDef: 2, sOff: 2, sDef: 2, mOff: 4, mDef: 1 }
  },
  {
    min: 19, max: 22, name: 'Foreign Influenced Infantry',
    vanilla: { fOff: 3, fDef: 3, sOff: 2, sDef: 3, mOff: 4, mDef: 3 },
    pinguin: { fOff: 3, fDef: 3, sOff: 1, sDef: 2, mOff: 4, mDef: 3 }
  },
  {
    min: 23, max: 25, name: 'Reformed Influenced Infantry',
    vanilla: { fOff: 4, fDef: 4, sOff: 3, sDef: 4, mOff: 4, mDef: 2 },
    pinguin: { fOff: 4, fDef: 4, sOff: 3, sDef: 3, mOff: 3, mDef: 2 }
  },
  {
    min: 26, max: 32, name: 'Reformed Xoloti',
    vanilla: { fOff: 4, fDef: 4, sOff: 4, sDef: 4, mOff: 3, mDef: 3 },
    pinguin: { fOff: 4, fDef: 4, sOff: 4, sDef: 3, mOff: 3, mDef: 3 }
  }
];

export const PRESETS = [
  {
    id: 'inf_100_art_30',
    name: '100 Inf / 30 Art (Western)',
    nameDe: '100 Inf / 30 Art (Western)',
    tech: 16, group: 'Western', inf: 100, cav: 0, art: 30,
    disc: 100, moraleMod: 0, infCA: 0, cavCA: 0, artCA: 0,
    genF: 0, genS: 0, maxCavRatio: 50, reserveMoraleDmgReceived: 0, drill: 0,
    fireDamage: 0, fireDamageReceived: 0, shockDamage: 0, shockDamageReceived: 0,
    moraleDamage: 0, moraleDamageReceived: 0, reinforceEnabled: false, reinforceFactor: 1
  },
  {
    id: 'cav_100_art_30',
    name: '100 Cav / 30 Art (Western)',
    nameDe: '100 Kav / 30 Art (Western)',
    tech: 16, group: 'Western', inf: 0, cav: 100, art: 30,
    disc: 100, moraleMod: 0, infCA: 0, cavCA: 0, artCA: 0,
    genF: 0, genS: 0, maxCavRatio: 100, reserveMoraleDmgReceived: 0, drill: 0,
    fireDamage: 0, fireDamageReceived: 0, shockDamage: 0, shockDamageReceived: 0,
    moraleDamage: 0, moraleDamageReceived: 0, reinforceEnabled: false, reinforceFactor: 1
  }
];

/* =========================================================================
   3. HELPERS, COUNTRY IMPORT & PURE ENGINE FUNCTIONS
   ========================================================================= */

function clamp(val, min, max) {
  const n = Number(val);
  if (!Number.isFinite(n)) return min;
  return Math.max(min, Math.min(max, n));
}

function normReinforceFactor(val) {
  return Math.round(clamp(val ?? 1, 1, 5) * 10) / 10;
}

function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmtNum(n, lang = combatState.lang) {
  return Math.round(n || 0).toLocaleString(lang === 'de' ? 'de-DE' : 'en-US');
}

function getPresetLabel(p, lang = combatState.lang) {
  return lang === 'de' ? (p.nameDe || p.name) : p.name;
}

function mapTechGroup(rawGroup) {
  const g = String(rawGroup || '').toLowerCase();
  if (g === 'western') return 'Western';
  if (g === 'eastern') return 'Eastern';
  if (g === 'ottoman' || g === 'anatolian') return 'Anatolian';
  if (g === 'muslim') return 'Muslim';
  if (g === 'indian') return 'Indian';
  if (g === 'chinese') return 'Chinese';
  if (g === 'nomad_group' || g === 'nomadic') return 'Nomadic';
  if (g === 'sub_saharan' || g === 'east_african' || g === 'central_african') return 'Sub-Saharan';
  if (g === 'high_american') return 'High American';
  if (g === 'andean' || g === 'mesoamerican' || g === 'north_american' || g === 'south_american' || g === 'aboriginal_tech' || g === 'polynesian_tech' || g === 'new_world') return 'New World';
  return 'Western';
}

function resolveRawUnitType(raw) {
  const g = String(raw || '').toLowerCase();
  if (g === 'western') return 'western';
  if (g === 'eastern') return 'eastern';
  if (g === 'ottoman' || g === 'anatolian') return 'ottoman';
  if (g === 'muslim') return 'muslim';
  if (g === 'indian') return 'indian';
  if (g === 'chinese') return 'chinese';
  if (g === 'nomad_group' || g === 'nomadic') return 'nomad_group';
  if (g === 'sub_saharan' || g === 'east_african' || g === 'central_african') return 'sub_saharan';
  if (g === 'high_american') return 'high_american';
  if (g === 'mesoamerican') return 'mesoamerican';
  if (g === 'south_american' || g === 'andean') return 'south_american';
  if (g === 'aboriginal_tech') return 'aboriginal_tech';
  if (g === 'polynesian_tech') return 'polynesian_tech';
  if (g === 'north_american' || g === 'new_world') return 'north_american';
  return 'western';
}

export function getAutoPips(tech, group, rulesetKey = 'vanilla') {
  const t = clamp(Number(tech) || 16, 3, 32);

  let baseInf;
  let unitName = `${group} Infantry (T${t})`;

  if (group === 'High American') {
    const u = HIGH_AMERICAN_UNITS.find((x) => t >= x.min && t <= x.max) || HIGH_AMERICAN_UNITS[HIGH_AMERICAN_UNITS.length - 1];
    const useMod = Boolean(RULESETS[rulesetKey] && RULESETS[rulesetKey].haMod);
    baseInf = { ...(useMod ? u.pinguin : u.vanilla) };
    unitName = `${u.name}${useMod ? ' [Mod]' : ' [Vanilla]'}`;
  } else {
    const tier = Math.floor((t - 1) / 4);
    const earlyBias = (group === 'Anatolian' || group === 'Nomadic' || group === 'Muslim') && t <= 15 ? 1 : 0;
    const lateBias = group === 'Western' && t >= 23 ? 1 : (group === 'Nomadic' && t >= 22 ? -1 : 0);
    const fOff = clamp(Math.floor(t / 7) + (t >= 15 ? 1 : 0) + lateBias, 0, 4);
    const fDef = clamp(Math.floor((t + 1) / 7) + lateBias, 0, 4);
    const sOff = clamp(Math.floor(tier / 2) + earlyBias + (t >= 26 ? 1 : 0), 0, 4);
    const sDef = clamp(Math.floor((tier + 1) / 2) + earlyBias, 0, 4);
    const mOff = clamp(Math.floor((t + 2) / 6) + earlyBias, 1, 4);
    const mDef = clamp(Math.floor(t / 6) + lateBias, 0, 4);
    baseInf = { fOff, fDef, sOff, sDef, mOff, mDef };
  }

  const cavBonus = (group === 'Eastern' || group === 'Nomadic' || group === 'Anatolian') ? 1 : 0;
  const cav = {
    fOff: clamp(Math.floor((t - 8) / 7), 0, 4),
    fDef: clamp(Math.floor((t - 9) / 7), 0, 4),
    sOff: clamp(Math.floor(t / 6) + 1 + cavBonus, 1, 5),
    sDef: clamp(Math.floor(t / 7) + cavBonus, 0, 4),
    mOff: clamp(Math.floor(t / 6) + 1, 1, 5),
    mDef: clamp(Math.floor((t + 1) / 7), 0, 4)
  };

  const art = t < 7 ? { fOff: 0, fDef: 0, sOff: 0, sDef: 0, mOff: 0, mDef: 0 } : {
    fOff: clamp(Math.floor((t - 4) / 6) + 1, 1, 4),
    fDef: clamp(Math.floor((t - 5) / 6) + 1, 1, 4),
    sOff: clamp(Math.floor((t - 9) / 8), 0, 3),
    sDef: clamp(Math.floor((t - 7) / 8), 0, 3),
    mOff: clamp(Math.floor((t - 4) / 7) + 1, 1, 4),
    mDef: clamp(Math.floor((t - 6) / 7) + 1, 0, 4)
  };

  return { inf: baseInf, cav, art, unitName };
}

let unitDatabase = {};

export function setUnitDatabase(db) {
  unitDatabase = (db && typeof db === 'object') ? db : {};
  if (combatState.initialized) {
    renderFinderView();
  }
}

function getUnitInfo(id) {
  if (!id || !unitDatabase) return null;
  return unitDatabase[id] || null;
}

function getUnitPipsForRuleset(id, rulesetKey = 'vanilla') {
  const info = getUnitInfo(id);
  if (!info) return null;
  if (Boolean(RULESETS[rulesetKey]?.haMod) && info.pinguin) {
    return { ...info.pinguin };
  }
  return {
    fOff: Number(info.fOff || 0),
    fDef: Number(info.fDef || 0),
    sOff: Number(info.sOff || 0),
    sDef: Number(info.sDef || 0),
    mOff: Number(info.mOff || 0),
    mDef: Number(info.mDef || 0)
  };
}

export function refreshArmyPips(a, rulesetKey = 'vanilla') {
  if (a.autoPips || !a.pips) {
    const auto = getAutoPips(a.tech, a.group, rulesetKey);
    const pips = { inf: { ...auto.inf }, cav: { ...auto.cav }, art: { ...auto.art } };
    const sel = a.selectedUnits;
    const savedNames = [];
    if (sel) {
      const lang = combatState.lang === 'de' ? 'de' : 'en';
      for (const [k, field] of [['inf', 'infantry'], ['cav', 'cavalry'], ['art', 'artillery']]) {
        const id = sel[field];
        if (!id) continue;
        const info = getUnitInfo(id);
        if (info) {
          savedNames.push(info[lang] || info.en || formatSavedUnitName(id));
          const resolvedPips = getUnitPipsForRuleset(id, rulesetKey);
          if (resolvedPips) {
            pips[k] = resolvedPips;
          }
        } else {
          savedNames.push(formatSavedUnitName(id));
        }
      }
    }
    a.pips = pips;
    a.unitName = savedNames.length > 0 ? savedNames.join(' / ') : auto.unitName;
  }
}

export function cloneArmy(src, rulesetKey = 'vanilla') {
  const a = JSON.parse(JSON.stringify(src));
  if (typeof a.autoPips !== 'boolean') a.autoPips = true;
  if (typeof a.reserveMoraleDmgReceived !== 'number') {
    if (typeof a.reserveMoraleDmg === 'number') a.reserveMoraleDmgReceived = clamp(a.reserveMoraleDmg - 100, -200, 0);
    else if (typeof a.reservesOrg === 'number') a.reserveMoraleDmgReceived = clamp(-a.reservesOrg, -200, 0);
    else a.reserveMoraleDmgReceived = 0;
  } else {
    a.reserveMoraleDmgReceived = clamp(a.reserveMoraleDmgReceived, -200, 0);
  }
  if (typeof a.drill !== 'number') a.drill = 0;
  if (typeof a.fireDamage !== 'number') a.fireDamage = 0;
  if (typeof a.fireDamageReceived !== 'number') a.fireDamageReceived = 0;
  if (typeof a.shockDamage !== 'number') a.shockDamage = 0;
  if (typeof a.shockDamageReceived !== 'number') a.shockDamageReceived = 0;
  if (typeof a.moraleDamage !== 'number') a.moraleDamage = 0;
  if (typeof a.moraleDamageReceived !== 'number') a.moraleDamageReceived = 0;
  if (typeof a.tacticsMod !== 'number') a.tacticsMod = 0;
  if (typeof a.backrowArtDmg !== 'number') a.backrowArtDmg = 0;
  if (typeof a.infFire !== 'number') a.infFire = 0;
  if (typeof a.infShock !== 'number') a.infShock = 0;
  if (typeof a.cavFire !== 'number') a.cavFire = 0;
  if (typeof a.cavShock !== 'number') a.cavShock = 0;
  if (typeof a.artFire !== 'number') a.artFire = 0;
  if (typeof a.artShock !== 'number') a.artShock = 0;
  if (typeof a.reinforceEnabled !== 'boolean') a.reinforceEnabled = false;
  a.reinforceFactor = normReinforceFactor(a.reinforceFactor ?? 1);
  a.inf = clamp(Math.round(a.inf ?? 0), 0, 2000);
  a.cav = clamp(Math.round(a.cav ?? 0), 0, 2000);
  a.art = clamp(Math.round(a.art ?? 0), 0, 2000);
  a.tech = clamp(Math.round(a.tech ?? 16), 3, 32);
  a.disc = clamp(a.disc ?? 100, 50, 250);
  a.moraleMod = clamp(a.moraleMod ?? 0, -90, 250);
  a.tacticsMod = clamp(a.tacticsMod ?? 0, -50, 200);
  a.backrowArtDmg = clamp(a.backrowArtDmg ?? 0, -50, 200);
  a.infFire = clamp(a.infFire ?? 0, -5, 10);
  a.infShock = clamp(a.infShock ?? 0, -5, 10);
  a.cavFire = clamp(a.cavFire ?? 0, -5, 10);
  a.cavShock = clamp(a.cavShock ?? 0, -5, 10);
  a.artFire = clamp(a.artFire ?? 0, -5, 10);
  a.artShock = clamp(a.artShock ?? 0, -5, 10);
  a.infCA = clamp(a.infCA ?? 0, -50, 200);
  a.cavCA = clamp(a.cavCA ?? 0, -50, 200);
  a.artCA = clamp(a.artCA ?? 0, -50, 200);
  a.genF = clamp(Math.round(a.genF ?? 0), 0, 6);
  a.genS = clamp(Math.round(a.genS ?? 0), 0, 6);
  a.maxCavRatio = clamp(a.maxCavRatio ?? 50, 0, 100);
  a.drill = clamp(a.drill ?? 0, 0, 100);
  a.unitType = resolveRawUnitType(a.unitType || a.group);
  refreshArmyPips(a, rulesetKey);
  return a;
}

function formatSavedUnitName(id) {
  const s = String(id || '').trim();
  if (!s) return '';
  return s
    .split('_')
    .filter(Boolean)
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(' ');
}

export function buildPlayerQualityPreset(c, rulesetKey = 'pinguin', isPlayerOverride = null) {
  const rawCavRatio = Number(c.cavToInfRatio ?? 50);
  const isCavPreset = rawCavRatio > 90;
  const inf = isCavPreset ? 0 : 200;
  const cav = isCavPreset ? 200 : 0;
  const art = 40;
  const maxCavRatio = isCavPreset ? 100 : clamp(Math.round(rawCavRatio), 0, 100);

  const avgDrill = Number(c.avgDrill || 0);
  const drillIncluded = Boolean(c.drillIncluded && avgDrill > 0);
  const drill = drillIncluded ? clamp(Number(avgDrill.toFixed(1)), 0, 100) : 0;
  const fireDmgOut = Number(c.fireDmg || 0) - (drillIncluded ? 0.10 * avgDrill : 0);
  const shockDmgOut = Number(c.shockDmg || 0) - (drillIncluded ? 0.10 * avgDrill : 0);
  const fireDmgIn = Number(c.fireDmgRecv || 0) - (drillIncluded ? -0.25 * avgDrill : 0);
  const shockDmgIn = Number(c.shockDmgRecv || 0) - (drillIncluded ? -0.25 * avgDrill : 0);

  const army = cloneArmy({
    name: `${c.name} (${c.tag})`,
    tech: clamp(Math.round(c.tech?.mil || 16), 3, 32),
    group: mapTechGroup(c.unitType || c.technologyGroup),
    unitType: resolveRawUnitType(c.unitType || c.technologyGroup),
    inf,
    cav,
    art,
    disc: Number((c.discipline || 100).toFixed(1)),
    moraleMod: Number((c.moraleBonusPct || 0).toFixed(1)),
    tacticsMod: Number((c.tacticsMod || 0).toFixed(1)),
    infCA: Number((c.infCA || 0).toFixed(1)),
    cavCA: Number((c.cavCA || 0).toFixed(1)),
    artCA: Number((c.artCA || 0).toFixed(1)),
    backrowArtDmg: Number((c.backrowArtilleryDmg || 0).toFixed(1)),
    infFire: Number((c.infFire || 0).toFixed(2)),
    infShock: Number((c.infShock || 0).toFixed(2)),
    cavFire: Number((c.cavFire || 0).toFixed(2)),
    cavShock: Number((c.cavShock || 0).toFixed(2)),
    artFire: Number((c.artFire || 0).toFixed(2)),
    artShock: Number((c.artShock || 0).toFixed(2)),
    genF: 0,
    genS: 0,
    maxCavRatio,
    drill,
    reserveMoraleDmgReceived: clamp(Number((-(c.reservesOrganisation || 0)).toFixed(1)), -200, 0),
    fireDamage: Number(fireDmgOut.toFixed(1)),
    fireDamageReceived: Number(fireDmgIn.toFixed(1)),
    shockDamage: Number(shockDmgOut.toFixed(1)),
    shockDamageReceived: Number(shockDmgIn.toFixed(1)),
    moraleDamage: Number((c.moraleDmg || 0).toFixed(1)),
    moraleDamageReceived: Number((c.moraleDmgRecv || 0).toFixed(1)),
    reinforceEnabled: true,
    reinforceFactor: 2,
    autoPips: true
  }, rulesetKey);

  const selUnits = {
    infantry: typeof c.selectedUnits?.infantry === 'string' ? c.selectedUnits.infantry : '',
    cavalry: typeof c.selectedUnits?.cavalry === 'string' ? c.selectedUnits.cavalry : '',
    artillery: typeof c.selectedUnits?.artillery === 'string' ? c.selectedUnits.artillery : ''
  };
  army.selectedUnits = selUnits;
  refreshArmyPips(army, rulesetKey);
  army.id = `player_${c.tag}`;
  army.tag = c.tag;
  army.countryName = String(c.name || c.tag || '');
  army.isPlayer = isPlayerOverride !== null ? Boolean(isPlayerOverride) : Boolean(c.human);
  army.playerNames = Array.isArray(c.playerNames) ? [...c.playerNames] : [];
  army.sourceCavRatio = Number(rawCavRatio.toFixed(1));
  army.isCavPreset = isCavPreset;
  return army;
}

export function sortPresetsPlayersFirstAlpha(presets, lang = 'en') {
  const locale = lang === 'de' ? 'de' : 'en';
  return (Array.isArray(presets) ? presets : []).slice().sort((a, b) => {
    const aPlayer = a?.isPlayer ? 1 : 0;
    const bPlayer = b?.isPlayer ? 1 : 0;
    if (aPlayer !== bPlayer) return bPlayer - aPlayer;
    const nameCmp = String(a?.countryName || a?.name || '').localeCompare(String(b?.countryName || b?.name || ''), locale);
    if (nameCmp !== 0) return nameCmp;
    return String(a?.tag || '').localeCompare(String(b?.tag || ''), locale);
  });
}

export function extractAllNationPresetsFromCountries(countries, rulesetKey = 'pinguin', lang = 'en') {
  const list = Array.isArray(countries) ? countries : [];
  const active = list.filter((c) => c && (c.numCities > 0 || c.isDemo));
  const hasHuman = active.some((c) => c.human);
  const presets = active.map((c) => {
    const isPlayer = hasHuman
      ? Boolean(c.human)
      : Boolean(c.wasPlayer || (Array.isArray(c.playerNames) && c.playerNames.length > 0));
    return buildPlayerQualityPreset(c, rulesetKey, isPlayer);
  });
  return sortPresetsPlayersFirstAlpha(presets, lang);
}

export function extractPlayerPresetsFromCountries(countries, rulesetKey = 'pinguin', lang = 'en') {
  return extractAllNationPresetsFromCountries(countries, rulesetKey, lang).filter((p) => p.isPlayer);
}

export function countryToCombatArmy(c, rulesetKey = 'pinguin') {
  return buildPlayerQualityPreset(c, rulesetKey);
}

export function getArmyDerived(a) {
  const mt = MIL_TECH[clamp(a.tech, 3, 32)] || MIL_TECH[16];
  const maxMorale = mt.morale * Math.max(0.1, 1 + (a.moraleMod / 100));
  const tactics = mt.tac * Math.max(0.1, 1 + ((a.tacticsMod || 0) / 100)) * ((a.disc || 100) / 100);
  const totalReg = (a.inf || 0) + (a.cav || 0) + (a.art || 0);
  const totalMen = totalReg * 1000;
  const techCostScale = 1 + 0.02 * (clamp(a.tech, 3, 32) - 3);
  const monthly = ((a.inf || 0) * 0.20 + (a.cav || 0) * 0.50 + (a.art || 0) * 0.60) * techCostScale;
  return { mt, maxMorale, tactics, totalReg, totalMen, monthly };
}

export function getEffectiveMultipliers(a) {
  const dr = clamp(a.drill ?? 0, 0, 100) / 100;
  return {
    fireOut: Math.max(0.1, 1 + (a.fireDamage || 0) / 100 + 0.10 * dr),
    fireIn: Math.max(0.1, 1 + (a.fireDamageReceived || 0) / 100 - 0.25 * dr),
    shockOut: Math.max(0.1, 1 + (a.shockDamage || 0) / 100 + 0.10 * dr),
    shockIn: Math.max(0.1, 1 + (a.shockDamageReceived || 0) / 100 - 0.25 * dr),
    moraleOut: Math.max(0.1, 1 + (a.moraleDamage || 0) / 100),
    moraleIn: Math.max(0.1, 1 + (a.moraleDamageReceived || 0) / 100)
  };
}

/* =========================================================================
   4. AUTHENTIC EU4 BATTLE ENGINE (RESERVE MORALE & REINFORCEMENT)
   ========================================================================= */

export class BattleEngine {
  constructor(attCfg, defCfg, opts = {}) {
    this.rulesetKey = opts.rulesetKey || 'vanilla';
    this.rules = RULESETS[this.rulesetKey] || RULESETS.vanilla;
    this.terrain = Number(opts.terrain ?? 0);
    this.crossing = Number(opts.crossing ?? 0);
    this.diceMode = opts.diceMode || 'random';
    this.fixedDiceA = clamp(Number(opts.fixedDiceA ?? 4), 0, this.rules.diceSide - 1);
    this.fixedDiceB = clamp(Number(opts.fixedDiceB ?? 4), 0, this.rules.diceSide - 1);
    this.silent = Boolean(opts.silent);

    this.attCfg = cloneArmy(attCfg, this.rulesetKey);
    this.defCfg = cloneArmy(defCfg, this.rulesetKey);
    this.attDer = getArmyDerived(this.attCfg);
    this.defDer = getArmyDerived(this.defCfg);
    this.attMult = getEffectiveMultipliers(this.attCfg);
    this.defMult = getEffectiveMultipliers(this.defCfg);

    this.cw = Math.max(this.attDer.mt.cw, this.defDer.mt.cw);
    this.day = 0;
    this.phase = 'fire';
    this.phaseDay = 0;
    this.diceA = 0;
    this.diceB = 0;
    this.finished = false;
    this.winner = null; // 'attacker' | 'defender' | 'draw'
    this.stackwipe = false;

    this.lastHitAttFront = new Set();
    this.lastHitDefFront = new Set();
    this.logEvents = [];
    this.history = [];

    this.att = this.createSide(this.attCfg, this.attDer);
    this.def = this.createSide(this.defCfg, this.defDer);

    this.deployInitial(this.att);
    this.deployInitial(this.def);
    this.updateInsufficientSupport();
    this.recordHistory();

    if (!this.silent) {
      this.pushLog({
        type: 'init',
        rulesName: this.rules.name,
        cw: this.cw,
        diceSide: this.rules.diceSide,
        daysPerPhase: this.rules.daysPerPhase
      });
      if (this.att.reinforceEnabled || this.def.reinforceEnabled) {
        this.pushLog({
          type: 'reinforce',
          aOn: this.att.reinforceEnabled,
          aFactor: this.att.reinforceFactor,
          aCap: this.att.reserveCap,
          bOn: this.def.reinforceEnabled,
          bFactor: this.def.reinforceFactor,
          bCap: this.def.reserveCap
        });
      }
    }
  }

  pushLog(ev) {
    if (this.silent) return;
    this.logEvents.unshift(ev);
    if (this.logEvents.length > 160) this.logEvents.pop();
  }

  createSide(cfg, der) {
    const makeReg = (type, id) => ({
      id,
      type,
      str: 1000,
      mor: der.maxMorale,
      maxMor: der.maxMorale
    });
    const stageInf = [];
    const stageCav = [];
    const stageArt = [];
    let id = 1;
    for (let i = 0; i < cfg.inf; i++) stageInf.push(makeReg('inf', id++));
    for (let i = 0; i < cfg.cav; i++) stageCav.push(makeReg('cav', id++));
    for (let i = 0; i < cfg.art; i++) stageArt.push(makeReg('art', id++));

    const reinforceEnabled = Boolean(cfg.reinforceEnabled);
    const reinforceFactor = normReinforceFactor(cfg.reinforceFactor ?? 1);
    const reserveCap = reinforceEnabled ? Math.round(reinforceFactor * this.cw) : Infinity;

    return {
      front: new Array(this.cw).fill(null),
      back: new Array(this.cw).fill(null),
      resInf: [],
      resCav: [],
      resArt: [],
      stageInf,
      stageCav,
      stageArt,
      reinforceEnabled,
      reinforceFactor,
      reserveCap,
      stagedArrivedCount: 0,
      routed: [],
      routedInReserve: 0,
      reinforcedCount: 0,
      reinforcedMoraleSum: 0,
      initialMen: der.totalMen,
      losses: 0,
      insuffSupport: false
    };
  }

  getCenterOrder() {
    const order = [];
    const mid = Math.floor(this.cw / 2);
    for (let d = 0; d < this.cw; d++) {
      const r = mid + d;
      const l = mid - 1 - d;
      if (r < this.cw) order.push(r);
      if (l >= 0) order.push(l);
    }
    return order;
  }

  deployInitial(side) {
    const order = this.getCenterOrder();

    for (const idx of order) {
      if (side.stageArt.length > 0) {
        side.back[idx] = side.stageArt.shift();
      }
    }

    const infTake = Math.min(side.stageInf.length, this.cw);
    const remainingSlots = this.cw - infTake;
    const cavTake = Math.min(side.stageCav.length, remainingSlots);
    const totalFront = infTake + cavTake;

    const start = Math.floor((this.cw - totalFront) / 2);
    const leftCav = Math.floor(cavTake / 2);
    const rightCav = cavTake - leftCav;

    let cursor = start;
    for (let i = 0; i < leftCav; i++) side.front[cursor++] = side.stageCav.shift();
    for (let i = 0; i < infTake; i++) side.front[cursor++] = side.stageInf.shift();
    for (let i = 0; i < rightCav; i++) side.front[cursor++] = side.stageCav.shift();

    for (const idx of order) {
      if (!side.front[idx] && side.stageArt.length > 0) {
        side.front[idx] = side.stageArt.shift();
      }
    }

    this.topUpReserve(side, true);
  }

  topUpReserve(side, isInitial = false) {
    const stageTotal = side.stageInf.length + side.stageCav.length + side.stageArt.length;
    if (stageTotal === 0) return 0;

    const currentRes = side.resInf.length + side.resCav.length + side.resArt.length;
    let freeSpace = side.reserveCap - currentRes;
    if (freeSpace <= 0) return 0;

    let backEmpty = 0;
    for (let i = 0; i < this.cw; i++) {
      if (!side.back[i]) backEmpty++;
    }
    let artNeed = Math.max(0, backEmpty - side.resArt.length);

    let added = 0;
    while (freeSpace > 0 && (side.stageInf.length + side.stageCav.length + side.stageArt.length) > 0) {
      if (artNeed > 0 && side.stageArt.length > 0) {
        side.resArt.push(side.stageArt.shift());
        artNeed--;
      } else if (side.stageInf.length > 0) {
        side.resInf.push(side.stageInf.shift());
      } else if (side.stageCav.length > 0) {
        side.resCav.push(side.stageCav.shift());
      } else if (side.stageArt.length > 0) {
        side.resArt.push(side.stageArt.shift());
      }
      freeSpace--;
      added++;
      if (!isInitial) side.stagedArrivedCount++;
    }
    return added;
  }

  hasLineGaps(side) {
    if (side.resInf.length + side.resCav.length + side.resArt.length === 0) return false;
    for (let i = 0; i < this.cw; i++) {
      if (!side.front[i]) return true;
      if (!side.back[i] && side.resArt.length > 0) return true;
    }
    return false;
  }

  reinforceSide(side, maxBackReinforce = 2) {
    const order = this.getCenterOrder();
    const pullBest = (arr) => {
      if (arr.length === 0) return null;
      let bestIdx = 0;
      for (let i = 1; i < arr.length; i++) {
        if (arr[i].mor > arr[bestIdx].mor) bestIdx = i;
      }
      const reg = arr.splice(bestIdx, 1)[0];
      side.reinforcedCount++;
      side.reinforcedMoraleSum += reg.mor;
      return reg;
    };

    // EU4 defines.lua: BACK_LINE_REINFORCE_SPEED = 2 regiments per day
    let backReinforced = 0;
    for (const idx of order) {
      if (backReinforced >= maxBackReinforce) break;
      if (!side.back[idx] && side.resArt.length > 0) {
        side.back[idx] = pullBest(side.resArt);
        backReinforced++;
      }
    }

    for (const idx of order) {
      if (!side.front[idx]) {
        if (side.resInf.length > 0) {
          side.front[idx] = pullBest(side.resInf);
        } else if (side.resCav.length > 0) {
          side.front[idx] = pullBest(side.resCav);
        } else if (side.resArt.length > 0) {
          side.front[idx] = pullBest(side.resArt);
        } else if (side.back[idx]) {
          side.front[idx] = side.back[idx];
          side.back[idx] = null;
        }
      }
    }
    return backReinforced;
  }

  updateInsufficientSupport() {
    const check = (side, cfg) => {
      let infMen = 0;
      let cavMen = 0;
      for (let i = 0; i < this.cw; i++) {
        const u = side.front[i];
        if (!u) continue;
        if (u.type === 'inf') infMen += u.str;
        else if (u.type === 'cav') cavMen += u.str;
      }
      const total = infMen + cavMen;
      side.insuffSupport = total > 0 && (cavMen / total) * 100 > cfg.maxCavRatio;
    };
    check(this.att, this.attCfg);
    check(this.def, this.defCfg);
  }

  rollDice() {
    if (this.diceMode === 'fixed') {
      this.diceA = clamp(this.fixedDiceA, 0, this.rules.diceSide - 1);
      this.diceB = clamp(this.fixedDiceB, 0, this.rules.diceSide - 1);
    } else {
      this.diceA = Math.floor(Math.random() * this.rules.diceSide);
      this.diceB = Math.floor(Math.random() * this.rules.diceSide);
    }
  }

  getFlankRange(unit, mt) {
    const base = unit.type === 'inf' ? 1 : 2;
    const pct = unit.str / 1000;
    const strMult = pct >= 0.75 ? 1.0 : pct >= 0.50 ? 0.5 : pct >= 0.25 ? 0.25 : 0;
    return Math.max(unit.type === 'art' ? 1 : 0, Math.floor(base * (1 + mt.flank) * strMult));
  }

  findTargetSlot(slotIdx, unit, mt, enemyFront) {
    if (enemyFront[slotIdx]) return slotIdx;
    const range = this.getFlankRange(unit, mt);
    for (let d = 1; d <= range; d++) {
      const left = slotIdx - d;
      const right = slotIdx + d;
      const hasL = left >= 0 && enemyFront[left];
      const hasR = right < this.cw && enemyFront[right];
      if (hasL && hasR) return Math.random() < 0.5 ? left : right;
      if (hasL) return left;
      if (hasR) return right;
    }
    return -1;
  }

  computeAttackDamage(unit, isBackline, target, targetBackArt, attCfg, attDer, attMult, defCfg, defDer, defMult, defInsuff, dice, isAttacker) {
    const isFire = this.phase === 'fire';
    const baseTechMult = unit.type === 'inf'
      ? (isFire ? attDer.mt.infF : attDer.mt.infS)
      : unit.type === 'cav'
        ? (isFire ? attDer.mt.cavF : attDer.mt.cavS)
        : (isFire ? attDer.mt.artF : attDer.mt.artS);
    const flatTechBonus = unit.type === 'inf'
      ? (isFire ? (attCfg.infFire || 0) : (attCfg.infShock || 0))
      : unit.type === 'cav'
        ? (isFire ? (attCfg.cavFire || 0) : (attCfg.cavShock || 0))
        : (isFire ? (attCfg.artFire || 0) : (attCfg.artShock || 0));
    const techMult = Math.max(0, baseTechMult + flatTechBonus);

    if (techMult <= 0) return { cas: 0, mor: 0 };

    const attGen = isFire ? attCfg.genF : attCfg.genS;
    const defGen = isFire ? defCfg.genF : defCfg.genS;
    const leaderAdv = Math.max(0, attGen - defGen);
    const terrainPen = isAttacker ? (this.terrain + this.crossing) : 0;

    const attPip = attCfg.pips[unit.type];
    const defPip = defCfg.pips[target.type];
    const backArtDef = targetBackArt ? defCfg.pips.art : null;

    const unitOff = isFire ? attPip.fOff : attPip.sOff;
    const unitDef = (isFire ? defPip.fDef : defPip.sDef) + (backArtDef ? Math.floor((isFire ? backArtDef.fDef : backArtDef.sDef) / 2) : 0);
    const morOff = attPip.mOff;
    const morDef = defPip.mDef + (backArtDef ? Math.floor(backArtDef.mDef / 2) : 0);

    const casRoll = dice + leaderAdv + terrainPen + (unitOff - unitDef);
    const morRoll = dice + leaderAdv + terrainPen + (morOff - morDef);

    const baseCas = Math.max(5, 15 + 5 * casRoll);
    const baseMorCas = Math.max(5, 15 + 5 * morRoll);

    const ca = unit.type === 'inf' ? attCfg.infCA : unit.type === 'cav' ? attCfg.cavCA : attCfg.artCA;
    const caMult = Math.max(0.1, 1 + ca / 100);
    const attDisc = attCfg.disc / 100;
    const defTacticsMod = Math.max(0.1, 1 + (defCfg.tacticsMod || 0) / 100);
    const defTactics = Math.max(0.1, Math.trunc(defDer.mt.tac * defTacticsMod * (defCfg.disc / 100) * (defInsuff ? 0.75 : 1.0) * 1000) / 1000);
    const discTacRatio = Math.trunc((attDisc / defTactics) * 1000) / 1000;
    const strMult = unit.str / 1000;
    const backMult = isBackline ? 0.5 * Math.max(0.1, 1 + (attCfg.backrowArtDmg || 0) / 100) : 1.0;
    const dayMult = 1 + 0.01 * Math.max(0, this.day - 1);

    const phaseOut = isFire ? attMult.fireOut : attMult.shockOut;
    const phaseIn = isFire ? defMult.fireIn : defMult.shockIn;

    const targetArtFrontMult = target.type === 'art' ? 2.0 : 1.0;
    const coreCommon = strMult * techMult * caMult * discTacRatio * backMult * dayMult * targetArtFrontMult;
    const common = coreCommon * phaseOut * phaseIn;

    let cas = 0;
    if (baseCas > 0) {
      const coreCas = Math.floor(baseCas * coreCommon);
      const outCas = Math.floor(coreCas * phaseOut);
      cas = Math.max(1, Math.floor(outCas * phaseIn));
    }
    const mor = baseMorCas * common * (attDer.maxMorale / 540) * attMult.moraleOut * defMult.moraleIn;
    return { cas, mor };
  }

  stepDay() {
    if (this.finished) return;

    if (this.countActive(this.att) === 0 || this.countActive(this.def) === 0) {
      this.finalizeBattle();
      return;
    }

    if (this.day === 0 || this.phaseDay >= this.rules.daysPerPhase) {
      if (this.day > 0) {
        this.phase = this.phase === 'fire' ? 'shock' : 'fire';
      }
      this.phaseDay = 0;
      this.rollDice();
    }

    this.day++;
    this.phaseDay++;
    this.lastHitAttFront.clear();
    this.lastHitDefFront.clear();

    const dmgToDef = new Array(this.cw).fill(null).map(() => ({ cas: 0, mor: 0 }));
    const dmgToAtt = new Array(this.cw).fill(null).map(() => ({ cas: 0, mor: 0 }));

    for (let i = 0; i < this.cw; i++) {
      const fU = this.att.front[i];
      if (fU && fU.str > 0 && fU.mor > 0) {
        const tIdx = this.findTargetSlot(i, fU, this.attDer.mt, this.def.front);
        if (tIdx !== -1) {
          const res = this.computeAttackDamage(
            fU, false, this.def.front[tIdx], this.def.back[tIdx],
            this.attCfg, this.attDer, this.attMult,
            this.defCfg, this.defDer, this.defMult,
            this.def.insuffSupport, this.diceA, true
          );
          dmgToDef[tIdx].cas += res.cas;
          dmgToDef[tIdx].mor += res.mor;
          this.lastHitDefFront.add(tIdx);
        }
      }
      const bU = this.att.back[i];
      if (bU && bU.str > 0 && bU.mor > 0) {
        const tIdx = this.findTargetSlot(i, bU, this.attDer.mt, this.def.front);
        if (tIdx !== -1) {
          const res = this.computeAttackDamage(
            bU, true, this.def.front[tIdx], this.def.back[tIdx],
            this.attCfg, this.attDer, this.attMult,
            this.defCfg, this.defDer, this.defMult,
            this.def.insuffSupport, this.diceA, true
          );
          dmgToDef[tIdx].cas += res.cas;
          dmgToDef[tIdx].mor += res.mor;
          this.lastHitDefFront.add(tIdx);
        }
      }
    }

    for (let i = 0; i < this.cw; i++) {
      const fU = this.def.front[i];
      if (fU && fU.str > 0 && fU.mor > 0) {
        const tIdx = this.findTargetSlot(i, fU, this.defDer.mt, this.att.front);
        if (tIdx !== -1) {
          const res = this.computeAttackDamage(
            fU, false, this.att.front[tIdx], this.att.back[tIdx],
            this.defCfg, this.defDer, this.defMult,
            this.attCfg, this.attDer, this.attMult,
            this.att.insuffSupport, this.diceB, false
          );
          dmgToAtt[tIdx].cas += res.cas;
          dmgToAtt[tIdx].mor += res.mor;
          this.lastHitAttFront.add(tIdx);
        }
      }
      const bU = this.def.back[i];
      if (bU && bU.str > 0 && bU.mor > 0) {
        const tIdx = this.findTargetSlot(i, bU, this.defDer.mt, this.att.front);
        if (tIdx !== -1) {
          const res = this.computeAttackDamage(
            bU, true, this.att.front[tIdx], this.att.back[tIdx],
            this.defCfg, this.defDer, this.defMult,
            this.attCfg, this.attDer, this.attMult,
            this.att.insuffSupport, this.diceB, false
          );
          dmgToAtt[tIdx].cas += res.cas;
          dmgToAtt[tIdx].mor += res.mor;
          this.lastHitAttFront.add(tIdx);
        }
      }
    }

    const applyLineDamage = (side, dmgArr, enemyMaxMor) => {
      let dayLosses = 0;
      const passiveFront = enemyMaxMor * this.rules.dailyMoraleDmg;
      const passiveBack = passiveFront * this.rules.backlineMoraleMod;
      for (let i = 0; i < this.cw; i++) {
        const fU = side.front[i];
        if (fU) {
          const actualCas = Math.min(fU.str, dmgArr[i].cas);
          fU.str -= actualCas;
          side.losses += actualCas;
          dayLosses += actualCas;
          fU.mor = Math.max(0, fU.mor - dmgArr[i].mor - passiveFront);
        }
        const bU = side.back[i];
        if (bU) {
          const backMorHit = dmgArr[i].mor * this.rules.backlineMoraleMod + passiveBack;
          bU.mor = Math.max(0, bU.mor - backMorHit);
        }
      }
      return dayLosses;
    };

    const dayLossAtt = applyLineDamage(this.att, dmgToAtt, this.defDer.maxMorale);
    const dayLossDef = applyLineDamage(this.def, dmgToDef, this.attDer.maxMorale);

    const applyReserveMorale = (side, cfg, enemyMaxMor) => {
      const rmd = clamp(cfg.reserveMoraleDmgReceived ?? 0, -200, 0);
      const resMod = 1 + rmd / 100;
      const dailyLoss = enemyMaxMor * this.rules.reserveDailyMoraleRate * resMod;
      let routedHere = 0;

      const processArr = (arr) => {
        for (let i = arr.length - 1; i >= 0; i--) {
          const r = arr[i];
          r.mor = clamp(r.mor - dailyLoss, 0, r.maxMor * 3);
          if (r.mor <= 0.0001) {
            r.mor = 0;
            side.routed.push(arr.splice(i, 1)[0]);
            side.routedInReserve++;
            routedHere++;
          }
        }
      };

      processArr(side.resInf);
      processArr(side.resCav);
      processArr(side.resArt);
      return routedHere;
    };

    const resRoutAtt = applyReserveMorale(this.att, this.attCfg, this.defDer.maxMorale);
    const resRoutDef = applyReserveMorale(this.def, this.defCfg, this.attDer.maxMorale);

    const clearRouted = (side) => {
      for (let i = 0; i < this.cw; i++) {
        const fU = side.front[i];
        if (fU && (fU.str <= 0.5 || fU.mor <= 0.0001)) {
          if (fU.str <= 0.5) fU.str = 0;
          side.routed.push(fU);
          side.front[i] = null;
        }
        const bU = side.back[i];
        if (bU && (bU.str <= 0.5 || bU.mor <= 0.0001)) {
          if (bU.str <= 0.5) bU.str = 0;
          side.routed.push(bU);
          side.back[i] = null;
        }
      }
    };

    clearRouted(this.att);
    clearRouted(this.def);

    const attBackUsed = this.reinforceSide(this.att, 2);
    let arrivedAtt = this.topUpReserve(this.att, false);
    if (arrivedAtt > 0 && this.hasLineGaps(this.att)) {
      this.reinforceSide(this.att, Math.max(0, 2 - attBackUsed));
      arrivedAtt += this.topUpReserve(this.att, false);
    }

    const defBackUsed = this.reinforceSide(this.def, 2);
    let arrivedDef = this.topUpReserve(this.def, false);
    if (arrivedDef > 0 && this.hasLineGaps(this.def)) {
      this.reinforceSide(this.def, Math.max(0, 2 - defBackUsed));
      arrivedDef += this.topUpReserve(this.def, false);
    }

    this.updateInsufficientSupport();
    this.recordHistory();

    if (!this.silent) {
      this.pushLog({
        type: 'day',
        day: this.day,
        phase: this.phase,
        diceA: this.diceA,
        diceB: this.diceB,
        lossA: dayLossAtt,
        lossB: dayLossDef,
        resRoutA: resRoutAtt,
        resRoutB: resRoutDef,
        arrivedA: arrivedAtt,
        arrivedB: arrivedDef
      });
    }

    const attAlive = this.countActive(this.att);
    const defAlive = this.countActive(this.def);

    if (attAlive === 0 || defAlive === 0 || this.day >= 400) {
      this.finalizeBattle();
    }
  }

  finalizeBattle() {
    this.finished = true;
    const attAlive = this.countActive(this.att);
    const defAlive = this.countActive(this.def);

    if (attAlive > 0 && defAlive === 0) this.winner = 'attacker';
    else if (defAlive > 0 && attAlive === 0) this.winner = 'defender';
    else {
      const attMen = this.getRemainingMen(this.att);
      const defMen = this.getRemainingMen(this.def);
      this.winner = attMen > defMen ? 'attacker' : defMen > attMen ? 'defender' : 'draw';
    }

    if (this.winner === 'attacker' || this.winner === 'defender') {
      const winSide = this.winner === 'attacker' ? this.att : this.def;
      const loseSide = this.winner === 'attacker' ? this.def : this.att;
      const winMen = this.getRemainingMen(winSide);
      const loseMen = this.getRemainingMen(loseSide);
      if (this.day <= 12 && loseMen > 0 && winMen >= 2 * loseMen) {
        this.stackwipe = true;
        loseSide.losses = loseSide.initialMen;
        for (const r of loseSide.routed) r.str = 0;
        for (let i = 0; i < this.cw; i++) {
          loseSide.front[i] = null;
          loseSide.back[i] = null;
        }
        loseSide.resInf.length = 0;
        loseSide.resCav.length = 0;
        loseSide.resArt.length = 0;
        loseSide.stageInf.length = 0;
        loseSide.stageCav.length = 0;
        loseSide.stageArt.length = 0;
      }
    }

    if (!this.silent) {
      this.pushLog({
        type: 'end',
        day: this.day,
        stackwipe: this.stackwipe,
        winner: this.winner,
        winnerName: this.winner === 'attacker'
          ? this.attCfg.name
          : this.winner === 'defender'
            ? this.defCfg.name
            : null
      });
    }
  }

  runToEnd() {
    while (!this.finished) this.stepDay();
    return this.getSummary();
  }

  countActive(side) {
    let n = 0;
    for (let i = 0; i < this.cw; i++) {
      if (side.front[i]) n++;
      if (side.back[i]) n++;
    }
    return n
      + side.resInf.length + side.resCav.length + side.resArt.length
      + side.stageInf.length + side.stageCav.length + side.stageArt.length;
  }

  getRemainingMen(side) {
    let m = 0;
    for (let i = 0; i < this.cw; i++) {
      if (side.front[i]) m += side.front[i].str;
      if (side.back[i]) m += side.back[i].str;
    }
    for (const r of side.resInf) m += r.str;
    for (const r of side.resCav) m += r.str;
    for (const r of side.resArt) m += r.str;
    for (const r of side.stageInf) m += r.str;
    for (const r of side.stageCav) m += r.str;
    for (const r of side.stageArt) m += r.str;
    for (const r of side.routed) m += r.str;
    return m;
  }

  getAvgLineMorale(side) {
    let sum = 0;
    let cnt = 0;
    for (let i = 0; i < this.cw; i++) {
      if (side.front[i]) { sum += side.front[i].mor; cnt++; }
      if (side.back[i]) { sum += side.back[i].mor; cnt++; }
    }
    return cnt > 0 ? sum / cnt : 0;
  }

  getResStats(side, cfg, ownMaxMor, enemyMaxMor) {
    const all = [...side.resInf, ...side.resCav, ...side.resArt];
    const cnt = all.length;
    let sum = 0;
    let min = Infinity;
    let max = 0;
    let weak = 0;
    for (const r of all) {
      sum += r.mor;
      if (r.mor < min) min = r.mor;
      if (r.mor > max) max = r.mor;
      if (r.mor < ownMaxMor * 0.5) weak++;
    }
    const resModVal = clamp(cfg.reserveMoraleDmgReceived ?? 0, -200, 0);
    const resMod = 1 + resModVal / 100;
    const dailyLoss = enemyMaxMor * this.rules.reserveDailyMoraleRate * resMod;
    const stageInf = side.stageInf.length;
    const stageCav = side.stageCav.length;
    const stageArt = side.stageArt.length;
    const stageCount = stageInf + stageCav + stageArt;
    return {
      count: cnt,
      inf: side.resInf.length,
      cav: side.resCav.length,
      art: side.resArt.length,
      avg: cnt ? sum / cnt : 0,
      min: cnt ? min : 0,
      max,
      ready: cnt - weak,
      weak,
      routed: side.routedInReserve,
      reinforced: side.reinforcedCount,
      reinforcedAvgMor: side.reinforcedCount ? side.reinforcedMoraleSum / side.reinforcedCount : 0,
      dailyLoss,
      resModVal,
      reinforceEnabled: side.reinforceEnabled,
      reinforceFactor: side.reinforceFactor,
      reserveCap: side.reserveCap,
      stageCount,
      stageInf,
      stageCav,
      stageArt,
      stagedArrived: side.stagedArrivedCount
    };
  }

  recordHistory() {
    if (this.silent) return;
    const resA = this.getResStats(this.att, this.attCfg, this.attDer.maxMorale, this.defDer.maxMorale);
    const resB = this.getResStats(this.def, this.defCfg, this.defDer.maxMorale, this.attDer.maxMorale);
    this.history.push({
      day: this.day,
      attFront: this.getAvgLineMorale(this.att),
      attRes: resA.count > 0 ? resA.avg : null,
      defFront: this.getAvgLineMorale(this.def),
      defRes: resB.count > 0 ? resB.avg : null
    });
  }

  getSummary() {
    return {
      winner: this.winner,
      stackwipe: this.stackwipe,
      days: this.day,
      attLosses: this.att.losses,
      defLosses: this.def.losses,
      attResRouted: this.att.routedInReserve,
      defResRouted: this.def.routedInReserve,
      attStagedArrived: this.att.stagedArrivedCount,
      defStagedArrived: this.def.stagedArrivedCount
    };
  }
}

export function simulateBatch(attCfg, defCfg, runs, optsBase = {}) {
  let attWins = 0;
  let defWins = 0;
  let draws = 0;
  let attWipes = 0;
  let defWipes = 0;
  let sumDays = 0;
  let sumAttLoss = 0;
  let sumDefLoss = 0;
  let sumAttResRout = 0;
  let sumDefResRout = 0;
  const lossDiffs = [];

  for (let i = 0; i < runs; i++) {
    const eng = new BattleEngine(attCfg, defCfg, { ...optsBase, silent: true, diceMode: 'random' });
    const s = eng.runToEnd();
    if (s.winner === 'attacker') {
      attWins++;
      if (s.stackwipe) attWipes++;
    } else if (s.winner === 'defender') {
      defWins++;
      if (s.stackwipe) defWipes++;
    } else {
      draws++;
    }
    sumDays += s.days;
    sumAttLoss += s.attLosses;
    sumDefLoss += s.defLosses;
    sumAttResRout += s.attResRouted;
    sumDefResRout += s.defResRouted;
    lossDiffs.push(s.defLosses - s.attLosses);
  }

  const avgAttLoss = sumAttLoss / runs;
  const avgDefLoss = sumDefLoss / runs;
  return {
    runs,
    attWinRate: (attWins / runs) * 100,
    defWinRate: (defWins / runs) * 100,
    drawRate: (draws / runs) * 100,
    attWipeRate: (attWipes / runs) * 100,
    defWipeRate: (defWipes / runs) * 100,
    avgDays: sumDays / runs,
    avgAttLoss,
    avgDefLoss,
    attKD: avgAttLoss > 0 ? avgDefLoss / avgAttLoss : (avgDefLoss > 0 ? 99 : 1),
    avgAttResRout: sumAttResRout / runs,
    avgDefResRout: sumDefResRout / runs,
    lossDiffs
  };
}

/* =========================================================================
   5. UI STATE, LOG FORMATTING & CONTROLLER
   ========================================================================= */

const MAX_TOURNEY_ARMIES = 32;
const MAX_FINDER_ARMIES = 64;

const combatState = {
  lang: 'en',
  ruleset: 'pinguin',
  tab: 'battle',
  attacker: null,
  defender: null,
  pipOpen: { attacker: false, defender: false },
  battle: null,
  playTimer: null,
  tourneyArmies: [],
  tourneyData: null,
  tourneyHmMetric: 'kd',
  finderArmies: [],
  finderTargetIdx: 0,
  finderData: null,
  finderHmMetric: 'kd',
  chartMetric: 'winRate',
  editingIdx: -1,
  editingTarget: 'tourney',
  editingAutoPips: true,
  countries: [],
  currentSaveKey: null,
  importedPresets: [],
  hasImportedPlayerPresets: false,
  importMode: 'none', // 'none' | 'players' | 'all' | 'custom'
  importedTags: [],
  importMenuOpen: false,
  importMenuFilter: '',
  importMenuCloseTimer: null,
  lastMcResult: null,
  lastCompareResult: null,
  toastTimer: null,
  initialized: false
};

function isDe() {
  return combatState.lang === 'de';
}

function showCombatToast(msg) {
  const el = document.getElementById('combat-toast');
  if (!el) return;
  el.textContent = msg;
  if (combatState.toastTimer) clearTimeout(combatState.toastTimer);
  combatState.toastTimer = setTimeout(() => {
    if (el) el.textContent = '';
  }, 3600);
}

function formatLogEvent(ev) {
  const de = isDe();
  if (ev.type === 'init') {
    return de
      ? `Schlacht bereit [${ev.rulesName} | CW ${ev.cw} | W${ev.diceSide} | ${ev.daysPerPhase}T/Phase]`
      : `Battle ready [${ev.rulesName} | CW ${ev.cw} | d${ev.diceSide} | ${ev.daysPerPhase}d/phase]`;
  }
  if (ev.type === 'reinforce') {
    const aTxt = ev.aOn ? `${ev.aFactor}×CW (${ev.aCap} reg.)` : (de ? 'Aus' : 'Off');
    const bTxt = ev.bOn ? `${ev.bFactor}×CW (${ev.bCap} reg.)` : (de ? 'Aus' : 'Off');
    return de
      ? `Reinforcement-Limit → A: ${aTxt} · B: ${bTxt}`
      : `Reinforcement cap → A: ${aTxt} · B: ${bTxt}`;
  }
  if (ev.type === 'day') {
    const ph = ev.phase === 'fire' ? 'FIRE' : 'SHOCK';
    let line = de
      ? `Tag ${String(ev.day).padStart(2, '0')} [${ph} | W ${ev.diceA}:${ev.diceB}] Verluste A: -${fmtNum(ev.lossA)} · B: -${fmtNum(ev.lossB)}`
      : `Day ${String(ev.day).padStart(2, '0')} [${ph} | d ${ev.diceA}:${ev.diceB}] Losses A: -${fmtNum(ev.lossA)} · B: -${fmtNum(ev.lossB)}`;
    if (ev.resRoutA > 0 || ev.resRoutB > 0) {
      line += de
        ? ` | Res.-Flucht A:${ev.resRoutA} B:${ev.resRoutB}`
        : ` | Res. rout A:${ev.resRoutA} B:${ev.resRoutB}`;
    }
    if (ev.arrivedA > 0 || ev.arrivedB > 0) {
      line += de
        ? ` | Nachschub A:+${ev.arrivedA} B:+${ev.arrivedB}`
        : ` | Supply A:+${ev.arrivedA} B:+${ev.arrivedB}`;
    }
    return line;
  }
  if (ev.type === 'end') {
    const wName = ev.winnerName || (de ? 'Unentschieden' : 'Draw');
    const wipeTxt = ev.stackwipe ? 'STACKWIPE! ' : '';
    return de
      ? `Schlachtende an Tag ${ev.day}: ${wipeTxt}Sieger: ${wName}`
      : `Battle ended on day ${ev.day}: ${wipeTxt}Winner: ${wName}`;
  }
  return '';
}

function getAvailablePlayerCount() {
  const list = Array.isArray(combatState.countries) ? combatState.countries : [];
  let players = list.filter((c) => c && c.human && (c.numCities > 0 || c.isDemo));
  if (players.length === 0) {
    players = list.filter((c) => c && (c.wasPlayer || (Array.isArray(c.playerNames) && c.playerNames.length > 0)) && c.numCities > 0);
  }
  return players.length;
}

function updateImportButtonLabel() {
  const btn = document.getElementById('btnImportPlayerPresets');
  if (!btn) return;
  const de = isDe();
  const base = de ? COMBAT_I18N.de.combatImportPlayersBtn : COMBAT_I18N.en.combatImportPlayersBtn;
  const count = combatState.currentSaveKey ? getAvailablePlayerCount() : 0;
  btn.textContent = count > 0 ? `${base} (${count})` : base;
}

function rebuildImportedPresetsFromCurrentState() {
  if (combatState.importMode === 'none' || !combatState.currentSaveKey || combatState.countries.length === 0) {
    combatState.importedPresets = [];
    combatState.hasImportedPlayerPresets = false;
    return;
  }
  const all = extractAllNationPresetsFromCountries(combatState.countries, combatState.ruleset, combatState.lang);
  if (combatState.importMode === 'players') {
    combatState.importedPresets = all.filter((p) => p.isPlayer);
    combatState.importedTags = combatState.importedPresets.map((p) => p.tag);
  } else if (combatState.importMode === 'all') {
    combatState.importedPresets = all;
    combatState.importedTags = all.map((p) => p.tag);
  } else if (combatState.importMode === 'custom') {
    const tagSet = new Set(combatState.importedTags);
    combatState.importedPresets = all.filter((p) => tagSet.has(p.tag));
  }
  combatState.hasImportedPlayerPresets = combatState.importedPresets.length > 0;
}

function cancelCloseImportMenu() {
  if (combatState.importMenuCloseTimer) {
    clearTimeout(combatState.importMenuCloseTimer);
    combatState.importMenuCloseTimer = null;
  }
}

function openImportMenu() {
  cancelCloseImportMenu();
  const menu = document.getElementById('importPresetsMenu');
  const arrow = document.getElementById('btnImportPresetsArrow');
  if (!menu || !arrow) return;
  combatState.importMenuOpen = true;
  menu.hidden = false;
  arrow.classList.add('is-open');
  arrow.setAttribute('aria-expanded', 'true');
  renderImportDropdownMenu();
}

function closeImportMenu() {
  cancelCloseImportMenu();
  const menu = document.getElementById('importPresetsMenu');
  const arrow = document.getElementById('btnImportPresetsArrow');
  if (menu) menu.hidden = true;
  if (arrow) {
    arrow.classList.remove('is-open');
    arrow.setAttribute('aria-expanded', 'false');
  }
  combatState.importMenuOpen = false;
}

function scheduleCloseImportMenu() {
  cancelCloseImportMenu();
  combatState.importMenuCloseTimer = setTimeout(() => {
    closeImportMenu();
  }, 160);
}

function renderImportDropdownNationList() {
  const listEl = document.getElementById('importDropdownNationList');
  if (!listEl) return;
  const de = isDe();

  if (!combatState.currentSaveKey || combatState.countries.length === 0) {
    listEl.innerHTML = `<div class="import-dropdown-empty">${escHtml(
      de
        ? 'Zuerst ein Savegame oder die Demo in „EU4 Nation Overview“ laden.'
        : 'Load a savegame or Demo in "EU4 Nation Overview" first.'
    )}</div>`;
    return;
  }

  const allPresets = extractAllNationPresetsFromCountries(combatState.countries, combatState.ruleset, combatState.lang);
  const q = combatState.importMenuFilter.trim().toLowerCase();
  const filtered = q
    ? allPresets.filter((p) => {
      const hay = `${p.countryName} ${p.tag} ${(p.playerNames || []).join(' ')}`.toLowerCase();
      return hay.includes(q);
    })
    : allPresets;

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="import-dropdown-empty">${escHtml(
      de ? 'Keine passenden Nationen gefunden.' : 'No matching nations found.'
    )}</div>`;
    return;
  }

  const importedSet = new Set(combatState.importedPresets.map((p) => p.tag));
  const cavLbl = de ? 'Kav' : 'Cav';
  const renderItems = (items) => items.map((p) => {
    const isImp = importedSet.has(p.tag);
    const comp = p.isCavPreset ? `200 ${cavLbl}` : '200 Inf';
    const playerPart = p.playerNames?.length > 0 ? ` <span class="player-tag">${escHtml(p.playerNames.join(', '))}</span>` : '';
    return `
      <button type="button" class="import-dropdown-item${isImp ? ' is-imported' : ''}" role="menuitem" data-import-tag="${escHtml(p.tag)}">
        <span class="import-dropdown-item-main">
          <span class="tag-badge">${escHtml(p.tag)}</span>
          <span>${escHtml(p.countryName)}</span>${playerPart}
        </span>
        <span class="import-dropdown-item-meta mono">${comp}${isImp ? ' ✓' : ''}</span>
      </button>
    `;
  }).join('');

  const players = filtered.filter((p) => p.isPlayer);
  const ais = filtered.filter((p) => !p.isPlayer);
  let html = '';
  if (players.length > 0) {
    html += `<div class="import-dropdown-group-hdr">${escHtml(de ? `Spielernationen (${players.length})` : `Player Nations (${players.length})`)}</div>`;
    html += renderItems(players);
  }
  if (ais.length > 0) {
    html += `<div class="import-dropdown-group-hdr">${escHtml(de ? `KI-Nationen (${ais.length})` : `AI Nations (${ais.length})`)}</div>`;
    html += renderItems(ais);
  }
  listEl.innerHTML = html;
}

function renderImportDropdownMenu() {
  const countEl = document.getElementById('importAllNationsCount');
  const searchEl = document.getElementById('importDropdownSearch');
  const hasSave = Boolean(combatState.currentSaveKey && combatState.countries.length > 0);
  const totalCount = hasSave
    ? extractAllNationPresetsFromCountries(combatState.countries, combatState.ruleset, combatState.lang).length
    : 0;
  if (countEl) countEl.textContent = String(totalCount);
  if (searchEl) searchEl.hidden = !hasSave;
  renderImportDropdownNationList();
}

function buildPresetOptionsHtml(includePlaceholder = true) {
  const de = isDe();
  const placeholder = includePlaceholder
    ? `<option value="">${de ? 'Preset laden…' : 'Load preset…'}</option>`
    : '';
  const cavLbl = de ? 'Kav' : 'Cav';
  const sortedImported = sortPresetsPlayersFirstAlpha(combatState.importedPresets, combatState.lang);
  const playerPresets = sortedImported.filter((p) => p.isPlayer);
  const aiPresets = sortedImported.filter((p) => !p.isPlayer);

  const renderGroupOpts = (items) => items.map((p) => {
    const pTag = p.playerNames?.length > 0 ? ` [${p.playerNames.join(', ')}]` : '';
    const comp = p.isCavPreset ? `200 ${cavLbl}` : '200 Inf';
    return `<option value="imported:${escHtml(p.id)}">${escHtml(p.name)}${escHtml(pTag)} · ${comp} / 40 Art (T${p.tech})</option>`;
  }).join('');

  let importedGroups = '';
  if (playerPresets.length > 0) {
    const label = de
      ? `Importierte Spieler-Presets (${playerPresets.length})`
      : `Imported Player Presets (${playerPresets.length})`;
    importedGroups += `<optgroup label="${escHtml(label)}">${renderGroupOpts(playerPresets)}</optgroup>`;
  }
  if (aiPresets.length > 0) {
    const label = de
      ? `Importierte KI-Presets (${aiPresets.length})`
      : `Imported AI Presets (${aiPresets.length})`;
    importedGroups += `<optgroup label="${escHtml(label)}">${renderGroupOpts(aiPresets)}</optgroup>`;
  }

  const presetGroupLabel = de ? 'Standard-Presets' : 'Built-in Presets';
  const presetOpts = PRESETS
    .map((p) => `<option value="preset:${p.id}">${escHtml(getPresetLabel(p))} (T${p.tech})</option>`)
    .join('');

  return `${placeholder}${importedGroups}<optgroup label="${escHtml(presetGroupLabel)}">${presetOpts}</optgroup>`;
}

function resolveSelectionToArmy(value) {
  if (!value) return null;
  if (value.startsWith('imported:')) {
    const id = value.slice('imported:'.length);
    const p = combatState.importedPresets.find((x) => x.id === id);
    if (!p) return null;
    return cloneArmy(p, combatState.ruleset);
  }
  if (value.startsWith('preset:')) {
    const id = value.slice('preset:'.length);
    const p = PRESETS.find((x) => x.id === id);
    if (!p) return null;
    const army = cloneArmy(p, combatState.ruleset);
    army.name = getPresetLabel(p);
    return army;
  }
  return null;
}

function importPlayerPresetsFromSave(silent = false) {
  const de = isDe();
  if (!combatState.currentSaveKey || combatState.countries.length === 0) {
    if (!silent) {
      showCombatToast(
        de
          ? 'Bitte zuerst ein Savegame oder die Demo in „EU4 Nation Overview“ laden.'
          : 'Please load a savegame or Demo in "EU4 Nation Overview" first.'
      );
    }
    return false;
  }

  const presets = extractPlayerPresetsFromCountries(combatState.countries, combatState.ruleset, combatState.lang);
  if (presets.length === 0) {
    if (!silent) {
      showCombatToast(
        de
          ? 'Keine Spielernationen im aktuellen Savegame gefunden.'
          : 'No player nations found in the current savegame.'
      );
    }
    return false;
  }

  combatState.importMode = 'players';
  combatState.importedPresets = presets;
  combatState.importedTags = presets.map((p) => p.tag);
  combatState.hasImportedPlayerPresets = true;

  if (combatState.finderArmies.length <= 2 && combatState.finderArmies.every((a) => !a.tag)) {
    combatState.finderArmies = presets.slice(0, MAX_FINDER_ARMIES).map((p) => cloneArmy(p, combatState.ruleset));
    combatState.finderTargetIdx = 0;
  }

  syncTourneyPresetSelect();
  syncFinderPresetSelect();
  renderArmyConfig('attacker');
  renderArmyConfig('defender');
  renderFinderView();
  renderRulesetStatus();
  updateImportButtonLabel();
  renderImportDropdownMenu();

  if (!silent) {
    const cavCount = presets.filter((p) => p.isCavPreset).length;
    const infCount = presets.length - cavCount;
    showCombatToast(
      de
        ? `${presets.length} Spielernationen als Preset importiert (${infCount}× 200 Inf/40 Art, ${cavCount}× 200 Kav/40 Art).`
        : `${presets.length} player nations imported as presets (${infCount}× 200 Inf/40 Art, ${cavCount}× 200 Cav/40 Art).`
    );
  }
  return true;
}

function importAllNationsPresetsFromSave(silent = false) {
  const de = isDe();
  if (!combatState.currentSaveKey || combatState.countries.length === 0) {
    if (!silent) {
      showCombatToast(
        de
          ? 'Bitte zuerst ein Savegame oder die Demo in „EU4 Nation Overview“ laden.'
          : 'Please load a savegame or Demo in "EU4 Nation Overview" first.'
      );
    }
    return false;
  }

  const presets = extractAllNationPresetsFromCountries(combatState.countries, combatState.ruleset, combatState.lang);
  if (presets.length === 0) {
    if (!silent) {
      showCombatToast(
        de
          ? 'Keine Nationen im aktuellen Savegame gefunden.'
          : 'No nations found in the current savegame.'
      );
    }
    return false;
  }

  combatState.importMode = 'all';
  combatState.importedPresets = presets;
  combatState.importedTags = presets.map((p) => p.tag);
  combatState.hasImportedPlayerPresets = true;

  if (combatState.finderArmies.length <= 2 && combatState.finderArmies.every((a) => !a.tag)) {
    combatState.finderArmies = presets.slice(0, MAX_FINDER_ARMIES).map((p) => cloneArmy(p, combatState.ruleset));
    combatState.finderTargetIdx = 0;
  }

  syncTourneyPresetSelect();
  syncFinderPresetSelect();
  renderArmyConfig('attacker');
  renderArmyConfig('defender');
  renderFinderView();
  renderRulesetStatus();
  updateImportButtonLabel();
  renderImportDropdownMenu();

  if (!silent) {
    const playerCount = presets.filter((p) => p.isPlayer).length;
    const aiCount = presets.length - playerCount;
    const cavCount = presets.filter((p) => p.isCavPreset).length;
    const infCount = presets.length - cavCount;
    showCombatToast(
      de
        ? `${presets.length} Nationen als Preset importiert (${playerCount} Spieler, ${aiCount} KI · ${infCount}× 200 Inf, ${cavCount}× 200 Kav).`
        : `${presets.length} nations imported as presets (${playerCount} players, ${aiCount} AI · ${infCount}× 200 Inf, ${cavCount}× 200 Cav).`
    );
  }
  return true;
}

function importSingleNationPresetByTag(tag) {
  const de = isDe();
  if (!tag || !combatState.currentSaveKey || combatState.countries.length === 0) return;
  const all = extractAllNationPresetsFromCountries(combatState.countries, combatState.ruleset, combatState.lang);
  const target = all.find((p) => p.tag === tag);
  if (!target) return;

  const existingIdx = combatState.importedPresets.findIndex((p) => p.tag === tag);
  if (existingIdx >= 0) {
    combatState.importedPresets[existingIdx] = target;
  } else {
    combatState.importedPresets.push(target);
  }
  combatState.importedPresets = sortPresetsPlayersFirstAlpha(combatState.importedPresets, combatState.lang);
  combatState.importedTags = combatState.importedPresets.map((p) => p.tag);
  combatState.importMode = 'custom';
  combatState.hasImportedPlayerPresets = true;

  syncTourneyPresetSelect();
  renderArmyConfig('attacker');
  renderArmyConfig('defender');
  renderRulesetStatus();
  updateImportButtonLabel();
  renderImportDropdownMenu();

  const comp = target.isCavPreset ? (de ? '200 Kav/40 Art' : '200 Cav/40 Art') : '200 Inf/40 Art';
  showCombatToast(
    de
      ? `Preset „${target.name}“ (${comp}) importiert.`
      : `Imported preset "${target.name}" (${comp}).`
  );
}

function loadImportedPresetsToTourney() {
  const de = isDe();
  if (!combatState.hasImportedPlayerPresets || combatState.importedPresets.length === 0) {
    const ok = importPlayerPresetsFromSave(true);
    if (!ok) {
      showCombatToast(
        de
          ? 'Bitte zuerst ein Savegame oder die Demo in „EU4 Nation Overview“ laden.'
          : 'Please load a savegame or Demo in "EU4 Nation Overview" first.'
      );
      return;
    }
  }
  const toLoad = combatState.importedPresets.slice(0, MAX_TOURNEY_ARMIES);
  if (toLoad.length < 2) {
    showCombatToast(
      de
        ? 'Mindestens 2 importierte Spielernationen für ein Turnier erforderlich.'
        : 'At least 2 imported player nations are required for a tournament.'
    );
    return;
  }
  combatState.tourneyArmies = toLoad.map((p) => cloneArmy(p, combatState.ruleset));
  renderTourneyArmies();
  showCombatToast(
    de
      ? `${combatState.tourneyArmies.length} Spieler-Presets ins Turnier geladen.`
      : `Loaded ${combatState.tourneyArmies.length} player presets into tournament.`
  );
}

function syncTourneyPresetSelect() {
  const sel = document.getElementById('t-add-preset');
  if (!sel) return;
  const prev = sel.value;
  sel.innerHTML = buildPresetOptionsHtml(false);
  if (prev && Array.from(sel.options).some((o) => o.value === prev)) {
    sel.value = prev;
  }
}

function updateTopCombatBadges() {
  const r = RULESETS[combatState.ruleset];
  const rBadge = document.getElementById('combatTopRulesetBadge');
  const sBadge = document.getElementById('combatTopSummaryBadge');
  if (rBadge) {
    rBadge.textContent = r.name;
    rBadge.classList.toggle('meta-pill-pinguin', r.key === 'pinguin');
    rBadge.classList.toggle('meta-pill-mod', r.key !== 'pinguin');
  }
  if (sBadge) {
    const de = isDe();
    sBadge.textContent = de
      ? `W${r.diceSide} • ${r.daysPerPhase}T/Phase • Backline ${Math.round(r.backlineMoraleMod * 100)}%`
      : `d${r.diceSide} • ${r.daysPerPhase}d/phase • Backline ${Math.round(r.backlineMoraleMod * 100)}%`;
  }
}

function renderRulesetStatus() {
  const r = RULESETS[combatState.ruleset];
  const de = isDe();
  const el = document.getElementById('ruleset-status-pills');
  if (!el) return;
  const modCls = r.key === 'pinguin' ? 'is-pinguin' : '';
  let importedPill = '';
  if (combatState.importedPresets.length > 0) {
    const pCount = combatState.importedPresets.filter((p) => p.isPlayer).length;
    const aCount = combatState.importedPresets.length - pCount;
    if (aCount > 0) {
      importedPill = `<span class="c-status-pill is-imported">${de ? 'Importierte Presets' : 'Imported Presets'}: <strong class="mono">${combatState.importedPresets.length}</strong> (${pCount} ${de ? 'Spieler' : 'Players'}, ${aCount} ${de ? 'KI' : 'AI'})</span>`;
    } else {
      importedPill = `<span class="c-status-pill is-imported">${de ? 'Spieler-Presets' : 'Player Presets'}: <strong class="mono">${combatState.importedPresets.length}</strong></span>`;
    }
  }
  el.innerHTML = `
    <span class="c-status-pill ${modCls}">${de ? 'Würfel' : 'Dice'}: <strong class="mono">0–${r.diceSide - 1} (${de ? 'W' : 'd'}${r.diceSide})</strong></span>
    <span class="c-status-pill ${modCls}">${de ? 'Phase' : 'Phase'}: <strong class="mono">${r.daysPerPhase} ${de ? 'Tage' : 'days'}</strong></span>
    <span class="c-status-pill ${modCls}">${de ? 'Backline-Moral' : 'Backline Morale'}: <strong class="mono">${Math.round(r.backlineMoraleMod * 100)}%</strong></span>
    <span class="c-status-pill ${modCls}">${de ? 'Tägl. Moral' : 'Daily Morale'}: <strong class="mono">${(r.dailyMoraleDmg * 100).toFixed(0)}% Front / ${(r.reserveDailyMoraleRate * 100).toFixed(0)}% Res.</strong></span>
    <span class="c-status-pill ${modCls}">High American: <strong class="mono">${r.haMod ? (de ? 'Mod-Pips' : 'Mod Pips') : (de ? 'Vanilla-Pips' : 'Vanilla Pips')}</strong></span>
    ${importedPill}
  `;
  updateTopCombatBadges();
}

function setRuleset(key) {
  if (!RULESETS[key]) return;
  combatState.ruleset = key;
  const combatRoot = document.getElementById('tool-view-combat');
  if (combatRoot) combatRoot.setAttribute('data-ruleset', key);
  document.querySelectorAll('#tool-view-combat .combat-rule-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-ruleset') === key);
  });

  const r = RULESETS[key];
  const maxDie = r.diceSide - 1;
  ['fixed-dice-a', 'fixed-dice-b'].forEach((id) => {
    const inp = document.getElementById(id);
    if (!inp) return;
    inp.max = String(maxDie);
    if (Number(inp.value) > maxDie) inp.value = String(Math.floor(maxDie / 2));
  });

  refreshArmyPips(combatState.attacker, key);
  refreshArmyPips(combatState.defender, key);
  combatState.tourneyArmies.forEach((a) => refreshArmyPips(a, key));
  combatState.finderArmies.forEach((a) => refreshArmyPips(a, key));
  combatState.importedPresets.forEach((p) => refreshArmyPips(p, key));

  renderRulesetStatus();
  renderArmyConfig('attacker');
  renderArmyConfig('defender');
  renderTourneyArmies();
  renderFinderView();
  resetBattle();
  showCombatToast(isDe() ? `Regelwerk umgestellt auf ${r.name}.` : `Ruleset switched to ${r.name}.`);
}

function switchCombatTab(tab) {
  combatState.tab = tab;
  const battleView = document.getElementById('combat-view-battle');
  const tourneyView = document.getElementById('combat-view-tourney');
  const finderView = document.getElementById('combat-view-finder');
  if (battleView) battleView.hidden = tab !== 'battle';
  if (tourneyView) tourneyView.hidden = tab !== 'tourney';
  if (finderView) finderView.hidden = tab !== 'finder';
  document.querySelectorAll('#tool-view-combat .combat-subtab-btn').forEach((btn) => {
    const active = btn.getAttribute('data-combat-tab') === tab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  if (tab !== 'battle') stopCombatPlay();
  if (tab === 'finder') renderFinderView();
}

function toggleDiceMode() {
  const modeEl = document.getElementById('global-dice-mode');
  const wrapEl = document.getElementById('fixed-dice-wrap');
  if (!modeEl || !wrapEl) return;
  wrapEl.hidden = modeEl.value !== 'fixed';
  resetBattle();
}

function buildUnitTypeOptions(unitType, selectedId = '', de = false) {
  const autoLbl = de ? 'Auto (Tech-Gruppe)' : 'Auto (Tech Group)';
  const lang = de ? 'de' : 'en';
  const entries = Object.entries(unitDatabase || {})
    .filter(([, u]) => u && u.type === unitType)
    .map(([id, u]) => ({
      id,
      tech: typeof u.tech === 'number' ? u.tech : null,
      name: u[lang] || u.en || formatSavedUnitName(id)
    }))
    .sort((a, b) => a.name.localeCompare(b.name, lang));
  let html = `<option value="" ${!selectedId ? 'selected' : ''}>${escHtml(autoLbl)}</option>`;
  for (const item of entries) {
    const techPrefix = item.tech !== null
      ? `(${String(item.tech).padStart(2, '\u00A0')})\u00A0`
      : '(--)\u00A0';
    html += `<option value="${escHtml(item.id)}" ${item.id === selectedId ? 'selected' : ''}>${escHtml(techPrefix + item.name)}</option>`;
  }
  return html;
}

function renderPipEditorHtml(sideKey, a) {
  const de = isDe();
  const rows = [
    { k: 'inf', lbl: de ? 'Infanterie' : 'Infantry' },
    { k: 'cav', lbl: de ? 'Kavallerie' : 'Cavalry' },
    { k: 'art', lbl: de ? 'Artillerie' : 'Artillery' }
  ];
  return `
    <div class="combat-subpanel" style="margin-top: 8px;">
      <div class="c-flex-between" style="margin-bottom: 6px;">
        <label class="c-flex-row text-xs" style="cursor:pointer;">
          <input type="checkbox" data-action="field" data-side="${sideKey}" data-field="autoPips" ${a.autoPips ? 'checked' : ''} />
          ${de ? 'Auto-Pips nach Tech, Tech-Gruppe & Regelwerk' : 'Auto-pips by Tech, Tech Group & Ruleset'}
        </label>
        <span class="text-xs text-muted mono">${escHtml(a.unitName || '')}</span>
      </div>
      <div class="combat-grid-3" style="margin-bottom: 8px; gap: 6px;">
        <div>
          <label class="combat-field-label">${de ? 'Infanterie-Einheit' : 'Infantry Unit'}</label>
          <select class="combat-input mono" data-action="unit-select" data-side="${sideKey}" data-field="infantry">${buildUnitTypeOptions('infantry', a.selectedUnits?.infantry || '', de)}</select>
        </div>
        <div>
          <label class="combat-field-label">${de ? 'Kavallerie-Einheit' : 'Cavalry Unit'}</label>
          <select class="combat-input mono" data-action="unit-select" data-side="${sideKey}" data-field="cavalry">${buildUnitTypeOptions('cavalry', a.selectedUnits?.cavalry || '', de)}</select>
        </div>
        <div>
          <label class="combat-field-label">${de ? 'Artillerie-Einheit' : 'Artillery Unit'}</label>
          <select class="combat-input mono" data-action="unit-select" data-side="${sideKey}" data-field="artillery">${buildUnitTypeOptions('artillery', a.selectedUnits?.artillery || '', de)}</select>
        </div>
      </div>
      <div class="combat-grid-6 text-xs text-muted" style="margin-bottom: 4px; font-weight: 700;">
        <span>${de ? 'Typ' : 'Type'}</span><span>F-Off</span><span>F-Def</span><span>S-Off</span><span>S-Def</span><span>M-Off/Def</span>
      </div>
      ${rows.map((r) => `
        <div class="combat-grid-6" style="margin-bottom: 5px; align-items: center;">
          <span class="text-xs font-semibold">${r.lbl}</span>
          <input class="combat-input" type="number" min="0" max="6" ${a.autoPips ? 'disabled' : ''} value="${a.pips[r.k].fOff}" data-action="pip" data-side="${sideKey}" data-unit="${r.k}" data-pip="fOff" />
          <input class="combat-input" type="number" min="0" max="6" ${a.autoPips ? 'disabled' : ''} value="${a.pips[r.k].fDef}" data-action="pip" data-side="${sideKey}" data-unit="${r.k}" data-pip="fDef" />
          <input class="combat-input" type="number" min="0" max="6" ${a.autoPips ? 'disabled' : ''} value="${a.pips[r.k].sOff}" data-action="pip" data-side="${sideKey}" data-unit="${r.k}" data-pip="sOff" />
          <input class="combat-input" type="number" min="0" max="6" ${a.autoPips ? 'disabled' : ''} value="${a.pips[r.k].sDef}" data-action="pip" data-side="${sideKey}" data-unit="${r.k}" data-pip="sDef" />
          <div class="c-flex-row" style="gap: 4px; flex-wrap: nowrap;">
            <input class="combat-input" type="number" min="0" max="6" ${a.autoPips ? 'disabled' : ''} value="${a.pips[r.k].mOff}" data-action="pip" data-side="${sideKey}" data-unit="${r.k}" data-pip="mOff" />
            <input class="combat-input" type="number" min="0" max="6" ${a.autoPips ? 'disabled' : ''} value="${a.pips[r.k].mDef}" data-action="pip" data-side="${sideKey}" data-unit="${r.k}" data-pip="mDef" />
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderArmyConfig(sideKey) {
  const el = document.getElementById(`cfg-${sideKey}`);
  if (!el) return;
  const a = combatState[sideKey];
  const der = getArmyDerived(a);
  const de = isDe();
  const isAtt = sideKey === 'attacker';
  const titleCls = isAtt ? 'c-text-att' : 'c-text-def';
  const roleLbl = isAtt
    ? (de ? 'Angreifer (Armee A)' : 'Attacker (Army A)')
    : (de ? 'Verteidiger (Armee B)' : 'Defender (Army B)');

  const frontTotal = (a.inf || 0) + (a.cav || 0);
  const cavRatioCurr = frontTotal > 0 ? Math.round(((a.cav || 0) / frontTotal) * 100) : 0;
  const insuffWarn = frontTotal > 0 && cavRatioCurr > a.maxCavRatio;

  const fdRecCol = a.fireDamageReceived < 0 ? 'var(--emerald)' : (a.fireDamageReceived > 0 ? 'var(--crimson)' : 'var(--text)');
  const sdRecCol = a.shockDamageReceived < 0 ? 'var(--emerald)' : (a.shockDamageReceived > 0 ? 'var(--crimson)' : 'var(--text)');
  const mdRecCol = a.moraleDamageReceived < 0 ? 'var(--emerald)' : (a.moraleDamageReceived > 0 ? 'var(--crimson)' : 'var(--text)');
  const rmd = clamp(a.reserveMoraleDmgReceived ?? 0, -200, 0);
  const rmdCol = rmd < -100 ? 'var(--sky)' : (rmd < 0 ? 'var(--emerald)' : 'var(--text)');
  const pipOpen = combatState.pipOpen[sideKey];

  const battleCw = Math.max(
    getArmyDerived(combatState.attacker).mt.cw,
    getArmyDerived(combatState.defender).mt.cw
  );
  const rfFactor = normReinforceFactor(a.reinforceFactor ?? 1);
  const rfCap = Math.round(rfFactor * battleCw);

  const techOpts = Object.keys(MIL_TECH)
    .map((t) => `<option value="${t}" ${Number(t) === a.tech ? 'selected' : ''}>Tech ${t} (CW ${MIL_TECH[t].cw})</option>`)
    .join('');
  const groupOpts = TECH_GROUPS
    .map((g) => `<option value="${g}" ${g === a.group ? 'selected' : ''}>${g}</option>`)
    .join('');

  el.innerHTML = `
    <div class="c-flex-between" style="margin-bottom: 10px;">
      <div class="c-flex-row">
        <h3 class="combat-section-title ${titleCls}">${roleLbl}</h3>
        <span class="c-badge c-badge-gold mono">${fmtNum(der.totalMen)} ${de ? 'Mann' : 'men'}</span>
      </div>
      <select class="combat-input" style="width: auto; max-width: 240px;" data-action="preset" data-side="${sideKey}">
        ${buildPresetOptionsHtml(true)}
      </select>
    </div>

    <div class="combat-grid-3" style="margin-bottom: 10px;">
      <div>
        <label class="combat-field-label">${de ? 'Armeename' : 'Army Name'}</label>
        <input class="combat-input" type="text" value="${escHtml(a.name)}" data-action="field" data-side="${sideKey}" data-field="name" />
      </div>
      <div>
        <label class="combat-field-label">${de ? 'Militär-Technologie' : 'MIL Technology'}</label>
        <select class="combat-input" data-action="field" data-side="${sideKey}" data-field="tech">${techOpts}</select>
      </div>
      <div>
        <label class="combat-field-label">${de ? 'Tech-Gruppe' : 'Tech Group'}</label>
        <select class="combat-input" data-action="field" data-side="${sideKey}" data-field="group">${groupOpts}</select>
      </div>
    </div>

    <div class="combat-grid-3" style="margin-bottom: 10px;">
      <div class="combat-subpanel combat-subpanel-tight">
        <div class="c-flex-between" style="margin-bottom: 4px;">
          <label class="combat-field-label" style="margin:0; color:#7dd3fc;">${de ? 'Infanterie (0–2000)' : 'Infantry (0–2000)'}</label>
          <span class="mono text-xs text-muted">${fmtNum(a.inf * 1000)}</span>
        </div>
        <input class="combat-input" type="number" min="0" max="2000" value="${a.inf}" data-action="field" data-side="${sideKey}" data-field="inf" />
        <div class="c-flex-row" style="gap: 4px; margin-top: 5px;">
          <button type="button" class="btn btn-xs" data-action="add-reg" data-side="${sideKey}" data-field="inf" data-delta="10">+10</button>
          <button type="button" class="btn btn-xs" data-action="add-reg" data-side="${sideKey}" data-field="inf" data-delta="50">+50</button>
          <button type="button" class="btn btn-xs" data-action="add-reg" data-side="${sideKey}" data-field="inf" data-delta="100">+100</button>
        </div>
      </div>
      <div class="combat-subpanel combat-subpanel-tight">
        <div class="c-flex-between" style="margin-bottom: 4px;">
          <label class="combat-field-label" style="margin:0; color:var(--amber);">${de ? 'Kavallerie (0–2000)' : 'Cavalry (0–2000)'}</label>
          <span class="mono text-xs text-muted">${fmtNum(a.cav * 1000)}</span>
        </div>
        <input class="combat-input" type="number" min="0" max="2000" value="${a.cav}" data-action="field" data-side="${sideKey}" data-field="cav" />
        <div class="c-flex-row" style="gap: 4px; margin-top: 5px;">
          <button type="button" class="btn btn-xs" data-action="add-reg" data-side="${sideKey}" data-field="cav" data-delta="10">+10</button>
          <button type="button" class="btn btn-xs" data-action="add-reg" data-side="${sideKey}" data-field="cav" data-delta="50">+50</button>
          <button type="button" class="btn btn-xs" data-action="add-reg" data-side="${sideKey}" data-field="cav" data-delta="100">+100</button>
        </div>
      </div>
      <div class="combat-subpanel combat-subpanel-tight">
        <div class="c-flex-between" style="margin-bottom: 4px;">
          <label class="combat-field-label" style="margin:0; color:#c084fc;">${de ? 'Artillerie (0–2000)' : 'Artillery (0–2000)'}</label>
          <span class="mono text-xs text-muted">${fmtNum(a.art * 1000)}</span>
        </div>
        <input class="combat-input" type="number" min="0" max="2000" value="${a.art}" data-action="field" data-side="${sideKey}" data-field="art" />
        <div class="c-flex-row" style="gap: 4px; margin-top: 5px;">
          <button type="button" class="btn btn-xs" data-action="add-reg" data-side="${sideKey}" data-field="art" data-delta="10">+10</button>
          <button type="button" class="btn btn-xs" data-action="add-reg" data-side="${sideKey}" data-field="art" data-delta="50">+50</button>
          <button type="button" class="btn btn-xs" data-action="add-reg" data-side="${sideKey}" data-field="art" data-delta="100">+100</button>
        </div>
      </div>
    </div>

    <div class="combat-grid-6" style="margin-bottom: 10px;">
      <div>
        <label class="combat-field-label">${de ? 'Disziplin (%)' : 'Discipline (%)'}</label>
        <input class="combat-input" type="number" min="50" max="250" step="0.5" value="${a.disc}" data-action="field" data-side="${sideKey}" data-field="disc" />
      </div>
      <div>
        <label class="combat-field-label">${de ? 'Taktik-Mod (%)' : 'Tactics Mod (%)'}</label>
        <input class="combat-input" type="number" min="-50" max="200" step="0.5" value="${a.tacticsMod || 0}" data-action="field" data-side="${sideKey}" data-field="tacticsMod" />
      </div>
      <div>
        <label class="combat-field-label">${de ? 'Moral-Mod (%)' : 'Morale Mod (%)'}</label>
        <input class="combat-input" type="number" min="-90" max="250" step="0.5" value="${a.moraleMod}" data-action="field" data-side="${sideKey}" data-field="moraleMod" />
      </div>
      <div>
        <label class="combat-field-label">Inf CA (%)</label>
        <input class="combat-input" type="number" min="-50" max="200" step="0.5" value="${a.infCA}" data-action="field" data-side="${sideKey}" data-field="infCA" />
      </div>
      <div>
        <label class="combat-field-label">${de ? 'Kav CA (%)' : 'Cav CA (%)'}</label>
        <input class="combat-input" type="number" min="-50" max="200" step="0.5" value="${a.cavCA}" data-action="field" data-side="${sideKey}" data-field="cavCA" />
      </div>
      <div>
        <label class="combat-field-label">Art CA (%)</label>
        <input class="combat-input" type="number" min="-50" max="200" step="0.5" value="${a.artCA}" data-action="field" data-side="${sideKey}" data-field="artCA" />
      </div>
    </div>

    <div class="combat-grid-6" style="margin-bottom: 10px;">
      <div>
        <label class="combat-field-label">General Fire</label>
        <input class="combat-input" type="number" min="0" max="6" value="${a.genF}" data-action="field" data-side="${sideKey}" data-field="genF" />
      </div>
      <div>
        <label class="combat-field-label">General Shock</label>
        <input class="combat-input" type="number" min="0" max="6" value="${a.genS}" data-action="field" data-side="${sideKey}" data-field="genS" />
      </div>
      <div>
        <label class="combat-field-label">${de ? 'Max Kav-Anteil %' : 'Max Cav Ratio %'}</label>
        <input class="combat-input" type="number" min="0" max="100" value="${a.maxCavRatio}" data-action="field" data-side="${sideKey}" data-field="maxCavRatio" />
      </div>
      <div>
        <label class="combat-field-label">Drill (0–100%)</label>
        <input class="combat-input" type="number" min="0" max="100" step="0.5" value="${a.drill}" data-action="field" data-side="${sideKey}" data-field="drill" />
      </div>
      <div>
        <label class="combat-field-label" title="${de ? 'Artillerie-Schaden aus der Hinterreihe (backrow_artillery_damage)' : 'Artillery damage from backrow (backrow_artillery_damage)'}">${de ? 'Backrow Art %' : 'Backrow Art %'}</label>
        <input class="combat-input" type="number" min="-50" max="200" step="1" value="${a.backrowArtDmg || 0}" data-action="field" data-side="${sideKey}" data-field="backrowArtDmg" />
      </div>
      <div>
        <label class="combat-field-label" style="color:${rmdCol};" title="${de ? 'Begrenzt von 0% bis -200%. -100% = immun, < -100% = Moralgewinn' : 'Clamped 0% to -200%. -100% = immune, < -100% = morale gain'}">${de ? 'Res.-Moral Rec. %' : 'Res. Morale Rec. %'}</label>
        <input class="combat-input" type="number" min="-200" max="0" step="5" value="${rmd}" style="color:${rmdCol};" data-action="field" data-side="${sideKey}" data-field="reserveMoraleDmgReceived" />
      </div>
    </div>

    <div class="combat-subpanel" style="margin-bottom: 10px; border-color: rgba(249, 115, 22, 0.25);">
      <div class="c-flex-between" style="margin-bottom: 6px;">
        <span class="text-xs font-semibold val-gold">${de ? 'Fire, Shock & Morale Kampfmodifikatoren' : 'Fire, Shock & Morale Combat Modifiers'}</span>
        <span class="text-xs text-muted">${de ? 'Negative „Rec.“ = weniger erlittener Schaden' : 'Negative "Rec." = less damage taken'}</span>
      </div>
      <div class="combat-grid-6">
        <div>
          <label class="combat-field-label">Fire Dmg %</label>
          <input class="combat-input" type="number" min="-90" max="200" step="0.5" value="${a.fireDamage}" data-action="field" data-side="${sideKey}" data-field="fireDamage" />
        </div>
        <div>
          <label class="combat-field-label" style="color:${fdRecCol};">Fire Rec. %</label>
          <input class="combat-input" type="number" min="-90" max="200" step="0.5" value="${a.fireDamageReceived}" style="color:${fdRecCol};" data-action="field" data-side="${sideKey}" data-field="fireDamageReceived" />
        </div>
        <div>
          <label class="combat-field-label">Shock Dmg %</label>
          <input class="combat-input" type="number" min="-90" max="200" step="0.5" value="${a.shockDamage}" data-action="field" data-side="${sideKey}" data-field="shockDamage" />
        </div>
        <div>
          <label class="combat-field-label" style="color:${sdRecCol};">Shock Rec. %</label>
          <input class="combat-input" type="number" min="-90" max="200" step="0.5" value="${a.shockDamageReceived}" style="color:${sdRecCol};" data-action="field" data-side="${sideKey}" data-field="shockDamageReceived" />
        </div>
        <div>
          <label class="combat-field-label">Morale Dmg %</label>
          <input class="combat-input" type="number" min="-90" max="200" step="0.5" value="${a.moraleDamage}" data-action="field" data-side="${sideKey}" data-field="moraleDamage" />
        </div>
        <div>
          <label class="combat-field-label" style="color:${mdRecCol};">Morale Rec. %</label>
          <input class="combat-input" type="number" min="-90" max="200" step="0.5" value="${a.moraleDamageReceived}" style="color:${mdRecCol};" data-action="field" data-side="${sideKey}" data-field="moraleDamageReceived" />
        </div>
      </div>
      <div class="combat-grid-6" style="margin-top: 8px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.06);">
        <div>
          <label class="combat-field-label" title="${de ? 'Flacher Bonus auf Infanterie-Feuer (infantry_fire)' : 'Flat infantry fire modifier (infantry_fire)'}">+Inf Fire</label>
          <input class="combat-input" type="number" min="-5" max="10" step="0.05" value="${a.infFire || 0}" data-action="field" data-side="${sideKey}" data-field="infFire" />
        </div>
        <div>
          <label class="combat-field-label" title="${de ? 'Flacher Bonus auf Infanterie-Nahkampf (infantry_shock)' : 'Flat infantry shock modifier (infantry_shock)'}">+Inf Shock</label>
          <input class="combat-input" type="number" min="-5" max="10" step="0.05" value="${a.infShock || 0}" data-action="field" data-side="${sideKey}" data-field="infShock" />
        </div>
        <div>
          <label class="combat-field-label" title="${de ? 'Flacher Bonus auf Kavallerie-Feuer (cavalry_fire)' : 'Flat cavalry fire modifier (cavalry_fire)'}">${de ? '+Kav Fire' : '+Cav Fire'}</label>
          <input class="combat-input" type="number" min="-5" max="10" step="0.05" value="${a.cavFire || 0}" data-action="field" data-side="${sideKey}" data-field="cavFire" />
        </div>
        <div>
          <label class="combat-field-label" title="${de ? 'Flacher Bonus auf Kavallerie-Nahkampf (cavalry_shock)' : 'Flat cavalry shock modifier (cavalry_shock)'}">${de ? '+Kav Shock' : '+Cav Shock'}</label>
          <input class="combat-input" type="number" min="-5" max="10" step="0.05" value="${a.cavShock || 0}" data-action="field" data-side="${sideKey}" data-field="cavShock" />
        </div>
        <div>
          <label class="combat-field-label" title="${de ? 'Flacher Bonus auf Artillerie-Feuer (artillery_fire)' : 'Flat artillery fire modifier (artillery_fire)'}">+Art Fire</label>
          <input class="combat-input" type="number" min="-5" max="10" step="0.05" value="${a.artFire || 0}" data-action="field" data-side="${sideKey}" data-field="artFire" />
        </div>
        <div>
          <label class="combat-field-label" title="${de ? 'Flacher Bonus auf Artillerie-Nahkampf (artillery_shock)' : 'Flat artillery shock modifier (artillery_shock)'}">+Art Shock</label>
          <input class="combat-input" type="number" min="-5" max="10" step="0.05" value="${a.artShock || 0}" data-action="field" data-side="${sideKey}" data-field="artShock" />
        </div>
      </div>
    </div>

    <div class="combat-subpanel" style="margin-bottom: 10px; border-color: ${a.reinforceEnabled ? 'rgba(96, 165, 250, 0.45)' : 'var(--border)'};">
      <div class="c-flex-between" style="margin-bottom: 6px;">
        <label class="c-flex-row text-xs font-semibold" style="cursor: pointer; color: ${a.reinforceEnabled ? 'var(--sky)' : 'var(--text)'};">
          <input type="checkbox" data-action="field" data-side="${sideKey}" data-field="reinforceEnabled" ${a.reinforceEnabled ? 'checked' : ''} />
          ${de ? 'Reinforcement (Reserve-Limit)' : 'Reinforcement (Reserve Cap)'}
        </label>
        <span class="mono text-xs" id="rf-cap-readout-${sideKey}" style="color: ${a.reinforceEnabled ? 'var(--sky)' : 'var(--text-muted)'};">
          ${a.reinforceEnabled
            ? `${de ? 'Limit' : 'Cap'}: ${rfCap} ${de ? 'Reg.' : 'reg.'} (${rfFactor}× CW ${battleCw})`
            : (de ? 'Aus (alle sofort in Reserve)' : 'Off (all start in reserve)')}
        </span>
      </div>
      <div class="c-flex-row" style="gap: 8px; align-items: center;">
        <span class="text-xs text-muted" style="white-space: nowrap;">${de ? 'Faktor X (1–5):' : 'Factor X (1–5):'}</span>
        <input type="range" min="1" max="5" step="0.1" value="${rfFactor}" class="combat-range" id="rf-range-${sideKey}" data-action="rf-range" data-side="${sideKey}" />
        <input type="number" min="1" max="5" step="0.1" value="${rfFactor}" class="combat-input" id="rf-num-${sideKey}" style="width: 68px;" data-action="rf-num" data-side="${sideKey}" />
      </div>
      <div class="text-xs text-muted" style="margin-top: 4px;">
        ${a.reinforceEnabled
          ? (de
            ? 'Überschüssige Regimenter warten im Nachschub-Pool (0% Moralschaden) und rücken erst nach, sobald Platz in der Reserve frei wird.'
            : 'Excess regiments wait in a supply pool (0% morale damage) and enter reserve as slots open.')
          : (de
            ? 'Aktivieren, um die Reserve auf das X-fache der Gefechtslinie zu begrenzen.'
            : 'Enable to cap the active reserve at X× combat width.')}
      </div>
    </div>

    <div class="c-flex-between text-xs text-muted">
      <div class="c-flex-row" style="gap: 8px;">
        <span>${de ? 'Max-Moral' : 'Max Morale'}: <strong class="mono val-pos">${der.maxMorale.toFixed(2)}</strong></span>
        <span>${de ? 'Unterhalt' : 'Upkeep'}: <strong class="mono val-gold">${der.monthly.toFixed(1)} ${de ? 'Duk./Mt' : 'duc./mo'}</strong></span>
        ${insuffWarn ? `<span class="c-badge c-badge-warn">${de ? 'Kav-Anteil' : 'Cav ratio'} ${cavRatioCurr}% &gt; ${a.maxCavRatio}%</span>` : ''}
      </div>
      <button type="button" class="btn btn-xs" data-action="toggle-pips" data-side="${sideKey}">${pipOpen ? (de ? '▲ Pips ausblenden' : '▲ Hide Pips') : (de ? '▼ Einheiten-Pips' : '▼ Unit Pips')}</button>
    </div>

    ${pipOpen ? renderPipEditorHtml(sideKey, a) : ''}
  `;
}

function setArmyField(sideKey, field, rawVal, isCheckbox = false) {
  const a = combatState[sideKey];
  if (!a) return;

  if (field === 'name') {
    a.name = String(rawVal || '').trim() || (sideKey === 'attacker' ? 'Attacker' : 'Defender');
  } else if (field === 'group') {
    a.group = String(rawVal);
    a.unitType = resolveRawUnitType(a.group);
    refreshArmyPips(a, combatState.ruleset);
  } else if (field === 'autoPips' || field === 'reinforceEnabled') {
    a[field] = Boolean(isCheckbox ? rawVal : false);
    if (field === 'autoPips') refreshArmyPips(a, combatState.ruleset);
  } else {
    const n = Number(rawVal);
    if (field === 'tech') a.tech = clamp(Math.round(n), 3, 32);
    else if (field === 'inf' || field === 'cav' || field === 'art') a[field] = clamp(Math.round(n), 0, 2000);
    else if (field === 'disc') a.disc = clamp(n, 50, 250);
    else if (field === 'tacticsMod') a.tacticsMod = clamp(n, -50, 200);
    else if (field === 'backrowArtDmg') a.backrowArtDmg = clamp(n, -50, 200);
    else if (field === 'infFire' || field === 'infShock' || field === 'cavFire' || field === 'cavShock' || field === 'artFire' || field === 'artShock') a[field] = clamp(n, -5, 10);
    else if (field === 'moraleMod') a.moraleMod = clamp(n, -90, 250);
    else if (field === 'infCA' || field === 'cavCA' || field === 'artCA') a[field] = clamp(n, -50, 200);
    else if (field === 'genF' || field === 'genS') a[field] = clamp(Math.round(n), 0, 6);
    else if (field === 'maxCavRatio') a.maxCavRatio = clamp(n, 0, 100);
    else if (field === 'drill') a.drill = clamp(n, 0, 100);
    else if (field === 'reserveMoraleDmgReceived') a.reserveMoraleDmgReceived = clamp(n, -200, 0);
    else if (field === 'reinforceFactor') a.reinforceFactor = normReinforceFactor(n);
    else a[field] = clamp(n, -90, 200);
    if (field === 'tech') refreshArmyPips(a, combatState.ruleset);
  }

  if (field === 'tech') {
    renderArmyConfig('attacker');
    renderArmyConfig('defender');
  } else {
    renderArmyConfig(sideKey);
  }
  syncGlobalReinforceSelect();
  resetBattle();
}

function syncGlobalReinforceSelect() {
  const sel = document.getElementById('global-rf-select');
  if (!sel || !combatState.attacker || !combatState.defender) return;
  const a = combatState.attacker;
  const b = combatState.defender;
  if (!a.reinforceEnabled && !b.reinforceEnabled) {
    sel.value = 'off';
  } else if (a.reinforceEnabled && b.reinforceEnabled && a.reinforceFactor === b.reinforceFactor) {
    const valStr = String(normReinforceFactor(a.reinforceFactor));
    const hasOpt = Array.from(sel.options).some((o) => o.value === valStr);
    sel.value = hasOpt ? valStr : 'mixed';
  } else {
    sel.value = 'mixed';
  }
}

function setBothReinforcement(enabled, factor) {
  const f = normReinforceFactor(factor ?? 1);
  ['attacker', 'defender'].forEach((k) => {
    combatState[k].reinforceEnabled = Boolean(enabled);
    combatState[k].reinforceFactor = f;
  });
  renderArmyConfig('attacker');
  renderArmyConfig('defender');
  syncGlobalReinforceSelect();
  resetBattle();
  showCombatToast(
    enabled
      ? (isDe() ? `Reinforcement für beide aktiviert (${f}× CW).` : `Reinforcement enabled for both (${f}× CW).`)
      : (isDe() ? 'Reinforcement für beide deaktiviert.' : 'Reinforcement disabled for both.')
  );
}

function swapArmies() {
  const tmp = combatState.attacker;
  combatState.attacker = combatState.defender;
  combatState.defender = tmp;
  renderArmyConfig('attacker');
  renderArmyConfig('defender');
  syncGlobalReinforceSelect();
  resetBattle();
  showCombatToast(isDe() ? 'Angreifer und Verteidiger getauscht.' : 'Attacker and defender swapped.');
}

function getGlobalBattleOpts(silent = false, overrideRuleset = null) {
  const terrainEl = document.getElementById('global-terrain');
  const crossingEl = document.getElementById('global-crossing');
  const diceModeEl = document.getElementById('global-dice-mode');
  const fixedAEl = document.getElementById('fixed-dice-a');
  const fixedBEl = document.getElementById('fixed-dice-b');
  return {
    rulesetKey: overrideRuleset || combatState.ruleset,
    terrain: Number(terrainEl ? terrainEl.value : 0),
    crossing: Number(crossingEl ? crossingEl.value : 0),
    diceMode: silent ? 'random' : (diceModeEl ? diceModeEl.value : 'random'),
    fixedDiceA: Number(fixedAEl ? fixedAEl.value : 4),
    fixedDiceB: Number(fixedBEl ? fixedBEl.value : 4),
    silent
  };
}

export function stopCombatPlay() {
  if (combatState.playTimer) {
    clearInterval(combatState.playTimer);
    combatState.playTimer = null;
  }
  const btn = document.getElementById('btn-play');
  if (btn) btn.textContent = isDe() ? 'Start' : 'Start';
}

function resetBattle() {
  stopCombatPlay();
  if (!combatState.attacker || !combatState.defender) return;
  combatState.battle = new BattleEngine(combatState.attacker, combatState.defender, getGlobalBattleOpts(false));
  renderBattlefield();
}

function stepBattle() {
  if (!combatState.battle) resetBattle();
  if (!combatState.battle || combatState.battle.finished) return;
  combatState.battle.stepDay();
  renderBattlefield();
  if (combatState.battle.finished) stopCombatPlay();
}

function finishBattle() {
  stopCombatPlay();
  if (!combatState.battle || combatState.battle.finished) resetBattle();
  if (!combatState.battle) return;
  combatState.battle.runToEnd();
  renderBattlefield();
}

function togglePlay() {
  if (combatState.playTimer) {
    stopCombatPlay();
    return;
  }
  if (!combatState.battle || combatState.battle.finished) resetBattle();
  const speed = Number(document.getElementById('bf-speed')?.value) || 220;
  const btn = document.getElementById('btn-play');
  if (btn) btn.textContent = isDe() ? 'Pause' : 'Pause';
  combatState.playTimer = setInterval(() => {
    if (!combatState.battle || combatState.battle.finished) {
      stopCombatPlay();
      return;
    }
    combatState.battle.stepDay();
    renderBattlefield();
    if (combatState.battle.finished) stopCombatPlay();
  }, speed);
}

function renderReservePanel(elId, title, st, maxMor, titleCls) {
  const el = document.getElementById(elId);
  if (!el) return;
  const de = isDe();
  const pct = maxMor > 0 ? Math.max(0, (st.avg / maxMor) * 100) : 0;
  const barPct = clamp(pct, 0, 100);
  const barCol = pct > 100 ? 'var(--sky)' : (pct >= 60 ? 'var(--emerald)' : (pct >= 35 ? 'var(--amber)' : 'var(--crimson)'));
  const rateCol = st.dailyLoss < 0 ? 'var(--sky)' : (st.dailyLoss === 0 ? 'var(--emerald)' : 'var(--amber)');
  const dayUnit = de ? 'Tag' : 'day';
  const rateTxt = st.dailyLoss < 0
    ? `+${Math.abs(st.dailyLoss).toFixed(3)}/${dayUnit}`
    : (st.dailyLoss === 0 ? `0.000/${dayUnit}` : `-${st.dailyLoss.toFixed(3)}/${dayUnit}`);
  const regUnit = de ? 'Reg.' : 'reg.';
  const cavChar = de ? 'K' : 'C';
  const capTxt = st.reinforceEnabled ? `${st.count}/${st.reserveCap} ${regUnit} (${st.reinforceFactor}×CW)` : `${st.count} ${regUnit}`;

  el.innerHTML = `
    <div class="c-flex-between" style="margin-bottom: 5px;">
      <strong class="${titleCls} text-xs">${escHtml(title)}</strong>
      <span class="mono text-xs text-muted">${capTxt} (I:${st.inf} · ${cavChar}:${st.cav} · A:${st.art})</span>
    </div>
    <div class="c-flex-between text-xs text-muted" style="margin-bottom: 5px;">
      <span>${de ? 'Ø Reserve-Moral' : 'Avg. Reserve Morale'}: <strong class="mono">${st.avg.toFixed(2)} / ${maxMor.toFixed(2)} (${pct.toFixed(0)}%)</strong></span>
      <span class="mono" style="color:${rateCol};">${st.resModVal}% · ${rateTxt}</span>
    </div>
    <div class="c-bar-track" style="margin-bottom: 6px;"><div class="c-bar-fill" style="width:${barPct}%; background:${barCol};"></div></div>
    <div class="c-flex-between text-xs text-muted mono">
      <span>${de ? 'Bereit' : 'Ready'}: <strong class="val-pos">${st.ready}</strong> · ${de ? 'Geschwächt' : 'Weak'}: <strong style="color:var(--amber);">${st.weak}</strong></span>
      <span>${de ? 'Geflohen (Res.)' : 'Routed (Res.)'}: <strong style="color:${st.routed > 0 ? 'var(--crimson)' : 'var(--text-muted)'};">${st.routed}</strong> · ${de ? 'Nachgerückt' : 'Reinforced'}: <strong>${st.reinforced}</strong></span>
    </div>
    ${st.reinforceEnabled ? `
      <div class="c-flex-between text-xs mono" style="margin-top: 6px; padding-top: 6px; border-top: 1px dashed rgba(96,165,250,0.3); color: #93c5fd;">
        <span>${de ? 'Nachschub wartend' : 'Supply waiting'}: <strong>${st.stageCount}</strong> ${regUnit} (I:${st.stageInf} · ${cavChar}:${st.stageCav} · A:${st.stageArt})</span>
        <span>${de ? 'Nachgeführt' : 'Arrived'}: <strong>${st.stagedArrived}</strong></span>
      </div>
    ` : ''}
  `;
}

function renderMoraleChart(b) {
  const el = document.getElementById('bf-morale-chart');
  if (!el) return;
  const hist = b.history;
  if (!hist || hist.length === 0) {
    el.innerHTML = '';
    return;
  }

  const de = isDe();
  const W = 540;
  const H = 180;
  const padL = 36;
  const padR = 14;
  const padT = 12;
  const padB = 24;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxDay = Math.max(10, hist[hist.length - 1].day);

  let maxMor = Math.max(b.attDer.maxMorale, b.defDer.maxMorale, 2);
  for (const h of hist) {
    if (h.attFront > maxMor) maxMor = h.attFront;
    if (h.defFront > maxMor) maxMor = h.defFront;
    if (h.attRes !== null && h.attRes > maxMor) maxMor = h.attRes;
    if (h.defRes !== null && h.defRes > maxMor) maxMor = h.defRes;
  }
  maxMor *= 1.08;

  const sx = (d) => padL + (d / maxDay) * plotW;
  const sy = (m) => padT + plotH - (clamp(m, 0, maxMor) / maxMor) * plotH;

  const buildPath = (key) => {
    let dStr = '';
    let started = false;
    for (const h of hist) {
      const val = h[key];
      if (val === null || val === undefined) {
        started = false;
        continue;
      }
      dStr += `${started ? 'L' : 'M'}${sx(h.day).toFixed(1)},${sy(val).toFixed(1)} `;
      started = true;
    }
    return dStr;
  };

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => {
    const val = maxMor * f;
    const y = sy(val);
    return `
      <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
      <text x="${padL - 6}" y="${y + 3}" text-anchor="end" fill="#9aa7b8" font-size="9.5" font-family="ui-monospace, Consolas, monospace">${val.toFixed(1)}</text>
    `;
  }).join('');

  const dayWord = de ? 'Tag' : 'Day';
  el.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" style="width:100%; height:100%; display:block;">
      ${yTicks}
      <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="rgba(255,255,255,0.2)" stroke-width="1" />
      <text x="${padL}" y="${H - 6}" fill="#9aa7b8" font-size="9.5" font-family="ui-monospace, Consolas, monospace">${dayWord} 0</text>
      <text x="${W - padR}" y="${H - 6}" text-anchor="end" fill="#9aa7b8" font-size="9.5" font-family="ui-monospace, Consolas, monospace">${dayWord} ${maxDay}</text>
      <path d="${buildPath('attRes')}" fill="none" stroke="#93c5fd" stroke-width="1.7" stroke-dasharray="4 3" />
      <path d="${buildPath('defRes')}" fill="none" stroke="#fca5a5" stroke-width="1.7" stroke-dasharray="4 3" />
      <path d="${buildPath('attFront')}" fill="none" stroke="#60a5fa" stroke-width="2.4" />
      <path d="${buildPath('defFront')}" fill="none" stroke="#f87171" stroke-width="2.4" />
    </svg>
  `;
}

function renderBattlefield() {
  const b = combatState.battle;
  if (!b) return;
  const de = isDe();

  const phaseBadge = document.getElementById('bf-phase-badge');
  if (phaseBadge) {
    if (b.phase === 'fire') {
      phaseBadge.className = 'c-badge c-badge-fire';
      phaseBadge.textContent = `FIRE (${b.phaseDay}/${b.rules.daysPerPhase})`;
    } else {
      phaseBadge.className = 'c-badge c-badge-shock';
      phaseBadge.textContent = `SHOCK (${b.phaseDay}/${b.rules.daysPerPhase})`;
    }
  }

  const dayEl = document.getElementById('bf-day');
  const cwEl = document.getElementById('bf-cw');
  const dAEl = document.getElementById('bf-dice-a');
  const dBEl = document.getElementById('bf-dice-b');
  if (dayEl) dayEl.textContent = b.day;
  if (cwEl) cwEl.textContent = b.cw;
  if (dAEl) dAEl.textContent = b.day > 0 ? b.diceA : '-';
  if (dBEl) dBEl.textContent = b.day > 0 ? b.diceB : '-';

  const banner = document.getElementById('bf-winner-banner');
  if (banner) {
    if (b.finished) {
      banner.hidden = false;
      const wName = b.winner === 'attacker' ? b.attCfg.name : (b.winner === 'defender' ? b.defCfg.name : (de ? 'Unentschieden' : 'Draw'));
      const wCls = b.winner === 'attacker' ? 'c-text-att' : (b.winner === 'defender' ? 'c-text-def' : 'val-gold');
      banner.innerHTML = de
        ? `${b.stackwipe ? 'STACKWIPE! ' : ''}Sieger: <span class="${wCls}">${escHtml(wName)}</span> nach <strong>${b.day} Tagen</strong> · Verluste A: <span class="mono">${fmtNum(b.att.losses)}</span> · B: <span class="mono">${fmtNum(b.def.losses)}</span>`
        : `${b.stackwipe ? 'STACKWIPE! ' : ''}Winner: <span class="${wCls}">${escHtml(wName)}</span> after <strong>${b.day} days</strong> · Losses A: <span class="mono">${fmtNum(b.att.losses)}</span> · B: <span class="mono">${fmtNum(b.def.losses)}</span>`;
    } else {
      banner.hidden = true;
    }
  }

  const attMen = b.getRemainingMen(b.att);
  const defMen = b.getRemainingMen(b.def);
  const attMor = b.getAvgLineMorale(b.att);
  const defMor = b.getAvgLineMorale(b.def);

  document.getElementById('bf-att-name').textContent = b.attCfg.name;
  document.getElementById('bf-att-men').textContent = fmtNum(attMen);
  document.getElementById('bf-att-loss').textContent = fmtNum(b.att.losses);
  document.getElementById('bf-att-str-bar').style.width = `${b.att.initialMen ? clamp((attMen / b.att.initialMen) * 100, 0, 100) : 0}%`;
  document.getElementById('bf-att-mor-txt').textContent = `${attMor.toFixed(2)} / ${b.attDer.maxMorale.toFixed(2)}`;
  document.getElementById('bf-att-mor-bar').style.width = `${b.attDer.maxMorale ? clamp((attMor / b.attDer.maxMorale) * 100, 0, 100) : 0}%`;
  document.getElementById('bf-att-insuff').hidden = !b.att.insuffSupport;

  document.getElementById('bf-def-name').textContent = b.defCfg.name;
  document.getElementById('bf-def-men').textContent = fmtNum(defMen);
  document.getElementById('bf-def-loss').textContent = fmtNum(b.def.losses);
  document.getElementById('bf-def-str-bar').style.width = `${b.def.initialMen ? clamp((defMen / b.def.initialMen) * 100, 0, 100) : 0}%`;
  document.getElementById('bf-def-mor-txt').textContent = `${defMor.toFixed(2)} / ${b.defDer.maxMorale.toFixed(2)}`;
  document.getElementById('bf-def-mor-bar').style.width = `${b.defDer.maxMorale ? clamp((defMor / b.defDer.maxMorale) * 100, 0, 100) : 0}%`;
  document.getElementById('bf-def-insuff').hidden = !b.def.insuffSupport;

  const multPrefix = de ? 'Eff. Multiplikatoren (inkl. Drill)' : 'Eff. multipliers (incl. Drill)';
  const morLbl = de ? 'Moral' : 'Morale';
  document.getElementById('bf-mult-att').textContent = `${multPrefix}: Fire ×${b.attMult.fireOut.toFixed(2)} / Rec ×${b.attMult.fireIn.toFixed(2)} · Shock ×${b.attMult.shockOut.toFixed(2)} / Rec ×${b.attMult.shockIn.toFixed(2)} · ${morLbl} ×${b.attMult.moraleOut.toFixed(2)} / Rec ×${b.attMult.moraleIn.toFixed(2)}`;
  document.getElementById('bf-mult-def').textContent = `${multPrefix}: Fire ×${b.defMult.fireOut.toFixed(2)} / Rec ×${b.defMult.fireIn.toFixed(2)} · Shock ×${b.defMult.shockOut.toFixed(2)} / Rec ×${b.defMult.shockIn.toFixed(2)} · ${morLbl} ×${b.defMult.moraleOut.toFixed(2)} / Rec ×${b.defMult.moraleIn.toFixed(2)}`;

  const cavChar = de ? 'K' : 'C';
  const renderRow = (id, arr, hitSet) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.style.gridTemplateColumns = `repeat(${b.cw}, minmax(18px, 1fr))`;
    el.innerHTML = arr.map((u, idx) => {
      if (!u) return `<div class="bf-slot" title="Slot ${idx + 1}: ${de ? 'Leer' : 'Empty'}"></div>`;
      const cls = u.type === 'inf' ? 'unit-inf' : (u.type === 'cav' ? 'unit-cav' : 'unit-art');
      const lbl = u.type === 'inf' ? 'I' : (u.type === 'cav' ? cavChar : 'A');
      const strPct = clamp((u.str / 1000) * 100, 0, 100);
      const morPct = clamp((u.mor / u.maxMor) * 100, 0, 100);
      const hitCls = hitSet && hitSet.has(idx) ? 'hit' : '';
      return `
        <div class="bf-slot ${cls} ${hitCls}" title="Slot ${idx + 1} (${lbl}): ${Math.round(u.str)}/1000 ${de ? 'Mann' : 'men'} · ${morLbl} ${u.mor.toFixed(2)}/${u.maxMor.toFixed(2)}">
          <span class="bf-slot-lbl">${lbl}</span>
          <div class="bf-mini-bars">
            <div class="bf-mini-track"><div class="bf-mini-str" style="width:${strPct}%;"></div></div>
            <div class="bf-mini-track"><div class="bf-mini-mor" style="width:${morPct}%;"></div></div>
          </div>
        </div>
      `;
    }).join('');
  };

  renderRow('bf-row-att-back', b.att.back, null);
  renderRow('bf-row-att-front', b.att.front, b.lastHitAttFront);
  renderRow('bf-row-def-front', b.def.front, b.lastHitDefFront);
  renderRow('bf-row-def-back', b.def.back, null);

  const resAtt = b.getResStats(b.att, b.attCfg, b.attDer.maxMorale, b.defDer.maxMorale);
  const resDef = b.getResStats(b.def, b.defCfg, b.defDer.maxMorale, b.attDer.maxMorale);
  const supTxt = de ? 'Nachsch.' : 'supply';

  document.getElementById('bf-att-res').textContent = resAtt.stageCount > 0 ? `${resAtt.count} (+${resAtt.stageCount} ${supTxt})` : `${resAtt.count}`;
  document.getElementById('bf-att-res-mor').textContent = resAtt.avg.toFixed(2);
  document.getElementById('bf-def-res').textContent = resDef.stageCount > 0 ? `${resDef.count} (+${resDef.stageCount} ${supTxt})` : `${resDef.count}`;
  document.getElementById('bf-def-res-mor').textContent = resDef.avg.toFixed(2);

  renderReservePanel('bf-res-panel-att', `${de ? 'Reserve' : 'Reserve'} ${b.attCfg.name}`, resAtt, b.attDer.maxMorale, 'c-text-att');
  renderReservePanel('bf-res-panel-def', `${de ? 'Reserve' : 'Reserve'} ${b.defCfg.name}`, resDef, b.defDer.maxMorale, 'c-text-def');

  renderMoraleChart(b);

  const logEl = document.getElementById('bf-log');
  if (logEl) {
    logEl.innerHTML = b.logEvents
      .map((ev) => `<div class="combat-log-line">${escHtml(formatLogEvent(ev))}</div>`)
      .join('');
  }
}

/* =========================================================================
   6. MONTE-CARLO & VANILLA VS. PINGUIN MOD DIRECT COMPARISON
   ========================================================================= */

function renderMonteCarloResult() {
  const wrap = document.getElementById('mc-results');
  if (!wrap) return;
  const saved = combatState.lastMcResult;
  if (!saved) {
    wrap.innerHTML = escHtml(isDe() ? COMBAT_I18N.de.combatMcEmpty : COMBAT_I18N.en.combatMcEmpty);
    return;
  }

  const de = isDe();
  const { res, attName, defName, rulesetKey } = saved;
  const rules = RULESETS[rulesetKey] || RULESETS.vanilla;
  const bins = 12;
  const minD = Math.min(...res.lossDiffs);
  const maxD = Math.max(...res.lossDiffs);
  const span = Math.max(1, maxD - minD);
  const counts = new Array(bins).fill(0);
  for (const v of res.lossDiffs) {
    const idx = Math.min(bins - 1, Math.floor(((v - minD) / span) * bins));
    counts[idx]++;
  }
  const maxC = Math.max(1, ...counts);

  const histBars = counts.map((c, i) => {
    const mid = minD + ((i + 0.5) / bins) * span;
    const hPct = (c / maxC) * 100;
    const col = mid >= 0 ? 'var(--sky)' : 'var(--crimson)';
    const title = de
      ? `Verlust-Saldo ~${mid >= 0 ? '+' : ''}${fmtNum(mid)} Mann: ${c} Schlachten`
      : `Loss diff ~${mid >= 0 ? '+' : ''}${fmtNum(mid)} men: ${c} battles`;
    return `
      <div class="mc-hist-col" title="${escHtml(title)}">
        <div class="mc-hist-bar" style="height:${Math.max(3, hPct)}%; background:${col};"></div>
      </div>
    `;
  }).join('');

  wrap.innerHTML = `
    <div class="combat-grid-4" style="margin-bottom: 12px;">
      <div class="combat-subpanel">
        <div class="text-xs text-muted">${de ? 'Siegrate' : 'Win Rate'} ${escHtml(attName)}</div>
        <div class="mono c-text-att" style="font-size: 1.3rem; font-weight: 800;">${res.attWinRate.toFixed(1)}%</div>
        <div class="text-xs text-muted">Stackwipe: <strong class="mono">${res.attWipeRate.toFixed(1)}%</strong></div>
      </div>
      <div class="combat-subpanel">
        <div class="text-xs text-muted">${de ? 'Siegrate' : 'Win Rate'} ${escHtml(defName)}</div>
        <div class="mono c-text-def" style="font-size: 1.3rem; font-weight: 800;">${res.defWinRate.toFixed(1)}%</div>
        <div class="text-xs text-muted">Stackwipe: <strong class="mono">${res.defWipeRate.toFixed(1)}%</strong></div>
      </div>
      <div class="combat-subpanel">
        <div class="text-xs text-muted">${de ? 'Ø Verluste (A vs. B)' : 'Avg. Losses (A vs. B)'}</div>
        <div class="mono" style="font-size: 0.98rem; font-weight: 700;">
          <span class="c-text-att">${fmtNum(res.avgAttLoss)}</span> : <span class="c-text-def">${fmtNum(res.avgDefLoss)}</span>
        </div>
        <div class="text-xs text-muted">${de ? 'K/D Angreifer' : 'Attacker K/D'}: <strong class="mono val-gold">${res.attKD.toFixed(2)}</strong></div>
      </div>
      <div class="combat-subpanel">
        <div class="text-xs text-muted">${de ? 'Ø Dauer & Reserve-Flucht' : 'Avg. Duration & Res. Routs'}</div>
        <div class="mono val-gold" style="font-size: 1.15rem; font-weight: 800;">${res.avgDays.toFixed(1)} ${de ? 'Tage' : 'days'}</div>
        <div class="text-xs text-muted">${de ? 'Res.-Flucht' : 'Res. rout'} A: <strong class="mono">${res.avgAttResRout.toFixed(1)}</strong> · B: <strong class="mono">${res.avgDefResRout.toFixed(1)}</strong></div>
      </div>
    </div>
    <div class="combat-subpanel">
      <div class="c-flex-between text-xs text-muted" style="margin-bottom: 6px;">
        <span>${de
          ? `Verteilung Verlust-Saldo (Blau = Vorteil ${escHtml(attName)} · Rot = Vorteil ${escHtml(defName)})`
          : `Loss-differential distribution (Blue = ${escHtml(attName)} favored · Red = ${escHtml(defName)} favored)`}</span>
        <span class="mono">${res.runs} ${de ? 'Läufe' : 'runs'} · ${escHtml(rules.name)}</span>
      </div>
      <div class="mc-hist-wrap">${histBars}</div>
      <div class="c-flex-between text-xs text-muted mono" style="margin-top:4px;">
        <span>${minD >= 0 ? '+' : ''}${fmtNum(minD)}</span>
        <span>0 (${de ? 'Ausgeglichen' : 'Even'})</span>
        <span>${maxD >= 0 ? '+' : ''}${fmtNum(maxD)}</span>
      </div>
    </div>
  `;
}

function runMonteCarlo() {
  const runs = clamp(Number(document.getElementById('mc-runs')?.value), 20, 2000);
  const opts = getGlobalBattleOpts(true);
  const res = simulateBatch(combatState.attacker, combatState.defender, runs, opts);
  combatState.lastMcResult = {
    res,
    attName: combatState.attacker.name,
    defName: combatState.defender.name,
    rulesetKey: combatState.ruleset
  };
  renderMonteCarloResult();
}

function renderRulesetCompareResult() {
  const wrap = document.getElementById('mc-compare-results');
  if (!wrap) return;
  const saved = combatState.lastCompareResult;
  if (!saved) {
    wrap.hidden = true;
    wrap.innerHTML = '';
    return;
  }

  const de = isDe();
  const { van, mod, runs, attName, defName } = saved;
  const fmtDelta = (d, suffix = '', invert = false) => {
    const good = invert ? d < 0 : d > 0;
    const col = Math.abs(d) < 0.05 ? 'var(--text-muted)' : (good ? 'var(--emerald)' : 'var(--crimson)');
    return `<span class="mono" style="color:${col}; font-weight:700;">${d >= 0 ? '+' : ''}${d.toFixed(1)}${suffix}</span>`;
  };

  wrap.hidden = false;
  wrap.innerHTML = `
    <div class="combat-subpanel" style="border-color: rgba(96, 165, 250, 0.35);">
      <div class="c-flex-between" style="margin-bottom: 8px;">
        <strong class="text-xs val-gold">${de
          ? `Direktvergleich (${runs} Läufe je Regelwerk): ${escHtml(attName)} vs. ${escHtml(defName)}`
          : `Direct comparison (${runs} runs per ruleset): ${escHtml(attName)} vs. ${escHtml(defName)}`}</strong>
        <button type="button" class="btn btn-xs" id="btnCloseRulesetCompare">✕</button>
      </div>
      <div style="overflow-x:auto;">
        <table class="combat-table">
          <thead>
            <tr>
              <th>${de ? 'Kennzahl' : 'Metric'}</th>
              <th>Vanilla EU4</th>
              <th>Paradoxe Pinguine Mod</th>
              <th>Delta (Mod − Vanilla)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>${de ? 'Siegrate' : 'Win Rate'} ${escHtml(attName)}</td>
              <td class="mono">${van.attWinRate.toFixed(1)}%</td>
              <td class="mono" style="color:var(--sky); font-weight:700;">${mod.attWinRate.toFixed(1)}%</td>
              <td>${fmtDelta(mod.attWinRate - van.attWinRate, '%')}</td>
            </tr>
            <tr>
              <td>${de ? 'Ø K/D Angreifer' : 'Avg. Attacker K/D'}</td>
              <td class="mono">${van.attKD.toFixed(2)}</td>
              <td class="mono" style="color:var(--sky); font-weight:700;">${mod.attKD.toFixed(2)}</td>
              <td>${fmtDelta(mod.attKD - van.attKD, '')}</td>
            </tr>
            <tr>
              <td>${de ? 'Ø Verluste Angreifer' : 'Avg. Attacker Losses'}</td>
              <td class="mono">${fmtNum(van.avgAttLoss)}</td>
              <td class="mono">${fmtNum(mod.avgAttLoss)}</td>
              <td>${fmtDelta(mod.avgAttLoss - van.avgAttLoss, '', true)}</td>
            </tr>
            <tr>
              <td>${de ? 'Ø Schlachtdauer' : 'Avg. Battle Duration'}</td>
              <td class="mono">${van.avgDays.toFixed(1)} ${de ? 'Tage' : 'days'}</td>
              <td class="mono">${mod.avgDays.toFixed(1)} ${de ? 'Tage' : 'days'}</td>
              <td>${fmtDelta(mod.avgDays - van.avgDays, de ? ' T' : ' d')}</td>
            </tr>
            <tr>
              <td>${de ? 'Ø Reserve-Fluchten (A / B)' : 'Avg. Reserve Routs (A / B)'}</td>
              <td class="mono">${van.avgAttResRout.toFixed(1)} / ${van.avgDefResRout.toFixed(1)}</td>
              <td class="mono">${mod.avgAttResRout.toFixed(1)} / ${mod.avgDefResRout.toFixed(1)}</td>
              <td class="mono text-muted">Δ A: ${(mod.avgAttResRout - van.avgAttResRout).toFixed(1)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
  const closeBtn = document.getElementById('btnCloseRulesetCompare');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      combatState.lastCompareResult = null;
      wrap.hidden = true;
    });
  }
}

function runRulesetCompare() {
  const runs = 400;
  const baseOpts = getGlobalBattleOpts(true);
  const van = simulateBatch(combatState.attacker, combatState.defender, runs, { ...baseOpts, rulesetKey: 'vanilla' });
  const mod = simulateBatch(combatState.attacker, combatState.defender, runs, { ...baseOpts, rulesetKey: 'pinguin' });
  combatState.lastCompareResult = {
    van,
    mod,
    runs,
    attName: combatState.attacker.name,
    defName: combatState.defender.name
  };
  renderRulesetCompareResult();
}

/* =========================================================================
   7. ROUND-ROBIN ARMY TOURNAMENT (2-32 ARMIES)
   ========================================================================= */

function renderTourneyArmies() {
  const countEl = document.getElementById('t-army-count');
  const grid = document.getElementById('t-army-grid');
  if (!grid) return;
  if (countEl) countEl.textContent = combatState.tourneyArmies.length;
  const de = isDe();

  grid.innerHTML = combatState.tourneyArmies.map((a, idx) => {
    const der = getArmyDerived(a);
    const badges = [];
    if (a.fireDamage) badges.push(`<span class="c-badge c-badge-fire">F ${a.fireDamage > 0 ? '+' : ''}${a.fireDamage}%</span>`);
    if (a.fireDamageReceived) badges.push(`<span class="c-badge ${a.fireDamageReceived < 0 ? 'c-badge-good' : 'c-badge-warn'}">F-Rec ${a.fireDamageReceived > 0 ? '+' : ''}${a.fireDamageReceived}%</span>`);
    if (a.shockDamage) badges.push(`<span class="c-badge c-badge-shock">S ${a.shockDamage > 0 ? '+' : ''}${a.shockDamage}%</span>`);
    if (a.shockDamageReceived) badges.push(`<span class="c-badge ${a.shockDamageReceived < 0 ? 'c-badge-good' : 'c-badge-warn'}">S-Rec ${a.shockDamageReceived > 0 ? '+' : ''}${a.shockDamageReceived}%</span>`);
    if (a.moraleDamage) badges.push(`<span class="c-badge c-badge-morale">M ${a.moraleDamage > 0 ? '+' : ''}${a.moraleDamage}%</span>`);
    if (a.moraleDamageReceived) badges.push(`<span class="c-badge ${a.moraleDamageReceived < 0 ? 'c-badge-good' : 'c-badge-warn'}">M-Rec ${a.moraleDamageReceived > 0 ? '+' : ''}${a.moraleDamageReceived}%</span>`);
    if (a.reinforceEnabled) badges.push(`<span class="c-badge c-badge-info">Reinf. ${normReinforceFactor(a.reinforceFactor ?? 1)}×CW</span>`);
    const rmd = clamp(a.reserveMoraleDmgReceived ?? 0, -200, 0);
    if (rmd !== 0) badges.push(`<span class="c-badge c-badge-good">Res ${rmd}%</span>`);

    return `
      <div class="combat-subpanel" style="display:flex; flex-direction:column; justify-content:space-between; gap:8px;">
        <div>
          <div class="c-flex-between" style="margin-bottom: 4px;">
            <strong style="font-size:0.88rem;">${escHtml(a.name)}</strong>
            <span class="c-badge c-badge-gold mono">T${a.tech} · ${a.group}</span>
          </div>
          <div class="mono text-xs text-muted" style="margin-bottom: 5px;">
            <span style="color:#7dd3fc;">${a.inf}</span> / <span style="color:var(--amber);">${a.cav}</span> / <span style="color:#c084fc;">${a.art}</span> (${fmtNum(der.totalMen)} ${de ? 'Mann' : 'men'}) · ${der.monthly.toFixed(1)} ${de ? 'Duk./Mt' : 'duc./mo'}
          </div>
          <div class="mono text-xs text-muted" style="margin-bottom: 6px;">
            ${de ? 'Disz' : 'Disc'} ${a.disc}% · ${de ? 'Moral' : 'Morale'} ${der.maxMorale.toFixed(2)} · Gen ${a.genF}/${a.genS} · Drill ${a.drill}%
          </div>
          <div class="c-flex-row" style="gap: 4px;">${badges.join('')}</div>
        </div>
        <div class="c-flex-row" style="justify-content: flex-end; border-top: 1px solid var(--border); padding-top: 6px;">
          <button type="button" class="btn btn-xs" data-taction="edit" data-idx="${idx}">${de ? 'Bearbeiten' : 'Edit'}</button>
          <button type="button" class="btn btn-xs" data-taction="dup" data-idx="${idx}" ${combatState.tourneyArmies.length >= MAX_TOURNEY_ARMIES ? 'disabled' : ''}>${de ? 'Kopieren' : 'Duplicate'}</button>
          <button type="button" class="btn btn-xs btn-danger" data-taction="remove" data-idx="${idx}" ${combatState.tourneyArmies.length <= 2 ? 'disabled' : ''}>${de ? 'Entfernen' : 'Remove'}</button>
        </div>
      </div>
    `;
  }).join('');
}

function addTourneyArmy() {
  if (combatState.tourneyArmies.length >= MAX_TOURNEY_ARMIES) {
    showCombatToast(
      isDe()
        ? `Maximal ${MAX_TOURNEY_ARMIES} Armeen im Turnier erlaubt.`
        : `Maximum ${MAX_TOURNEY_ARMIES} armies allowed in tournament.`
    );
    return;
  }
  const sel = document.getElementById('t-add-preset');
  const army = resolveSelectionToArmy(sel ? sel.value : '') || cloneArmy(PRESETS[0], combatState.ruleset);
  combatState.tourneyArmies.push(army);
  renderTourneyArmies();
}

function import1v1ToTourney() {
  const a = cloneArmy(combatState.attacker, combatState.ruleset);
  const b = cloneArmy(combatState.defender, combatState.ruleset);
  if (combatState.tourneyArmies.length + 2 <= MAX_TOURNEY_ARMIES) {
    combatState.tourneyArmies.push(a, b);
  } else {
    combatState.tourneyArmies = [a, b, ...combatState.tourneyArmies.slice(0, MAX_TOURNEY_ARMIES - 2)];
  }
  renderTourneyArmies();
  showCombatToast(isDe() ? 'Beide 1v1-Armeen ins Turnier übernommen.' : 'Both 1v1 armies imported into tournament.');
}

function openEditModal(idx, targetList = 'tourney') {
  const list = targetList === 'finder' ? combatState.finderArmies : combatState.tourneyArmies;
  const a = list[idx];
  if (!a) return;
  combatState.editingIdx = idx;
  combatState.editingTarget = targetList === 'finder' ? 'finder' : 'tourney';
  combatState.editingAutoPips = Boolean(a.autoPips);
  const de = isDe();

  const techOpts = Object.keys(MIL_TECH)
    .map((t) => `<option value="${t}" ${Number(t) === a.tech ? 'selected' : ''}>Tech ${t} (CW ${MIL_TECH[t].cw})</option>`)
    .join('');
  const groupOpts = TECH_GROUPS
    .map((g) => `<option value="${g}" ${g === a.group ? 'selected' : ''}>${g}</option>`)
    .join('');

  const pipRows = [
    { k: 'inf', lbl: de ? 'Infanterie' : 'Infantry' },
    { k: 'cav', lbl: de ? 'Kavallerie' : 'Cavalry' },
    { k: 'art', lbl: de ? 'Artillerie' : 'Artillery' }
  ];

  const body = document.getElementById('edit-modal-body');
  if (!body) return;
  body.innerHTML = `
    <div class="combat-grid-3" style="margin-bottom: 10px;">
      <div><label class="combat-field-label">${de ? 'Armeename' : 'Army Name'}</label><input class="combat-input" id="m-name" type="text" value="${escHtml(a.name)}" /></div>
      <div><label class="combat-field-label">Mil-Tech</label><select class="combat-input" id="m-tech">${techOpts}</select></div>
      <div><label class="combat-field-label">${de ? 'Tech-Gruppe' : 'Tech Group'}</label><select class="combat-input" id="m-group">${groupOpts}</select></div>
    </div>
    <div class="combat-grid-3" style="margin-bottom: 10px;">
      <div><label class="combat-field-label">${de ? 'Infanterie (0–2000)' : 'Infantry (0–2000)'}</label><input class="combat-input" id="m-inf" type="number" min="0" max="2000" value="${a.inf}" /></div>
      <div><label class="combat-field-label">${de ? 'Kavallerie (0–2000)' : 'Cavalry (0–2000)'}</label><input class="combat-input" id="m-cav" type="number" min="0" max="2000" value="${a.cav}" /></div>
      <div><label class="combat-field-label">${de ? 'Artillerie (0–2000)' : 'Artillery (0–2000)'}</label><input class="combat-input" id="m-art" type="number" min="0" max="2000" value="${a.art}" /></div>
    </div>
    <div class="combat-grid-6" style="margin-bottom: 10px;">
      <div><label class="combat-field-label">${de ? 'Disziplin %' : 'Discipline %'}</label><input class="combat-input" id="m-disc" type="number" min="50" max="250" step="0.5" value="${a.disc}" /></div>
      <div><label class="combat-field-label">${de ? 'Taktik-Mod %' : 'Tactics Mod %'}</label><input class="combat-input" id="m-tac" type="number" min="-50" max="200" step="0.5" value="${a.tacticsMod || 0}" /></div>
      <div><label class="combat-field-label">${de ? 'Moral-Mod %' : 'Morale Mod %'}</label><input class="combat-input" id="m-mor" type="number" min="-90" max="250" step="0.5" value="${a.moraleMod}" /></div>
      <div><label class="combat-field-label">Inf CA %</label><input class="combat-input" id="m-ica" type="number" min="-50" max="200" step="0.5" value="${a.infCA}" /></div>
      <div><label class="combat-field-label">${de ? 'Kav CA %' : 'Cav CA %'}</label><input class="combat-input" id="m-cca" type="number" min="-50" max="200" step="0.5" value="${a.cavCA}" /></div>
      <div><label class="combat-field-label">Art CA %</label><input class="combat-input" id="m-aca" type="number" min="-50" max="200" step="0.5" value="${a.artCA}" /></div>
    </div>
    <div class="combat-grid-6" style="margin-bottom: 10px;">
      <div><label class="combat-field-label">Gen Fire</label><input class="combat-input" id="m-gf" type="number" min="0" max="6" value="${a.genF}" /></div>
      <div><label class="combat-field-label">Gen Shock</label><input class="combat-input" id="m-gs" type="number" min="0" max="6" value="${a.genS}" /></div>
      <div><label class="combat-field-label">${de ? 'Max Kav %' : 'Max Cav %'}</label><input class="combat-input" id="m-mcr" type="number" min="0" max="100" value="${a.maxCavRatio}" /></div>
      <div><label class="combat-field-label">Drill %</label><input class="combat-input" id="m-drill" type="number" min="0" max="100" step="0.5" value="${a.drill || 0}" /></div>
      <div><label class="combat-field-label">Backrow Art %</label><input class="combat-input" id="m-bra" type="number" min="-50" max="200" step="1" value="${a.backrowArtDmg || 0}" /></div>
      <div><label class="combat-field-label">${de ? 'Res.-Moral Rec. %' : 'Res. Morale Rec. %'}</label><input class="combat-input" id="m-rmd" type="number" min="-200" max="0" step="5" value="${clamp(a.reserveMoraleDmgReceived ?? 0, -200, 0)}" /></div>
    </div>
    <div class="combat-grid-6" style="margin-bottom: 10px;">
      <div><label class="combat-field-label">+Inf Fire</label><input class="combat-input" id="m-if" type="number" min="-5" max="10" step="0.05" value="${a.infFire || 0}" /></div>
      <div><label class="combat-field-label">+Inf Shock</label><input class="combat-input" id="m-is" type="number" min="-5" max="10" step="0.05" value="${a.infShock || 0}" /></div>
      <div><label class="combat-field-label">${de ? '+Kav Fire' : '+Cav Fire'}</label><input class="combat-input" id="m-cf" type="number" min="-5" max="10" step="0.05" value="${a.cavFire || 0}" /></div>
      <div><label class="combat-field-label">${de ? '+Kav Shock' : '+Cav Shock'}</label><input class="combat-input" id="m-cs" type="number" min="-5" max="10" step="0.05" value="${a.cavShock || 0}" /></div>
      <div><label class="combat-field-label">+Art Fire</label><input class="combat-input" id="m-af" type="number" min="-5" max="10" step="0.05" value="${a.artFire || 0}" /></div>
      <div><label class="combat-field-label">+Art Shock</label><input class="combat-input" id="m-as" type="number" min="-5" max="10" step="0.05" value="${a.artShock || 0}" /></div>
    </div>
    <div class="combat-grid-3" style="margin-bottom: 10px;">
      <div><label class="combat-field-label">Fire Dmg %</label><input class="combat-input" id="m-fd" type="number" min="-90" max="200" step="0.5" value="${a.fireDamage || 0}" /></div>
      <div><label class="combat-field-label">Shock Dmg %</label><input class="combat-input" id="m-sd" type="number" min="-90" max="200" step="0.5" value="${a.shockDamage || 0}" /></div>
      <div><label class="combat-field-label">Morale Dmg %</label><input class="combat-input" id="m-md" type="number" min="-90" max="200" step="0.5" value="${a.moraleDamage || 0}" /></div>
    </div>
    <div class="combat-grid-3" style="margin-bottom: 10px;">
      <div><label class="combat-field-label">Fire Dmg Rec. %</label><input class="combat-input" id="m-fdr" type="number" min="-90" max="200" step="0.5" value="${a.fireDamageReceived || 0}" /></div>
      <div><label class="combat-field-label">Shock Dmg Rec. %</label><input class="combat-input" id="m-sdr" type="number" min="-90" max="200" step="0.5" value="${a.shockDamageReceived || 0}" /></div>
      <div><label class="combat-field-label">Morale Dmg Rec. %</label><input class="combat-input" id="m-mdr" type="number" min="-90" max="200" step="0.5" value="${a.moraleDamageReceived || 0}" /></div>
    </div>
    <div class="combat-subpanel" style="margin-bottom: 10px;">
      <div class="combat-grid-2" style="align-items: center;">
        <label class="c-flex-row text-xs font-semibold" style="cursor: pointer;">
          <input id="m-rf-on" type="checkbox" ${a.reinforceEnabled ? 'checked' : ''} />
          ${de ? 'Reinforcement (Reserve-Limit aktiv)' : 'Reinforcement (Reserve Cap enabled)'}
        </label>
        <div>
          <label class="combat-field-label">${de ? 'Reserve-Faktor X (1–5 × CW)' : 'Reserve Factor X (1–5 × CW)'}</label>
          <input class="combat-input" id="m-rf-fac" type="number" min="1" max="5" step="0.1" value="${normReinforceFactor(a.reinforceFactor ?? 1)}" />
        </div>
      </div>
    </div>
    <div class="combat-subpanel">
      <div class="c-flex-between" style="margin-bottom: 6px;">
        <label class="c-flex-row text-xs font-semibold" style="cursor: pointer;">
          <input id="m-autopips" type="checkbox" ${a.autoPips ? 'checked' : ''} />
          ${de ? 'Auto-Pips nach Tech, Tech-Gruppe & Regelwerk' : 'Auto-pips by Tech, Tech Group & Ruleset'}
        </label>
      </div>
      <div class="combat-grid-3" style="margin-bottom: 8px; gap: 6px;">
        <div>
          <label class="combat-field-label">${de ? 'Infanterie-Einheit' : 'Infantry Unit'}</label>
          <select class="combat-input mono" id="m-unit-inf">${buildUnitTypeOptions('infantry', a.selectedUnits?.infantry || '', de)}</select>
        </div>
        <div>
          <label class="combat-field-label">${de ? 'Kavallerie-Einheit' : 'Cavalry Unit'}</label>
          <select class="combat-input mono" id="m-unit-cav">${buildUnitTypeOptions('cavalry', a.selectedUnits?.cavalry || '', de)}</select>
        </div>
        <div>
          <label class="combat-field-label">${de ? 'Artillerie-Einheit' : 'Artillery Unit'}</label>
          <select class="combat-input mono" id="m-unit-art">${buildUnitTypeOptions('artillery', a.selectedUnits?.artillery || '', de)}</select>
        </div>
      </div>
      <div id="m-pips-grid" ${a.autoPips ? 'hidden' : ''}>
        <div class="combat-grid-6 text-xs text-muted" style="margin-bottom: 4px; font-weight: 700;">
          <span>${de ? 'Typ' : 'Type'}</span><span>F-Off</span><span>F-Def</span><span>S-Off</span><span>S-Def</span><span>M-Off/Def</span>
        </div>
        ${pipRows.map((r) => `
          <div class="combat-grid-6" style="margin-bottom: 5px; align-items: center;">
            <span class="text-xs font-semibold">${r.lbl}</span>
            <input class="combat-input" type="number" min="0" max="6" id="m-pip-${r.k}-fOff" value="${a.pips[r.k].fOff}" />
            <input class="combat-input" type="number" min="0" max="6" id="m-pip-${r.k}-fDef" value="${a.pips[r.k].fDef}" />
            <input class="combat-input" type="number" min="0" max="6" id="m-pip-${r.k}-sOff" value="${a.pips[r.k].sOff}" />
            <input class="combat-input" type="number" min="0" max="6" id="m-pip-${r.k}-sDef" value="${a.pips[r.k].sDef}" />
            <div class="c-flex-row" style="gap: 4px; flex-wrap: nowrap;">
              <input class="combat-input" type="number" min="0" max="6" id="m-pip-${r.k}-mOff" value="${a.pips[r.k].mOff}" />
              <input class="combat-input" type="number" min="0" max="6" id="m-pip-${r.k}-mDef" value="${a.pips[r.k].mDef}" />
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  const autoChk = document.getElementById('m-autopips');
  const pipsGrid = document.getElementById('m-pips-grid');
  if (autoChk && pipsGrid) {
    autoChk.addEventListener('change', () => {
      pipsGrid.hidden = autoChk.checked;
    });
  }
  document.getElementById('combatEditModal').hidden = false;
}

function closeEditModal() {
  const modal = document.getElementById('combatEditModal');
  if (modal) modal.hidden = true;
}

function saveEditModal() {
  const isFinder = combatState.editingTarget === 'finder';
  const list = isFinder ? combatState.finderArmies : combatState.tourneyArmies;
  const a = list[combatState.editingIdx];
  if (!a) return;
  a.name = document.getElementById('m-name').value.trim() || (isDe() ? 'Armee' : 'Army');
  a.tech = clamp(Math.round(Number(document.getElementById('m-tech').value)), 3, 32);
  a.group = document.getElementById('m-group').value;
  a.unitType = resolveRawUnitType(a.group);
  a.inf = clamp(Math.round(Number(document.getElementById('m-inf').value)), 0, 2000);
  a.cav = clamp(Math.round(Number(document.getElementById('m-cav').value)), 0, 2000);
  a.art = clamp(Math.round(Number(document.getElementById('m-art').value)), 0, 2000);
  a.disc = clamp(Number(document.getElementById('m-disc').value), 50, 250);
  a.tacticsMod = clamp(Number(document.getElementById('m-tac').value), -50, 200);
  a.moraleMod = clamp(Number(document.getElementById('m-mor').value), -90, 250);
  a.infCA = clamp(Number(document.getElementById('m-ica').value), -50, 200);
  a.cavCA = clamp(Number(document.getElementById('m-cca').value), -50, 200);
  a.artCA = clamp(Number(document.getElementById('m-aca').value), -50, 200);
  a.genF = clamp(Math.round(Number(document.getElementById('m-gf').value)), 0, 6);
  a.genS = clamp(Math.round(Number(document.getElementById('m-gs').value)), 0, 6);
  a.maxCavRatio = clamp(Number(document.getElementById('m-mcr').value), 0, 100);
  a.drill = clamp(Number(document.getElementById('m-drill').value), 0, 100);
  a.backrowArtDmg = clamp(Number(document.getElementById('m-bra').value), -50, 200);
  a.reserveMoraleDmgReceived = clamp(Number(document.getElementById('m-rmd').value), -200, 0);
  a.infFire = clamp(Number(document.getElementById('m-if').value), -5, 10);
  a.infShock = clamp(Number(document.getElementById('m-is').value), -5, 10);
  a.cavFire = clamp(Number(document.getElementById('m-cf').value), -5, 10);
  a.cavShock = clamp(Number(document.getElementById('m-cs').value), -5, 10);
  a.artFire = clamp(Number(document.getElementById('m-af').value), -5, 10);
  a.artShock = clamp(Number(document.getElementById('m-as').value), -5, 10);
  a.fireDamage = clamp(Number(document.getElementById('m-fd').value), -90, 200);
  a.fireDamageReceived = clamp(Number(document.getElementById('m-fdr').value), -90, 200);
  a.shockDamage = clamp(Number(document.getElementById('m-sd').value), -90, 200);
  a.shockDamageReceived = clamp(Number(document.getElementById('m-sdr').value), -90, 200);
  a.moraleDamage = clamp(Number(document.getElementById('m-md').value), -90, 200);
  a.moraleDamageReceived = clamp(Number(document.getElementById('m-mdr').value), -90, 200);
  a.reinforceEnabled = document.getElementById('m-rf-on').checked;
  a.reinforceFactor = normReinforceFactor(document.getElementById('m-rf-fac').value);
  a.selectedUnits = {
    infantry: document.getElementById('m-unit-inf')?.value || '',
    cavalry: document.getElementById('m-unit-cav')?.value || '',
    artillery: document.getElementById('m-unit-art')?.value || ''
  };
  a.autoPips = document.getElementById('m-autopips').checked;
  if (!a.autoPips) {
    a.pips = {};
    ['inf', 'cav', 'art'].forEach((k) => {
      a.pips[k] = {
        fOff: clamp(Math.round(Number(document.getElementById(`m-pip-${k}-fOff`).value)), 0, 6),
        fDef: clamp(Math.round(Number(document.getElementById(`m-pip-${k}-fDef`).value)), 0, 6),
        sOff: clamp(Math.round(Number(document.getElementById(`m-pip-${k}-sOff`).value)), 0, 6),
        sDef: clamp(Math.round(Number(document.getElementById(`m-pip-${k}-sDef`).value)), 0, 6),
        mOff: clamp(Math.round(Number(document.getElementById(`m-pip-${k}-mOff`).value)), 0, 6),
        mDef: clamp(Math.round(Number(document.getElementById(`m-pip-${k}-mDef`).value)), 0, 6)
      };
    });
  } else {
    refreshArmyPips(a, combatState.ruleset);
  }
  closeEditModal();
  if (isFinder) renderFinderView();
  else renderTourneyArmies();
}

let tourneyRunning = false;

function updateTourneyProgress(done, total, label = '') {
  const box = document.getElementById('t-progress');
  const fill = document.getElementById('t-progress-fill');
  const statsEl = document.getElementById('t-progress-stats');
  const labelEl = document.getElementById('t-progress-label');
  if (!box || !fill || !statsEl || !labelEl) return;
  const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
  box.hidden = false;
  fill.style.width = `${pct}%`;
  statsEl.textContent = `${done} / ${total} (${pct}%)`;
  labelEl.textContent = label;
}

function hideTourneyProgress() {
  const box = document.getElementById('t-progress');
  if (box) box.hidden = true;
}

async function runTournament() {
  if (tourneyRunning) return;
  const armies = combatState.tourneyArmies;
  const n = armies.length;
  if (n < 2) return;

  const runs = clamp(Number(document.getElementById('t-runs')?.value), 10, 300);
  const homeAway = Boolean(document.getElementById('t-home-away')?.checked);
  const terrain = Number(document.getElementById('t-terrain')?.value || 0);
  const crossing = Number(document.getElementById('t-crossing')?.value || 0);
  const totalPairs = (n * (n - 1)) / 2;
  const totalSteps = homeAway ? totalPairs * 2 : totalPairs;

  const runBtn = document.getElementById('btnRunTourney');
  const origBtnText = runBtn ? runBtn.textContent : '';
  tourneyRunning = true;
  if (runBtn) {
    runBtn.disabled = true;
    runBtn.textContent = isDe() ? 'Berechne...' : 'Running...';
  }

  try {
    const matrix = Array.from({ length: n }, () => new Array(n).fill(null));
    const kdMatrix = Array.from({ length: n }, () => new Array(n).fill(null));
    const stats = armies.map((a, idx) => {
      const der = getArmyDerived(a);
      return {
        idx,
        army: cloneArmy(a, combatState.ruleset),
        monthly: der.monthly,
        wins: 0,
        matches: 0,
        kills: 0,
        losses: 0,
        resRouted: 0
      };
    });

    const opts = { rulesetKey: combatState.ruleset, terrain, crossing, silent: true, diceMode: 'random' };
    let doneSteps = 0;
    let lastYield = performance.now();

    const firstLabel = isDe()
      ? `Starte Turnier (${totalSteps} Paarungen × ${runs} Durchläufe)...`
      : `Starting tournament (${totalSteps} matchups × ${runs} runs)...`;
    updateTourneyProgress(0, totalSteps, firstLabel);
    await new Promise((r) => setTimeout(r, 0));

    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const r1 = simulateBatch(armies[i], armies[j], runs, opts);
        let winRateIJ = r1.attWinRate;
        let winRateJI = r1.defWinRate;
        let killsIJ = r1.avgDefLoss;
        let lossesIJ = r1.avgAttLoss;
        let killsJI = r1.avgAttLoss;
        let lossesJI = r1.avgDefLoss;

        stats[i].wins += (r1.attWinRate / 100) * runs;
        stats[j].wins += (r1.defWinRate / 100) * runs;
        stats[i].matches += runs;
        stats[j].matches += runs;
        stats[i].kills += r1.avgDefLoss * runs;
        stats[i].losses += r1.avgAttLoss * runs;
        stats[j].kills += r1.avgAttLoss * runs;
        stats[j].losses += r1.avgDefLoss * runs;
        stats[i].resRouted += r1.avgAttResRout * runs;
        stats[j].resRouted += r1.avgDefResRout * runs;
        doneSteps++;

        if (homeAway) {
          const r2 = simulateBatch(armies[j], armies[i], runs, opts);
          winRateIJ = (r1.attWinRate + r2.defWinRate) / 2;
          winRateJI = (r1.defWinRate + r2.attWinRate) / 2;
          killsIJ = (r1.avgDefLoss + r2.avgAttLoss) / 2;
          lossesIJ = (r1.avgAttLoss + r2.avgDefLoss) / 2;
          killsJI = lossesIJ;
          lossesJI = killsIJ;

          stats[j].wins += (r2.attWinRate / 100) * runs;
          stats[i].wins += (r2.defWinRate / 100) * runs;
          stats[i].matches += runs;
          stats[j].matches += runs;
          stats[j].kills += r2.avgDefLoss * runs;
          stats[j].losses += r2.avgAttLoss * runs;
          stats[i].kills += r2.avgAttLoss * runs;
          stats[i].losses += r2.avgDefLoss * runs;
          stats[j].resRouted += r2.avgAttResRout * runs;
          stats[i].resRouted += r2.avgDefResRout * runs;
          doneSteps++;
        }

        matrix[i][j] = winRateIJ;
        matrix[j][i] = winRateJI;
        kdMatrix[i][j] = lossesIJ > 0 ? killsIJ / lossesIJ : (killsIJ > 0 ? 99 : 1);
        kdMatrix[j][i] = lossesJI > 0 ? killsJI / lossesJI : (killsJI > 0 ? 99 : 1);

        const now = performance.now();
        if (now - lastYield >= 24 || doneSteps === totalSteps) {
          const pairLabel = isDe()
            ? `Berechne ${armies[i].name} vs. ${armies[j].name}...`
            : `Simulating ${armies[i].name} vs. ${armies[j].name}...`;
          updateTourneyProgress(doneSteps, totalSteps, pairLabel);
          await new Promise((r) => setTimeout(r, 0));
          lastYield = performance.now();
        }
      }
    }

    const rows = stats.map((s) => {
      const winRate = s.matches > 0 ? (s.wins / s.matches) * 100 : 0;
      const avgLosses = s.matches > 0 ? s.losses / s.matches : 0;
      const avgKills = s.matches > 0 ? s.kills / s.matches : 0;
      const kd = avgLosses > 0 ? avgKills / avgLosses : (avgKills > 0 ? 99 : 1);
      const avgResRouted = s.matches > 0 ? s.resRouted / s.matches : 0;
      const costEff = s.monthly > 0 ? avgKills / s.monthly : 0;
      return { ...s, winRate, avgLosses, avgKills, kd, avgResRouted, costEff };
    });

    combatState.tourneyData = { rows, matrix, kdMatrix };
    const resultsEl = document.getElementById('t-results');
    if (resultsEl) resultsEl.hidden = false;
    renderTourneyResults();
    const rName = RULESETS[combatState.ruleset].name;
    showCombatToast(
      isDe()
        ? `Turnier mit ${n} Armeen abgeschlossen (${rName}).`
        : `Tournament with ${n} armies complete (${rName}).`
    );
  } finally {
    tourneyRunning = false;
    hideTourneyProgress();
    if (runBtn) {
      runBtn.disabled = false;
      runBtn.textContent = origBtnText || (isDe() ? 'Turnier starten' : 'Start Tournament');
    }
  }
}

function renderTourneyChart(sorted) {
  const el = document.getElementById('t-chart');
  if (!el) return;
  const m = combatState.chartMetric;
  const W = 540;
  const padL = 140;
  const padR = 54;
  const padT = 12;
  const padB = 14;
  const H = Math.max(250, padT + padB + sorted.length * 28);
  const plotW = W - padL - padR;
  const maxVal = Math.max(0.01, ...sorted.map((r) => r[m]));
  const rowH = Math.min(34, (H - padT - padB) / Math.max(1, sorted.length));
  const col = combatState.ruleset === 'pinguin' ? '#60a5fa' : '#d4a84b';

  const bars = sorted.map((r, i) => {
    const y = padT + i * rowH;
    const w = (r[m] / maxVal) * plotW;
    const lbl = m === 'winRate' ? `${r[m].toFixed(1)}%` : (m === 'kd' ? r[m].toFixed(2) : fmtNum(r[m]));
    return `
      <text x="${padL - 8}" y="${y + rowH * 0.62}" text-anchor="end" fill="#e6edf3" font-size="11" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif">${escHtml(r.army.name.slice(0, 18))}</text>
      <rect x="${padL}" y="${y + 4}" width="${Math.max(4, w)}" height="${Math.max(12, rowH - 9)}" rx="5" fill="${col}" fill-opacity="0.85" />
      <text x="${padL + Math.max(4, w) + 6}" y="${y + rowH * 0.62}" fill="#e6edf3" font-size="10.5" font-family="ui-monospace, Consolas, monospace" font-weight="700">${lbl}</text>
    `;
  }).join('');

  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="width:100%; height:auto; display:block;">${bars}</svg>`;
}

function formatHeatmapCell(metric, winRateVal, kdVal, winRateDecimals = 0) {
  if (metric === 'kd') {
    const val = Number(kdVal ?? 1);
    const hue = clamp(60 + Math.log2(Math.max(0.1, val)) * 45, 0, 120);
    const text = val >= 10 ? val.toFixed(1) : val.toFixed(2);
    return { hue, text };
  }
  const val = Number(winRateVal ?? 50);
  const hue = clamp((val / 100) * 120, 0, 120);
  return { hue, text: `${val.toFixed(winRateDecimals)}%` };
}

function buildHeatmapHtml(rows, matrix, kdMatrix, isLarge = false, metric = combatState.tourneyHmMetric) {
  const de = isDe();
  const n = rows.length;
  const isDense = isLarge && n > 12;
  const rowMax = isLarge ? (isDense ? 20 : 28) : 18;
  const decimals = (isLarge && n <= 10) ? 1 : 0;
  const tblCls = isLarge
    ? `combat-table combat-table-heatmap-lg${isDense ? ' is-dense' : ''}`
    : 'combat-table';
  const stickyCls = isLarge ? ' class="hm-sticky-col"' : '';

  const getColLabel = (r) => r.army.tag || r.army.name.slice(0, isLarge ? 6 : 8);
  const getRowLabel = (r) => isLarge ? r.army.name.slice(0, rowMax) : (r.army.tag || r.army.name.slice(0, 12));

  let hm = `<table class="${tblCls}"><thead><tr><th${stickyCls}>${de ? 'Armee' : 'Army'}</th>${rows
    .map((r) => `<th style="text-align:center;" title="${escHtml(`${r.army.name} (${r.army.inf}/${r.army.cav}/${r.army.art})`)}">${escHtml(getColLabel(r))}</th>`)
    .join('')}</tr></thead><tbody>`;
  for (let i = 0; i < n; i++) {
    const r = rows[i];
    const rowTitle = r.army.name;
    hm += `<tr><td${stickyCls} title="${escHtml(rowTitle)}"><strong>${escHtml(getRowLabel(r))}</strong></td>`;
    for (let j = 0; j < n; j++) {
      if (i === j) {
        hm += '<td class="heatmap-cell mono text-muted" style="text-align:center;">—</td>';
      } else {
        const wrVal = matrix[i][j];
        const kdVal = kdMatrix && kdMatrix[i] ? kdMatrix[i][j] : 1;
        const cell = formatHeatmapCell(metric, wrVal, kdVal, decimals);
        const tip = de
          ? `Klick: ${r.army.name} vs. ${rows[j].army.name} in 1v1 laden (K/D ${kdVal.toFixed(2)} · ${wrVal.toFixed(1)}%)`
          : `Click: load ${r.army.name} vs. ${rows[j].army.name} into 1v1 (K/D ${kdVal.toFixed(2)} · ${wrVal.toFixed(1)}%)`;
        hm += `<td class="heatmap-cell mono" style="background:hsla(${cell.hue}, 65%, 34%, 0.5); color:#f8fafc;" data-hm-i="${i}" data-hm-j="${j}" title="${escHtml(tip)}">${cell.text}</td>`;
      }
    }
    hm += '</tr>';
  }
  hm += '</tbody></table>';
  return hm;
}

function renderTourneyResults() {
  if (!combatState.tourneyData) return;
  const { rows, matrix, kdMatrix } = combatState.tourneyData;
  const sortBy = document.getElementById('t-sort')?.value || 'winRate';

  const sorted = [...rows].sort((a, b) => {
    if (sortBy === 'avgLosses' || sortBy === 'avgResRouted') return a[sortBy] - b[sortBy];
    return b[sortBy] - a[sortBy];
  });

  const lbBody = document.getElementById('t-lb-body');
  if (lbBody) {
    lbBody.innerHTML = sorted.map((r, i) => `
      <tr>
        <td class="mono" style="font-weight:700; color:${i === 0 ? 'var(--gold-bright)' : 'var(--text-muted)'};">#${i + 1}</td>
        <td><strong>${escHtml(r.army.name)}</strong> <span class="text-xs text-muted mono">(${r.army.inf}/${r.army.cav}/${r.army.art})</span></td>
        <td class="mono text-right" style="color:${r.winRate >= 50 ? 'var(--emerald)' : 'var(--crimson)'}; font-weight:700;">${r.winRate.toFixed(1)}%</td>
        <td class="mono text-right val-gold">${r.kd.toFixed(2)}</td>
        <td class="mono text-right">${fmtNum(r.avgLosses)}</td>
        <td class="mono text-right">${r.avgResRouted.toFixed(1)}</td>
        <td class="mono text-right">${r.monthly.toFixed(1)}</td>
        <td class="mono text-right val-gold">${fmtNum(r.costEff)}</td>
      </tr>
    `).join('');
  }

  const hmEl = document.getElementById('t-heatmap');
  if (hmEl) hmEl.innerHTML = buildHeatmapHtml(rows, matrix, kdMatrix, false, combatState.tourneyHmMetric);

  const hmLargeEl = document.getElementById('t-heatmap-large');
  if (hmLargeEl) hmLargeEl.innerHTML = buildHeatmapHtml(rows, matrix, kdMatrix, true, combatState.tourneyHmMetric);

  renderTourneyChart(sorted);
}

function loadMatchupTo1v1(i, j) {
  if (!combatState.tourneyData) return;
  combatState.attacker = cloneArmy(combatState.tourneyData.rows[i].army, combatState.ruleset);
  combatState.defender = cloneArmy(combatState.tourneyData.rows[j].army, combatState.ruleset);
  renderArmyConfig('attacker');
  renderArmyConfig('defender');
  syncGlobalReinforceSelect();
  resetBattle();
  switchCombatTab('battle');
  showCombatToast(
    isDe()
      ? `Paarung „${combatState.attacker.name}“ vs. „${combatState.defender.name}“ in 1v1 geladen.`
      : `Loaded matchup "${combatState.attacker.name}" vs. "${combatState.defender.name}" into 1v1.`
  );
}

function openRulesModal() {
  const modal = document.getElementById('combatRulesModal');
  if (modal) modal.hidden = false;
}

function closeRulesModal() {
  const modal = document.getElementById('combatRulesModal');
  if (modal) modal.hidden = true;
}

function openHeatmapModal() {
  if (!combatState.tourneyData) return;
  const hmLargeEl = document.getElementById('t-heatmap-large');
  if (hmLargeEl) {
    hmLargeEl.innerHTML = buildHeatmapHtml(
      combatState.tourneyData.rows,
      combatState.tourneyData.matrix,
      combatState.tourneyData.kdMatrix,
      true,
      combatState.tourneyHmMetric
    );
  }
  const modal = document.getElementById('combatHeatmapModal');
  if (modal) modal.hidden = false;
}

function closeHeatmapModal() {
  const modal = document.getElementById('combatHeatmapModal');
  if (modal) modal.hidden = true;
}

/* =========================================================================
   7b. UNIT FINDER (TARGET VS. ALL OPPONENTS ACROSS AVAILABLE TECH UNITS)
   ========================================================================= */

function unitDominates(a, b) {
  const pa = a.pips;
  const pb = b.pips;
  return pa.fOff >= pb.fOff && pa.fDef >= pb.fDef
    && pa.sOff >= pb.sOff && pa.sDef >= pb.sDef
    && pa.mOff >= pb.mOff && pa.mDef >= pb.mDef
    && (pa.fOff > pb.fOff || pa.fDef > pb.fDef
      || pa.sOff > pb.sOff || pa.sDef > pb.sDef
      || pa.mOff > pb.mOff || pa.mDef > pb.mDef);
}

function filterCandidateUnits(list, includeOutdated) {
  if (list.length === 0) return [];
  if (!includeOutdated) {
    const maxTech = Math.max(...list.map((u) => u.tech));
    return list.filter((u) => u.tech === maxTech);
  }
  return list.filter((b) => !list.some((a) => a.id !== b.id && unitDominates(a, b)));
}

export function getAvailableUnitCombinations(targetArmy, rulesetKey = 'pinguin', opts = {}) {
  const includeOutdated = Boolean(opts.includeOutdated);
  const isCavNation = Boolean(targetArmy.isCavPreset) || ((targetArmy.cav || 0) > (targetArmy.inf || 0));
  const frontCategory = isCavNation ? 'cavalry' : 'infantry';
  const unitType = resolveRawUnitType(targetArmy.unitType || targetArmy.group);
  const tech = clamp(Math.round(targetArmy.tech || 16), 3, 32);

  const unlockedFront = [];
  const unlockedArt = [];

  for (const [id, u] of Object.entries(unitDatabase || {})) {
    if (!u || typeof u.tech !== 'number' || u.tech > tech) continue;
    const pips = getUnitPipsForRuleset(id, rulesetKey);
    if (!pips) continue;
    if (u.type === frontCategory && u.unitType === unitType) {
      unlockedFront.push({ id, type: u.type, unitType: u.unitType, tech: u.tech, en: u.en || id, de: u.de || u.en || id, pips });
    } else if (u.type === 'artillery' && (targetArmy.art || 0) > 0) {
      unlockedArt.push({ id, type: u.type, unitType: null, tech: u.tech, en: u.en || id, de: u.de || u.en || id, pips });
    }
  }

  let frontCandidates = filterCandidateUnits(unlockedFront, includeOutdated);
  let artCandidates = (targetArmy.art || 0) > 0 ? filterCandidateUnits(unlockedArt, includeOutdated) : [];

  const byName = (a, b) => (a.en || a.id).localeCompare(b.en || b.id, 'en');
  frontCandidates.sort((a, b) => (b.tech - a.tech) || byName(a, b));
  artCandidates.sort((a, b) => (b.tech - a.tech) || byName(a, b));

  if (frontCandidates.length === 0) frontCandidates = [null];
  if (artCandidates.length === 0) artCandidates = [null];

  const combos = [];
  for (const fUnit of frontCandidates) {
    for (const aUnit of artCandidates) {
      const candidateArmy = cloneArmy(targetArmy, rulesetKey);
      candidateArmy.autoPips = true;
      candidateArmy.selectedUnits = {
        infantry: candidateArmy.selectedUnits?.infantry || '',
        cavalry: candidateArmy.selectedUnits?.cavalry || '',
        artillery: aUnit ? aUnit.id : ''
      };
      if (fUnit) {
        candidateArmy.selectedUnits[frontCategory] = fUnit.id;
      }
      refreshArmyPips(candidateArmy, rulesetKey);
      combos.push({
        key: `${fUnit ? fUnit.id : 'default'}__${aUnit ? aUnit.id : 'none'}`,
        frontUnit: fUnit,
        artUnit: aUnit,
        candidateArmy
      });
    }
  }

  return { isCavNation, frontCategory, unitType, frontCandidates, artCandidates, combos };
}

function getFinderUnitName(u, de = isDe()) {
  if (!u) return de ? 'Keine / Standard' : 'None / Default';
  return (de ? (u.de || u.en) : (u.en || u.de)) || formatSavedUnitName(u.id);
}

function renderFinderPipDots(count, cls) {
  const n = Math.max(0, Math.min(6, Math.round(Number(count || 0))));
  let html = '';
  for (let i = 0; i < n; i++) html += `<span class="eu4-pip ${cls}"></span>`;
  return html;
}

function renderFinderUnitCellHtml(u, de = isDe()) {
  if (!u) return `<span class="text-xs text-muted">${escHtml(de ? 'Keine / Standard' : 'None / Default')}</span>`;
  const name = getFinderUnitName(u, de);
  const p = u.pips || { fOff: 0, fDef: 0, sOff: 0, sDef: 0, mOff: 0, mDef: 0 };
  const tip = `Fire: ${p.fOff}/${p.fDef} | Shock: ${p.sOff}/${p.sDef} | Morale: ${p.mOff}/${p.mDef}`;
  const group = (label, off, def) => `
    <div class="eu4-pip-group" title="${escHtml(label)}">
      <div class="eu4-pip-row">${renderFinderPipDots(off, 'is-off')}</div>
      <div class="eu4-pip-row">${renderFinderPipDots(def, 'is-def')}</div>
    </div>
  `;
  return `
    <div class="unit-cell is-left" title="${escHtml(tip)}">
      <span class="unit-cell-name">${escHtml(name)} <span class="text-xs text-muted mono">T${u.tech}</span></span>
      <div class="eu4-pip-grid">
        ${group(`Fire: ${p.fOff} / ${p.fDef}`, p.fOff, p.fDef)}
        ${group(`Shock: ${p.sOff} / ${p.sDef}`, p.sOff, p.sDef)}
        ${group(`Morale: ${p.mOff} / ${p.mDef}`, p.mOff, p.mDef)}
      </div>
    </div>
  `;
}

function syncFinderPresetSelect() {
  const sel = document.getElementById('uf-add-preset');
  if (!sel) return;
  const prev = sel.value;
  sel.innerHTML = buildPresetOptionsHtml(false);
  if (prev && Array.from(sel.options).some((o) => o.value === prev)) {
    sel.value = prev;
  }
}

function renderFinderView() {
  const targetSel = document.getElementById('uf-target-select');
  const summaryEl = document.getElementById('uf-target-summary');
  const countEl = document.getElementById('uf-opponent-count');
  const gridEl = document.getElementById('uf-army-grid');
  if (!targetSel && !gridEl) return;

  const de = isDe();
  const pool = combatState.finderArmies;
  if (combatState.finderTargetIdx >= pool.length) combatState.finderTargetIdx = Math.max(0, pool.length - 1);
  const tIdx = combatState.finderTargetIdx;
  const target = pool[tIdx] || null;
  const opponentsCount = Math.max(0, pool.length - (target ? 1 : 0));

  if (targetSel) {
    targetSel.innerHTML = pool.map((a, idx) => {
      const comp = (a.isCavPreset || (a.cav > a.inf)) ? (de ? 'Kav' : 'Cav') : 'Inf';
      return `<option value="${idx}" ${idx === tIdx ? 'selected' : ''}>${escHtml(a.name)} · ${comp} (T${a.tech})</option>`;
    }).join('');
  }

  if (countEl) {
    countEl.textContent = `${opponentsCount} ${de ? 'Gegner' : 'opponents'} / ${pool.length}`;
  }

  if (summaryEl) {
    if (!target) {
      summaryEl.innerHTML = `<span class="text-xs text-muted">${de ? 'Bitte mindestens 2 Armeen in den Pool laden.' : 'Please load at least 2 armies into the pool.'}</span>`;
    } else {
      const includeOutdated = Boolean(document.getElementById('uf-include-outdated')?.checked);
      const disc = getAvailableUnitCombinations(target, combatState.ruleset, { includeOutdated });
      const modeBadge = disc.isCavNation
        ? `<span class="c-badge c-badge-shock">${de ? 'Kavallerie-Nation · Infanterie ignoriert' : 'Cavalry Nation · Infantry ignored'}</span>`
        : `<span class="c-badge c-badge-info">${de ? 'Infanterie-Nation · Kavallerie ignoriert' : 'Infantry Nation · Cavalry ignored'}</span>`;
      const frontLbl = disc.isCavNation ? (de ? 'Kavallerie' : 'Cavalry') : (de ? 'Infanterie' : 'Infantry');
      const artLbl = de ? 'Artillerie' : 'Artillery';
      const frontCount = disc.frontCandidates.filter(Boolean).length || 1;
      const artCount = disc.artCandidates.filter(Boolean).length;
      const comboCount = disc.combos.length;
      const totalPairs = comboCount * opponentsCount;
      const homeAwayMult = document.getElementById('uf-home-away')?.checked ? 2 : 1;
      const runs = Number(document.getElementById('uf-runs')?.value || 50);
      const der = getArmyDerived(target);
      summaryEl.innerHTML = `
        <div class="c-flex-between" style="gap: 10px;">
          <div class="c-flex-row" style="gap: 8px;">
            <strong style="font-size: 0.92rem;">${escHtml(target.name)}</strong>
            <span class="c-badge c-badge-gold mono">T${target.tech} · ${escHtml(disc.unitType)}</span>
            ${modeBadge}
          </div>
          <span class="mono text-xs val-gold">
            ${frontCount} ${frontLbl} × ${artCount > 0 ? `${artCount} ${artLbl}` : (de ? 'keine Art.' : 'no Art.')}
            = <strong>${comboCount}</strong> ${de ? 'Kombis' : 'combos'} × <strong>${opponentsCount}</strong> ${de ? 'Gegner' : 'opponents'}
            (${totalPairs * homeAwayMult * runs} ${de ? 'Schlachten' : 'battles'})
          </span>
        </div>
        <div class="mono text-xs text-muted" style="margin-top: 5px;">
          <span style="color:#7dd3fc;">${target.inf}</span> / <span style="color:var(--amber);">${target.cav}</span> / <span style="color:#c084fc;">${target.art}</span>
          · ${de ? 'Disz' : 'Disc'} ${target.disc}% · ${de ? 'Moral' : 'Morale'} ${der.maxMorale.toFixed(2)} · Drill ${target.drill}% · ${target.reinforceEnabled ? `Reinf. ${normReinforceFactor(target.reinforceFactor ?? 1)}×CW` : (de ? 'Reinf. Aus' : 'Reinf. Off')}
        </div>
      `;
    }
  }

  if (gridEl) {
    gridEl.innerHTML = pool.map((a, idx) => {
      const isTarget = idx === tIdx;
      const der = getArmyDerived(a);
      const isCav = Boolean(a.isCavPreset) || ((a.cav || 0) > (a.inf || 0));
      const unitInfoTxt = isTarget
        ? (de ? 'Alle verfügbaren Tech-Einheiten werden getestet' : 'All available tech units will be tested')
        : (a.unitName || `${a.group} T${a.tech}`);
      return `
        <div class="combat-subpanel ${isTarget ? 'uf-card-target' : ''}" style="display:flex; flex-direction:column; justify-content:space-between; gap:6px;">
          <div>
            <div class="c-flex-between" style="margin-bottom: 4px;">
              <strong style="font-size:0.86rem;">${escHtml(a.name)}</strong>
              <div class="c-flex-row" style="gap: 4px;">
                ${isTarget ? `<span class="c-badge c-badge-gold">${de ? 'ZIEL' : 'TARGET'}</span>` : ''}
                <span class="c-badge ${isCav ? 'c-badge-shock' : 'c-badge-info'} mono">T${a.tech} · ${a.group}</span>
              </div>
            </div>
            <div class="mono text-xs text-muted" style="margin-bottom: 3px;">
              <span style="color:#7dd3fc;">${a.inf}</span> / <span style="color:var(--amber);">${a.cav}</span> / <span style="color:#c084fc;">${a.art}</span>
              · ${de ? 'Disz' : 'Disc'} ${a.disc}% · ${de ? 'Moral' : 'Morale'} ${der.maxMorale.toFixed(2)}
            </div>
            <div class="text-xs text-muted" style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${escHtml(unitInfoTxt)}">${escHtml(unitInfoTxt)}</div>
          </div>
          <div class="c-flex-row" style="justify-content: flex-end; border-top: 1px solid var(--border); padding-top: 5px;">
            ${!isTarget ? `<button type="button" class="btn btn-xs" data-ufaction="target" data-idx="${idx}">${de ? 'Als Ziel' : 'Set Target'}</button>` : ''}
            <button type="button" class="btn btn-xs" data-ufaction="edit" data-idx="${idx}">${de ? 'Bearbeiten' : 'Edit'}</button>
            <button type="button" class="btn btn-xs" data-ufaction="dup" data-idx="${idx}" ${pool.length >= MAX_FINDER_ARMIES ? 'disabled' : ''}>${de ? 'Kopieren' : 'Duplicate'}</button>
            <button type="button" class="btn btn-xs btn-danger" data-ufaction="remove" data-idx="${idx}" ${pool.length <= 2 ? 'disabled' : ''}>${de ? 'Entfernen' : 'Remove'}</button>
          </div>
        </div>
      `;
    }).join('');
  }
}

function loadImportedPresetsToFinder() {
  const de = isDe();
  if (!combatState.hasImportedPlayerPresets || combatState.importedPresets.length === 0) {
    const ok = importPlayerPresetsFromSave(true);
    if (!ok) {
      showCombatToast(
        de
          ? 'Bitte zuerst ein Savegame oder die Demo in „EU4 Nation Overview“ laden.'
          : 'Please load a savegame or Demo in "EU4 Nation Overview" first.'
      );
      return;
    }
  }
  const prevTag = combatState.finderArmies[combatState.finderTargetIdx]?.tag || null;
  const toLoad = combatState.importedPresets.slice(0, MAX_FINDER_ARMIES);
  if (toLoad.length < 2) {
    showCombatToast(
      de
        ? 'Mindestens 2 importierte Nationen für den Unit Finder erforderlich.'
        : 'At least 2 imported nations are required for Unit Finder.'
    );
    return;
  }
  combatState.finderArmies = toLoad.map((p) => cloneArmy(p, combatState.ruleset));
  const foundIdx = prevTag ? combatState.finderArmies.findIndex((a) => a.tag === prevTag) : -1;
  combatState.finderTargetIdx = foundIdx >= 0 ? foundIdx : 0;
  combatState.finderData = null;
  const resEl = document.getElementById('uf-results');
  if (resEl) resEl.hidden = true;
  renderFinderView();
  showCombatToast(
    de
      ? `${combatState.finderArmies.length} Presets in den Unit Finder geladen.`
      : `Loaded ${combatState.finderArmies.length} presets into Unit Finder.`
  );
}

function syncTourneyToFinder() {
  const de = isDe();
  if (combatState.tourneyArmies.length < 2) {
    showCombatToast(de ? 'Mindestens 2 Armeen im Turnier erforderlich.' : 'At least 2 armies required in Tournament.');
    return;
  }
  combatState.finderArmies = combatState.tourneyArmies.map((a) => cloneArmy(a, combatState.ruleset));
  combatState.finderTargetIdx = 0;
  combatState.finderData = null;
  const resEl = document.getElementById('uf-results');
  if (resEl) resEl.hidden = true;
  renderFinderView();
  showCombatToast(
    de
      ? `${combatState.finderArmies.length} Armeen aus dem Turnier übernommen.`
      : `Copied ${combatState.finderArmies.length} armies from Tournament.`
  );
}

function addFinderArmy() {
  if (combatState.finderArmies.length >= MAX_FINDER_ARMIES) {
    showCombatToast(isDe() ? `Maximal ${MAX_FINDER_ARMIES} Armeen erlaubt.` : `Maximum ${MAX_FINDER_ARMIES} armies allowed.`);
    return;
  }
  const sel = document.getElementById('uf-add-preset');
  const army = resolveSelectionToArmy(sel ? sel.value : '') || cloneArmy(PRESETS[0], combatState.ruleset);
  combatState.finderArmies.push(army);
  renderFinderView();
}

let finderRunning = false;

function updateFinderProgress(done, total, label = '') {
  const box = document.getElementById('uf-progress');
  const fill = document.getElementById('uf-progress-fill');
  const statsEl = document.getElementById('uf-progress-stats');
  const labelEl = document.getElementById('uf-progress-label');
  if (!box || !fill || !statsEl || !labelEl) return;
  const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
  box.hidden = false;
  fill.style.width = `${pct}%`;
  statsEl.textContent = `${done} / ${total} (${pct}%)`;
  labelEl.textContent = label;
}

function hideFinderProgress() {
  const box = document.getElementById('uf-progress');
  if (box) box.hidden = true;
}

async function runUnitFinder() {
  if (finderRunning) return;
  const de = isDe();
  const pool = combatState.finderArmies;
  if (pool.length < 2) {
    showCombatToast(de ? 'Mindestens 2 Armeen (Ziel + 1 Gegner) erforderlich.' : 'At least 2 armies (target + 1 opponent) required.');
    return;
  }

  const tIdx = clamp(combatState.finderTargetIdx, 0, pool.length - 1);
  const target = cloneArmy(pool[tIdx], combatState.ruleset);
  const opponents = pool.filter((_, idx) => idx !== tIdx).map((o) => cloneArmy(o, combatState.ruleset));
  const includeOutdated = Boolean(document.getElementById('uf-include-outdated')?.checked);
  const discovery = getAvailableUnitCombinations(target, combatState.ruleset, { includeOutdated });
  const { combos, isCavNation, frontCategory, frontCandidates, artCandidates } = discovery;

  const runs = clamp(Number(document.getElementById('uf-runs')?.value), 10, 500);
  const terrain = Number(document.getElementById('uf-terrain')?.value || 0);
  const crossing = Number(document.getElementById('uf-crossing')?.value || 0);
  const homeAway = Boolean(document.getElementById('uf-home-away')?.checked);

  const runBtn = document.getElementById('btnRunFinder');
  const origBtnText = runBtn ? runBtn.textContent : '';
  finderRunning = true;
  if (runBtn) {
    runBtn.disabled = true;
    runBtn.textContent = de ? 'Berechne...' : 'Running...';
  }

  try {
    const totalSteps = combos.length * opponents.length * (homeAway ? 2 : 1);
    const opts = { rulesetKey: combatState.ruleset, terrain, crossing, silent: true, diceMode: 'random' };
    const matrix = Array.from({ length: combos.length }, () => new Array(opponents.length).fill(0));
    const kdMatrix = Array.from({ length: combos.length }, () => new Array(opponents.length).fill(1));
    const stats = combos.map((c, cIdx) => ({
      cIdx,
      key: c.key,
      frontUnit: c.frontUnit,
      artUnit: c.artUnit,
      candidateArmy: c.candidateArmy,
      wins: 0,
      matches: 0,
      kills: 0,
      losses: 0,
      resRouted: 0,
      matchupsWon: 0,
      matchupsTied: 0
    }));

    let doneSteps = 0;
    let lastYield = performance.now();
    updateFinderProgress(
      0,
      totalSteps,
      de
        ? `Starte Unit Finder (${combos.length} Kombis × ${opponents.length} Gegner × ${runs} Läufe)...`
        : `Starting Unit Finder (${combos.length} combos × ${opponents.length} opponents × ${runs} runs)...`
    );
    await new Promise((r) => setTimeout(r, 0));

    for (let i = 0; i < combos.length; i++) {
      const c = combos[i];
      const fLabel = getFinderUnitName(c.frontUnit, de);
      const aLabel = getFinderUnitName(c.artUnit, de);

      for (let j = 0; j < opponents.length; j++) {
        const opp = opponents[j];
        const r1 = simulateBatch(c.candidateArmy, opp, runs, opts);
        let winRateVsOpp = r1.attWinRate;
        let killsIJ = r1.avgDefLoss;
        let lossesIJ = r1.avgAttLoss;

        stats[i].wins += (r1.attWinRate / 100) * runs;
        stats[i].matches += runs;
        stats[i].kills += r1.avgDefLoss * runs;
        stats[i].losses += r1.avgAttLoss * runs;
        stats[i].resRouted += r1.avgAttResRout * runs;
        doneSteps++;

        if (homeAway) {
          const r2 = simulateBatch(opp, c.candidateArmy, runs, opts);
          winRateVsOpp = (r1.attWinRate + r2.defWinRate) / 2;
          killsIJ = (r1.avgDefLoss + r2.avgAttLoss) / 2;
          lossesIJ = (r1.avgAttLoss + r2.avgDefLoss) / 2;
          stats[i].wins += (r2.defWinRate / 100) * runs;
          stats[i].matches += runs;
          stats[i].kills += r2.avgAttLoss * runs;
          stats[i].losses += r2.avgDefLoss * runs;
          stats[i].resRouted += r2.avgDefResRout * runs;
          doneSteps++;
        }

        matrix[i][j] = winRateVsOpp;
        kdMatrix[i][j] = lossesIJ > 0 ? killsIJ / lossesIJ : (killsIJ > 0 ? 99 : 1);
        if (Math.abs(winRateVsOpp - 50) < 1e-6) stats[i].matchupsTied++;
        else if (winRateVsOpp > 50) stats[i].matchupsWon++;

        const now = performance.now();
        if (now - lastYield >= 24 || doneSteps === totalSteps) {
          updateFinderProgress(
            doneSteps,
            totalSteps,
            de
              ? `Teste ${fLabel} / ${aLabel} vs. ${opp.name}...`
              : `Testing ${fLabel} / ${aLabel} vs. ${opp.name}...`
          );
          await new Promise((r) => setTimeout(r, 0));
          lastYield = performance.now();
        }
      }
    }

    const rows = stats.map((s) => {
      const winRate = s.matches > 0 ? (s.wins / s.matches) * 100 : 0;
      const avgLosses = s.matches > 0 ? s.losses / s.matches : 0;
      const avgKills = s.matches > 0 ? s.kills / s.matches : 0;
      const kd = avgLosses > 0 ? avgKills / avgLosses : (avgKills > 0 ? 99 : 1);
      const avgResRouted = s.matches > 0 ? s.resRouted / s.matches : 0;
      return { ...s, winRate, avgLosses, avgKills, kd, avgResRouted };
    });

    combatState.finderData = {
      target,
      isCavNation,
      frontCategory,
      frontCandidates,
      artCandidates,
      opponents,
      rows,
      matrix,
      kdMatrix,
      runs,
      homeAway,
      rulesetKey: combatState.ruleset
    };

    const resEl = document.getElementById('uf-results');
    if (resEl) resEl.hidden = false;
    renderFinderResults();
    showCombatToast(
      de
        ? `Unit Finder abgeschlossen: ${combos.length} Kombinationen gegen ${opponents.length} Gegner getestet.`
        : `Unit Finder complete: tested ${combos.length} combinations vs. ${opponents.length} opponents.`
    );
  } finally {
    finderRunning = false;
    hideFinderProgress();
    if (runBtn) {
      runBtn.disabled = false;
      runBtn.textContent = origBtnText || (de ? 'Unit Finder starten' : 'Run Unit Finder');
    }
  }
}

function getSortedFinderRows(rows, sortBy) {
  return [...rows].sort((a, b) => {
    let diff = 0;
    if (sortBy === 'avgLosses' || sortBy === 'avgResRouted') diff = a[sortBy] - b[sortBy];
    else diff = b[sortBy] - a[sortBy];
    if (Math.abs(diff) > 1e-9) return diff;
    const wrDiff = b.winRate - a.winRate;
    if (Math.abs(wrDiff) > 1e-9) return wrDiff;
    return b.kd - a.kd;
  });
}

function aggregateUnitMarginalStats(rows, keyField) {
  const map = new Map();
  for (const r of rows) {
    const u = r[keyField];
    const id = u ? u.id : 'none';
    if (!map.has(id)) {
      map.set(id, { unit: u, sumWr: 0, sumKd: 0, sumLoss: 0, count: 0 });
    }
    const g = map.get(id);
    g.sumWr += r.winRate;
    g.sumKd += r.kd;
    g.sumLoss += r.avgLosses;
    g.count++;
  }
  return Array.from(map.values())
    .map((g) => ({
      unit: g.unit,
      avgWinRate: g.count > 0 ? g.sumWr / g.count : 0,
      avgKd: g.count > 0 ? g.sumKd / g.count : 0,
      avgLosses: g.count > 0 ? g.sumLoss / g.count : 0
    }))
    .sort((a, b) => (b.avgWinRate - a.avgWinRate) || (b.avgKd - a.avgKd));
}

function renderFinderResults() {
  const data = combatState.finderData;
  if (!data) return;
  const de = isDe();
  const sortBy = document.getElementById('uf-sort')?.value || 'winRate';
  const sorted = getSortedFinderRows(data.rows, sortBy);
  const frontColLabel = data.isCavNation ? (de ? 'Kavallerie-Einheit' : 'Cavalry Unit') : (de ? 'Infanterie-Einheit' : 'Infantry Unit');

  const bestEl = document.getElementById('uf-best-summary');
  if (bestEl && sorted.length > 0) {
    const best = sorted[0];
    const frontAgg = aggregateUnitMarginalStats(data.rows, 'frontUnit');
    const artAgg = aggregateUnitMarginalStats(data.rows, 'artUnit');

    const renderMiniList = (title, items) => `
      <div class="combat-subpanel">
        <div class="text-xs text-muted" style="margin-bottom: 6px; font-weight: 700;">${escHtml(title)}</div>
        <div style="display:flex; flex-direction:column; gap:6px;">
          ${items.slice(0, 4).map((it, idx) => `
            <div class="c-flex-between" style="gap: 8px;">
              <div style="min-width:0;">
                <span class="mono text-xs" style="color:${idx === 0 ? 'var(--gold-bright)' : 'var(--text-muted)'}; font-weight:700;">#${idx + 1}</span>
                <strong class="text-xs">${escHtml(getFinderUnitName(it.unit, de))}</strong>
              </div>
              <span class="mono text-xs" style="white-space:nowrap;">
                <span style="color:${it.avgWinRate >= 50 ? 'var(--emerald)' : 'var(--crimson)'}; font-weight:700;">${it.avgWinRate.toFixed(1)}%</span>
                · K/D ${it.avgKd.toFixed(2)}
              </span>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    bestEl.innerHTML = `
      <div class="uf-best-grid">
        <div class="combat-subpanel uf-card-target">
          <div class="c-flex-between" style="margin-bottom: 6px;">
            <span class="text-xs val-gold" style="font-weight: 700;">${de ? 'BESTE KOMBINATION FÜR' : 'BEST COMBINATION FOR'} ${escHtml(data.target.name)}</span>
            <button type="button" class="btn btn-xs btn-primary" data-uf-apply-cidx="${best.cIdx}">${de ? 'Übernehmen & 1v1' : 'Apply & 1v1'}</button>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap: 16px; margin-bottom: 6px;">
            ${renderFinderUnitCellHtml(best.frontUnit, de)}
            ${data.target.art > 0 ? renderFinderUnitCellHtml(best.artUnit, de) : ''}
          </div>
          <div class="mono text-xs text-muted">
            ${de ? 'Siegrate' : 'Win Rate'}: <strong style="color:${best.winRate >= 50 ? 'var(--emerald)' : 'var(--crimson)'};">${best.winRate.toFixed(1)}%</strong>
            · ${de ? 'Matchups' : 'Matchups'}: <strong>${best.matchupsWon}/${data.opponents.length}</strong>
            · K/D: <strong class="val-gold">${best.kd.toFixed(2)}</strong>
            · ${de ? 'Ø Verluste' : 'Avg. Losses'}: <strong>${fmtNum(best.avgLosses)}</strong>
          </div>
        </div>
        ${frontAgg.length > 1 ? renderMiniList(de ? `Ø nach ${frontColLabel}` : `Avg. by ${frontColLabel}`, frontAgg) : ''}
        ${artAgg.length > 1 ? renderMiniList(de ? 'Ø nach Artillerie-Einheit' : 'Avg. by Artillery Unit', artAgg) : ''}
      </div>
    `;
  }

  const headEl = document.getElementById('uf-lb-head');
  if (headEl) {
    headEl.innerHTML = `
      <tr>
        <th>${de ? 'Platz' : 'Rank'}</th>
        <th>${escHtml(frontColLabel)}</th>
        <th>${de ? 'Artillerie-Einheit' : 'Artillery Unit'}</th>
        <th class="text-right">${de ? 'Siegrate' : 'Win Rate'}</th>
        <th class="text-right">${de ? 'Siege/Gegner' : 'Matchups Won'}</th>
        <th class="text-right">${de ? 'Ø K/D' : 'Avg. K/D'}</th>
        <th class="text-right">${de ? 'Ø Kills' : 'Avg. Kills'}</th>
        <th class="text-right">${de ? 'Ø Verluste' : 'Avg. Losses'}</th>
        <th class="text-right">${de ? 'Ø Res.-Flucht' : 'Avg. Res. Rout'}</th>
        <th class="text-right">1v1</th>
      </tr>
    `;
  }

  const bodyEl = document.getElementById('uf-lb-body');
  if (bodyEl) {
    bodyEl.innerHTML = sorted.map((r, i) => `
      <tr>
        <td class="mono" style="font-weight:700; color:${i === 0 ? 'var(--gold-bright)' : 'var(--text-muted)'};">#${i + 1}</td>
        <td>${renderFinderUnitCellHtml(r.frontUnit, de)}</td>
        <td>${renderFinderUnitCellHtml(r.artUnit, de)}</td>
        <td class="mono text-right" style="color:${r.winRate >= 50 ? 'var(--emerald)' : 'var(--crimson)'}; font-weight:700;">${r.winRate.toFixed(1)}%</td>
        <td class="mono text-right">${r.matchupsWon}${r.matchupsTied ? ` (+${r.matchupsTied})` : ''} / ${data.opponents.length}</td>
        <td class="mono text-right val-gold">${r.kd.toFixed(2)}</td>
        <td class="mono text-right">${fmtNum(r.avgKills)}</td>
        <td class="mono text-right">${fmtNum(r.avgLosses)}</td>
        <td class="mono text-right">${r.avgResRouted.toFixed(1)}</td>
        <td class="text-right"><button type="button" class="btn btn-xs" data-uf-apply-cidx="${r.cIdx}">${de ? 'Testen' : 'Load'}</button></td>
      </tr>
    `).join('');
  }

  const hmEl = document.getElementById('uf-heatmap');
  if (hmEl) {
    const hmMetric = combatState.finderHmMetric || 'kd';
    let hm = `<table class="combat-table"><thead><tr><th>${de ? 'Kombination' : 'Combination'}</th>${data.opponents.map((opp) => {
      const colLbl = opp.tag || opp.name.slice(0, 8);
      const tip = `${opp.name} (${opp.inf}/${opp.cav}/${opp.art}) · ${opp.unitName || opp.group}`;
      return `<th style="text-align:center;" title="${escHtml(tip)}">${escHtml(colLbl)}</th>`;
    }).join('')}</tr></thead><tbody>`;

    for (const r of sorted) {
      const comboName = `${getFinderUnitName(r.frontUnit, de)}${r.artUnit ? ` / ${getFinderUnitName(r.artUnit, de)}` : ''}`;
      hm += `<tr><td><strong>${escHtml(comboName)}</strong></td>`;
      for (let j = 0; j < data.opponents.length; j++) {
        const wrVal = data.matrix[r.cIdx][j];
        const kdVal = data.kdMatrix && data.kdMatrix[r.cIdx] ? data.kdMatrix[r.cIdx][j] : 1;
        const cell = formatHeatmapCell(hmMetric, wrVal, kdVal, 0);
        const opp = data.opponents[j];
        const tip = de
          ? `Klick: ${comboName} vs. ${opp.name} (${opp.unitName || opp.group}) in 1v1 laden (K/D ${kdVal.toFixed(2)} · ${wrVal.toFixed(1)}%)`
          : `Click: load ${comboName} vs. ${opp.name} (${opp.unitName || opp.group}) into 1v1 (K/D ${kdVal.toFixed(2)} · ${wrVal.toFixed(1)}%)`;
        hm += `<td class="heatmap-cell mono" style="background:hsla(${cell.hue}, 65%, 34%, 0.5); color:#f8fafc;" data-uf-hm-c="${r.cIdx}" data-uf-hm-o="${j}" title="${escHtml(tip)}">${cell.text}</td>`;
      }
      hm += '</tr>';
    }
    hm += '</tbody></table>';
    hmEl.innerHTML = hm;
  }
}

function loadFinderComboTo1v1(cIdx, oIdx = 0, applyToTarget = false) {
  const data = combatState.finderData;
  if (!data || !data.rows[cIdx]) return;
  const combo = data.rows[cIdx];
  const opp = data.opponents[oIdx] || data.opponents[0];
  if (applyToTarget && combatState.finderArmies[combatState.finderTargetIdx]) {
    const tArmy = combatState.finderArmies[combatState.finderTargetIdx];
    tArmy.selectedUnits = { ...combo.candidateArmy.selectedUnits };
    tArmy.autoPips = true;
    refreshArmyPips(tArmy, combatState.ruleset);
  }
  combatState.attacker = cloneArmy(combo.candidateArmy, combatState.ruleset);
  if (opp) combatState.defender = cloneArmy(opp, combatState.ruleset);
  renderArmyConfig('attacker');
  renderArmyConfig('defender');
  syncGlobalReinforceSelect();
  resetBattle();
  switchCombatTab('battle');
  const fName = getFinderUnitName(combo.frontUnit, isDe());
  const aName = combo.artUnit ? ` / ${getFinderUnitName(combo.artUnit, isDe())}` : '';
  showCombatToast(
    isDe()
      ? `${fName}${aName} gegen ${opp ? opp.name : 'Gegner'} in 1v1 geladen.`
      : `Loaded ${fName}${aName} vs. ${opp ? opp.name : 'opponent'} into 1v1.`
  );
}

/* =========================================================================
   8. EVENT BINDING & PUBLIC LIFECYCLE API
   ========================================================================= */

function bindArmyContainerEvents(containerId, sideKey) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    if (action === 'add-reg') {
      const field = btn.getAttribute('data-field');
      const delta = Number(btn.getAttribute('data-delta') || 0);
      combatState[sideKey][field] = clamp((combatState[sideKey][field] || 0) + delta, 0, 2000);
      renderArmyConfig(sideKey);
      resetBattle();
    } else if (action === 'toggle-pips') {
      combatState.pipOpen[sideKey] = !combatState.pipOpen[sideKey];
      renderArmyConfig(sideKey);
    }
  });

  container.addEventListener('input', (e) => {
    const target = e.target;
    if (target.getAttribute('data-action') === 'rf-range') {
      const val = normReinforceFactor(target.value);
      const a = combatState[sideKey];
      a.reinforceEnabled = true;
      a.reinforceFactor = val;
      const numEl = document.getElementById(`rf-num-${sideKey}`);
      if (numEl) numEl.value = String(val);
      const capEl = document.getElementById(`rf-cap-readout-${sideKey}`);
      const battleCw = Math.max(
        getArmyDerived(combatState.attacker).mt.cw,
        getArmyDerived(combatState.defender).mt.cw
      );
      if (capEl) {
        capEl.style.color = 'var(--sky)';
        capEl.textContent = `${isDe() ? 'Limit' : 'Cap'}: ${Math.round(val * battleCw)} ${isDe() ? 'Reg.' : 'reg.'} (${val}× CW ${battleCw})`;
      }
      syncGlobalReinforceSelect();
      resetBattle();
    }
  });

  container.addEventListener('change', (e) => {
    const target = e.target;
    const action = target.getAttribute('data-action');
    if (!action) return;

    if (action === 'preset') {
      const army = resolveSelectionToArmy(target.value);
      target.value = '';
      if (!army) return;
      combatState[sideKey] = army;
      renderArmyConfig('attacker');
      renderArmyConfig('defender');
      syncGlobalReinforceSelect();
      resetBattle();
      showCombatToast(isDe() ? `„${army.name}“ geladen.` : `Loaded "${army.name}".`);
    } else if (action === 'field') {
      const field = target.getAttribute('data-field');
      const isCheck = target.type === 'checkbox';
      setArmyField(sideKey, field, isCheck ? target.checked : target.value, isCheck);
    } else if (action === 'pip') {
      const unitType = target.getAttribute('data-unit');
      const pipKey = target.getAttribute('data-pip');
      combatState[sideKey].pips[unitType][pipKey] = clamp(Math.round(Number(target.value)), 0, 6);
      resetBattle();
    } else if (action === 'unit-select') {
      const uField = target.getAttribute('data-field');
      const a = combatState[sideKey];
      if (!a.selectedUnits || typeof a.selectedUnits !== 'object') {
        a.selectedUnits = { infantry: '', cavalry: '', artillery: '' };
      }
      a.selectedUnits[uField] = target.value || '';
      a.autoPips = true;
      refreshArmyPips(a, combatState.ruleset);
      renderArmyConfig(sideKey);
      resetBattle();
    } else if (action === 'rf-range' || action === 'rf-num') {
      const a = combatState[sideKey];
      a.reinforceEnabled = true;
      a.reinforceFactor = normReinforceFactor(target.value);
      renderArmyConfig(sideKey);
      syncGlobalReinforceSelect();
      resetBattle();
    }
  });
}

function bindCombatEvents() {
  document.querySelectorAll('#tool-view-combat .combat-subtab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchCombatTab(btn.getAttribute('data-combat-tab'));
    });
  });

  document.querySelectorAll('#tool-view-combat .combat-rule-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setRuleset(btn.getAttribute('data-ruleset'));
    });
  });

  document.getElementById('btnCombatRulesDiff')?.addEventListener('click', openRulesModal);
  document.getElementById('btnCloseRulesModal')?.addEventListener('click', closeRulesModal);
  document.getElementById('combatRulesModal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeRulesModal();
  });

  document.getElementById('btnCloseEditModal')?.addEventListener('click', closeEditModal);
  document.getElementById('btnCancelEditModal')?.addEventListener('click', closeEditModal);
  document.getElementById('btnSaveEditModal')?.addEventListener('click', saveEditModal);
  document.getElementById('combatEditModal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeEditModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeRulesModal();
    closeEditModal();
    closeHeatmapModal();
    closeImportMenu();
  });

  document.getElementById('btnExpandHeatmap')?.addEventListener('click', openHeatmapModal);
  document.getElementById('btnCloseHeatmapModal')?.addEventListener('click', closeHeatmapModal);
  document.getElementById('combatHeatmapModal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeHeatmapModal();
  });

  document.getElementById('global-terrain')?.addEventListener('change', resetBattle);
  document.getElementById('global-crossing')?.addEventListener('change', resetBattle);
  document.getElementById('global-dice-mode')?.addEventListener('change', toggleDiceMode);
  document.getElementById('fixed-dice-a')?.addEventListener('change', resetBattle);
  document.getElementById('fixed-dice-b')?.addEventListener('change', resetBattle);
  document.getElementById('btnQuickMonteCarlo')?.addEventListener('click', runMonteCarlo);
  document.getElementById('btnSwapArmies')?.addEventListener('click', swapArmies);

  document.getElementById('btnGlobalRfOff')?.addEventListener('click', () => setBothReinforcement(false, 1));
  document.getElementById('global-rf-select')?.addEventListener('change', (e) => {
    const val = e.target.value;
    if (val === 'off') setBothReinforcement(false, 1);
    else if (val !== 'mixed') setBothReinforcement(true, Number(val));
  });

  document.getElementById('btnBattleReset')?.addEventListener('click', resetBattle);
  document.getElementById('btnBattleStep')?.addEventListener('click', stepBattle);
  document.getElementById('btn-play')?.addEventListener('click', togglePlay);
  document.getElementById('bf-speed')?.addEventListener('change', () => {
    if (combatState.playTimer) {
      stopCombatPlay();
      togglePlay();
    }
  });
  document.getElementById('btnBattleFinish')?.addEventListener('click', finishBattle);

  document.getElementById('btnRunMonteCarlo')?.addEventListener('click', runMonteCarlo);
  document.getElementById('btnRunRulesetCompare')?.addEventListener('click', runRulesetCompare);

  document.getElementById('btnImportPlayerPresets')?.addEventListener('click', () => {
    closeImportMenu();
    importPlayerPresetsFromSave(false);
  });

  const importArrowBtn = document.getElementById('btnImportPresetsArrow');
  const importMenuEl = document.getElementById('importPresetsMenu');
  const importGroupEl = document.getElementById('importSplitGroup');

  importArrowBtn?.addEventListener('mouseenter', openImportMenu);
  importArrowBtn?.addEventListener('mouseleave', scheduleCloseImportMenu);
  importArrowBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (combatState.importMenuOpen) closeImportMenu();
    else openImportMenu();
  });

  importMenuEl?.addEventListener('mouseenter', cancelCloseImportMenu);
  importMenuEl?.addEventListener('mouseleave', () => {
    const searchEl = document.getElementById('importDropdownSearch');
    if (searchEl && document.activeElement === searchEl) searchEl.blur();
    scheduleCloseImportMenu();
  });

  document.getElementById('btnImportAllNationsPresets')?.addEventListener('click', () => {
    importAllNationsPresetsFromSave(false);
    closeImportMenu();
  });

  document.getElementById('importDropdownSearch')?.addEventListener('input', (e) => {
    combatState.importMenuFilter = e.target.value;
    renderImportDropdownNationList();
  });

  document.getElementById('importDropdownNationList')?.addEventListener('click', (e) => {
    const item = e.target.closest('button[data-import-tag]');
    if (!item) return;
    importSingleNationPresetByTag(item.getAttribute('data-import-tag'));
  });

  document.addEventListener('click', (e) => {
    if (combatState.importMenuOpen && importGroupEl && !importGroupEl.contains(e.target)) {
      closeImportMenu();
    }
  });

  document.getElementById('btnLoadImportedToTourney')?.addEventListener('click', loadImportedPresetsToTourney);
  document.getElementById('btnImport1v1')?.addEventListener('click', import1v1ToTourney);
  document.getElementById('btnRunTourney')?.addEventListener('click', runTournament);
  document.getElementById('btnAddTourneyArmy')?.addEventListener('click', addTourneyArmy);
  document.getElementById('t-sort')?.addEventListener('change', renderTourneyResults);

  document.getElementById('t-army-grid')?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-taction]');
    if (!btn) return;
    const action = btn.getAttribute('data-taction');
    const idx = Number(btn.getAttribute('data-idx'));
    if (action === 'edit') {
      openEditModal(idx);
    } else if (action === 'dup') {
      if (combatState.tourneyArmies.length >= MAX_TOURNEY_ARMIES) return;
      const copy = cloneArmy(combatState.tourneyArmies[idx], combatState.ruleset);
      copy.name = `${copy.name} (2)`;
      combatState.tourneyArmies.push(copy);
      renderTourneyArmies();
    } else if (action === 'remove') {
      if (combatState.tourneyArmies.length <= 2) return;
      combatState.tourneyArmies.splice(idx, 1);
      renderTourneyArmies();
    }
  });

  document.getElementById('t-heatmap')?.addEventListener('click', (e) => {
    const cell = e.target.closest('td[data-hm-i]');
    if (!cell) return;
    loadMatchupTo1v1(Number(cell.getAttribute('data-hm-i')), Number(cell.getAttribute('data-hm-j')));
  });

  document.getElementById('t-heatmap-large')?.addEventListener('click', (e) => {
    const cell = e.target.closest('td[data-hm-i]');
    if (!cell) return;
    closeHeatmapModal();
    loadMatchupTo1v1(Number(cell.getAttribute('data-hm-i')), Number(cell.getAttribute('data-hm-j')));
  });

  document.getElementById('btnLoadImportedToFinder')?.addEventListener('click', loadImportedPresetsToFinder);
  document.getElementById('btnSyncTourneyToFinder')?.addEventListener('click', syncTourneyToFinder);
  document.getElementById('btnRunFinder')?.addEventListener('click', runUnitFinder);
  document.getElementById('btnAddFinderArmy')?.addEventListener('click', addFinderArmy);
  document.getElementById('uf-target-select')?.addEventListener('change', (e) => {
    combatState.finderTargetIdx = clamp(Number(e.target.value), 0, Math.max(0, combatState.finderArmies.length - 1));
    renderFinderView();
  });
  document.getElementById('uf-include-outdated')?.addEventListener('change', renderFinderView);
  document.getElementById('uf-home-away')?.addEventListener('change', renderFinderView);
  document.getElementById('uf-runs')?.addEventListener('change', renderFinderView);
  document.getElementById('uf-sort')?.addEventListener('change', renderFinderResults);
  document.getElementById('uf-hm-metric')?.addEventListener('change', (e) => {
    combatState.finderHmMetric = e.target.value === 'winRate' ? 'winRate' : 'kd';
    renderFinderResults();
  });
  const syncTourneyHmMetric = (val) => {
    const m = val === 'winRate' ? 'winRate' : 'kd';
    combatState.tourneyHmMetric = m;
    const s1 = document.getElementById('t-hm-metric');
    const s2 = document.getElementById('t-hm-metric-modal');
    if (s1 && s1.value !== m) s1.value = m;
    if (s2 && s2.value !== m) s2.value = m;
    renderTourneyResults();
  };
  document.getElementById('t-hm-metric')?.addEventListener('change', (e) => syncTourneyHmMetric(e.target.value));
  document.getElementById('t-hm-metric-modal')?.addEventListener('change', (e) => syncTourneyHmMetric(e.target.value));

  document.getElementById('uf-army-grid')?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-ufaction]');
    if (!btn) return;
    const action = btn.getAttribute('data-ufaction');
    const idx = Number(btn.getAttribute('data-idx'));
    if (action === 'target') {
      combatState.finderTargetIdx = clamp(idx, 0, Math.max(0, combatState.finderArmies.length - 1));
      renderFinderView();
    } else if (action === 'edit') {
      openEditModal(idx, 'finder');
    } else if (action === 'dup') {
      if (combatState.finderArmies.length >= MAX_FINDER_ARMIES) return;
      const copy = cloneArmy(combatState.finderArmies[idx], combatState.ruleset);
      copy.name = `${copy.name} (2)`;
      combatState.finderArmies.push(copy);
      renderFinderView();
    } else if (action === 'remove') {
      if (combatState.finderArmies.length <= 2) return;
      combatState.finderArmies.splice(idx, 1);
      if (combatState.finderTargetIdx === idx) combatState.finderTargetIdx = 0;
      else if (combatState.finderTargetIdx > idx) combatState.finderTargetIdx--;
      renderFinderView();
    }
  });

  document.getElementById('uf-results')?.addEventListener('click', (e) => {
    const applyBtn = e.target.closest('button[data-uf-apply-cidx]');
    if (applyBtn) {
      loadFinderComboTo1v1(Number(applyBtn.getAttribute('data-uf-apply-cidx')), 0, true);
      return;
    }
    const hmCell = e.target.closest('td[data-uf-hm-c]');
    if (hmCell) {
      loadFinderComboTo1v1(
        Number(hmCell.getAttribute('data-uf-hm-c')),
        Number(hmCell.getAttribute('data-uf-hm-o')),
        false
      );
    }
  });

  document.querySelectorAll('#tool-view-combat .chart-metric-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = btn.getAttribute('data-metric');
      combatState.chartMetric = m;
      document.querySelectorAll('#tool-view-combat .chart-metric-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      renderTourneyResults();
    });
  });

  bindArmyContainerEvents('cfg-attacker', 'attacker');
  bindArmyContainerEvents('cfg-defender', 'defender');
}

export function setCombatLanguage(lang) {
  combatState.lang = lang === 'de' ? 'de' : 'en';
  if (!combatState.initialized) return;
  rebuildImportedPresetsFromCurrentState();
  renderRulesetStatus();
  updateImportButtonLabel();
  renderImportDropdownMenu();
  syncTourneyPresetSelect();
  syncFinderPresetSelect();
  renderArmyConfig('attacker');
  renderArmyConfig('defender');
  renderBattlefield();
  renderMonteCarloResult();
  renderRulesetCompareResult();
  renderTourneyArmies();
  if (combatState.tourneyData) renderTourneyResults();
  renderFinderView();
  if (combatState.finderData) renderFinderResults();
  const playBtn = document.getElementById('btn-play');
  if (playBtn) {
    playBtn.textContent = combatState.playTimer
      ? (isDe() ? 'Pause' : 'Pause')
      : (isDe() ? 'Start' : 'Start');
  }
}

export function setAvailableCountries(countries, saveKey = null) {
  combatState.countries = Array.isArray(countries) ? countries : [];
  if (saveKey !== combatState.currentSaveKey) {
    combatState.currentSaveKey = saveKey;
    combatState.importedPresets = [];
    combatState.importedTags = [];
    combatState.importMode = 'none';
    combatState.hasImportedPlayerPresets = false;
    combatState.importMenuFilter = '';
    const searchEl = document.getElementById('importDropdownSearch');
    if (searchEl) searchEl.value = '';

    if (saveKey && combatState.countries.length > 0) {
      const playerPresets = extractPlayerPresetsFromCountries(combatState.countries, combatState.ruleset, combatState.lang);
      if (playerPresets.length > 0) {
        combatState.importMode = 'players';
        combatState.importedPresets = playerPresets;
        combatState.importedTags = playerPresets.map((p) => p.tag);
        combatState.hasImportedPlayerPresets = true;
        if (playerPresets.length >= 2) {
          combatState.tourneyArmies = playerPresets.slice(0, MAX_TOURNEY_ARMIES).map((p) => cloneArmy(p, combatState.ruleset));
          combatState.tourneyData = null;
          const tResEl = document.getElementById('t-results');
          if (tResEl) tResEl.hidden = true;
          combatState.finderArmies = playerPresets.slice(0, MAX_FINDER_ARMIES).map((p) => cloneArmy(p, combatState.ruleset));
          combatState.finderTargetIdx = 0;
          combatState.finderData = null;
          const ufResEl = document.getElementById('uf-results');
          if (ufResEl) ufResEl.hidden = true;
        }
      }
    }
  } else {
    rebuildImportedPresetsFromCurrentState();
  }
  if (!combatState.initialized) return;
  updateImportButtonLabel();
  renderImportDropdownMenu();
  renderRulesetStatus();
  syncTourneyPresetSelect();
  syncFinderPresetSelect();
  renderArmyConfig('attacker');
  renderArmyConfig('defender');
  renderTourneyArmies();
  renderFinderView();
}

export function onCombatViewShown() {
  if (!combatState.initialized) return;
  updateTopCombatBadges();
  renderRulesetStatus();
  renderBattlefield();
}

export function initCombatSimulator(opts = {}) {
  if (combatState.initialized) return;
  combatState.lang = opts.lang === 'de' ? 'de' : 'en';
  combatState.attacker = cloneArmy(PRESETS[0], combatState.ruleset);
  combatState.attacker.name = getPresetLabel(PRESETS[0]);
  combatState.defender = cloneArmy(PRESETS[1], combatState.ruleset);
  combatState.defender.name = getPresetLabel(PRESETS[1]);
  combatState.tourneyArmies = [
    cloneArmy(combatState.attacker, combatState.ruleset),
    cloneArmy(combatState.defender, combatState.ruleset)
  ];
  combatState.finderArmies = [
    cloneArmy(combatState.attacker, combatState.ruleset),
    cloneArmy(combatState.defender, combatState.ruleset)
  ];
  combatState.finderTargetIdx = 0;

  bindCombatEvents();
  combatState.initialized = true;

  const combatRoot = document.getElementById('tool-view-combat');
  if (combatRoot) combatRoot.setAttribute('data-ruleset', combatState.ruleset);
  document.querySelectorAll('#tool-view-combat .combat-rule-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-ruleset') === combatState.ruleset);
  });
  const maxDie = (RULESETS[combatState.ruleset] || RULESETS.pinguin).diceSide - 1;
  ['fixed-dice-a', 'fixed-dice-b'].forEach((id) => {
    const inp = document.getElementById(id);
    if (!inp) return;
    inp.max = String(maxDie);
    if (Number(inp.value) > maxDie) inp.value = String(Math.floor(maxDie / 2));
  });

  syncTourneyPresetSelect();
  syncFinderPresetSelect();
  renderRulesetStatus();
  renderArmyConfig('attacker');
  renderArmyConfig('defender');
  syncGlobalReinforceSelect();
  renderTourneyArmies();
  renderFinderView();
  resetBattle();
  renderMonteCarloResult();
}
