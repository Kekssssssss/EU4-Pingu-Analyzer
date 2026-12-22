/**
 * EU4 Country & Army Calculator, Baseline Database, Mod Diff & Demo Data
 */

export const MIL_TECH_TABLE = {
  0: { morale: 2.0, tactics: 0.5, width: 15 },
  1: { morale: 2.0, tactics: 0.5, width: 15 },
  2: { morale: 2.0, tactics: 0.5, width: 15 },
  3: { morale: 2.5, tactics: 0.5, width: 20 },
  4: { morale: 3.0, tactics: 0.75, width: 20 },
  5: { morale: 3.0, tactics: 0.75, width: 22 },
  6: { morale: 3.0, tactics: 1.0, width: 22 },
  7: { morale: 3.0, tactics: 1.25, width: 24 },
  8: { morale: 3.0, tactics: 1.25, width: 24 },
  9: { morale: 3.0, tactics: 1.5, width: 25 },
  10: { morale: 3.0, tactics: 1.5, width: 25 },
  11: { morale: 3.0, tactics: 1.5, width: 25 },
  12: { morale: 3.0, tactics: 1.75, width: 27 },
  13: { morale: 3.0, tactics: 1.75, width: 27 },
  14: { morale: 3.0, tactics: 1.75, width: 29 },
  15: { morale: 4.0, tactics: 2.0, width: 29 },
  16: { morale: 4.0, tactics: 2.0, width: 30 },
  17: { morale: 4.0, tactics: 2.0, width: 30 },
  18: { morale: 4.0, tactics: 2.0, width: 32 },
  19: { morale: 4.0, tactics: 2.25, width: 32 },
  20: { morale: 4.0, tactics: 2.25, width: 34 },
  21: { morale: 4.0, tactics: 2.5, width: 34 },
  22: { morale: 4.0, tactics: 2.5, width: 36 },
  23: { morale: 4.0, tactics: 2.75, width: 36 },
  24: { morale: 4.0, tactics: 3.0, width: 38 },
  25: { morale: 4.0, tactics: 3.0, width: 38 },
  26: { morale: 5.0, tactics: 3.0, width: 40 },
  27: { morale: 5.0, tactics: 3.0, width: 40 },
  28: { morale: 5.0, tactics: 3.0, width: 40 },
  29: { morale: 5.0, tactics: 3.0, width: 40 },
  30: { morale: 6.0, tactics: 3.25, width: 40 },
  31: { morale: 6.0, tactics: 3.25, width: 40 },
  32: { morale: 6.0, tactics: 3.5, width: 40 }
};

export const TAG_NAMES = {
  POL: { en: 'Poland', de: 'Polen' },
  PLC: { en: 'Commonwealth', de: 'Polen-Litauen' },
  UKR: { en: 'Ruthenia', de: 'Ruthenien' },
  RUS: { en: 'Russia', de: 'Russland' },
  MOS: { en: 'Muscovy', de: 'Moskau' },
  PRU: { en: 'Prussia', de: 'Preußen' },
  BRA: { en: 'Brandenburg', de: 'Brandenburg' },
  HAB: { en: 'Austria', de: 'Österreich' },
  BAV: { en: 'Bavaria', de: 'Bayern' },
  FRA: { en: 'France', de: 'Frankreich' },
  ENG: { en: 'England', de: 'England' },
  GBR: { en: 'Great Britain', de: 'Großbritannien' },
  CAS: { en: 'Castile', de: 'Kastilien' },
  SPA: { en: 'Spain', de: 'Spanien' },
  POR: { en: 'Portugal', de: 'Portugal' },
  TUR: { en: 'Ottomans', de: 'Osmanen' },
  MAM: { en: 'Mamluks', de: 'Mamluken' },
  ARB: { en: 'Arabia', de: 'Arabien' },
  PER: { en: 'Persia', de: 'Persien' },
  MUG: { en: 'Mughals', de: 'Mogulreich' },
  SWE: { en: 'Sweden', de: 'Schweden' },
  DAN: { en: 'Denmark', de: 'Dänemark' },
  NOR: { en: 'Norway', de: 'Norwegen' },
  SCA: { en: 'Scandinavia', de: 'Skandinavien' },
  FIN: { en: 'Finland', de: 'Finnland' },
  NED: { en: 'Netherlands', de: 'Niederlande' },
  PAP: { en: 'Papal State', de: 'Kirchenstaat' },
  BYZ: { en: 'Byzantium', de: 'Byzanz' },
  ITA: { en: 'Italy', de: 'Italien' },
  VEN: { en: 'Venice', de: 'Venedig' },
  MLO: { en: 'Milan', de: 'Mailand' },
  NAP: { en: 'Naples', de: 'Neapel' },
  SAV: { en: 'Savoy', de: 'Savoyen' },
  HUN: { en: 'Hungary', de: 'Ungarn' },
  BOH: { en: 'Bohemia', de: 'Böhmen' },
  SWI: { en: 'Switzerland', de: 'Schweiz' },
  LIT: { en: 'Lithuania', de: 'Litauen' },
  TEU: { en: 'Teutonic Order', de: 'Deutscher Orden' },
  LIV: { en: 'Livonian Order', de: 'Livländischer Orden' },
  SER: { en: 'Serbia', de: 'Serbien' },
  GEO: { en: 'Georgia', de: 'Georgien' },
  FEO: { en: 'Theodoro', de: 'Theodoro' },
  TUN: { en: 'Tunis', de: 'Tunis' },
  MOR: { en: 'Morocco', de: 'Marokko' },
  ETH: { en: 'Ethiopia', de: 'Äthiopien' },
  SON: { en: 'Songhai', de: 'Songhai' },
  YUA: { en: 'Yuan', de: 'Yuan' },
  MNG: { en: 'Ming', de: 'Ming' },
  QNG: { en: 'Qing', de: 'Qing' },
  MCH: { en: 'Manchu', de: 'Mandschu' },
  YUE: { en: 'Yue', de: 'Yue' },
  JAP: { en: 'Japan', de: 'Japan' },
  ODA: { en: 'Oda', de: 'Oda' },
  KOR: { en: 'Korea', de: 'Korea' },
  BNG: { en: 'Bengal', de: 'Bengalen' },
  VIJ: { en: 'Vijayanagar', de: 'Vijayanagar' },
  BAH: { en: 'Bahmanis', de: 'Bahmanis' },
  RJP: { en: 'Rajputana', de: 'Rajputana' },
  PUN: { en: 'Punjab', de: 'Punjab' },
  MYS: { en: 'Mysore', de: 'Mysore' },
  SIA: { en: 'Siam', de: 'Siam' },
  MSA: { en: 'Malaya', de: 'Malaya' },
  AZT: { en: 'Aztec', de: 'Azteken' },
  INC: { en: 'Inca', de: 'Inka' },
  ICE: { en: 'Iceland', de: 'Island' },
  SCO: { en: 'Scotland', de: 'Schottland' },
  IRE: { en: 'Ireland', de: 'Irland' },
  SAX: { en: 'Saxony', de: 'Sachsen' },
  HES: { en: 'Hesse', de: 'Hessen' },
  TIM: { en: 'Timurids', de: 'Timuriden' },
  TRS: { en: 'Transoxiana', de: 'Transoxanien' },
  OIR: { en: 'Oirat', de: 'Oiraten' },
  CRI: { en: 'Crimea', de: 'Krim' },
  KRY: { en: 'Gilan', de: 'Gilan' },
  CRI: { en: 'Crimea', de: 'Krim' },
  GOL: { en: 'Great Horde', de: 'Große Horde' },
  NOG: { en: 'Nogai', de: 'Nogai' },
  SIB: { en: 'Sibir', de: 'Sibir' },
  LOT: { en: 'Lotharingia', de: 'Lothringen' }
};

const BUILTIN_BUILDING_COSTS = {
  marketplace: 100,
  workshop: 100,
  temple: 100,
  barracks: 100,
  shipyard: 100,
  coastal_defence: 100,
  courthouse: 100,
  dock: 100,
  fort_15th: 200,
  regimental_camp: 200,
  naval_battery: 200,
  university: 200,
  town_hall: 200,
  cathedral: 300,
  trade_depot: 300,
  grand_shipyard: 300,
  training_fields: 300,
  drydock: 300,
  fort_16th: 400,
  stock_exchange: 400,
  counting_house: 400,
  conscription_center: 400,
  wharf: 500,
  weapons: 500,
  textile: 500,
  plantations: 500,
  tradecompany: 500,
  farm_estate: 500,
  mills: 500,
  furnace: 500,
  ramparts: 500,
  soldier_households: 500,
  impressment_offices: 500,
  state_house: 500,
  fort_17th: 600,
  fort_18th: 800
};

export const BUILTIN_EU4_BASELINE = {
  landSharePrivileges: [
    'estate_church_inwards_perfection',
    'estate_ghulams_special_privilege',
    'estate_janissary_hereditary_ranks',
    'estate_janissary_recruited_by_merit',
    'estate_maratha_levies',
    'estate_maratha_special_privilege',
    'estate_nobles_decentralized_tribe',
    'estate_nobles_levies',
    'estate_nobles_tribe_unification'
  ],
  religious_icon_order: [
    'icon_michael',
    'icon_eleusa',
    'icon_pancreator',
    'icon_nicholas',
    'icon_climacus'
  ],
  categories: {
    ideas: {
      // Standard EU4 1.37 Military & Military-Adjacent Idea Groups
      quality_ideas: {
        start: {},
        slots: [
          { infantry_power: 0.1 },
          { army_tradition: 0.5 },
          { cavalry_power: 0.1 },
          {},
          {},
          { infantry_cost: -0.1 },
          { artillery_power: 0.1 }
        ],
        bonus: { discipline: 0.05 }
      },
      offensive_ideas: {
        start: {},
        slots: [
          { leader_land_shock: 1 },
          { global_regiment_recruit_speed: -0.1 },
          { leader_land_fire: 1 },
          { prestige_from_land: 1.0 },
          { siege_ability: 0.2 },
          { land_forcelimit_modifier: 0.2 },
          { discipline: 0.05 }
        ],
        bonus: { recover_army_morale_speed: 0.05 }
      },
      defensive_ideas: {
        start: {},
        slots: [
          { army_tradition: 1.0 },
          { land_morale: 0.15 },
          { movement_speed: 0.1 },
          { land_maintenance_modifier: -0.05 },
          { defensiveness: 0.2 },
          { reinforce_speed: 0.33 },
          { land_attrition: -0.25 }
        ],
        bonus: { hostile_attrition: 1 }
      },
      quantity_ideas: {
        start: {},
        slots: [
          { global_manpower_modifier: 0.33 },
          { manpower_recovery_speed: 0.2 },
          { global_regiment_cost: -0.1 },
          { land_maintenance_modifier: -0.05 },
          { garrison_size: 0.25 },
          { land_attrition: -0.1 },
          { global_supply_limit_modifier: 0.33 }
        ],
        bonus: { land_forcelimit_modifier: 0.33 }
      },
      aristocracy_ideas: {
        start: {},
        slots: [
          { cavalry_power: 0.15, cavalry_cost: -0.2 },
          { leader_siege: 1 },
          { global_manpower_modifier: 0.15 },
          {},
          { army_tradition_decay: -0.01 },
          {},
          { mercenary_manpower: 0.2 }
        ],
        bonus: { leader_land_fire: 1 }
      },
      plutocracy_ideas: {
        start: {},
        slots: [
          { mercenary_discipline: 0.05 },
          { land_morale: 0.1 },
          {},
          { global_manpower_modifier: 0.15 },
          {},
          {},
          {}
        ],
        bonus: {}
      },
      horde_gov_ideas: {
        start: {},
        slots: [
          { cavalry_power: 0.25 },
          { cavalry_cost: -0.33 },
          {},
          { land_attrition: -0.2 },
          { cav_to_inf_ratio: 0.25 },
          {},
          {}
        ],
        bonus: {}
      },
      theocracy_gov_ideas: {
        start: {},
        slots: [
          { global_manpower_modifier: 0.15 },
          { land_morale: 0.1 },
          {},
          { fire_damage_received: -0.1 },
          {},
          {},
          {}
        ],
        bonus: {}
      },
      divine_ideas: {
        start: {},
        slots: [
          { global_manpower_modifier: 0.15 },
          { land_morale: 0.1 },
          {},
          { fire_damage_received: -0.1 },
          {},
          {},
          {}
        ],
        bonus: {}
      },
      mercenary_ideas: {
        start: {},
        slots: [
          { mercenary_manpower: 0.5 },
          { mercenary_cost: -0.25 },
          { mercenary_discipline: 0.05 },
          { merc_maintenance_modifier: -0.25 },
          {},
          { infantry_power: 0.1 },
          {}
        ],
        bonus: { mercenary_discipline: 0.025 }
      },
      indigenous_ideas: {
        start: {},
        slots: [
          { land_morale: 0.15 },
          {},
          {},
          { defensiveness: 0.2 },
          {},
          {},
          {}
        ],
        bonus: {}
      },
      administrative_ideas: {
        start: {},
        slots: [
          { mercenary_cost: -0.1 },
          {},
          { merc_maintenance_modifier: -0.15 },
          {},
          {},
          {},
          {}
        ],
        bonus: {}
      },
      influence_ideas: {
        start: {},
        slots: [{}, {}, {}, {}, {}, { vassal_forcelimit_bonus: 1.0 }, {}],
        bonus: {}
      },
      // Major National Ideas (EU4 1.37)
      PRU_ideas: {
        start: { army_tradition: 0.5, infantry_power: 0.2 },
        slots: [
          { army_tradition_decay: -0.01 },
          {},
          { global_manpower_modifier: 0.2 },
          { land_morale: 0.2 },
          {},
          {},
          { global_regiment_recruit_speed: -0.1 }
        ],
        bonus: { discipline: 0.05 }
      },
      BRA_ideas: {
        start: { army_tradition: 0.5, infantry_power: 0.2 },
        slots: [
          { army_tradition_decay: -0.01 },
          {},
          { global_manpower_modifier: 0.2 },
          { land_morale: 0.2 },
          {},
          {},
          { global_regiment_recruit_speed: -0.1 }
        ],
        bonus: { discipline: 0.05 }
      },
      POL_ideas: {
        start: { cavalry_cost: -0.1, infantry_power: 0.1 },
        slots: [
          {},
          { global_manpower_modifier: 0.25 },
          {},
          { cavalry_power: 0.3 },
          { discipline: 0.05 },
          { land_morale: 0.15 },
          {}
        ],
        bonus: { cav_to_inf_ratio: 0.25 }
      },
      PLC_ideas: {
        start: { cavalry_cost: -0.1, infantry_power: 0.1 },
        slots: [
          {},
          { global_manpower_modifier: 0.25 },
          {},
          { cavalry_power: 0.3 },
          { discipline: 0.05 },
          { land_morale: 0.15 },
          {}
        ],
        bonus: { cav_to_inf_ratio: 0.25 }
      },
      UKR_ideas: {
        start: { global_manpower_modifier: 0.25, land_morale: 0.1 },
        slots: [
          {},
          { infantry_power: 0.1 },
          {},
          { cavalry_power: 0.2 },
          {},
          { artillery_power: 0.1 },
          {}
        ],
        bonus: { discipline: 0.05 }
      },
      RUS_ideas: {
        start: { global_manpower_modifier: 0.33 },
        slots: [
          { land_forcelimit_modifier: 0.5 },
          { infantry_cost: -0.1 },
          { artillery_cost: -0.1, artillery_power: 0.1 },
          {},
          { land_morale: 0.1 },
          {},
          { fire_damage_received: -0.1 }
        ],
        bonus: { army_tradition: 0.5 }
      },
      MOS_ideas: {
        start: { shock_damage: 0.1 },
        slots: [
          { global_manpower_modifier: 0.33 },
          {},
          { infantry_cost: -0.2 },
          {},
          { land_forcelimit_modifier: 0.5 },
          {},
          {}
        ],
        bonus: { artillery_power: 0.1 }
      },
      TUR_ideas: {
        start: { discipline: 0.05 },
        slots: [
          {},
          { global_manpower_modifier: 0.2 },
          { cavalry_power: 0.15 },
          {},
          { land_forcelimit_modifier: 0.33 },
          {},
          {}
        ],
        bonus: { artillery_fire: 0.1 }
      },
      FRA_ideas: {
        start: { global_manpower_modifier: 0.2 },
        slots: [
          {},
          { land_morale: 0.2 },
          {},
          {},
          {},
          { discipline: 0.05 },
          { artillery_power: 0.1 }
        ],
        bonus: { siege_ability: 0.1 }
      },
      SWE_ideas: {
        start: { infantry_power: 0.2, mercenary_cost: -0.15 },
        slots: [
          { merc_maintenance_modifier: -0.15 },
          { global_manpower_modifier: 0.2 },
          { discipline: 0.05 },
          {},
          {},
          { manpower_recovery_speed: 0.2 },
          { leader_land_shock: 1 }
        ],
        bonus: { land_forcelimit_modifier: 0.25 }
      },
      SCA_ideas: {
        start: { infantry_power: 0.2, shock_damage: 0.1 },
        slots: [
          {},
          { land_morale: 0.15 },
          { discipline: 0.05 },
          {},
          { global_manpower_modifier: 0.25 },
          {},
          {}
        ],
        bonus: { land_forcelimit_modifier: 0.2 }
      },
      HAB_ideas: {
        start: { land_morale: 0.1 },
        slots: [
          {},
          {},
          { discipline: 0.03 },
          {},
          { reinforce_speed: 0.3 },
          {},
          {}
        ],
        bonus: { land_forcelimit_modifier: 0.2 }
      },
      PER_ideas: {
        start: { cavalry_power: 0.15, land_morale: 0.15 },
        slots: [
          {},
          { manpower_recovery_speed: 0.2 },
          {},
          {},
          { discipline: 0.05 },
          {},
          {}
        ],
        bonus: { artillery_power: 0.1 }
      },
      MUG_ideas: {
        start: { cavalry_power: 0.2 },
        slots: [
          {},
          {},
          {},
          {},
          { artillery_cost: -0.15, fire_damage: 0.1 },
          {},
          { discipline: 0.05 }
        ],
        bonus: { global_manpower_modifier: 0.2 }
      },
      JAP_ideas: {
        start: { discipline: 0.05, land_morale: 0.1 },
        slots: [
          {},
          { infantry_power: 0.15 },
          {},
          {},
          { global_manpower_modifier: 0.2 },
          {},
          {}
        ],
        bonus: { land_forcelimit_modifier: 0.2 }
      },
      ODA_ideas: {
        start: { infantry_power: 0.1, land_morale: 0.1 },
        slots: [
          {},
          { fire_damage: 0.1 },
          {},
          { infantry_cost: -0.1 },
          { leader_land_fire: 1, leader_land_shock: 1 },
          {},
          { siege_ability: 0.1 }
        ],
        bonus: { leader_siege: 1 }
      },
      SPA_ideas: {
        start: { land_morale: 0.15 },
        slots: [
          {},
          {},
          { discipline: 0.05 },
          {},
          { artillery_fire: 1.0 },
          {},
          {}
        ],
        bonus: {}
      },
      CAS_ideas: {
        start: { land_morale: 0.15 },
        slots: [{}, {}, { discipline: 0.05 }, {}, {}, {}, {}],
        bonus: {}
      },
      GBR_ideas: {
        start: {},
        slots: [{}, {}, {}, {}, { discipline: 0.05 }, {}, {}],
        bonus: {}
      },
      ENG_ideas: {
        start: { infantry_power: 0.1 },
        slots: [{}, {}, {}, {}, { discipline: 0.05 }, {}, {}],
        bonus: {}
      },
      YUA_ideas: {
        start: { cavalry_power: 0.2, cav_to_inf_ratio: 0.25 },
        slots: [
          { manpower_recovery_speed: 0.2 },
          {},
          { movement_speed: 0.1 },
          {},
          { shock_damage: 0.1 },
          {},
          {}
        ],
        bonus: { discipline: 0.05 }
      },
      MCH_ideas: {
        start: { land_maintenance_modifier: -0.1, cavalry_power: 0.15 },
        slots: [{}, { global_manpower_modifier: 0.2 }, { shock_damage: 0.1 }, {}, {}, {}, {}],
        bonus: { discipline: 0.05 }
      },
      QNG_ideas: {
        start: { land_maintenance_modifier: -0.1, cavalry_power: 0.15 },
        slots: [{}, { global_manpower_modifier: 0.2 }, { shock_damage: 0.1 }, {}, {}, {}, {}],
        bonus: { discipline: 0.05 }
      },
      BYZ_ideas: {
        start: { land_morale: 0.1 },
        slots: [{}, { discipline: 0.05 }, {}, { global_manpower_modifier: 0.2 }, {}, {}, {}],
        bonus: { land_forcelimit_modifier: 0.2 }
      },
      PAP_ideas: {
        start: { discipline: 0.05 },
        slots: [{}, {}, {}, {}, {}, { land_morale: 0.1 }, {}],
        bonus: {}
      },
      ARB_ideas: {
        start: { cavalry_power: 0.15 },
        slots: [{}, { land_morale: 0.15 }, {}, { discipline: 0.05 }, {}, {}, {}],
        bonus: {}
      },
      PUN_ideas: {
        start: { cavalry_power: 0.15, land_morale: 0.1 },
        slots: [{}, {}, { discipline: 0.05 }, {}, { global_manpower_modifier: 0.2 }, {}, {}],
        bonus: {}
      },
      RJP_ideas: {
        start: { land_morale: 0.1, infantry_power: 0.1 },
        slots: [{}, {}, {}, { discipline: 0.05 }, {}, { fire_damage: 0.1 }, {}],
        bonus: { movement_speed: 0.1 }
      },
      SIA_ideas: {
        start: { cavalry_power: 0.15, cavalry_fire: 1.0 },
        slots: [{}, {}, { discipline: 0.05 }, {}, {}, {}, {}],
        bonus: { land_morale: 0.1 }
      }
    },
    policies: {
      weapon_quality_standards: { discipline: 0.05 },
      modern_firearm_techniques: { infantry_power: 0.15 },
      the_artillery_corps_act: { artillery_power: 0.1 },
      horse_artillery: { artillery_power: 0.1 },
      military_zeal_act: { land_morale: 0.1, siege_ability: 0.05 },
      field_priests: { land_morale: 0.1, recover_army_morale_speed: 0.05 },
      inspired_leaders: { shock_damage: 0.1 },
      noble_loyalty_act: { cavalry_power: 0.15 },
      the_cossack_registry: { cavalry_power: 0.15, cav_to_inf_ratio: 0.1 },
      the_militia_act: { infantry_power: 0.1 },
      local_militias: { defensiveness: 0.15, global_manpower_modifier: 0.1 },
      modern_siege_weapons: { siege_ability: 0.1, artillery_power: 0.05 },
      superior_supply_system: { land_forcelimit_modifier: 0.15, land_attrition: -0.2 },
      full_sovereignty_act: { land_forcelimit_modifier: 0.1 },
      vassal_obligations_act: { vassal_forcelimit_bonus: 1.0 },
      cultural_understanding: {},
      the_licensing_of_the_press_act: {},
      autonomous_estates: {}
    },
    religions: {
      shinto: { land_morale: 0.1 },
      sikhism: { land_morale: 0.1, military_tech_cost_modifier: -0.1 },
      tengri_pagan_reformed: { global_regiment_cost: -0.2, cav_to_inf_ratio: 0.25 },
      norse_pagan_reformed: { land_forcelimit_modifier: 0.1 },
      zoroastrian: { trade_efficiency: 0.1 },
      hinduism: {},
      orthodox: {},
      catholic: {},
      protestant: {},
      reformed: {},
      hussite: {},
      anglican: {},
      coptic: {},
      sunni: {},
      shiite: { land_morale: 0.05 },
      ibadi: {},
      confucianism: {}
    },
    religious_icons: {
      icon_michael: { discipline: 0.05, manpower_recovery_speed: 0.1 },
      icon_eleusa: { global_unrest: -3 },
      icon_pancreator: { development_cost: -0.1 },
      icon_panagia: { development_cost: -0.1 },
      icon_nicholas: { improve_relation_modifier: 0.25 },
      icon_climacus: { embrace_institution_cost: -0.25 }
    },
    church_aspects: {
      holy_sacraments_aspect: { discipline: 0.025 },
      saints_accept_prayers_aspect: { land_morale: 0.05 },
      organized_through_bishops_aspect: { development_cost: -0.05 },
      priests_may_marry_aspect: { stability_cost_modifier: -0.1 },
      adult_baptism_aspect: { global_manpower_modifier: 0.1 },
      taborite_resurgence_aspect: { land_morale: 0.1, morale_damage: 0.05 },
      regular_defenestrations_aspect: { shock_damage: 0.05 }
    },
    fervor_focus: {
      fervor_war: { land_morale: 0.1, morale_damage: 0.05 }
    },
    religious_schools: {
      jafari_school: { shock_damage: 0.1 },
      zaidi_school: { shock_damage_received: -0.1 },
      hanafi_school: {},
      hanbali_school: {},
      maliki_school: {},
      shafii_school: {},
      ismaili_school: {}
    },
    personal_deities: {
      shakti: { discipline: 0.05, siege_ability: 0.05 },
      tyr: { discipline: 0.05 },
      thor: { leader_land_shock: 1, shock_damage: 0.05 },
      vishnu: { defensiveness: 0.2 },
      surya: {}
    },
    fetishist_cults: {
      mlimo_cult: { discipline: 0.025 },
      yemoja_cult: {},
      cwezi_cult: {},
      freyja_cult: { shock_damage: 0.05 }
    },
    defender_of_faith: {
      dotf_1: { land_morale: 0.05 },
      dotf_2: { land_morale: 0.05 },
      dotf_3: { land_morale: 0.05 },
      dotf_4: { land_morale: 0.05 },
      dotf_5: { land_morale: 0.05, global_manpower_modifier: 0.2 }
    },
    advisortypes: {
      commandant: { discipline: 0.05 },
      army_reformer: { land_morale: 0.1 },
      grand_captain: { land_maintenance_modifier: -0.1 },
      recruitmaster: { global_manpower_modifier: 0.1 },
      quartermaster: { reinforce_speed: 0.33 },
      army_organiser: { land_forcelimit_modifier: 0.1 },
      fortification_expert: { defensiveness: 0.2 },
      military_engineer: { defensiveness: 0.2 }
    },
    ruler_personalities: {
      strict_personality: { discipline: 0.05 },
      inspiring_leader_personality: { land_morale: 0.05 },
      bold_fighter_personality: { leader_land_shock: 1 },
      tactical_genius_personality: { leader_land_maneuver: 1 },
      martial_educator_personality: { army_tradition: 0.5 }
    },
    ages: {
      ab_mercenary_discipline: { mercenary_discipline: 0.05 },
      ab_cavalry_armies: { cavalry_power: 0.2 },
      ab_ottoman_siege_ability: { siege_ability: 0.33 },
      ab_spanish_tercio: { shock_damage_received: -0.3 },
      ab_mughal_artillery: { artillery_power: 0.15 },
      ab_persian_reinforce: { reinforce_cost_modifier: -0.3 },
      ab_sweden_manpower: { manpower_recovery_speed: 0.35 },
      ab_manchu_banner: { special_unit_forcelimit: 0.5 },
      ab_prus_military: { fire_damage_received: -0.2 },
      ab_russian_empire: { governing_capacity_modifier: 0.33 },
      ab_austrian_morale: { morale_damage: 0.2 },
      ab_napoleonic_warfare: { artillery_levels_available_vs_fort: 3 },
      ab_backrow_artillery: { backrow_artillery_damage: 0.2 }
    },
    government_reforms: {
      militarized_republic_reform: { land_morale: 0.05 },
      elite_regiments_reform: { infantry_power: 0.05 },
      cossack_registry_reform: { cavalry_power: 0.1 }
    },
    government_mechanics: {},
    estate_privileges: {},
    estates: {},
    buildings: {},
    building_costs: { ...BUILTIN_BUILDING_COSTS },
    great_projects: {},
    hegemons: {},
    imperial_reforms: {},
    tradegoods: {},
    event_modifiers: {
      army_reform: { land_morale: 0.1 },
      military_reform: { land_morale: 0.05 },
      swedish_military_reforms: { infantry_power: 0.05, merc_maintenance_modifier: -0.1 },
      tyr_modifier: { discipline: 0.025 },
      pap_papal_swiss_guard: { mercenary_discipline: 0.05, land_morale: 0.05 },
      offensive_modifier: { shock_damage: 0.05 },
      defensive_modifier: { defensiveness: 0.15 },
      march_bonus: { global_manpower_modifier: 0.25, land_forcelimit_modifier: 0.3, defensiveness: 0.2, land_maintenance_modifier: -0.2 },
      jafari_scholar_modifier: { shock_damage: 0.1 },
      zaidi_scholar_modifier: { shock_damage_received: -0.1 }
    },
    triggered_modifiers: {},
    static_modifiers: {
      karma_just_right: { discipline: 0.05 }
    },
    parliament_issues: {}
  }
};

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function overlayModLayer(targetDb, layer) {
  if (!layer || typeof layer !== 'object') return;
  if (Array.isArray(layer.landSharePrivileges)) {
    const mergedSet = new Set(targetDb.landSharePrivileges || []);
    for (const p of layer.landSharePrivileges) mergedSet.add(p);
    targetDb.landSharePrivileges = Array.from(mergedSet).sort();
  }
  if (layer.countryNames && typeof layer.countryNames === 'object') {
    targetDb.countryNames = { ...(targetDb.countryNames || {}), ...layer.countryNames };
  }
  const srcCats = layer.categories || {};
  for (const [cat, entries] of Object.entries(srcCats)) {
    if (cat === 'religious_icon_order' && Array.isArray(entries)) {
      targetDb.religious_icon_order = [...entries];
      continue;
    }
    if (!entries || typeof entries !== 'object' || Array.isArray(entries)) continue;
    if (cat === 'localisation') {
      if (!targetDb.categories.localisation || typeof targetDb.categories.localisation !== 'object') {
        targetDb.categories.localisation = {};
      }
      for (const [langKey, langMap] of Object.entries(entries)) {
        if (!langMap || typeof langMap !== 'object' || Array.isArray(langMap)) continue;
        targetDb.categories.localisation[langKey] = {
          ...(targetDb.categories.localisation[langKey] || {}),
          ...deepClone(langMap)
        };
      }
      continue;
    }
    if (!targetDb.categories[cat]) targetDb.categories[cat] = {};
    for (const [k, v] of Object.entries(entries)) {
      targetDb.categories[cat][k] = deepClone(v);
    }
  }
}

export function buildEffectiveDb({
  vanillaFallback = null,
  localVanillaDb = null,
  pinguModDb = null,
  usePinguMod = true,
  customModDb = null
}) {
  const vanillaDb = deepClone(BUILTIN_EU4_BASELINE);
  vanillaDb.countryNames = {};
  if (vanillaFallback) overlayModLayer(vanillaDb, vanillaFallback);
  if (localVanillaDb) overlayModLayer(vanillaDb, localVanillaDb);

  const activeDb = deepClone(vanillaDb);
  if (usePinguMod && pinguModDb) {
    overlayModLayer(activeDb, pinguModDb);
  }
  if (customModDb) {
    overlayModLayer(activeDb, customModDb);
  }

  return { vanillaDb, activeDb };
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

// EU4 tags whose filename in 00_countries.txt differs from their ingame localized name.
const LOCALIZED_TAG_OVERRIDES = {
  UKR: { en: 'Ruthenia', de: 'Ruthenien' },
  MAM: { en: 'Mamluks', de: 'Mamluken' },
  HSN: { en: 'Hisn Kayfa', de: 'Hisn Kayfa' },
  TEU: { en: 'Teutonic Order', de: 'Deutscher Orden' },
  PAP: { en: 'Papal State', de: 'Kirchenstaat' },
  MOS: { en: 'Muscovy', de: 'Moskau' },
  CAS: { en: 'Castile', de: 'Kastilien' },
  VIJ: { en: 'Vijayanagar', de: 'Vijayanagar' },
  SWI: { en: 'Switzerland', de: 'Schweiz' },
  HES: { en: 'Hesse', de: 'Hessen' },
  BYZ: { en: 'Byzantium', de: 'Byzanz' },
  YUA: { en: 'Yuan', de: 'Yuan' },
  TUN: { en: 'Tunis', de: 'Tunis' },
  PLC: { en: 'Commonwealth', de: 'Polen-Litauen' },
  MUG: { en: 'Mughals', de: 'Mogulreich' },
  TIM: { en: 'Timurids', de: 'Timuriden' },
  OIR: { en: 'Oirat', de: 'Oiraten' }
};

function getCountryName(country, activeDb, lang = 'en') {
  if (country.customName) return country.customName;
  const loc = activeDb.categories?.localisation;
  if (loc) {
    if (loc[lang] && loc[lang][country.tag]) return loc[lang][country.tag];
    if (loc.en && loc.en[country.tag]) return loc.en[country.tag];
  }
  const override = LOCALIZED_TAG_OVERRIDES[country.tag];
  if (override) return override[lang] || override.en;
  if (activeDb.countryNames && activeDb.countryNames[country.tag]) {
    return activeDb.countryNames[country.tag];
  }
  const known = TAG_NAMES[country.tag];
  if (known) return known[lang] || known.en;
  return country.tag;
}

function getInfluenceTierMultiplier(influence) {
  if (influence <= 0) return 0;
  if (influence < 20) return 0.25;
  if (influence < 40) return 0.50;
  if (influence < 60) return 0.75;
  return 1.00;
}

export function calculateCountry(country, saveData, activeDb, options = {}) {
  const includeDrill = Boolean(options.includeDrill);
  const lang = options.lang || 'en';
  const cats = activeDb.categories || {};

  const sums = Object.create(null);
  const breakdowns = {
    land_morale: [],
    discipline: [],
    fire_damage: [],
    shock_damage: [],
    morale_damage: [],
    fire_damage_received: [],
    shock_damage_received: [],
    morale_damage_received: [],
    infantry_power: [],
    cavalry_power: [],
    artillery_power: [],
    infantry_fire: [],
    infantry_shock: [],
    cavalry_fire: [],
    cavalry_shock: [],
    artillery_fire: [],
    artillery_shock: [],
    land_forcelimit_modifier: [],
    land_forcelimit: [],
    forcelimit_abs: [],
    global_manpower_modifier: [],
    manpower_recovery_speed: [],
    siege_ability: [],
    military_tactics: [],
    backrow_artillery_damage: [],
    mercenary_discipline: [],
    land_maintenance_modifier: []
  };

  const addMod = (statKey, val, category, source) => {
    if (typeof val !== 'number' || Math.abs(val) < 1e-6) return;
    sums[statKey] = (sums[statKey] || 0) + val;
    if (breakdowns[statKey]) {
      breakdowns[statKey].push({ category, source, value: val });
    }
  };

  const applyModMap = (modObj, category, source, scale = 1) => {
    if (!modObj || typeof modObj !== 'object') return;
    for (const [k, v] of Object.entries(modObj)) {
      if (typeof v === 'number') {
        addMod(k, v * scale, category, source);
      }
    }
  };

  // 1. Tech Base
  const milTech = clamp(Number(country.tech?.mil ?? 3), 0, 32);
  const techRow = MIL_TECH_TABLE[milTech] || MIL_TECH_TABLE[32];
  const baseMorale = techRow.morale;
  const baseTactics = techRow.tactics;

  // 2. Dynamic Country Scaling Values (respecting loaded static_modifiers)
  const staticMods = cats.static_modifiers || {};
  if (country.prestige > 0) {
    const posPres = staticMods.positive_prestige || { land_morale: 0.10 };
    applyModMap(posPres, 'country', `Prestige (${country.prestige.toFixed(1)})`, clamp(country.prestige, 0, 100) / 100);
  } else if (country.prestige < 0) {
    const negPres = staticMods.negative_prestige || { land_morale: -0.10 };
    applyModMap(negPres, 'country', `Prestige (${country.prestige.toFixed(1)})`, Math.abs(clamp(country.prestige, -100, 0)) / 100);
  }
  if (country.armyTradition) {
    const at = clamp(country.armyTradition, 0, 100) / 100;
    const atMod = staticMods.army_tradition || { land_morale: 0.25, manpower_recovery_speed: 0.10, siege_ability: 0.05 };
    applyModMap(atMod, 'country', `Army Tradition (${country.armyTradition.toFixed(1)})`, at);
  }
  if (country.powerProjection > 0) {
    const pp = clamp(country.powerProjection, 0, 100) / 100;
    const ppMod = staticMods.power_projection || { land_morale: 0.10 };
    applyModMap(ppMod, 'country', `Power Projection (${country.powerProjection.toFixed(0)})`, pp);
  }
  if (country.absolutism > 0) {
    const abs = clamp(country.absolutism, 0, 100) / 100;
    const absMod = staticMods.absolutism || { discipline: 0.05 };
    applyModMap(absMod, 'country', `Absolutism (${country.absolutism.toFixed(0)})`, abs);
  }
  if (country.armyProfessionalism > 0) {
    const prof = clamp(country.armyProfessionalism, 0, 1);
    const profMod = staticMods.army_professionalism || { fire_damage: 0.10, shock_damage: 0.10, siege_ability: 0.20 };
    applyModMap(profMod, 'country', `Professionalism (${(prof * 100).toFixed(1)}%)`, prof);
    if (prof >= 0.8) {
      addMod('reserves_organisation', 0.50, 'country', 'Professionalism ≥ 80%');
    }
  }

  // 3. Idea Groups & National Ideas
  const ideasDb = cats.ideas || {};
  for (const [igKey, unlocked] of (country.ideaGroups || [])) {
    const ig = ideasDb[igKey];
    if (!ig) continue;
    if (ig.start && Object.keys(ig.start).length > 0) {
      applyModMap(ig.start, 'ideas', `${igKey} (Traditions)`);
    }
    const slots = Array.isArray(ig.slots) ? ig.slots : [];
    const count = Math.min(slots.length, Number(unlocked || 0));
    for (let i = 0; i < count; i++) {
      applyModMap(slots[i], 'ideas', `${igKey} #${i + 1}`);
    }
    if (Number(unlocked || 0) >= 7 && ig.bonus) {
      applyModMap(ig.bonus, 'ideas', `${igKey} (Ambition)`);
    }
  }

  // 4. Active Policies
  const policiesDb = cats.policies || {};
  for (const polKey of (country.policies || [])) {
    applyModMap(policiesDb[polKey], 'policies', polKey);
  }

  // 5. Government Reforms & Mechanics (incl. Militarization)
  const reformsDb = cats.government_reforms || {};
  for (const refKey of (country.government?.reforms || [])) {
    applyModMap(reformsDb[refKey], 'government_reforms', refKey);
  }

  const mechDb = cats.government_mechanics || {};
  for (const [powerKey, rawPower] of Object.entries(country.government?.mechanics || {})) {
    const mech = mechDb[powerKey];
    if (!mech) continue;
    const f = clamp(Number(rawPower || 0), 0, 100) / 100;
    if (mech.base) applyModMap(mech.base, 'government_mechanics', `${powerKey} (base)`);
    if (mech.scaled && f > 0) applyModMap(mech.scaled, 'government_mechanics', `${powerKey} (${(f * 100).toFixed(0)}%)`, f);
    if (mech.reverse && (1 - f) > 0) applyModMap(mech.reverse, 'government_mechanics', `${powerKey} (reverse)`, 1 - f);
  }

  // 6. Estates (Loyalty, Influence Tier & Land Share Privileges)
  const estatesDb = cats.estates || {};
  const privDb = cats.estate_privileges || {};
  const landShareSet = new Set(activeDb.landSharePrivileges || []);
  const estatesDetail = [];

  for (const est of (country.estates || [])) {
    const loyalty = Number(est.loyalty ?? 50);
    const territory = Number(est.territory ?? 0);
    const privs = est.privileges || [];
    const influence = est.influence !== null && est.influence !== undefined
      ? clamp(Number(est.influence), 0, 100)
      : clamp(10 + 0.5 * territory + Number(est.influenceModifiersSum || 0) + 5 * privs.length, 0, 100);
    const infMult = getInfluenceTierMultiplier(influence);
    const state = loyalty >= 60 ? 'happy' : (loyalty >= 30 ? 'neutral' : 'angry');

    const estEntry = estatesDb[est.type];
    if (estEntry) {
      if (estEntry[state] && infMult > 0) {
        applyModMap(estEntry[state], 'estates', `${est.type} (${state}, ${influence.toFixed(0)}% inf)`, infMult);
      }
      if (estEntry.land_ownership && territory > 0) {
        applyModMap(estEntry.land_ownership, 'estates', `${est.type} (land ${territory.toFixed(1)}%)`, territory / 100);
      }
    }

    for (const pKey of privs) {
      const pEntry = privDb[pKey];
      if (!pEntry) continue;
      if (pEntry.flatMods || pEntry.landShareMods) {
        if (pEntry.flatMods) applyModMap(pEntry.flatMods, 'estate_privileges', pKey);
        if (pEntry.landShareMods && territory > 0) {
          applyModMap(pEntry.landShareMods, 'estate_privileges', `${pKey} (${territory.toFixed(1)}% land)`, territory / 100);
        }
      } else if (landShareSet.has(pKey)) {
        if (territory > 0) {
          applyModMap(pEntry, 'estate_privileges', `${pKey} (${territory.toFixed(1)}% land)`, territory / 100);
        }
      } else {
        applyModMap(pEntry, 'estate_privileges', pKey);
      }
    }

    estatesDetail.push({
      type: est.type,
      loyalty,
      influence,
      territory,
      state,
      infMult,
      privileges: privs
    });
  }

  // 7. Religions (Zero Double-Counting)
  const appliedReligionKeys = new Set();
  const relDb = cats.religions || {};
  if (country.religion && relDb[country.religion]) {
    applyModMap(relDb[country.religion], 'religions', country.religion);
    appliedReligionKeys.add(country.religion);
  }
  if (country.secondaryReligion && relDb[country.secondaryReligion]) {
    applyModMap(relDb[country.secondaryReligion], 'religions', `Syncretic: ${country.secondaryReligion}`);
    appliedReligionKeys.add(country.secondaryReligion);
  }

  // Orthodox Icons
  if (country.religion === 'orthodox' && country.currentIcon !== null && country.currentIcon !== undefined && country.currentIcon !== -1) {
    const iconOrder = activeDb.religious_icon_order || cats.religious_icon_order || BUILTIN_EU4_BASELINE.religious_icon_order;
    const iconsDb = cats.religious_icons || {};
    let iconKey = null;
    if (typeof country.currentIcon === 'number' && iconOrder[country.currentIcon]) {
      iconKey = iconOrder[country.currentIcon];
    } else if (typeof country.currentIcon === 'string') {
      iconKey = country.currentIcon;
    }
    if (iconKey && iconsDb[iconKey] && !appliedReligionKeys.has(iconKey)) {
      applyModMap(iconsDb[iconKey], 'religions', `Orthodox Icon: ${iconKey}`);
      appliedReligionKeys.add(iconKey);
    }
  }

  // Church Aspects
  const aspectsDb = cats.church_aspects || {};
  for (const asp of (country.churchAspects || [])) {
    if (!appliedReligionKeys.has(asp) && aspectsDb[asp]) {
      applyModMap(aspectsDb[asp], 'religions', `Aspect: ${asp}`);
      appliedReligionKeys.add(asp);
    }
  }

  // Reformed Fervor
  const fervorDb = cats.fervor_focus || {};
  for (const fv of (country.fervorActive || [])) {
    if (!appliedReligionKeys.has(fv) && fervorDb[fv]) {
      applyModMap(fervorDb[fv], 'religions', `Fervor: ${fv}`);
      appliedReligionKeys.add(fv);
    }
  }

  // Islamic Schools & Piety
  if (country.religiousSchool) {
    const schoolsDb = cats.religious_schools || {};
    if (schoolsDb[country.religiousSchool] && !appliedReligionKeys.has(country.religiousSchool)) {
      applyModMap(schoolsDb[country.religiousSchool], 'religions', `School: ${country.religiousSchool}`);
      appliedReligionKeys.add(country.religiousSchool);
      appliedReligionKeys.add(`${country.religiousSchool.replace('_school', '')}_scholar_modifier`);
    }
  }
  if (country.piety !== null && country.piety !== undefined && ['sunni', 'shiite', 'ibadi'].includes(country.religion)) {
    if (country.piety < 0) {
      const negPiety = staticMods.negative_piety || { land_morale: 0.10 };
      applyModMap(negPiety, 'religions', `Mysticism (${(country.piety * 100).toFixed(0)}%)`, Math.abs(clamp(country.piety, -1, 0)));
    } else if (country.piety > 0) {
      const posPiety = staticMods.positive_piety || { global_manpower_modifier: 0.20 };
      applyModMap(posPiety, 'religions', `Legalism (${(country.piety * 100).toFixed(0)}%)`, clamp(country.piety, 0, 1));
    }
  }

  // Buddhist Karma
  if (country.karma !== null && country.karma !== undefined && ['buddhism', 'vajrayana', 'mahayana'].includes(country.religion)) {
    if (country.karma >= -25 && country.karma <= 25) {
      const karmaMod = staticMods.karma_just_right || { discipline: 0.05 };
      applyModMap(karmaMod, 'religions', `Balanced Karma (${country.karma.toFixed(0)})`);
      appliedReligionKeys.add('karma_just_right');
    } else if (country.karma < -25 && staticMods.karma_too_low) {
      applyModMap(staticMods.karma_too_low, 'religions', `Low Karma (${country.karma.toFixed(0)})`);
      appliedReligionKeys.add('karma_too_low');
    } else if (country.karma > 25 && staticMods.karma_too_high) {
      applyModMap(staticMods.karma_too_high, 'religions', `High Karma (${country.karma.toFixed(0)})`);
      appliedReligionKeys.add('karma_too_high');
    }
  }

  // Personal Deities
  if (country.personalDeity) {
    const deityDb = cats.personal_deities || {};
    if (deityDb[country.personalDeity] && !appliedReligionKeys.has(country.personalDeity)) {
      applyModMap(deityDb[country.personalDeity], 'religions', `Deity: ${country.personalDeity}`);
      appliedReligionKeys.add(country.personalDeity);
    }
  }

  // Fetishist Cults
  if (country.activeCult) {
    const cultDb = cats.fetishist_cults || {};
    if (cultDb[country.activeCult] && !appliedReligionKeys.has(country.activeCult)) {
      applyModMap(cultDb[country.activeCult], 'religions', `Cult: ${country.activeCult}`);
      appliedReligionKeys.add(country.activeCult);
    }
  }

  // Defender of the Faith
  const isDotf = Boolean(saveData.religionDefenders && saveData.religionDefenders[country.religion] === country.tag);
  if (isDotf) {
    const sameFaithCount = (saveData.countries || []).filter((other) => other.religion === country.religion && (other.numCities > 0 || other.isDemo)).length;
    const dotfTier = sameFaithCount >= 20 ? 5 : (sameFaithCount >= 10 ? 4 : (sameFaithCount >= 5 ? 3 : (sameFaithCount >= 2 ? 2 : 1)));
    const dotfKey = `dotf_${dotfTier}`;
    const dotfDb = cats.defender_of_faith || BUILTIN_EU4_BASELINE.categories.defender_of_faith;
    let dotfMods = null;
    let dotfLabel = `Defender of Faith (Tier ${dotfTier})`;
    for (const [dk, dv] of Object.entries(dotfDb)) {
      if (dv && typeof dv === 'object' && dv.modifier && typeof dv.range_from === 'number' && typeof dv.range_to === 'number') {
        if (sameFaithCount >= dv.range_from && sameFaithCount < dv.range_to) {
          dotfMods = dv.modifier;
          dotfLabel = `Defender of Faith (${dk})`;
          appliedReligionKeys.add(dk);
          break;
        }
      }
    }
    if (!dotfMods) {
      dotfMods = dotfDb[`defender_of_faith_${dotfTier}`]?.modifier || dotfDb[dotfKey] || { land_morale: 0.05 };
    }
    applyModMap(dotfMods, 'religions', dotfLabel);
    appliedReligionKeys.add('defender_of_faith');
    appliedReligionKeys.add(dotfKey);
  }

  // 8. Monuments (Great Projects Tier 1-3)
  const gpDb = cats.great_projects || {};
  const ownedProvIds = new Set((country.provinces || []).map((p) => p.id));
  const monumentsDetail = [];
  for (const gpInfo of Object.values(saveData.greatProjects || {})) {
    if (!gpInfo || gpInfo.tier < 1 || !ownedProvIds.has(gpInfo.province)) continue;
    const tierKey = `t${clamp(gpInfo.tier, 1, 3)}`;
    const gpEntry = gpDb[gpInfo.key];
    const mods = gpEntry ? gpEntry[tierKey] : null;
    if (mods) {
      applyModMap(mods, 'great_projects', `${gpInfo.key} (Tier ${gpInfo.tier})`);
    }
    monumentsDetail.push({ key: gpInfo.key, tier: gpInfo.tier, province: gpInfo.province, mods: mods || {} });
  }

  // 9. Hegemons
  const hegDb = cats.hegemons || {};
  if (country.hegemon && hegDb[country.hegemon.type]) {
    const hDef = hegDb[country.hegemon.type];
    const prog = clamp(Number(country.hegemon.progress ?? 100), 0, 100);
    if (hDef.base) applyModMap(hDef.base, 'hegemons', `${country.hegemon.type} (base)`);
    if (hDef.scale && prog > 0) applyModMap(hDef.scale, 'hegemons', `${country.hegemon.type} (${prog.toFixed(0)}%)`, prog / 100);
    if (hDef.max && prog >= 100) applyModMap(hDef.max, 'hegemons', `${country.hegemon.type} (100% max)`);
  }

  // 10. Trade Goods (Trading In >= 20% market share)
  const tgDb = cats.tradegoods || {};
  const tgOrder = saveData.tradeGoodOrder || [];
  const tgTotals = saveData.tradeGoodTotals || [];
  const tradingInGoods = new Set(country.tradingInGoods || []);
  for (let idx = 0; idx < tgOrder.length; idx++) {
    const total = Number(tgTotals[idx] || 0);
    const mine = Number((country.traded || [])[idx] || 0);
    if (total > 0 && mine / total >= 0.20) {
      tradingInGoods.add(tgOrder[idx]);
    }
  }
  for (const goodKey of tradingInGoods) {
    if (tgDb[goodKey]?.trading_in) {
      applyModMap(tgDb[goodKey].trading_in, 'tradegoods', `Trading in ${goodKey}`);
    }
  }

  // 11. HRE & Celestial Empire
  const impDb = cats.imperial_reforms || {};
  const empire = saveData.empire || {};
  if (!empire.dismantled) {
    const isEmperor = empire.emperor === country.tag;
    const isElector = country.isElector || (empire.electors || []).includes(country.tag);
    const isMember = country.inHre || isEmperor || isElector;
    const princes = Number(empire.princesCount || 0);

    for (const refKey of (empire.passedReforms || [])) {
      const ref = impDb[refKey];
      if (!ref) continue;
      if (isEmperor) {
        if (ref.emperor) applyModMap(ref.emperor, 'imperial_reforms', `${refKey} (Emperor)`);
        if (ref.emperor_per_prince && princes > 0) {
          applyModMap(ref.emperor_per_prince, 'imperial_reforms', `${refKey} (${princes} princes)`, princes);
        }
      }
      if (isElector) {
        if (ref.elector) applyModMap(ref.elector, 'imperial_reforms', `${refKey} (Elector)`);
        if (ref.elector_per_prince && princes > 0) {
          applyModMap(ref.elector_per_prince, 'imperial_reforms', `${refKey} (Elector x${princes})`, princes);
        }
      }
      if (isMember && ref.member) {
        applyModMap(ref.member, 'imperial_reforms', `${refKey} (Member)`);
      }
    }
  }

  const ce = saveData.celestialEmpire || {};
  if (ce.emperor === country.tag) {
    const mandate = clamp(Number(ce.mandate ?? 50), 0, 100);
    if (mandate < 50) {
      const negMandate = staticMods.negative_mandate || { fire_damage_received: 0.50, shock_damage_received: 0.50 };
      applyModMap(negMandate, 'celestial_empire', `Low Mandate (${mandate.toFixed(0)})`, (50 - mandate) / 50);
    } else if (mandate > 50 && staticMods.positive_mandate) {
      applyModMap(staticMods.positive_mandate, 'celestial_empire', `High Mandate (${mandate.toFixed(0)})`, (mandate - 50) / 50);
    }
    for (const refKey of (ce.passedReforms || [])) {
      if (impDb[refKey]?.emperor) applyModMap(impDb[refKey].emperor, 'celestial_empire', refKey);
    }
  }

  // 12. March Bonus & Subject Forcelimit Contributions
  const deps = saveData.dependencies || [];
  const devByTag = new Map((saveData.countries || []).map((c) => [c.tag, Number(c.rawDevelopment || c.development || 0)]));
  const subjectFlByTag = options.subjectFlByTag || null;
  const subjectFlEntries = [];
  let isMarch = false;
  let overlordTag = '';

  for (const dep of deps) {
    if (dep.subject === country.tag && dep.type === 'march') {
      const overlordDev = devByTag.get(dep.overlord) || 0;
      if (overlordDev > 0 && Number(country.rawDevelopment || country.development || 0) < 0.25 * overlordDev) {
        isMarch = true;
        overlordTag = dep.overlord;
      }
    }
    if (dep.overlord === country.tag) {
      const subFl = subjectFlByTag ? Number(subjectFlByTag.get(dep.subject) || 0) : 0;
      const stDef = cats.subject_types?.[dep.type];
      let flat = 0;
      let sharePct = 0;
      if (stDef && typeof stDef === 'object') {
        sharePct = Number(stDef.forcelimit_to_overlord || 0);
        for (const modKey of (stDef.overlord_modifiers || [])) {
          const sm = staticMods[modKey];
          if (sm && typeof sm.land_forcelimit === 'number') {
            flat += sm.land_forcelimit;
          }
        }
        // Colony flat bonus fallback if static modifier is not defined in loaded static_modifiers
        if (flat === 0 && (dep.type === 'colony' || dep.type === 'crown_colony' || dep.type === 'private_enterprise' || dep.type === 'self_governing_colony')) {
          flat = 5;
        }
      } else {
        if (dep.type === 'vassal' || dep.type === 'client_vassal') { flat = 1; sharePct = 0.10; }
        else if (dep.type === 'march' || dep.type === 'client_march') { flat = 1; sharePct = 0.20; }
        else if (dep.type === 'colony' || dep.type === 'crown_colony' || dep.type === 'private_enterprise' || dep.type === 'self_governing_colony') { flat = 5; sharePct = 0; }
      }
      if (flat > 0 || sharePct > 0) {
        subjectFlEntries.push({ tag: dep.subject, type: dep.type, value: flat + sharePct * subFl });
      }
    }
  }
  if (isMarch) {
    const marchMods = staticMods.march_bonus || cats.event_modifiers?.march_bonus || BUILTIN_EU4_BASELINE.categories.event_modifiers.march_bonus;
    applyModMap(marchMods, 'subjects', `March of ${overlordTag}`);
  }

  // 13. Age Abilities, Advisors, Ruler Personalities & Event/Triggered/Static Modifiers
  const agesDb = cats.ages || {};
  for (const abKey of (country.activeAgeAbilities || [])) {
    applyModMap(agesDb[abKey], 'ages', abKey);
  }

  const advDb = cats.advisortypes || {};
  for (const adv of (country.advisors || [])) {
    applyModMap(advDb[adv.type], 'advisortypes', `${adv.type} (Lv.${adv.skill || 1})`);
  }

  const persDb = cats.ruler_personalities || BUILTIN_EU4_BASELINE.categories.ruler_personalities;
  for (const pKey of (country.rulerPersonalities || [])) {
    applyModMap(persDb[pKey], 'ruler', pKey);
  }

  const eventDb = cats.event_modifiers || {};
  const trigDb = cats.triggered_modifiers || {};
  const staticDb = cats.static_modifiers || {};
  const parlDb = cats.parliament_issues || {};
  const unresolvedModifiers = [];
  const seenMods = new Set();

  for (const modKey of (country.modifiers || [])) {
    if (appliedReligionKeys.has(modKey)) continue;
    if (seenMods.has(modKey)) continue;
    seenMods.add(modKey);
    const modDef = eventDb[modKey] || trigDb[modKey] || staticDb[modKey] || parlDb[modKey];
    if (modDef) {
      applyModMap(modDef, 'modifiers', modKey);
    } else {
      unresolvedModifiers.push(modKey);
    }
  }

  // 14. Province Forcelimit & Buildings Calculation
  const bldDb = cats.buildings || {};
  let provinceFlSum = 0;
  let listedProvDevSum = 0;
  let autonomyDevFromProvs = 0;
  let buildingFlSum = 0;
  let tradeGoodFlSum = 0;
  let infraFlSum = 0;
  let calcManpowerBase = 0;
  let taxDevSum = 0;
  let prodDevSum = 0;
  let mpDevSum = 0;
  let buildingCount = 0;
  let buildingValueSum = 0;
  const buildingCostsDb = cats.building_costs || {};
  const infraFlPerLvl = Number(staticMods.expanded_infrastructure?.land_forcelimit ?? 0.25);

  for (const prov of (country.provinces || [])) {
    const autonomyFactor = 1 - clamp(Number(prov.localAutonomy || 0), 0, 100) / 100;
    const provDev = Number(prov.baseTax || 0) + Number(prov.baseProduction || 0) + Number(prov.baseManpower || 0);
    listedProvDevSum += provDev;
    autonomyDevFromProvs += provDev * autonomyFactor;
    taxDevSum += Number(prov.baseTax || 0);
    prodDevSum += Number(prov.baseProduction || 0);
    mpDevSum += Number(prov.baseManpower || 0);
    for (const bKey of (prov.buildings || [])) {
      buildingCount++;
      buildingValueSum += Number(buildingCostsDb[bKey] ?? BUILTIN_BUILDING_COSTS[bKey] ?? 0);
    }
    const baseFl = 0.1 * provDev;
    const tgFl = Number(tgDb[prov.tradeGoods]?.province?.land_forcelimit || 0);
    const infraFl = Number(prov.expandInfrastructure || 0) * infraFlPerLvl;
    let bldFl = 0;
    let localMpMod = 0;
    let localMpFlat = 0;

    for (const bKey of (prov.buildings || [])) {
      const bMods = bldDb[bKey];
      if (!bMods) continue;
      if (bMods.land_forcelimit) bldFl += bMods.land_forcelimit;
      if (bMods.local_manpower_modifier) localMpMod += bMods.local_manpower_modifier;
      if (bMods.local_manpower) localMpFlat += bMods.local_manpower * 1000;
    }

    provinceFlSum += baseFl * autonomyFactor;
    tradeGoodFlSum += tgFl * autonomyFactor;
    infraFlSum += infraFl * autonomyFactor;
    buildingFlSum += bldFl * autonomyFactor;
    calcManpowerBase += ((Number(prov.baseManpower || 0) * 250 + localMpFlat) * (1 + localMpMod)) * autonomyFactor;
  }

  // Use EU4's exact autonomy-adjusted country.development for real savegames
  // (accounts for territory/half-state minimum autonomy floors not stored in province local_autonomy)
  const saveAutonomyDev = Number(country.development || 0);
  if (!country.isDemo && saveAutonomyDev > 0 && listedProvDevSum > 0) {
    provinceFlSum = 0.1 * saveAutonomyDev;
    if (autonomyDevFromProvs > saveAutonomyDev) {
      const autonomyScale = clamp(saveAutonomyDev / autonomyDevFromProvs, 0, 1);
      tradeGoodFlSum *= autonomyScale;
      infraFlSum *= autonomyScale;
      buildingFlSum *= autonomyScale;
    }
  }

  // Fallback for Demo mode where only sample provinces are listed
  const totalCountryDev = Number(country.rawDevelopment || country.development || 0);
  if (totalCountryDev > listedProvDevSum + 1) {
    provinceFlSum += 0.1 * (totalCountryDev - listedProvDevSum);
  }

  const isSubject = deps.some((dep) => dep.subject === country.tag);
  const vassalFlBonus = Number(sums.vassal_forcelimit_bonus || 0);

  addMod('land_forcelimit', 6, 'base', 'Base Capital Forcelimit');
  if (isSubject) {
    const subjPenalty = Number(staticMods.subject_nation?.land_forcelimit ?? -3);
    if (subjPenalty !== 0) addMod('land_forcelimit', subjPenalty, 'subjects', 'Subject Nation Penalty');
  }
  if (provinceFlSum > 0) addMod('land_forcelimit', provinceFlSum, 'provinces', 'Province Development');
  if (tradeGoodFlSum > 0) addMod('land_forcelimit', tradeGoodFlSum, 'tradegoods', 'Province Trade Goods (Grain, etc.)');
  if (infraFlSum > 0) addMod('land_forcelimit', infraFlSum, 'provinces', 'Expand Infrastructure');
  if (buildingFlSum > 0) addMod('land_forcelimit', buildingFlSum, 'buildings', 'Regimental Camps & Conscription Centers');
  for (const sub of subjectFlEntries) {
    const val = sub.value * (1 + vassalFlBonus);
    if (val > 0) addMod('land_forcelimit', val, 'subjects', `Subject: ${sub.tag} (${sub.type})`);
  }

  const totalFlatFl = Number(sums.land_forcelimit || 6);
  const flMod = Number(sums.land_forcelimit_modifier || 0);
  const forcelimit = Math.max(1, totalFlatFl * (1 + flMod));

  // Build unified absolute Forcelimit breakdown (all entries in regiments)
  breakdowns.forcelimit_abs = breakdowns.land_forcelimit.map((item) => ({ ...item }));
  for (const modItem of breakdowns.land_forcelimit_modifier) {
    const sign = modItem.value >= 0 ? '+' : '';
    breakdowns.forcelimit_abs.push({
      category: modItem.category,
      source: `${modItem.source} (${sign}${(modItem.value * 100).toFixed(0)}%)`,
      value: totalFlatFl * modItem.value
    });
  }

  // 15. Optional Avg. Drill
  const avgDrill = clamp(Number(country.army?.avgDrill || 0), 0, 100);
  if (includeDrill && avgDrill > 0) {
    const f = avgDrill / 100;
    const drillLabel = `Avg. Drill (${avgDrill.toFixed(1)}%)`;
    addMod('fire_damage', 0.10 * f, 'drill', drillLabel);
    addMod('shock_damage', 0.10 * f, 'drill', drillLabel);
    addMod('fire_damage_received', -0.25 * f, 'drill', drillLabel);
    addMod('shock_damage_received', -0.25 * f, 'drill', drillLabel);
  }

  // Final aggregated metrics (14 overview columns + extended)
  const moraleMod = Number(sums.land_morale || 0);
  const morale = Math.max(0.5, baseMorale * (1 + moraleMod));
  const discMod = Number(sums.discipline || 0);
  const discipline = (1 + discMod) * 100;
  const tactics = baseTactics * (1 + Number(sums.military_tactics || 0)) * (1 + discMod);

  const mpMod = Number(sums.global_manpower_modifier || 0);
  const computedManpower = (10000 + calcManpowerBase) * (1 + mpMod) + Number(sums.global_manpower || 0) * 1000;
  const manpower = Number(country.maxManpower || 0) > 0 ? Number(country.maxManpower) : computedManpower;

  // Insert Base values into breakdowns for UI transparency
  breakdowns.land_morale.unshift({ category: 'tech', source: `Base (MIL Tech ${milTech})`, value: baseMorale, isBaseMorale: true });
  breakdowns.discipline.unshift({ category: 'base', source: 'Base Discipline', value: 1.0 });

  // Economy metrics
  const provincesCount = Number(country.numCities || (country.provinces || []).length || 0);
  const realDev = (!country.isDemo && listedProvDevSum > 0)
    ? listedProvDevSum
    : Number(country.rawDevelopment || country.development || 0);
  const autonomyDev = Number(country.development || realDev);
  const monthlyIncomeVal = Number(country.monthlyIncome || 0);
  const incBd = country.incomeBreakdown || null;
  const monthlyExpenseVal = Number(country.monthlyExpense || (country.isDemo ? monthlyIncomeVal * 0.84 : 0));
  const economy = {
    provincesCount,
    autonomyDevelopment: autonomyDev,
    avgDev: provincesCount > 0 ? realDev / provincesCount : 0,
    taxDev: taxDevSum,
    prodDev: prodDevSum,
    mpDev: mpDevSum,
    taxIncome: incBd ? incBd.tax : monthlyIncomeVal * 0.28,
    prodIncome: incBd ? incBd.production : monthlyIncomeVal * 0.34,
    tradeIncome: incBd ? incBd.trade : monthlyIncomeVal * 0.35,
    goldIncome: incBd ? incBd.gold : 0,
    monthlyExpense: monthlyExpenseVal,
    netIncome: monthlyIncomeVal - monthlyExpenseVal,
    treasury: Number(country.treasury || 0),
    inflation: Number(country.inflation || 0),
    corruption: Number(country.corruption || 0),
    mercantilism: Number(country.mercantilism || 0),
    innovativeness: Number(country.innovativeness || 0),
    usedGovCap: Number(country.usedGovCap || Math.round(realDev * 0.85)),
    avgAutonomy: Number(country.avgAutonomy || 0),
    buildingCount: country.buildingCount !== undefined ? Number(country.buildingCount) : buildingCount,
    buildingValue: country.buildingValue !== undefined ? Number(country.buildingValue) : buildingValueSum
  };

  return {
    tag: country.tag,
    name: getCountryName(country, activeDb, lang),
    human: Boolean(country.human),
    wasPlayer: Boolean(country.wasPlayer),
    playerNames: country.playerNames || [],
    isGreatPower: Boolean(country.isGreatPower),
    gpRank: country.gpRank || 0,
    numCities: Number(country.numCities || 0),
    development: realDev,
    religion: country.religion || '',
    secondaryReligion: country.secondaryReligion || '',
    technologyGroup: country.technologyGroup || 'western',
    unitType: country.unitType || country.technologyGroup || 'western',
    selectedUnits: {
      infantry: typeof country.subUnit?.infantry === 'string' ? country.subUnit.infantry : '',
      cavalry: typeof country.subUnit?.cavalry === 'string' ? country.subUnit.cavalry : '',
      artillery: typeof country.subUnit?.artillery === 'string' ? country.subUnit.artillery : ''
    },
    governmentType: country.government?.type || '',
    governmentReforms: country.government?.reforms || [],
    governmentMechanics: country.government?.mechanics || {},
    tech: country.tech || { adm: 0, dip: 0, mil: 0 },
    isHreEmperor: !empire.dismantled && empire.emperor === country.tag,
    isElector: !empire.dismantled && (country.isElector || (empire.electors || []).includes(country.tag)),
    isCelestialEmperor: ce.emperor === country.tag,
    mandate: ce.emperor === country.tag ? Number(ce.mandate ?? 50) : null,
    isDotf,
    isMarch,
    hegemon: country.hegemon || null,
    // 14 Overview Columns
    ...economy,
    income: Number(country.monthlyIncome || 0),
    manpower,
    forcelimit,
    morale,
    discipline,
    fireDmg: Number(sums.fire_damage || 0) * 100,
    shockDmg: Number(sums.shock_damage || 0) * 100,
    moraleDmg: Number(sums.morale_damage || 0) * 100,
    fireDmgRecv: Number(sums.fire_damage_received || 0) * 100,
    shockDmgRecv: Number(sums.shock_damage_received || 0) * 100,
    moraleDmgRecv: Number(sums.morale_damage_received || 0) * 100,
    infCA: Number(sums.infantry_power || 0) * 100,
    cavCA: Number(sums.cavalry_power || 0) * 100,
    artCA: Number(sums.artillery_power || 0) * 100,
    infFire: Number(sums.infantry_fire || 0),
    infShock: Number(sums.infantry_shock || 0),
    cavFire: Number(sums.cavalry_fire || 0),
    cavShock: Number(sums.cavalry_shock || 0),
    artFire: Number(sums.artillery_fire || 0),
    artShock: Number(sums.artillery_shock || 0),
    // Extended Stats
    baseMorale,
    moraleBonusPct: moraleMod * 100,
    tactics,
    tacticsMod: Number(sums.military_tactics || 0) * 100,
    siegeAbility: Number(sums.siege_ability || 0) * 100,
    manpowerRecovery: Number(sums.manpower_recovery_speed || 0) * 100,
    backrowArtilleryDmg: Number(sums.backrow_artillery_damage || 0) * 100,
    mercenaryDiscipline: Number(sums.mercenary_discipline || 0) * 100,
    landMaintenance: Number(sums.land_maintenance_modifier || 0) * 100,
    cavToInfRatio: clamp(
      Number(staticMods.base_values?.cav_to_inf_ratio ?? 0.5) * 100 + Number(sums.cav_to_inf_ratio || 0) * 100,
      0,
      100
    ),
    reservesOrganisation: Number(sums.reserves_organisation || 0) * 100,
    flModifierPct: flMod * 100,
    mpModifierPct: mpMod * 100,
    avgDrill,
    drillIncluded: Boolean(includeDrill && avgDrill > 0),
    armyTradition: Number(country.armyTradition || 0),
    armyProfessionalism: Number(country.armyProfessionalism || 0) * 100,
    absolutism: Number(country.absolutism || 0),
    prestige: Number(country.prestige || 0),
    powerProjection: Number(country.powerProjection || 0),
    army: country.army || { infantry: 0, cavalry: 0, artillery: 0, mercenaries: 0, specialUnits: {}, total: 0, avgDrill: 0 },
    navy: country.navy || { heavy: 0, light: 0, galley: 0, transport: 0, total: 0 },
    debt: country.debt || { totalDebt: 0, loanCount: 0, estateLoanCount: 0, avgInterest: 0 },
    breakdowns,
    estatesDetail,
    monumentsDetail,
    tradingInGoods: Array.from(tradingInGoods),
    unresolvedModifiers
  };
}

export function calculateAllCountries(saveData, activeDb, options = {}) {
  if (!saveData || !Array.isArray(saveData.countries)) return [];
  const subjectTags = new Set((saveData.dependencies || []).map((d) => d.subject));
  const subjectFlByTag = new Map();
  if (subjectTags.size > 0) {
    for (const c of saveData.countries) {
      if (subjectTags.has(c.tag)) {
        const res = calculateCountry(c, saveData, activeDb, { ...options, subjectFlByTag: null });
        subjectFlByTag.set(c.tag, res.forcelimit);
      }
    }
  }
  const passOpts = { ...options, subjectFlByTag };
  return saveData.countries.map((c) => calculateCountry(c, saveData, activeDb, passOpts));
}

/* =========================================================================
   MOD DIFF ENGINE (Vanilla vs Mod & Pinguin Workshop Update Diff)
   ========================================================================= */

function flattenLeaves(obj, prefix = '', out = new Map()) {
  if (obj === null || obj === undefined) return out;
  if (typeof obj !== 'object') {
    out.set(prefix, obj);
    return out;
  }
  if (Array.isArray(obj)) {
    if (obj.every((x) => typeof x !== 'object')) {
      out.set(prefix, obj.join(', '));
      return out;
    }
    obj.forEach((item, idx) => flattenLeaves(item, `${prefix}[${idx}]`, out));
    return out;
  }
  for (const [k, v] of Object.entries(obj)) {
    const nextKey = prefix ? `${prefix}.${k}` : k;
    flattenLeaves(v, nextKey, out);
  }
  return out;
}

export function computeDatabaseDiff(baseDb, targetDb) {
  const baseCats = baseDb?.categories || {};
  const targetCats = targetDb?.categories || {};
  const allCats = new Set([...Object.keys(baseCats), ...Object.keys(targetCats)]);

  const items = [];
  const counts = { added: 0, modified: 0, removed: 0, total: 0 };

  for (const cat of Array.from(allCats).sort()) {
    if (cat === 'religious_icon_order') continue;
    const baseEntries = baseCats[cat] || {};
    const targetEntries = targetCats[cat] || {};
    const allKeys = new Set([...Object.keys(baseEntries), ...Object.keys(targetEntries)]);

    for (const entryKey of Array.from(allKeys).sort()) {
      const bVal = baseEntries[entryKey];
      const tVal = targetEntries[entryKey];

      if (bVal === undefined && tVal !== undefined) {
        const leaves = flattenLeaves(tVal);
        for (const [path, val] of leaves.entries()) {
          items.push({
            status: 'added',
            category: cat,
            entry: entryKey,
            path: path || entryKey,
            oldVal: null,
            newVal: val
          });
          counts.added++;
        }
      } else if (bVal !== undefined && tVal === undefined) {
        const leaves = flattenLeaves(bVal);
        for (const [path, val] of leaves.entries()) {
          items.push({
            status: 'removed',
            category: cat,
            entry: entryKey,
            path: path || entryKey,
            oldVal: val,
            newVal: null
          });
          counts.removed++;
        }
      } else {
        const bLeaves = flattenLeaves(bVal);
        const tLeaves = flattenLeaves(tVal);
        const allPaths = new Set([...bLeaves.keys(), ...tLeaves.keys()]);
        for (const p of Array.from(allPaths).sort()) {
          const ov = bLeaves.get(p);
          const nv = tLeaves.get(p);
          if (ov === undefined && nv !== undefined) {
            items.push({ status: 'added', category: cat, entry: entryKey, path: p, oldVal: null, newVal: nv });
            counts.added++;
          } else if (ov !== undefined && nv === undefined) {
            items.push({ status: 'removed', category: cat, entry: entryKey, path: p, oldVal: ov, newVal: null });
            counts.removed++;
          } else if (ov !== nv && (typeof ov !== 'number' || typeof nv !== 'number' || Math.abs(ov - nv) > 1e-6)) {
            items.push({ status: 'modified', category: cat, entry: entryKey, path: p, oldVal: ov, newVal: nv });
            counts.modified++;
          }
        }
      }
    }
  }

  // Compare landSharePrivileges list
  const bPrivs = new Set(baseDb?.landSharePrivileges || []);
  const tPrivs = new Set(targetDb?.landSharePrivileges || []);
  for (const p of tPrivs) {
    if (!bPrivs.has(p)) {
      items.push({ status: 'added', category: 'landSharePrivileges', entry: p, path: p, oldVal: null, newVal: true });
      counts.added++;
    }
  }
  for (const p of bPrivs) {
    if (!tPrivs.has(p)) {
      items.push({ status: 'removed', category: 'landSharePrivileges', entry: p, path: p, oldVal: true, newVal: null });
      counts.removed++;
    }
  }

  counts.total = counts.added + counts.modified + counts.removed;
  const categories = Array.from(new Set(items.map((x) => x.category))).sort();
  return { items, counts, categories };
}

/* =========================================================================
   DEMO MODE DATASET (12 Nations, 1595 Multiplayer Showcase)
   ========================================================================= */

export function createDemoSaveData() {
  const makeProv = (id, dev, goods, buildings = []) => ({
    id,
    name: `Demo Prov ${id}`,
    baseTax: Math.round(dev * 0.35),
    baseProduction: Math.round(dev * 0.35),
    baseManpower: Math.max(1, dev - Math.round(dev * 0.7)),
    localAutonomy: 0,
    tradeGoods: goods,
    hre: id >= 100 && id < 200,
    buildings
  });

  const demoData = {
    filename: 'demo_campaign_1595.eu4',
    isDemo: true,
    date: '1595.01.01',
    currentAge: 'age_of_reformation',
    modsEnabled: ['Paradoxe Pinguine Mod (#3598616100)'],
    empire: {
      dismantled: false,
      emperor: 'HAB',
      passedReforms: ['emperor_reichsstabilitaet', 'emperor_expand_gemeiner_pfennig'],
      electors: ['PRU', 'BOH', 'BAV'],
      princesCount: 44
    },
    celestialEmpire: {
      emperor: 'YUA',
      mandate: 32,
      passedReforms: [],
      decrees: []
    },
    religionDefenders: {
      catholic: 'FRA',
      protestant: 'PRU',
      orthodox: 'UKR',
      sunni: 'TUR'
    },
    greatProjects: {
      ambras_castle: { key: 'ambras_castle', province: 101, tier: 3 },
      kremlin: { key: 'kremlin', province: 301, tier: 3 },
      fire_temple_of_ateshgah: { key: 'fire_temple_of_ateshgah', province: 401, tier: 3 },
      the_great_wall_of_china: { key: 'the_great_wall_of_china', province: 501, tier: 3 },
      tower_of_london: { key: 'tower_of_london', province: 601, tier: 3 },
      falun_copper_mine: { key: 'falun_copper_mine', province: 701, tier: 3 },
      brandenburg_gate: { key: 'brandenburg_gate', province: 111, tier: 2 }
    },
    tradeGoodOrder: ['grain', 'iron', 'copper', 'salt', 'cocoa', 'livestock'],
    tradeGoodTotals: [1000, 500, 400, 400, 300, 600],
    dependencies: [
      { overlord: 'SWE', subject: 'FIN', type: 'march' },
      { overlord: 'HAB', subject: 'BOH', type: 'vassal' }
    ],
    countries: [
      {
        tag: 'PRU', human: true, wasPlayer: true, playerNames: ['CommanderMax'], isGreatPower: true, gpRank: 4,
        isElector: true, inHre: true, numCities: 48, development: 940,
        religion: 'protestant', tech: { adm: 15, dip: 15, mil: 15 },
        prestige: 88, armyTradition: 94, armyProfessionalism: 0.72, absolutism: 0, powerProjection: 75,
        churchAspects: ['holy_sacraments_aspect', 'saints_accept_prayers_aspect'],
        activeAgeAbilities: ['ab_prus_military'],
        ideaGroups: [['PRU_ideas', 7], ['quality_ideas', 7], ['offensive_ideas', 7], ['economic_ideas', 7]],
        policies: ['weapon_quality_standards', 'modern_firearm_techniques'],
        government: { type: 'monarchy', reforms: ['prussian_monarchy', 'elite_regiments_reform'], mechanics: { prussian_militarized_society_2: 84 } },
        estates: [{ type: 'estate_nobles', loyalty: 68, territory: 22, influence: 62, privileges: ['estate_nobles_nobility_primacy'] }],
        modifiers: ['army_reform'],
        advisors: [{ type: 'commandant', skill: 3 }],
        rulerPersonalities: ['strict_personality'],
        monthlyIncome: 248.4, maxManpower: 164000,
        provinces: [makeProv(111, 45, 'iron', ['conscription_center', 'training_fields']), makeProv(112, 32, 'grain', ['regimental_camp', 'barracks'])],
        tradingInGoods: ['iron'],
        army: { infantry: 82, cavalry: 8, artillery: 54, mercenaries: 0, specialUnits: {}, total: 144, avgDrill: 86 },
        navy: { heavy: 8, light: 14, galley: 18, transport: 12, total: 52 },
        debt: { totalDebt: 850, loanCount: 2, estateLoanCount: 2, avgInterest: 1.0 }
      },
      {
        tag: 'POL', human: true, wasPlayer: true, playerNames: ['WingedLancer'], isGreatPower: true, gpRank: 5,
        technologyGroup: 'eastern',
        numCities: 74, development: 1180, religion: 'catholic', tech: { adm: 15, dip: 15, mil: 15 },
        prestige: 76, armyTradition: 86, armyProfessionalism: 0.54, absolutism: 0, powerProjection: 64,
        activeAgeAbilities: ['ab_cavalry_armies'],
        ideaGroups: [['POL_ideas', 7], ['aristocracy_ideas', 7], ['quality_ideas', 7], ['espionage_ideas', 7]],
        policies: ['noble_loyalty_act', 'the_cossack_registry'],
        government: { type: 'monarchy', reforms: ['cossack_registry_reform'], mechanics: {} },
        estates: [
          { type: 'estate_nobles', loyalty: 64, territory: 30, influence: 65, privileges: ['estate_nobles_nobility_primacy'] },
          { type: 'estate_cossacks', loyalty: 78, territory: 24, influence: 62, privileges: ['estate_cossacks_establish_the_cossack_regiments', 'estate_cossacks_expand_the_cossack_regiments'] }
        ],
        modifiers: ['army_reform'],
        advisors: [{ type: 'army_reformer', skill: 3 }],
        rulerPersonalities: [],
        monthlyIncome: 274.8, maxManpower: 215000,
        provinces: [makeProv(201, 38, 'grain', ['regimental_camp', 'barracks']), makeProv(202, 28, 'livestock', ['conscription_center'])],
        tradingInGoods: ['grain', 'livestock'],
        army: { infantry: 64, cavalry: 68, artillery: 42, mercenaries: 0, specialUnits: { hussars: 14, cossacks: 28 }, total: 174, avgDrill: 74 },
        navy: { heavy: 4, light: 10, galley: 16, transport: 10, total: 40 },
        debt: { totalDebt: 1420, loanCount: 3, estateLoanCount: 3, avgInterest: 1.0 }
      },
      {
        tag: 'UKR', human: true, wasPlayer: true, playerNames: ['Kekssssss'], isGreatPower: true, gpRank: 6,
        technologyGroup: 'eastern',
        numCities: 80, development: 1066, religion: 'orthodox', tech: { adm: 15, dip: 15, mil: 15 },
        prestige: 35.5, armyTradition: 99.1, armyProfessionalism: 0.536, absolutism: 0, powerProjection: 52,
        currentIcon: 0, patriarchAuthority: 0.915,
        activeAgeAbilities: ['ab_mercenary_discipline'],
        ideaGroups: [['UKR_ideas', 7], ['aristocracy_ideas', 7], ['defensive_ideas', 6], ['humanist_ideas', 7]],
        policies: ['inspired_leaders'],
        government: { type: 'republic', reforms: ['mercenary_leadership_reform', 'war_economy_reform'], mechanics: {} },
        estates: [{ type: 'estate_cossacks', loyalty: 93.6, territory: 83.8, influence: 65, privileges: ['estate_cossacks_establish_the_cossack_regiments', 'estate_cossacks_expand_the_cossack_regiments'] }],
        modifiers: ['customisation_modifier_pinguin_d1'],
        advisors: [{ type: 'commandant', skill: 2 }],
        rulerPersonalities: [],
        monthlyIncome: 227.39, maxManpower: 147638,
        provinces: [makeProv(280, 20, 'grain', ['regimental_camp']), makeProv(281, 18, 'grain', ['barracks'])],
        tradingInGoods: ['grain'],
        army: { infantry: 25, cavalry: 95, artillery: 10, mercenaries: 0, specialUnits: { cossacks: 95 }, total: 130, avgDrill: 91.2 },
        navy: { heavy: 0, light: 2, galley: 3, transport: 1, total: 6 },
        debt: { totalDebt: 2274, loanCount: 3, estateLoanCount: 3, avgInterest: 1.0 }
      },
      {
        tag: 'TUR', human: true, wasPlayer: true, playerNames: ['SultanTariq'], isGreatPower: true, gpRank: 1,
        technologyGroup: 'ottoman',
        numCities: 122, development: 1840, religion: 'sunni', tech: { adm: 15, dip: 15, mil: 15 },
        prestige: 84, armyTradition: 91, armyProfessionalism: 0.61, absolutism: 0, powerProjection: 88,
        religiousSchool: 'hanafi_school', piety: -0.75,
        activeAgeAbilities: ['ab_ottoman_siege_ability'],
        ideaGroups: [['TUR_ideas', 7], ['quantity_ideas', 7], ['offensive_ideas', 7], ['administrative_ideas', 7]],
        policies: ['modern_siege_weapons'],
        government: { type: 'monarchy', reforms: ['expand_imperial_court_reform'], mechanics: { ottoman_decadence: 8 } },
        estates: [{ type: 'estate_janissaries', loyalty: 70, territory: 15, influence: 45, privileges: ['estate_janissary_hereditary_ranks'] }],
        modifiers: ['army_reform'],
        advisors: [{ type: 'grand_captain', skill: 3 }],
        rulerPersonalities: [],
        monthlyIncome: 412.6, maxManpower: 342000,
        provinces: [makeProv(151, 52, 'iron', ['conscription_center', 'training_fields']), makeProv(152, 30, 'grain', ['regimental_camp'])],
        tradingInGoods: ['grain', 'iron'],
        army: { infantry: 145, cavalry: 35, artillery: 82, mercenaries: 24, specialUnits: { janissaries: 48 }, total: 262, avgDrill: 64 },
        navy: { heavy: 14, light: 22, galley: 68, transport: 28, total: 132 },
        debt: { totalDebt: 0, loanCount: 0, estateLoanCount: 0, avgInterest: 0 }
      },
      {
        tag: 'FRA', human: true, wasPlayer: true, playerNames: ['LeRoi'], isGreatPower: true, gpRank: 2,
        numCities: 96, development: 1540, religion: 'catholic', tech: { adm: 15, dip: 15, mil: 15 },
        prestige: 95, armyTradition: 88, armyProfessionalism: 0.65, absolutism: 0, powerProjection: 72,
        activeAgeAbilities: ['ab_backrow_artillery'],
        ideaGroups: [['FRA_ideas', 7], ['defensive_ideas', 7], ['quality_ideas', 7], ['economic_ideas', 7]],
        policies: ['weapon_quality_standards', 'the_artillery_corps_act'],
        government: { type: 'monarchy', reforms: ['elite_regiments_reform'], mechanics: {} },
        estates: [{ type: 'estate_nobles', loyalty: 66, territory: 28, influence: 60, privileges: ['estate_nobles_nobility_primacy'] }],
        modifiers: ['military_reform'],
        advisors: [{ type: 'army_reformer', skill: 3 }],
        rulerPersonalities: ['inspiring_leader_personality'],
        monthlyIncome: 368.5, maxManpower: 268000,
        provinces: [makeProv(183, 48, 'grain', ['conscription_center', 'training_fields'])],
        tradingInGoods: ['grain'],
        army: { infantry: 120, cavalry: 22, artillery: 78, mercenaries: 12, specialUnits: { musketeer: 24 }, total: 220, avgDrill: 78 },
        navy: { heavy: 34, light: 28, galley: 12, transport: 30, total: 104 },
        debt: { totalDebt: 1950, loanCount: 4, estateLoanCount: 0, avgInterest: 4.0 }
      },
      {
        tag: 'HAB', human: true, wasPlayer: true, playerNames: ['KaiserFranz'], isGreatPower: true, gpRank: 7,
        isHreEmperor: true, inHre: true, numCities: 62, development: 1020, religion: 'catholic', tech: { adm: 15, dip: 15, mil: 15 },
        prestige: 82, armyTradition: 79, armyProfessionalism: 0.48, absolutism: 0, powerProjection: 55,
        activeAgeAbilities: ['ab_austrian_morale'],
        ideaGroups: [['HAB_ideas', 7], ['diplomatic_ideas', 7], ['quality_ideas', 7], ['offensive_ideas', 7]],
        policies: ['weapon_quality_standards'],
        government: { type: 'monarchy', reforms: ['expand_imperial_court_reform'], mechanics: {} },
        estates: [{ type: 'estate_nobles', loyalty: 62, territory: 24, influence: 58, privileges: ['estate_nobles_nobility_primacy'] }],
        modifiers: [],
        advisors: [{ type: 'commandant', skill: 3 }],
        rulerPersonalities: [],
        monthlyIncome: 256.2, maxManpower: 196000,
        provinces: [makeProv(101, 42, 'iron', ['conscription_center', 'training_fields'])],
        tradingInGoods: [],
        army: { infantry: 96, cavalry: 18, artillery: 58, mercenaries: 16, specialUnits: {}, total: 172, avgDrill: 62 },
        navy: { heavy: 4, light: 8, galley: 14, transport: 12, total: 38 },
        debt: { totalDebt: 3200, loanCount: 5, estateLoanCount: 3, avgInterest: 2.2 }
      },
      {
        tag: 'RUS', human: true, wasPlayer: true, playerNames: ['TsarIvan'], isGreatPower: true, gpRank: 3,
        technologyGroup: 'eastern',
        numCities: 138, development: 1610, religion: 'orthodox', tech: { adm: 15, dip: 15, mil: 15 },
        prestige: 71, armyTradition: 84, armyProfessionalism: 0.58, absolutism: 0, powerProjection: 68,
        currentIcon: 0, patriarchAuthority: 0.88,
        ideaGroups: [['RUS_ideas', 7], ['quantity_ideas', 7], ['religious_ideas', 7], ['quality_ideas', 7]],
        policies: ['field_priests', 'weapon_quality_standards'],
        government: { type: 'monarchy', reforms: ['expand_imperial_court_reform'], mechanics: { russian_military_rule: 76 } },
        estates: [{ type: 'estate_nobles', loyalty: 64, territory: 26, influence: 62, privileges: ['estate_nobles_nobility_primacy'] }],
        modifiers: [],
        advisors: [{ type: 'recruitmaster', skill: 3 }],
        rulerPersonalities: [],
        monthlyIncome: 292.0, maxManpower: 385000,
        provinces: [makeProv(301, 46, 'grain', ['conscription_center', 'training_fields']), makeProv(302, 22, 'copper', ['regimental_camp'])],
        tradingInGoods: ['grain'],
        army: { infantry: 168, cavalry: 24, artillery: 86, mercenaries: 0, specialUnits: { streltsy: 64 }, total: 278, avgDrill: 58 },
        navy: { heavy: 10, light: 12, galley: 22, transport: 16, total: 60 },
        debt: { totalDebt: 1150, loanCount: 2, estateLoanCount: 2, avgInterest: 1.0 }
      },
      {
        tag: 'PER', human: true, wasPlayer: true, playerNames: ['ShahAbbas'], isGreatPower: true, gpRank: 8,
        technologyGroup: 'muslim',
        numCities: 84, development: 1290, religion: 'shiite', tech: { adm: 15, dip: 15, mil: 15 },
        prestige: 91, armyTradition: 93, armyProfessionalism: 0.78, absolutism: 0, powerProjection: 70,
        religiousSchool: 'jafari_school', piety: -0.60,
        activeAgeAbilities: ['ab_persian_reinforce'],
        ideaGroups: [['PER_ideas', 7], ['offensive_ideas', 7], ['quality_ideas', 7], ['economic_ideas', 7]],
        policies: ['weapon_quality_standards', 'inspired_leaders'],
        government: { type: 'monarchy', reforms: ['elite_regiments_reform'], mechanics: {} },
        estates: [{ type: 'estate_qizilbash', loyalty: 74, territory: 22, influence: 55, privileges: [] }],
        modifiers: [],
        advisors: [{ type: 'commandant', skill: 3 }],
        rulerPersonalities: ['strict_personality'],
        monthlyIncome: 318.4, maxManpower: 210000,
        provinces: [makeProv(401, 36, 'salt', ['conscription_center', 'training_fields'])],
        tradingInGoods: ['salt'],
        army: { infantry: 88, cavalry: 36, artillery: 62, mercenaries: 0, specialUnits: { qizilbash: 36 }, total: 186, avgDrill: 92 },
        navy: { heavy: 6, light: 14, galley: 10, transport: 8, total: 38 },
        debt: { totalDebt: 0, loanCount: 0, estateLoanCount: 0, avgInterest: 0 }
      },
      {
        tag: 'SWE', human: true, wasPlayer: true, playerNames: ['Gustavus'], isGreatPower: false, gpRank: 0,
        numCities: 52, development: 760, religion: 'protestant', tech: { adm: 15, dip: 15, mil: 15 },
        prestige: 80, armyTradition: 90, armyProfessionalism: 0.68, absolutism: 0, powerProjection: 58,
        churchAspects: ['holy_sacraments_aspect', 'saints_accept_prayers_aspect'],
        activeAgeAbilities: ['ab_sweden_manpower'],
        ideaGroups: [['SWE_ideas', 7], ['quality_ideas', 7], ['offensive_ideas', 7], ['mercenary_ideas', 7]],
        policies: ['weapon_quality_standards', 'modern_firearm_techniques'],
        government: { type: 'monarchy', reforms: ['mercenary_leadership_reform'], mechanics: {} },
        estates: [{ type: 'estate_nobles', loyalty: 63, territory: 20, influence: 55, privileges: [] }],
        modifiers: ['swedish_military_reforms'],
        advisors: [{ type: 'commandant', skill: 3 }],
        rulerPersonalities: [],
        monthlyIncome: 194.2, maxManpower: 138000,
        provinces: [makeProv(701, 28, 'copper', ['conscription_center', 'training_fields'])],
        tradingInGoods: ['copper'],
        army: { infantry: 68, cavalry: 12, artillery: 44, mercenaries: 18, specialUnits: { carolean: 32 }, total: 124, avgDrill: 88 },
        navy: { heavy: 24, light: 18, galley: 34, transport: 16, total: 92 },
        debt: { totalDebt: 480, loanCount: 1, estateLoanCount: 1, avgInterest: 1.0 }
      },
      {
        tag: 'YUA', human: true, wasPlayer: true, playerNames: ['Khagan'], isGreatPower: false, gpRank: 0,
        technologyGroup: 'nomad_group',
        numCities: 98, development: 1320, religion: 'tengri_pagan_reformed', secondaryReligion: 'confucianism', tech: { adm: 15, dip: 15, mil: 15 },
        prestige: 64, armyTradition: 81, armyProfessionalism: 0.42, absolutism: 0, powerProjection: 60,
        ideaGroups: [['YUA_ideas', 7], ['horde_gov_ideas', 7], ['offensive_ideas', 7], ['administrative_ideas', 7]],
        policies: ['noble_loyalty_act'],
        government: { type: 'tribal', reforms: [], mechanics: {} },
        estates: [{ type: 'estate_nomadic_tribes', loyalty: 68, territory: 42, influence: 62, privileges: [] }],
        modifiers: [],
        advisors: [{ type: 'army_reformer', skill: 2 }],
        rulerPersonalities: [],
        monthlyIncome: 238.9, maxManpower: 244000,
        provinces: [makeProv(501, 34, 'livestock', ['regimental_camp', 'barracks'])],
        tradingInGoods: ['livestock'],
        army: { infantry: 40, cavalry: 112, artillery: 38, mercenaries: 0, specialUnits: { banners: 44 }, total: 190, avgDrill: 52 },
        navy: { heavy: 2, light: 6, galley: 12, transport: 10, total: 30 },
        debt: { totalDebt: 2600, loanCount: 4, estateLoanCount: 2, avgInterest: 2.5 }
      },
      {
        tag: 'GBR', human: true, wasPlayer: true, playerNames: ['AdmiralNelson'], isGreatPower: false, gpRank: 0,
        hegemon: { type: 'naval_hegemon', progress: 100 },
        numCities: 78, development: 1410, religion: 'anglican', tech: { adm: 15, dip: 15, mil: 15 },
        prestige: 92, armyTradition: 68, armyProfessionalism: 0.44, absolutism: 0, powerProjection: 62,
        ideaGroups: [['GBR_ideas', 7], ['quality_ideas', 7], ['economic_ideas', 7], ['trade_ideas', 7]],
        policies: ['weapon_quality_standards'],
        government: { type: 'monarchy', reforms: ['royal_marines_reform'], mechanics: {} },
        estates: [{ type: 'estate_nobles', loyalty: 65, territory: 18, influence: 48, privileges: [] }],
        modifiers: [],
        advisors: [{ type: 'grand_captain', skill: 3 }],
        rulerPersonalities: [],
        monthlyIncome: 524.7, maxManpower: 162000,
        provinces: [makeProv(601, 46, 'iron', ['conscription_center', 'training_fields'])],
        tradingInGoods: [],
        army: { infantry: 74, cavalry: 10, artillery: 52, mercenaries: 22, specialUnits: { marines: 26 }, total: 136, avgDrill: 60 },
        navy: { heavy: 88, light: 74, galley: 10, transport: 64, total: 236 },
        debt: { totalDebt: 0, loanCount: 0, estateLoanCount: 0, avgInterest: 0 }
      },
      {
        tag: 'FIN', human: false, wasPlayer: false, playerNames: [], isGreatPower: false, gpRank: 0,
        numCities: 14, development: 165, religion: 'protestant', tech: { adm: 15, dip: 15, mil: 15 },
        prestige: 28, armyTradition: 74, armyProfessionalism: 0.50, absolutism: 0, powerProjection: 10,
        churchAspects: ['holy_sacraments_aspect'],
        ideaGroups: [['defensive_ideas', 7], ['quantity_ideas', 6]],
        policies: [],
        government: { type: 'monarchy', reforms: [], mechanics: {} },
        estates: [{ type: 'estate_nobles', loyalty: 55, territory: 22, influence: 45, privileges: [] }],
        modifiers: [],
        advisors: [],
        rulerPersonalities: [],
        monthlyIncome: 34.5, maxManpower: 46000,
        provinces: [makeProv(801, 18, 'grain', ['regimental_camp', 'barracks'])],
        tradingInGoods: [],
        army: { infantry: 24, cavalry: 4, artillery: 12, mercenaries: 0, specialUnits: {}, total: 40, avgDrill: 72 },
        navy: { heavy: 2, light: 6, galley: 12, transport: 4, total: 24 },
        debt: { totalDebt: 180, loanCount: 1, estateLoanCount: 1, avgInterest: 1.0 }
      }
    ]
  };

  // Realistic economy values for Demo nations (deterministic per tag)
  demoData.countries.forEach((c, idx) => {
    const inc = Number(c.monthlyIncome || 0);
    c.isDemo = true;
    c.treasury = Math.round(inc * (3 + (idx % 5)));
    c.monthlyExpense = Math.round(inc * (0.78 + (idx % 4) * 0.05) * 10) / 10;
    c.incomeBreakdown = {
      tax: Math.round(inc * (0.26 + (idx % 3) * 0.02) * 10) / 10,
      production: Math.round(inc * (0.31 + (idx % 4) * 0.02) * 10) / 10,
      trade: Math.round(inc * (0.36 - (idx % 3) * 0.02) * 10) / 10,
      gold: idx % 5 === 0 ? Math.round(inc * 0.03 * 10) / 10 : 0
    };
    c.inflation = 0.4 + (idx % 6) * 0.35;
    c.avgAutonomy = 3 + (idx % 7) * 2.5;
    c.rawDevelopment = Number(c.development || 0);
    c.development = Math.round(c.rawDevelopment * (1 - c.avgAutonomy / 100));
    c.usedGovCap = Math.round(c.rawDevelopment * (0.8 + (idx % 4) * 0.05));
    c.innovativeness = 20 + (idx % 8) * 6;
    c.corruption = (idx % 4) * 0.5;
    c.mercantilism = 10 + (idx % 6) * 3;
    c.buildingCount = Math.round(Number(c.numCities || 1) * (2.6 + (idx % 3) * 0.4));
    c.buildingValue = c.buildingCount * (185 + (idx % 4) * 20);
  });

  return demoData;
}
