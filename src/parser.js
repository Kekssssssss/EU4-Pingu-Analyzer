/**
 * EU4 Savegame & Mod Parser Module
 * Pure JS: handles ZIP (.eu4/.zip) decompression via DecompressionStream,
 * uncompressed EU4txt savegames, high-speed Clausewitz section extraction,
 * and local common/ or Steam Workshop folder scanning.
 */

export const CATEGORY_FOLDERS = [
  'ideas', 'policies', 'event_modifiers', 'static_modifiers',
  'government_reforms', 'government_mechanics', 'estate_privileges',
  'estates', 'tradegoods', 'buildings',
  'great_projects', 'advisortypes', 'religions', 'church_aspects',
  'personal_deities', 'fetishist_cults', 'ages', 'defender_of_faith',
  'hegemons', 'imperial_reforms', 'parliament_issues',
  'triggered_modifiers', 'province_triggered_modifiers',
  'defines', 'country_tags', 'units', 'religious_schools',
  'subject_types', 'mercenary_companies'
];

const KNOWN_MIL_KEYS = new Set([
  'discipline', 'land_morale', 'military_tactics', 'infantry_power',
  'cavalry_power', 'artillery_power', 'fire_damage', 'shock_damage',
  'fire_damage_received', 'shock_damage_received', 'siege_ability',
  'land_forcelimit_modifier', 'land_forcelimit', 'global_manpower_modifier',
  'global_manpower', 'manpower_recovery_speed', 'morale_damage',
  'morale_damage_received', 'backrow_artillery_damage', 'mercenary_discipline',
  'land_maintenance_modifier', 'vassal_forcelimit_bonus', 'recover_army_morale_speed',
  'drill_gain_modifier', 'drill_decay_modifier', 'yearly_army_professionalism',
  'army_tradition', 'army_tradition_decay', 'army_tradition_from_battle',
  'prestige_from_land', 'movement_speed', 'reinforce_speed', 'reinforce_cost_modifier',
  'land_attrition', 'hostile_attrition', 'defensiveness', 'garrison_size',
  'global_garrison_growth', 'garrison_damage', 'global_regiment_cost',
  'global_regiment_recruit_speed', 'infantry_cost', 'cavalry_cost', 'artillery_cost',
  'mercenary_cost', 'mercenary_manpower', 'merc_maintenance_modifier',
  'cav_to_inf_ratio', 'cavalry_flanking', 'special_unit_forcelimit',
  'reserves_organisation',
  'assault_fort_cost_modifier', 'war_exhaustion', 'global_unrest',
  'manpower_in_true_faith_provinces', 'manpower_in_own_culture_provinces',
  'manpower_in_accepted_culture_provinces', 'global_tax_modifier',
  'production_efficiency', 'trade_efficiency', 'global_trade_goods_size_modifier',
  'governing_capacity_modifier', 'development_cost_modifier', 'min_autonomy_in_territories',
  'country_military_power'
]);

const MIL_INCLUDE_RE = /(discipline|morale|infantry|cavalry|artillery|fire_damage|shock_damage|siege_ability|manpower|forcelimit|tactics|drill|mercenary|leader_land|garrison|attrition|reinforce|movement_speed|combat_width|army_tradition|professionalism|mil_tech|land_maintenance|regiment|assault|fort_defense|defensiveness|offensive_fire|defensive_fire|offensive_shock|defensive_shock|offensive_morale|defensive_morale|cav_to_inf_ratio|cavalry_flanking|reserves_organisation|artillery_levels_available_vs_fort|artillery_fire|artillery_shock|infantry_fire|infantry_shock|cavalry_fire|cavalry_shock|special_unit_forcelimit|vassal_forcelimit)/;
const MIL_EXCLUDE_RE = /(naval|ship|galley|heavy_ship|light_ship|transport|sailors|admiral|blockade|privateer)/;

const BUILDING_KEYS = new Set([
  'land_forcelimit', 'naval_forcelimit', 'local_manpower_modifier', 'local_manpower',
  'local_defensiveness', 'fort_level', 'garrison_growth', 'local_garrison_size',
  'regiment_recruit_speed', 'local_regiment_cost', 'local_hostile_attrition',
  'local_friendly_movement_speed', 'local_hostile_movement_speed',
  'local_governing_cost', 'local_governing_cost_increase'
]);

const NUMBER_RE = /^-?\d+(?:\.\d+)?$/;
const LUA_DEFINE_RE = /^(NDefines\.[A-Za-z0-9_]+\.[A-Za-z0-9_]+)\s*=\s*(-?\d+(?:\.\d+)?)/;
const COUNTRY_TAG_RE = /^\s*([A-Z0-9]{3})\s*=\s*"countries\/([^".]+)\.txt"/gm;

function round5(v) {
  return Math.round(v * 100000) / 100000;
}

export function isMilKey(key) {
  return KNOWN_MIL_KEYS.has(key) || (MIL_INCLUDE_RE.test(key) && !MIL_EXCLUDE_RE.test(key));
}

/* =========================================================================
   1. ZIP UNPACKER (Pure JS + DecompressionStream)
   ========================================================================= */

export async function extractZipEntries(arrayBuffer, filterFn = null) {
  const bytes = new Uint8Array(arrayBuffer);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const nameDecoder = new TextDecoder('utf-8');

  let eocd = -1;
  const minPos = Math.max(0, bytes.length - 65557);
  for (let i = bytes.length - 22; i >= minPos; i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd === -1) {
    throw new Error('Invalid ZIP archive (EOCD header not found).');
  }

  const totalEntries = view.getUint16(eocd + 10, true);
  let cdOffset = view.getUint32(eocd + 16, true);
  const entries = [];

  for (let i = 0; i < totalEntries; i++) {
    if (cdOffset + 46 > bytes.length || view.getUint32(cdOffset, true) !== 0x02014b50) break;
    const method = view.getUint16(cdOffset + 10, true);
    const compSize = view.getUint32(cdOffset + 20, true);
    const uncompSize = view.getUint32(cdOffset + 24, true);
    const nameLen = view.getUint16(cdOffset + 28, true);
    const extraLen = view.getUint16(cdOffset + 30, true);
    const commentLen = view.getUint16(cdOffset + 32, true);
    const lhOffset = view.getUint32(cdOffset + 42, true);

    const filename = nameDecoder.decode(bytes.subarray(cdOffset + 46, cdOffset + 46 + nameLen));
    cdOffset += 46 + nameLen + extraLen + commentLen;

    if (filename.endsWith('/')) continue;
    if (filterFn && !filterFn(filename)) continue;

    const lhNameLen = view.getUint16(lhOffset + 26, true);
    const lhExtraLen = view.getUint16(lhOffset + 28, true);
    const dataStart = lhOffset + 30 + lhNameLen + lhExtraLen;
    const compressed = bytes.subarray(dataStart, dataStart + compSize);

    entries.push({ filename, method, compSize, uncompSize, compressed });
  }
  return entries;
}

export async function decompressEntry(entry) {
  if (entry.method === 0) return entry.compressed;
  if (entry.method === 8) {
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('Browser does not support DecompressionStream.');
    }
    const ds = new DecompressionStream('deflate-raw');
    const writer = ds.writable.getWriter();
    writer.write(entry.compressed);
    writer.close();
    const buf = await new Response(ds.readable).arrayBuffer();
    return new Uint8Array(buf);
  }
  throw new Error(`Unsupported ZIP compression method (${entry.method}) for ${entry.filename}`);
}

export function decodeEu4Bytes(bytes) {
  try {
    return new TextDecoder('windows-1252').decode(bytes);
  } catch {
    return new TextDecoder('latin1').decode(bytes);
  }
}

/* =========================================================================
   2. CLAUSEWITZ LEXER & PARSER (for common/ files & savegame sub-blocks)
   ========================================================================= */

export function tokenizeClausewitz(text) {
  const tokens = [];
  let i = 0;
  const n = text.length;

  while (i < n) {
    const code = text.charCodeAt(i);
    if (code <= 32) {
      i++;
      continue;
    }
    if (code === 35) { // '#'
      const nl = text.indexOf('\n', i);
      if (nl === -1) break;
      i = nl + 1;
      continue;
    }
    if (code === 123 || code === 125) { // '{' or '}'
      tokens.push(text[i]);
      i++;
      continue;
    }
    if (code === 61 || code === 60 || code === 62 || code === 33) { // = < > !
      if (i + 1 < n && text.charCodeAt(i + 1) === 61) {
        tokens.push(text.slice(i, i + 2));
        i += 2;
      } else {
        tokens.push(text[i]);
        i++;
      }
      continue;
    }
    if (code === 34) { // '"'
      i++;
      const start = i;
      let hasEscape = false;
      while (i < n) {
        const c = text.charCodeAt(i);
        if (c === 92) { // '\'
          hasEscape = true;
          i += 2;
          continue;
        }
        if (c === 34) break;
        i++;
      }
      let str = text.slice(start, i);
      if (hasEscape) {
        str = str.replace(/\\(.)/g, '$1');
      }
      if (i < n) i++;
      tokens.push(str);
      continue;
    }
    const start = i;
    while (i < n) {
      const c = text.charCodeAt(i);
      if (c <= 32 || c === 123 || c === 125 || c === 61 || c === 35 || c === 60 || c === 62 || c === 33) break;
      i++;
    }
    if (i > start) tokens.push(text.slice(start, i));
  }
  return tokens;
}

export function parseClausewitz(text) {
  const tokens = tokenizeClausewitz(text);
  let pos = 0;
  const total = tokens.length;

  function isOp(tok) {
    return tok === '=' || tok === '==' || tok === '!=' || tok === '<' || tok === '>' || tok === '<=' || tok === '>=';
  }

  function parseValue() {
    if (pos >= total) return null;
    const tok = tokens[pos];
    if (tok === '{') {
      pos++;
      return parseBlock();
    }
    pos++;
    if (tok === 'yes') return true;
    if (tok === 'no') return false;
    if (NUMBER_RE.test(tok)) return parseFloat(tok);
    return tok;
  }

  function parseBlock() {
    const obj = {};
    const arr = [];
    let isKv = false;
    while (pos < total && tokens[pos] !== '}') {
      if (pos + 1 < total && isOp(tokens[pos + 1])) {
        const key = tokens[pos];
        const op = tokens[pos + 1];
        pos += 2;
        const val = parseValue();
        if (op === '=') {
          isKv = true;
          if (Object.prototype.hasOwnProperty.call(obj, key)) {
            if (!Array.isArray(obj[key])) obj[key] = [obj[key]];
            obj[key].push(val);
          } else {
            obj[key] = val;
          }
        } else {
          arr.push([key, op, val]);
        }
      } else {
        arr.push(parseValue());
      }
    }
    if (pos < total && tokens[pos] === '}') pos++;
    return isKv ? obj : arr;
  }

  const res = parseBlock();
  return (res && typeof res === 'object' && !Array.isArray(res)) ? res : {};
}

/* =========================================================================
   3. HIGH-SPEED SAVEGAME PARSER (Streaming Brace Scanner)
   ========================================================================= */

function findMatchingBraceEnd(str, openBraceIdx) {
  let depth = 1;
  let i = openBraceIdx + 1;
  const len = str.length;
  let inQuotes = false;

  while (i < len && depth > 0) {
    const c = str.charCodeAt(i);
    if (c === 34) { // '"'
      if (i === 0 || str.charCodeAt(i - 1) !== 92) {
        inQuotes = !inQuotes;
      }
    } else if (!inQuotes) {
      if (c === 123) depth++;
      else if (c === 125) depth--;
    }
    i++;
  }
  return i; // index right after closing '}'
}

function stripSubBlocks(text, keysToStrip) {
  let out = '';
  let lastCopy = 0;
  let i = 0;
  const len = text.length;
  let inQuotes = false;

  while (i < len) {
    const c = text.charCodeAt(i);
    if (c === 34 && (i === 0 || text.charCodeAt(i - 1) !== 92)) {
      inQuotes = !inQuotes;
      i++;
      continue;
    }
    if (!inQuotes && c === 61 && i + 1 < len && text.charCodeAt(i + 1) === 123) { // '={'
      let kStart = i - 1;
      while (kStart >= lastCopy && text.charCodeAt(kStart) > 32 && text.charCodeAt(kStart) !== 123 && text.charCodeAt(kStart) !== 125) {
        kStart--;
      }
      const key = text.slice(kStart + 1, i);
      if (keysToStrip.has(key)) {
        out += text.slice(lastCopy, kStart + 1);
        const endIdx = findMatchingBraceEnd(text, i + 1);
        lastCopy = endIdx;
        i = endIdx;
        continue;
      }
    }
    i++;
  }
  out += text.slice(lastCopy);
  return out;
}

function toArray(val) {
  if (val === undefined || val === null) return [];
  return Array.isArray(val) ? val : [val];
}

function extractAdvisorsFromProvinceHistory(provBlock, advisorMap) {
  if (!provBlock.includes('advisor={')) return;
  const advisorRe = /advisor=\{\s*name="([^"]*)"[\s\S]*?type=([a-zA-Z0-9_]+)[\s\S]*?skill=(\d+)[\s\S]*?id=\{\s*id=(\d+)\s*type=51\s*\}/g;
  let m;
  while ((m = advisorRe.exec(provBlock)) !== null) {
    advisorMap.set(Number(m[4]), {
      id: Number(m[4]),
      name: m[1],
      type: m[2],
      skill: Number(m[3])
    });
  }
}

function extractMonarchInfo(countryBlock, monarchId) {
  if (!monarchId) return null;
  const idToken = `id=${monarchId}`;
  let searchPos = 0;
  while (true) {
    const idx = countryBlock.indexOf(idToken, searchPos);
    if (idx === -1) return null;
    const windowStr = countryBlock.slice(Math.max(0, idx - 30), Math.min(countryBlock.length, idx + 450));
    if (windowStr.includes('type=48')) {
      const monarchStart = countryBlock.lastIndexOf('monarch={', idx);
      if (monarchStart !== -1 && idx - monarchStart < 80) {
        const openIdx = countryBlock.indexOf('{', monarchStart);
        const endIdx = findMatchingBraceEnd(countryBlock, openIdx);
        const parsed = parseClausewitz(countryBlock.slice(openIdx + 1, endIdx - 1));
        const personalities = [];
        if (parsed.personalities && typeof parsed.personalities === 'object') {
          for (const [pk, pv] of Object.entries(parsed.personalities)) {
            if (pv === true) personalities.push(pk);
          }
        }
        return {
          name: typeof parsed.name === 'string' ? parsed.name : '',
          adm: Number(parsed.ADM || 0),
          dip: Number(parsed.DIP || 0),
          mil: Number(parsed.MIL || 0),
          personalities
        };
      }
    }
    searchPos = idx + idToken.length;
  }
}

function parseTradeGoodList(changePriceBody) {
  const list = [];
  const parsed = parseClausewitz(changePriceBody);
  for (const key of Object.keys(parsed)) {
    list.push(key);
  }
  return list;
}

function parseCountryBlock(tag, blockBody, advisorMap, playerMap) {
  let activeMonarchId = null;
  const monarchMatch = blockBody.match(/\n\t\tmonarch=\{\s*id=(\d+)\s*type=48/);
  if (monarchMatch) {
    activeMonarchId = Number(monarchMatch[1]);
  }
  const monarchInfo = activeMonarchId ? extractMonarchInfo(blockBody, activeMonarchId) : null;

  const slimBody = stripSubBlocks(blockBody, new Set([
    'history', 'ai', 'active_relations', 'opinion_cache',
    'inflation_history', 'losses', 'historic_stats_cache',
    'country_missions', 'completed_missions', 'adm_spent_indexed',
    'dip_spent_indexed', 'mil_spent_indexed', 'stability_reasons',
    'decision_seed', 'previous_monarch', 'saved_names',
    'preferred_coalition_against_us_array', 'discovered_by',
    'call_to_arms_friends', 'border_pct', 'border_sit', 'border_provinces'
  ]));

  const c = parseClausewitz(slimBody);

  const numCities = Number(c.num_of_cities || 0);
  const ownedProvinces = Array.isArray(c.owned_provinces) ? c.owned_provinces.map(Number) : [];
  const isHuman = c.human === true || playerMap.has(tag);
  if (numCities === 0 && ownedProvinces.length === 0 && !isHuman) {
    return null;
  }

  // Estates
  const estates = [];
  for (const est of toArray(c.estate)) {
    if (!est || typeof est !== 'object' || !est.type) continue;
    const privs = [];
    for (const entry of toArray(est.granted_privileges)) {
      if (Array.isArray(entry) && typeof entry[0] === 'string') {
        privs.push(entry[0]);
      } else if (typeof entry === 'string') {
        privs.push(entry);
      }
    }
    let infModSum = 0;
    for (const im of toArray(est.influence_modifier)) {
      if (im && typeof im === 'object' && typeof im.value === 'number') {
        infModSum += im.value;
      }
    }
    estates.push({
      type: est.type,
      loyalty: Number(est.loyalty ?? 50),
      territory: Number(est.territory ?? 0),
      influence: est.influence !== undefined ? Number(est.influence) : null,
      influenceModifiersSum: infModSum,
      privileges: privs
    });
  }

  // Government reforms & mechanics
  const govObj = (c.government && typeof c.government === 'object') ? c.government : {};
  const reformStack = (govObj.reform_stack && typeof govObj.reform_stack === 'object') ? govObj.reform_stack : {};
  const reforms = toArray(reformStack.reforms).filter((r) => typeof r === 'string' && r.length > 0);
  const mechanics = {};
  for (const mt of toArray(govObj.mechanic_type)) {
    if (!mt || typeof mt !== 'object') continue;
    for (const [k, v] of Object.entries(mt)) {
      if (k === 'mechanic_type') continue;
      if (v && typeof v === 'object' && typeof v.power === 'number') {
        mechanics[k] = v.power;
      }
    }
  }
  if (c.government_power && typeof c.government_power === 'object') {
    for (const [k, v] of Object.entries(c.government_power)) {
      if (typeof v === 'number') mechanics[k] = v;
      else if (v && typeof v === 'object' && typeof v.power === 'number') mechanics[k] = v.power;
    }
  }

  // Ideas
  const ideaGroups = [];
  if (c.active_idea_groups && typeof c.active_idea_groups === 'object' && !Array.isArray(c.active_idea_groups)) {
    for (const [igKey, igCount] of Object.entries(c.active_idea_groups)) {
      if (typeof igCount === 'number') ideaGroups.push([igKey, igCount]);
    }
  }

  // Policies
  const policies = [];
  for (const ap of toArray(c.active_policy)) {
    if (ap && typeof ap === 'object' && typeof ap.policy === 'string') {
      policies.push(ap.policy);
    } else if (typeof ap === 'string') {
      policies.push(ap);
    }
  }

  // Modifiers
  const modifiers = [];
  for (const mod of toArray(c.modifier)) {
    if (mod && typeof mod === 'object' && typeof mod.modifier === 'string') {
      modifiers.push(mod.modifier);
    }
  }

  // Advisors
  const advisors = [];
  for (const advRef of toArray(c.advisor)) {
    if (advRef && typeof advRef === 'object' && typeof advRef.id === 'number') {
      const resolved = advisorMap.get(advRef.id);
      if (resolved) advisors.push(resolved);
    }
  }

  // Religion aspects & fervor
  const churchAspects = [];
  if (c.church && typeof c.church === 'object') {
    for (const asp of toArray(c.church.aspect)) {
      if (typeof asp === 'string' && asp !== 'noaspect') churchAspects.push(asp);
    }
  }
  const fervorActive = [];
  if (c.fervor && typeof c.fervor === 'object') {
    for (const f of toArray(c.fervor.active)) {
      if (typeof f === 'string') fervorActive.push(f);
    }
  }

  // Army composition & weighted average drill
  const subCat = (c.num_subunits_type_and_cat && typeof c.num_subunits_type_and_cat === 'object')
    ? c.num_subunits_type_and_cat
    : {};
  const countCategory = (catObj) => {
    if (!catObj || typeof catObj !== 'object') return { total: 0, merc: 0, special: {} };
    let total = 0;
    let merc = 0;
    const special = {};
    for (const [k, v] of Object.entries(catObj)) {
      if (typeof v !== 'number') continue;
      total += v;
      if (k === 'mercenary') merc += v;
      else if (k !== 'normal') special[k] = v;
    }
    return { total, merc, special };
  };

  const infCat = countCategory(subCat.infantry);
  const cavCat = countCategory(subCat.cavalry);
  const artCat = countCategory(subCat.artillery);
  const heavyCat = countCategory(subCat.heavy_ship);
  const lightCat = countCategory(subCat.light_ship);
  const galleyCat = countCategory(subCat.galley);
  const transportCat = countCategory(subCat.transport);

  let totalRegimentsFromArmies = 0;
  let drillSum = 0;
  for (const armyObj of toArray(c.army)) {
    if (!armyObj || typeof armyObj !== 'object') continue;
    for (const reg of toArray(armyObj.regiment)) {
      if (!reg || typeof reg !== 'object') continue;
      totalRegimentsFromArmies++;
      drillSum += Number(reg.drill || 0);
    }
  }
  const avgDrill = totalRegimentsFromArmies > 0 ? drillSum / totalRegimentsFromArmies : 0;

  const specialUnits = {};
  for (const cat of [infCat, cavCat, artCat]) {
    for (const [sk, sv] of Object.entries(cat.special)) {
      specialUnits[sk] = (specialUnits[sk] || 0) + sv;
    }
  }

  const armyTotal = infCat.total + cavCat.total + artCat.total || totalRegimentsFromArmies;
  const navyTotal = heavyCat.total + lightCat.total + galleyCat.total + transportCat.total;

  // Loans & total debt
  let totalDebt = 0;
  let loanCount = 0;
  let estateLoanCount = 0;
  let weightedInterestSum = 0;
  for (const ln of toArray(c.loan)) {
    if (!ln || typeof ln !== 'object') continue;
    const amt = Number(ln.amount || 0);
    const interest = Number(ln.interest || 0);
    totalDebt += amt;
    loanCount++;
    if (ln.estate_loan === true) estateLoanCount++;
    weightedInterestSum += amt * interest;
  }

  // Ledger & income (exclude one-time effects via estimated_monthly_income, plus incoming/outgoing subsidies)
  const ledger = (c.ledger && typeof c.ledger === 'object') ? c.ledger : {};
  const incTable = Array.isArray(ledger.lastmonthincometable) ? ledger.lastmonthincometable.map(Number) : [];
  const expTable = Array.isArray(ledger.lastmonthexpensetable) ? ledger.lastmonthexpensetable.map(Number) : [];
  const subsidiesIn = Number(incTable[7] || 0);
  const subsidiesOut = Number(expTable[4] || 0);
  const monthlyIncome = Math.max(0, Number(c.estimated_monthly_income ?? ledger.lastmonthincome ?? 0) - subsidiesIn);
  const monthlyExpense = Math.max(0, Number(ledger.lastmonthexpense ?? 0) - subsidiesOut);
  const incomeBreakdown = incTable.length > 0
    ? { tax: incTable[0] || 0, production: incTable[1] || 0, trade: incTable[2] || 0, gold: incTable[3] || 0 }
    : null;

  const tech = (c.technology && typeof c.technology === 'object') ? c.technology : {};

  return {
    tag,
    customName: typeof c.name === 'string' ? c.name : '',
    human: isHuman,
    wasPlayer: c.was_player === true,
    playerNames: playerMap.get(tag) || [],
    governmentRank: Number(c.government_rank || 1),
    governmentName: typeof c.government_name === 'string' ? c.government_name : '',
    capital: Number(c.capital || 0),
    development: Number(c.development || 0),
    rawDevelopment: Number(c.raw_development || c.development || 0),
    numCities,
    ownedProvinces,
    primaryCulture: typeof c.primary_culture === 'string' ? c.primary_culture : '',
    acceptedCultures: toArray(c.accepted_culture).filter((x) => typeof x === 'string'),
    religion: typeof c.religion === 'string' ? c.religion : '',
    secondaryReligion: typeof c.secondary_religion === 'string' ? c.secondary_religion : '',
    technologyGroup: typeof c.technology_group === 'string' ? c.technology_group : 'western',
    unitType: typeof c.unit_type === 'string'
      ? c.unit_type
      : (typeof c.technology_group === 'string' ? c.technology_group : 'western'),
    tech: {
      adm: Number(tech.adm_tech || 0),
      dip: Number(tech.dip_tech || 0),
      mil: Number(tech.mil_tech || 0)
    },
    prestige: Number(c.prestige || 0),
    stability: Number(c.stability || 0),
    treasury: Number(c.treasury || 0),
    monthlyIncome,
    monthlyExpense,
    incomeBreakdown,
    corruption: Number(c.corruption || 0),
    mercantilism: Number(c.mercantilism || 0),
    innovativeness: Number(c.innovativeness || 0),
    usedGovCap: Number(c.used_governing_capacity || 0),
    avgAutonomy: Number(c.average_autonomy || 0),
    inflation: Number(c.inflation || 0),
    warExhaustion: Number(c.war_exhaustion || 0),
    armyTradition: Number(c.army_tradition || 0),
    navyTradition: Number(c.navy_tradition || 0),
    armyProfessionalism: Number(c.army_professionalism || 0),
    absolutism: Number(c.absolutism || 0),
    powerProjection: Number(c.current_power_projection || 0),
    legitimacy: Number(c.legitimacy || 0),
    republicanTradition: Number(c.republican_tradition || 0),
    devotion: Number(c.devotion || 0),
    meritocracy: Number(c.meritocracy || 0),
    isolationism: c.isolationism !== undefined ? Number(c.isolationism) : null,
    patriarchAuthority: Number(c.patriarch_authority || 0),
    currentIcon: c.current_icon !== undefined ? c.current_icon : null,
    churchAspects,
    fervorActive,
    religiousSchool: typeof c.religious_school === 'string' ? c.religious_school : '',
    piety: c.piety !== undefined ? Number(c.piety) : null,
    karma: c.karma !== undefined ? Number(c.karma) : null,
    personalDeity: typeof c.personal_deity === 'string' ? c.personal_deity : '',
    activeCult: typeof c.active_cult === 'string' ? c.active_cult : '',
    harmonizedReligions: toArray(c.harmonized_religions).length,
    activeAgeAbilities: toArray(c.active_age_ability).filter((x) => typeof x === 'string'),
    ideaGroups,
    policies,
    government: {
      type: typeof govObj.government === 'string' ? govObj.government : '',
      reforms,
      mechanics
    },
    estates,
    modifiers,
    advisors,
    monarch: monarchInfo,
    rulerPersonalities: monarchInfo ? monarchInfo.personalities : [],
    isElector: c.elector === true,
    manpower: Number(c.manpower || 0) * 1000,
    maxManpower: Number(c.max_manpower || 0) * 1000,
    sailors: Number(c.sailors || 0),
    maxSailors: Number(c.max_sailors || 0),
    traded: Array.isArray(c.traded) ? c.traded.map(Number) : [],
    subUnit: (c.sub_unit && typeof c.sub_unit === 'object') ? c.sub_unit : {},
    army: {
      infantry: infCat.total,
      cavalry: cavCat.total,
      artillery: artCat.total,
      mercenaries: infCat.merc + cavCat.merc + artCat.merc,
      specialUnits,
      total: armyTotal,
      avgDrill
    },
    navy: {
      heavy: heavyCat.total,
      light: lightCat.total,
      galley: galleyCat.total,
      transport: transportCat.total,
      total: navyTotal
    },
    debt: {
      totalDebt,
      loanCount,
      estateLoanCount,
      avgInterest: totalDebt > 0 ? weightedInterestSum / totalDebt : 0
    }
  };
}

export async function parseSavegameFile(input, filename = 'savegame.eu4', onProgress = null) {
  const report = (label, pct) => {
    if (typeof onProgress === 'function') onProgress(label, pct);
  };

  let gamestateText = '';
  let metaText = '';

  if (typeof input === 'string') {
    gamestateText = input;
  } else {
    const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
    const isZip = bytes.length >= 4 &&
      bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04;

    if (isZip) {
      report('Unpacking compressed .eu4 archive...', 8);
      const entries = await extractZipEntries(bytes.buffer, (name) => {
        const lower = name.toLowerCase();
        return lower === 'gamestate' || lower === 'meta';
      });
      const gsEntry = entries.find((e) => e.filename.toLowerCase() === 'gamestate');
      const metaEntry = entries.find((e) => e.filename.toLowerCase() === 'meta');
      if (!gsEntry) {
        throw new Error('No "gamestate" entry found inside compressed .eu4 archive.');
      }
      if (metaEntry) {
        metaText = decodeEu4Bytes(await decompressEntry(metaEntry));
      }
      report('Decompressing gamestate...', 18);
      gamestateText = decodeEu4Bytes(await decompressEntry(gsEntry));
    } else {
      report('Decoding uncompressed EU4 savegame...', 15);
      gamestateText = decodeEu4Bytes(bytes);
    }
  }

  if (!gamestateText.includes('countries={')) {
    throw new Error('File does not appear to be a valid EU4 savegame (missing countries={...}).');
  }

  report('Scanning top-level sections...', 26);

  // Extract metadata
  const dateMatch = (metaText || gamestateText).match(/^date=([0-9]+\.[0-9]+\.[0-9]+)/m)
    || gamestateText.match(/\bdate=([0-9]+\.[0-9]+\.[0-9]+)/);
  const date = dateMatch ? dateMatch[1] : '1444.11.11';

  const ageMatch = gamestateText.match(/\ncurrent_age="([^"]+)"/);
  const currentAge = ageMatch ? ageMatch[1] : '';

  const modsEnabled = [];
  const modsSource = metaText || gamestateText;
  const modsIdx = modsSource.indexOf('mods_enabled_names={');
  if (modsIdx !== -1) {
    const open = modsSource.indexOf('{', modsIdx);
    const end = findMatchingBraceEnd(modsSource, open);
    const modsParsed = parseClausewitz(modsSource.slice(open + 1, end - 1));
    for (const val of Object.values(modsParsed)) {
      if (val && typeof val === 'object' && val.name) modsEnabled.push(val.name);
      else if (Array.isArray(val)) {
        for (const item of val) {
          if (item && typeof item === 'object' && item.name) modsEnabled.push(item.name);
        }
      }
    }
  }

  // Locate top-level blocks in a single scan
  const sections = {};
  let depth = 0;
  let inQuotes = false;
  let lineStart = 0;
  const gsLen = gamestateText.length;

  for (let i = 0; i < gsLen; i++) {
    const c = gamestateText.charCodeAt(i);
    if (c === 34 && (i === 0 || gamestateText.charCodeAt(i - 1) !== 92)) {
      inQuotes = !inQuotes;
      continue;
    }
    if (inQuotes) continue;
    if (c === 123) {
      if (depth === 0) {
        const key = gamestateText.slice(lineStart, i).trim().replace(/=$/, '');
        const endIdx = findMatchingBraceEnd(gamestateText, i);
        if (
          key === 'players_countries' || key === 'great_powers' || key === 'empire' ||
          key === 'celestial_empire' || key === 'great_projects' ||
          key === 'religion_instance_data' || key === 'change_price' ||
          key === 'tradegoods_total_produced' || key === 'diplomacy' ||
          key === 'provinces' || key === 'countries' ||
          key === 'economic_hegemon' || key === 'naval_hegemon' || key === 'military_hegemon'
        ) {
          sections[key] = [i + 1, endIdx - 1];
        }
        i = endIdx - 1;
        lineStart = endIdx;
        continue;
      }
      depth++;
    } else if (c === 125) {
      depth--;
    } else if (c === 10) {
      lineStart = i + 1;
    }
  }

  const sliceSection = (name) => {
    const range = sections[name];
    return range ? gamestateText.slice(range[0], range[1]) : '';
  };

  // Players map: tag -> [playerNames]
  const playerMap = new Map();
  if (sections.players_countries) {
    const tokens = tokenizeClausewitz(sliceSection('players_countries'));
    for (let i = 0; i + 1 < tokens.length; i += 2) {
      const playerName = tokens[i];
      const tag = tokens[i + 1];
      if (!playerMap.has(tag)) playerMap.set(tag, []);
      playerMap.get(tag).push(playerName);
    }
  }

  // Great Powers
  const greatPowers = new Set();
  const gpRank = {};
  if (sections.great_powers) {
    const gpParsed = parseClausewitz(sliceSection('great_powers'));
    for (const orig of toArray(gpParsed.original)) {
      if (orig && typeof orig === 'object' && orig.country) {
        greatPowers.add(orig.country);
        gpRank[orig.country] = Number(orig.rank || 0);
      }
    }
  }

  // Hegemons
  const hegemons = {};
  for (const hType of ['economic_hegemon', 'naval_hegemon', 'military_hegemon']) {
    if (sections[hType]) {
      const hp = parseClausewitz(sliceSection(hType));
      if (hp.country && hp.country !== '---') {
        hegemons[hp.country] = {
          type: hType,
          progress: Number(hp.progress ?? 100)
        };
      }
    }
  }

  // HRE
  const empire = {
    dismantled: false,
    emperor: '',
    passedReforms: [],
    electors: new Set(),
    princesCount: 0
  };
  if (sections.empire) {
    const ep = parseClausewitz(sliceSection('empire'));
    empire.dismantled = ep.hre_dismantled === true;
    empire.emperor = typeof ep.emperor === 'string' && ep.emperor !== '---' ? ep.emperor : '';
    for (const ref of toArray(ep.passed_reform)) {
      if (typeof ref === 'string') empire.passedReforms.push(ref);
    }
  }

  // Celestial Empire
  const celestialEmpire = {
    emperor: '',
    mandate: 50,
    passedReforms: [],
    decrees: []
  };
  if (sections.celestial_empire) {
    const ce = parseClausewitz(sliceSection('celestial_empire'));
    celestialEmpire.emperor = typeof ce.emperor === 'string' && ce.emperor !== '---' ? ce.emperor : '';
    celestialEmpire.mandate = Number(ce.imperial_influence ?? 50);
    for (const ref of toArray(ce.passed_reform)) {
      if (typeof ref === 'string') celestialEmpire.passedReforms.push(ref);
    }
    if (ce.decree && typeof ce.decree === 'object') {
      for (const dec of Object.keys(ce.decree)) {
        if (dec !== 'decree_name') celestialEmpire.decrees.push(dec);
      }
      if (typeof ce.decree.decree_name === 'string') {
        celestialEmpire.decrees.push(ce.decree.decree_name);
      }
    }
  }

  // Defender of the Faith & Religion Instance Data
  const religionDefenders = {};
  if (sections.religion_instance_data) {
    const rid = parseClausewitz(sliceSection('religion_instance_data'));
    for (const [relKey, relData] of Object.entries(rid)) {
      if (relData && typeof relData === 'object' && typeof relData.defender === 'string' && relData.defender !== '---') {
        religionDefenders[relKey] = relData.defender;
      }
    }
  }

  // Great Projects (Monuments)
  const greatProjects = {};
  if (sections.great_projects) {
    const gpData = parseClausewitz(sliceSection('great_projects'));
    for (const [gpKey, gpObj] of Object.entries(gpData)) {
      if (!gpObj || typeof gpObj !== 'object') continue;
      const tier = Number(gpObj.development_tier || 0);
      const province = Number(gpObj.province || 0);
      if (province > 0) {
        greatProjects[gpKey] = { key: gpKey, province, tier };
      }
    }
  }

  // Trade goods ordered list + global produced totals
  const tradeGoodOrder = sections.change_price ? parseTradeGoodList(sliceSection('change_price')) : [];
  let tradeGoodTotals = [];
  if (sections.tradegoods_total_produced) {
    tradeGoodTotals = tokenizeClausewitz(sliceSection('tradegoods_total_produced')).map(Number);
  }

  // Dependencies (Vassals / Marches / Colonial Nations)
  const dependencies = [];
  if (sections.diplomacy) {
    const dipText = sliceSection('diplomacy');
    const depRe = /dependency=\{\s*first="([A-Z0-9]{3})"\s*second="([A-Z0-9]{3})"[\s\S]*?subject_type="([^"]+)"/g;
    let m;
    while ((m = depRe.exec(dipText)) !== null) {
      dependencies.push({ overlord: m[1], subject: m[2], type: m[3] });
    }
  }

  // Provinces parsing (plus advisor extraction)
  report('Parsing provinces & buildings...', 40);
  const advisorMap = new Map();
  const provincesByOwner = new Map();
  const provinceById = new Map();

  if (sections.provinces) {
    const [pStart, pEnd] = sections.provinces;
    let pos = pStart;
    let provCounter = 0;
    const stripProvKeys = new Set([
      'history', 'discovery_dates2', 'discovery_religion_dates2',
      'discovered_by', 'country_improve_count', 'cores', 'claims',
      'flags', 'variables', 'building_builders', 'latent_trade_goods'
    ]);

    while (pos < pEnd) {
      const eqBrace = gamestateText.indexOf('={', pos);
      if (eqBrace === -1 || eqBrace >= pEnd) break;
      const lineBegin = gamestateText.lastIndexOf('\n', eqBrace) + 1;
      const keyStr = gamestateText.slice(lineBegin, eqBrace).trim();
      const blockEnd = findMatchingBraceEnd(gamestateText, eqBrace + 1);

      if (/^-\d+$/.test(keyStr)) {
        const provId = Math.abs(Number(keyStr));
        const rawProv = gamestateText.slice(eqBrace + 2, blockEnd - 1);
        extractAdvisorsFromProvinceHistory(rawProv, advisorMap);

        if (rawProv.includes('owner="')) {
          const slimProv = stripSubBlocks(rawProv, stripProvKeys);
          const p = parseClausewitz(slimProv);
          const owner = typeof p.owner === 'string' ? p.owner : '';
          if (owner && owner !== '---' && owner !== 'REB' && owner !== 'NAT' && owner !== 'PIR') {
            const buildings = [];
            if (p.buildings && typeof p.buildings === 'object') {
              for (const [bKey, bVal] of Object.entries(p.buildings)) {
                if (bVal === true) buildings.push(bKey);
              }
            }
            const provObj = {
              id: provId,
              name: typeof p.name === 'string' ? p.name : `Prov ${provId}`,
              owner,
              controller: typeof p.controller === 'string' ? p.controller : owner,
              baseTax: Number(p.base_tax || 0),
              baseProduction: Number(p.base_production || 0),
              baseManpower: Number(p.base_manpower || 0),
              localAutonomy: Number(p.local_autonomy || 0),
              tradeGoods: typeof p.trade_goods === 'string' ? p.trade_goods : '',
              religion: typeof p.religion === 'string' ? p.religion : '',
              culture: typeof p.culture === 'string' ? p.culture : '',
              hre: p.hre === true,
              isCity: p.is_city === true,
              expandInfrastructure: Number(p.expand_infrastructure || 0),
              buildings,
              greatProjects: toArray(p.great_projects).filter((x) => typeof x === 'string')
            };
            provinceById.set(provId, provObj);
            if (!provincesByOwner.has(owner)) provincesByOwner.set(owner, []);
            provincesByOwner.get(owner).push(provObj);
          }
        }
        provCounter++;
        if (provCounter % 450 === 0) {
          const pct = 40 + ((pos - pStart) / Math.max(1, pEnd - pStart)) * 22;
          report(`Parsing provinces (${provCounter})...`, pct);
          await new Promise((r) => setTimeout(r, 0));
        }
      }
      pos = blockEnd;
    }
  }

  // Countries parsing
  report('Parsing countries & armies...', 65);
  const countries = [];
  if (sections.countries) {
    const [cStart, cEnd] = sections.countries;
    let pos = cStart;
    let countryCounter = 0;

    while (pos < cEnd) {
      const eqBrace = gamestateText.indexOf('={', pos);
      if (eqBrace === -1 || eqBrace >= cEnd) break;
      const lineBegin = gamestateText.lastIndexOf('\n', eqBrace) + 1;
      const tag = gamestateText.slice(lineBegin, eqBrace).trim();
      const blockEnd = findMatchingBraceEnd(gamestateText, eqBrace + 1);

      if (/^[A-Z0-9]{3}$/.test(tag) && tag !== 'REB' && tag !== 'PIR' && tag !== 'NAT') {
        const rawCountry = gamestateText.slice(eqBrace + 2, blockEnd - 1);
        const parsedCountry = parseCountryBlock(tag, rawCountry, advisorMap, playerMap);
        if (parsedCountry) {
          parsedCountry.provinces = provincesByOwner.get(tag) || [];
          parsedCountry.isGreatPower = greatPowers.has(tag);
          parsedCountry.gpRank = gpRank[tag] || 0;
          parsedCountry.hegemon = hegemons[tag] || null;
          if (parsedCountry.isElector) empire.electors.add(tag);
          const capProv = provinceById.get(parsedCountry.capital);
          parsedCountry.inHre = Boolean(capProv && capProv.hre);
          if (parsedCountry.inHre && !empire.dismantled) {
            empire.princesCount++;
          }
          countries.push(parsedCountry);
        }
        countryCounter++;
        if (countryCounter % 35 === 0) {
          const pct = 65 + ((pos - cStart) / Math.max(1, cEnd - cStart)) * 30;
          report(`Parsing countries (${countries.length} active)...`, pct);
          await new Promise((r) => setTimeout(r, 0));
        }
      }
      pos = blockEnd;
    }
  }

  report('Finalizing savegame data...', 98);

  return {
    filename,
    isDemo: false,
    date,
    currentAge,
    modsEnabled,
    empire: {
      dismantled: empire.dismantled,
      emperor: empire.emperor,
      passedReforms: empire.passedReforms,
      electors: Array.from(empire.electors),
      princesCount: empire.princesCount
    },
    celestialEmpire,
    religionDefenders,
    greatProjects,
    tradeGoodOrder,
    tradeGoodTotals,
    dependencies,
    countries
  };
}

/* =========================================================================
   4. COMMON/ FOLDER & MOD ZIP SCANNER (for Vanilla, Pinguin Update & Mods)
   ========================================================================= */

export function detectModCategory(relPath) {
  const norm = relPath.replace(/\\/g, '/').toLowerCase();
  const isYml = norm.endsWith('.yml');
  if (isYml && (norm.includes('/localisation/') || norm.startsWith('localisation/'))) {
    if (norm.includes('_l_english.yml') || norm.includes('_l_german.yml')) {
      return 'localisation';
    }
    return null;
  }
  const isTxt = norm.endsWith('.txt');
  const isLua = norm.endsWith('.lua');
  if (isTxt && (norm === 'map/area.txt' || norm.endsWith('/map/area.txt'))) {
    return 'areas';
  }
  if (!isTxt && !isLua) return null;
  for (const cat of CATEGORY_FOLDERS) {
    if (norm.includes(`/${cat}/`) || norm.startsWith(`${cat}/`) || norm.includes(`common/${cat}/`)) {
      if (cat === 'defines' && !isLua) continue;
      if (cat !== 'defines' && !isTxt) continue;
      return cat;
    }
  }
  return null;
}

const SPECIAL_UNIT_MODIFIER_FLAGS = new Set([
  'is_cossack_modifier', 'is_janissary_modifier', 'is_revolutionary_guard_modifier',
  'is_rajput_modifier', 'is_mercenary_modifier', 'is_cawa_modifier',
  'is_carolean_modifier', 'is_marine_modifier', 'is_banner_modifier',
  'is_samurai_modifier', 'is_qizilbash_modifier', 'is_streltsy_modifier',
  'is_hussars_modifier', 'is_tercio_modifier', 'is_mamluks_modifier'
]);

function isSpecialUnitOnlyBlock(block) {
  if (!block || typeof block !== 'object' || Array.isArray(block)) return false;
  for (const flag of SPECIAL_UNIT_MODIFIER_FLAGS) {
    if (block[flag] === true) return true;
  }
  return false;
}

function extractMilMods(block) {
  const mods = {};
  if (!block || typeof block !== 'object' || Array.isArray(block)) return mods;
  if (isSpecialUnitOnlyBlock(block)) return mods;
  for (const [k, v] of Object.entries(block)) {
    if (typeof v === 'number' && isMilKey(k)) {
      mods[k] = round5((mods[k] || 0) + v);
    }
  }
  return mods;
}

function extractAllNumericMods(block) {
  const mods = {};
  if (!block || typeof block !== 'object' || Array.isArray(block)) return mods;
  if (isSpecialUnitOnlyBlock(block)) return mods;
  for (const [k, v] of Object.entries(block)) {
    if (typeof v === 'number') mods[k] = round5((mods[k] || 0) + v);
  }
  return mods;
}

function extractBuildingMods(block) {
  const mods = {};
  if (!block || typeof block !== 'object' || Array.isArray(block)) return mods;
  if (isSpecialUnitOnlyBlock(block)) return mods;
  for (const [k, v] of Object.entries(block)) {
    if (typeof v === 'number' && (BUILDING_KEYS.has(k) || isMilKey(k))) {
      mods[k] = round5((mods[k] || 0) + v);
    }
  }
  return mods;
}

function mergeMods(...dicts) {
  const out = {};
  for (const d of dicts) {
    if (!d) continue;
    for (const [k, v] of Object.entries(d)) {
      out[k] = round5((out[k] || 0) + v);
    }
  }
  const clean = {};
  for (const [k, v] of Object.entries(out)) {
    if (Math.abs(v) > 1e-6) clean[k] = v;
  }
  return clean;
}

function extractModsFromNode(node) {
  if (!node) return {};
  if (Array.isArray(node)) {
    return mergeMods(...node.map((el) => extractModsFromNode(el)));
  }
  if (typeof node === 'object') {
    return mergeMods(extractMilMods(node), extractModsFromNode(node.modifier));
  }
  return {};
}

export function parseModFileIntoDb(category, text, filename, db, countryNames, landSharePrivileges) {
  if (category === 'defines') {
    let count = 0;
    for (const rawLine of text.split(/\r?\n/)) {
      const line = rawLine.split('--')[0].trim();
      const m = line.match(LUA_DEFINE_RE);
      if (m) {
        db.defines[m[1]] = { value: round5(parseFloat(m[2])) };
        count++;
      }
    }
    return count;
  }

  if (category === 'country_tags') {
    let count = 0;
    COUNTRY_TAG_RE.lastIndex = 0;
    let m;
    while ((m = COUNTRY_TAG_RE.exec(text)) !== null) {
      const cleanName = m[2].replace(/([a-z])([A-Z])/g, '$1 $2').replace(/_/g, ' ');
      countryNames[m[1]] = cleanName;
      count++;
    }
    return count;
  }

  if (category === 'localisation') {
    const lowerFile = String(filename || '').toLowerCase();
    const lang = lowerFile.includes('_l_german.yml') ? 'de' : (lowerFile.includes('_l_english.yml') ? 'en' : null);
    if (!lang) return 0;
    if (!db.localisation || typeof db.localisation !== 'object') db.localisation = {};
    if (!db.localisation[lang] || typeof db.localisation[lang] !== 'object') db.localisation[lang] = {};
    let count = 0;
    const LOC_TAG_RE = /^\s*([A-Z0-9]{3}):\d*\s+"([^"]+)"/gm;
    let m;
    while ((m = LOC_TAG_RE.exec(text)) !== null) {
      db.localisation[lang][m[1]] = m[2].trim();
      count++;
    }
    return count;
  }

  if (category === 'areas') {
    if (!db.areas || typeof db.areas !== 'object') db.areas = {};
    let count = 0;
    const areaRe = /^\s*([a-z0-9_]+)\s*=\s*\{([^}]*)\}/gm;
    const cleaned = text.replace(/#[^\r\n]*/g, '');
    let m;
    while ((m = areaRe.exec(cleaned)) !== null) {
      const areaName = m[1];
      const body = m[2];
      const ids = body.match(/\d+/g);
      if (!ids) continue;
      for (const id of ids) {
        db.areas[id] = areaName;
        count++;
      }
    }
    return count;
  }

  if (category === 'subject_types') {
    if (!db.subject_types || typeof db.subject_types !== 'object') db.subject_types = {};
    const parsedSt = parseClausewitz(text);
    const rawMap = {};
    for (const [k, block] of Object.entries(parsedSt)) {
      if (Array.isArray(block)) {
        const lastObj = [...block].reverse().find((item) => item && typeof item === 'object' && !Array.isArray(item) && Object.keys(item).length > 0);
        if (lastObj) rawMap[k] = lastObj;
      } else if (block && typeof block === 'object') {
        rawMap[k] = block;
      }
    }
    const resolveSt = (key, seen = new Set()) => {
      if (seen.has(key)) return { forcelimit_to_overlord: 0, overlord_modifiers: [] };
      seen.add(key);
      const block = rawMap[key];
      if (!block) return { forcelimit_to_overlord: 0, overlord_modifiers: [] };
      const base = (typeof block.copy_from === 'string' && rawMap[block.copy_from])
        ? resolveSt(block.copy_from, seen)
        : { forcelimit_to_overlord: 0, overlord_modifiers: [] };
      const flShare = typeof block.forcelimit_to_overlord === 'number'
        ? block.forcelimit_to_overlord
        : base.forcelimit_to_overlord;
      let ovMods = [...base.overlord_modifiers];
      for (const item of toArray(block.modifier_overlord)) {
        if (item === 'clear') {
          ovMods = [];
        } else if (item && typeof item === 'object' && typeof item.modifier === 'string') {
          ovMods.push(item.modifier);
        }
      }
      return {
        forcelimit_to_overlord: round5(flShare),
        overlord_modifiers: ovMods
      };
    };
    let count = 0;
    for (const key of Object.keys(rawMap)) {
      if (key === 'default') continue;
      db.subject_types[key] = resolveSt(key);
      count++;
    }
    return count;
  }

  if (category === 'mercenary_companies') {
    if (!db.mercenary_companies || typeof db.mercenary_companies !== 'object') db.mercenary_companies = {};
    const parsedMc = parseClausewitz(text);
    let count = 0;
    for (const [key, block] of Object.entries(parsedMc)) {
      if (!block || typeof block !== 'object' || Array.isArray(block)) continue;
      const entry = {
        regiments_per_development: typeof block.regiments_per_development === 'number' ? block.regiments_per_development : 0,
        modifier: extractMilMods(block.modifier)
      };
      if (typeof block.home_province === 'number') entry.home_province = block.home_province;
      db.mercenary_companies[key] = entry;
      count++;
    }
    return count;
  }

  const parsed = parseClausewitz(text);
  let count = 0;

  if (category === 'ideas') {
    const skip = new Set(['trigger', 'free', 'category', 'ai_will_do', 'important', 'effect', 'removed_effect']);
    for (const [ideaKey, block] of Object.entries(parsed)) {
      if (!block || typeof block !== 'object' || Array.isArray(block)) continue;
      const start = extractMilMods(block.start);
      const bonus = extractMilMods(block.bonus);
      const slots = [];
      for (const [sk, sv] of Object.entries(block)) {
        if (sk === 'start' || sk === 'bonus' || skip.has(sk)) continue;
        if (sv && typeof sv === 'object' && !Array.isArray(sv)) {
          slots.push(extractMilMods(sv));
        }
      }
      const hasMil = Object.keys(start).length > 0 || Object.keys(bonus).length > 0 || slots.some((s) => Object.keys(s).length > 0);
      db.ideas[ideaKey] = { start, slots, bonus };
      if (hasMil) {
        count++;
      }
    }
  } else if (category === 'government_mechanics') {
    for (const [mechKey, block] of Object.entries(parsed)) {
      if (!block || typeof block !== 'object' || Array.isArray(block)) continue;
      if (block.powers && typeof block.powers === 'object') {
        for (const [powerKey, pBlock] of Object.entries(block.powers)) {
          if (!pBlock || typeof pBlock !== 'object') continue;
          const entry = {};
          const scaled = extractModsFromNode(pBlock.scaled_modifier);
          const base = extractModsFromNode(pBlock.base_modifier);
          const reverse = extractModsFromNode(pBlock.reverse_scaled_modifier);
          const range = extractModsFromNode(pBlock.range_modifier);
          if (Object.keys(scaled).length > 0) entry.scaled = scaled;
          if (Object.keys(base).length > 0) entry.base = base;
          if (Object.keys(reverse).length > 0) entry.reverse = reverse;
          if (Object.keys(range).length > 0) entry.range = range;
          if (Object.keys(entry).length > 0) {
            entry.mechanic = mechKey;
            db.government_mechanics[powerKey] = entry;
            count++;
          }
        }
      }
      const direct = mergeMods(extractMilMods(block), extractMilMods(block.modifiers));
      if (Object.keys(direct).length > 0) {
        db.government_mechanics[mechKey] = { base: direct };
        count++;
      }
    }
  } else if (category === 'hegemons') {
    for (const [hegKey, block] of Object.entries(parsed)) {
      if (!block || typeof block !== 'object' || Array.isArray(block)) continue;
      const entry = {};
      const base = extractAllNumericMods(block.base);
      const scale = extractAllNumericMods(block.scale);
      const max = extractAllNumericMods(block.max);
      if (Object.keys(base).length > 0) entry.base = base;
      if (Object.keys(scale).length > 0) entry.scale = scale;
      if (Object.keys(max).length > 0) entry.max = max;
      if (Object.keys(entry).length > 0) {
        db.hegemons[hegKey] = entry;
        count++;
      }
    }
  } else if (category === 'imperial_reforms') {
    for (const [refKey, block] of Object.entries(parsed)) {
      if (!block || typeof block !== 'object' || Array.isArray(block)) continue;
      const entry = {};
      for (const sub of ['emperor', 'member', 'emperor_per_prince', 'elector', 'elector_per_prince']) {
        const mods = extractMilMods(block[sub]);
        if (Object.keys(mods).length > 0) entry[sub] = mods;
      }
      if (Object.keys(entry).length > 0) {
        db.imperial_reforms[refKey] = entry;
        count++;
      }
    }
  } else if (category === 'tradegoods') {
    for (const [goodKey, block] of Object.entries(parsed)) {
      if (!block || typeof block !== 'object' || Array.isArray(block)) continue;
      const entry = {};
      const tradingIn = extractMilMods(block.modifier);
      const province = extractBuildingMods(block.province);
      if (Object.keys(tradingIn).length > 0) entry.trading_in = tradingIn;
      if (Object.keys(province).length > 0) entry.province = province;
      if (Object.keys(entry).length > 0) {
        db.tradegoods[goodKey] = entry;
        count++;
      }
    }
  } else if (category === 'estates') {
    for (const [estKey, block] of Object.entries(parsed)) {
      if (!block || typeof block !== 'object' || Array.isArray(block)) continue;
      const entry = {};
      const happy = extractMilMods(block.country_modifier_happy);
      const neutral = extractMilMods(block.country_modifier_neutral);
      const angry = extractMilMods(block.country_modifier_angry);
      const land = extractMilMods(block.land_ownership_modifier);
      if (Object.keys(happy).length > 0) entry.happy = happy;
      if (Object.keys(neutral).length > 0) entry.neutral = neutral;
      if (Object.keys(angry).length > 0) entry.angry = angry;
      if (Object.keys(land).length > 0) entry.land_ownership = land;
      if (Object.keys(entry).length > 0) {
        db.estates[estKey] = entry;
        count++;
      }
    }
  } else if (category === 'buildings') {
    const manufactoryCost = typeof parsed.manufactory?.cost === 'number' ? parsed.manufactory.cost : 500;
    for (const [bldKey, block] of Object.entries(parsed)) {
      if (!block || typeof block !== 'object' || Array.isArray(block)) continue;
      const mods = extractBuildingMods(block.modifier);
      if (Object.keys(mods).length > 0) {
        db.buildings[bldKey] = mods;
        count++;
      }
      if (bldKey !== 'manufactory') {
        const cost = typeof block.cost === 'number'
          ? block.cost
          : (block.manufactory ? manufactoryCost : null);
        if (cost !== null) {
          if (!db.building_costs) db.building_costs = {};
          db.building_costs[bldKey] = round5(cost);
        }
      }
    }
  } else if (category === 'government_reforms' || category === 'estate_privileges') {
    for (const [k, block] of Object.entries(parsed)) {
      if (!block || typeof block !== 'object' || Array.isArray(block)) continue;
      const landShareMods = extractMilMods(block.modifier_by_land_ownership);
      if (category === 'estate_privileges' && Object.keys(landShareMods).length > 0) {
        landSharePrivileges.add(k);
      }
      const flatMods = mergeMods(
        extractMilMods(block),
        extractMilMods(block.modifiers),
        extractMilMods(block.benefits)
      );
      if (category === 'estate_privileges' && Object.keys(landShareMods).length > 0 && Object.keys(flatMods).length > 0) {
        db.estate_privileges[k] = { flatMods, landShareMods };
        count++;
      } else {
        const mods = mergeMods(flatMods, landShareMods);
        if (Object.keys(mods).length > 0) {
          db[category][k] = mods;
          count++;
        }
      }
    }
  } else if (category === 'great_projects') {
    for (const [k, block] of Object.entries(parsed)) {
      if (!block || typeof block !== 'object' || Array.isArray(block)) continue;
      const entry = {};
      const mapTiers = [['tier_1', 't1'], ['tier_2', 't2'], ['tier_3', 't3']];
      for (const [srcTier, shortKey] of mapTiers) {
        if (block[srcTier] && typeof block[srcTier].country_modifiers === 'object') {
          const m = extractMilMods(block[srcTier].country_modifiers);
          if (Object.keys(m).length > 0) entry[shortKey] = m;
        }
      }
      if (Object.keys(entry).length === 0) {
        const flat = extractMilMods(block);
        if (Object.keys(flat).length > 0) entry.t3 = flat;
      }
      if (Object.keys(entry).length > 0) {
        db.great_projects[k] = entry;
        count++;
      }
    }
  } else if (category === 'religions') {
    for (const grp of Object.values(parsed)) {
      if (!grp || typeof grp !== 'object' || Array.isArray(grp)) continue;
      if (grp.religious_schools && typeof grp.religious_schools === 'object') {
        if (!db.religious_schools) db.religious_schools = {};
        for (const [sk, sb] of Object.entries(grp.religious_schools)) {
          if (!sb || typeof sb !== 'object') continue;
          const sm = extractMilMods(sb.modifier);
          if (Object.keys(sm).length > 0) {
            db.religious_schools[sk] = sm;
            count++;
          }
        }
      }
      for (const [rk, rb] of Object.entries(grp)) {
        if (!rb || typeof rb !== 'object' || Array.isArray(rb) || rk === 'religious_schools') continue;
        const mods = extractMilMods(rb.country);
        if (Object.keys(mods).length > 0) {
          db.religions[rk] = mods;
          count++;
        }
        const iconBlock = rb.orthodox_icons || rb.icons;
        if (iconBlock && typeof iconBlock === 'object') {
          if (!db.religious_icons) db.religious_icons = {};
          const iconOrder = [];
          for (const [ik, ib] of Object.entries(iconBlock)) {
            if (!ib || typeof ib !== 'object') continue;
            const im = extractMilMods(ib);
            iconOrder.push(ik);
            db.religious_icons[ik] = im;
            count++;
          }
          if (iconOrder.length > 0) db.religious_icon_order = iconOrder;
        }
        if (rb.schools && typeof rb.schools === 'object') {
          if (!db.religious_schools) db.religious_schools = {};
          for (const [sk, sb] of Object.entries(rb.schools)) {
            if (!sb || typeof sb !== 'object') continue;
            const sm = extractMilMods(sb.modifier);
            if (Object.keys(sm).length > 0) {
              db.religious_schools[sk] = sm;
              count++;
            }
          }
        }
      }
    }
  } else if (category === 'defender_of_faith') {
    for (const [k, block] of Object.entries(parsed)) {
      if (!block || typeof block !== 'object' || Array.isArray(block)) continue;
      if (block.modifier && typeof block.modifier === 'object') {
        const mods = extractMilMods(block.modifier);
        if (Object.keys(mods).length > 0) {
          db.defender_of_faith[k] = {
            level: Number(block.level || 0),
            range_from: Number(block.range_from ?? 0),
            range_to: Number(block.range_to ?? 99999),
            modifier: mods
          };
          count++;
        }
      } else {
        const mods = extractMilMods(block);
        if (Object.keys(mods).length > 0) {
          db.defender_of_faith[k] = mods;
          count++;
        }
      }
    }
  } else if (category === 'ages') {
    for (const ageBlock of Object.values(parsed)) {
      if (!ageBlock || typeof ageBlock !== 'object' || !ageBlock.abilities) continue;
      for (const [abKey, abBlock] of Object.entries(ageBlock.abilities)) {
        if (!abBlock || typeof abBlock !== 'object') continue;
        const mods = extractMilMods(abBlock.modifier);
        if (Object.keys(mods).length > 0) {
          db.ages[abKey] = mods;
          count++;
        }
      }
    }
  } else if (category === 'units') {
    const unitKey = filename.replace(/\.txt$/i, '');
    const pipKeys = ['offensive_fire', 'defensive_fire', 'offensive_shock', 'defensive_shock', 'offensive_morale', 'defensive_morale', 'maneuver'];
    const pips = {};
    for (const pk of pipKeys) {
      if (typeof parsed[pk] === 'number') pips[pk] = parsed[pk];
    }
    if (Object.keys(pips).length > 0) {
      db.units[unitKey] = pips;
      count++;
    }
  } else {
    for (const [k, block] of Object.entries(parsed)) {
      if (!block || typeof block !== 'object' || Array.isArray(block)) continue;
      const mods = mergeMods(
        extractMilMods(block),
        extractMilMods(block.modifier),
        extractMilMods(block.effect)
      );
      if (Object.keys(mods).length > 0) {
        db[category][k] = mods;
        count++;
      }
    }
  }
  return count;
}

function createEmptyModDb(metaInfo = {}) {
  const categories = {};
  for (const cat of CATEGORY_FOLDERS) {
    if (cat !== 'country_tags') categories[cat] = {};
  }
  categories.religious_icons = {};
  return {
    modName: metaInfo.modName || 'Scanned Mod',
    workshopId: metaInfo.workshopId || '',
    countryNames: {},
    landSharePrivileges: [],
    categories
  };
}

export async function scanModZipFile(arrayBuffer, metaInfo = {}, onProgress = null) {
  const entries = await extractZipEntries(arrayBuffer, (fn) => detectModCategory(fn) !== null);
  const result = createEmptyModDb(metaInfo);
  const landShareSet = new Set();
  let totalEntries = 0;

  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const cat = detectModCategory(entry.filename);
    if (!cat) continue;
    const text = decodeEu4Bytes(await decompressEntry(entry));
    const fname = entry.filename.split('/').pop();
    totalEntries += parseModFileIntoDb(cat, text, fname, result.categories, result.countryNames, landShareSet);
    if (onProgress && (i % 8 === 0 || i === entries.length - 1)) {
      onProgress(`Scanning ${fname}...`, Math.round(((i + 1) / entries.length) * 100));
    }
  }

  result.landSharePrivileges = Array.from(landShareSet).sort();
  result.scannedFiles = entries.length;
  result.extractedEntries = totalEntries;
  for (const [k, obj] of Object.entries(result.categories)) {
    if (obj && typeof obj === 'object' && !Array.isArray(obj) && Object.keys(obj).length === 0) {
      delete result.categories[k];
    }
  }
  return result;
}

export async function scanModFileList(fileList, metaInfo = {}, onProgress = null) {
  const matching = [];
  for (const file of fileList) {
    const rel = file.webkitRelativePath || file.name;
    const cat = detectModCategory(rel);
    if (cat) matching.push({ file, rel, cat });
  }
  const result = createEmptyModDb(metaInfo);
  const landShareSet = new Set();
  let totalEntries = 0;

  for (let i = 0; i < matching.length; i++) {
    const { file, rel, cat } = matching[i];
    const text = decodeEu4Bytes(new Uint8Array(await file.arrayBuffer()));
    const fname = rel.split(/[\\/]/).pop();
    totalEntries += parseModFileIntoDb(cat, text, fname, result.categories, result.countryNames, landShareSet);
    if (onProgress && (i % 10 === 0 || i === matching.length - 1)) {
      onProgress(`Scanning ${fname}...`, Math.round(((i + 1) / matching.length) * 100));
    }
  }

  result.landSharePrivileges = Array.from(landShareSet).sort();
  result.scannedFiles = matching.length;
  result.extractedEntries = totalEntries;
  for (const [k, obj] of Object.entries(result.categories)) {
    if (obj && typeof obj === 'object' && !Array.isArray(obj) && Object.keys(obj).length === 0) {
      delete result.categories[k];
    }
  }
  return result;
}

async function collectDirectoryFiles(dirHandle, prefix = '', out = []) {
  for await (const [name, handle] of dirHandle.entries()) {
    const rel = prefix ? `${prefix}/${name}` : name;
    if (handle.kind === 'directory') {
      const lower = name.toLowerCase();
      // Skip non-relevant folders like gfx, music, sound, map, interface for speed
      if (prefix === '' && !['common', 'descriptor.mod'].includes(lower) && !CATEGORY_FOLDERS.includes(lower)) {
        if (lower === 'gfx' || lower === 'music' || lower === 'sound' || lower === 'interface' || lower === 'localisation' || lower === 'history' || lower === 'map' || lower === 'events' || lower === 'missions' || lower === 'decisions') {
          continue;
        }
      }
      await collectDirectoryFiles(handle, rel, out);
    } else if (handle.kind === 'file') {
      const cat = detectModCategory(rel);
      if (cat) out.push({ handle, rel, cat });
    }
  }
  return out;
}

export async function scanDirectoryHandle(dirHandle, metaInfo = {}, onProgress = null) {
  const files = await collectDirectoryFiles(dirHandle);
  const result = createEmptyModDb(metaInfo);
  const landShareSet = new Set();
  let totalEntries = 0;

  for (let i = 0; i < files.length; i++) {
    const { handle, rel, cat } = files[i];
    const file = await handle.getFile();
    const text = decodeEu4Bytes(new Uint8Array(await file.arrayBuffer()));
    const fname = rel.split('/').pop();
    totalEntries += parseModFileIntoDb(cat, text, fname, result.categories, result.countryNames, landShareSet);
    if (onProgress && (i % 10 === 0 || i === files.length - 1)) {
      onProgress(`Scanning ${fname}...`, Math.round(((i + 1) / files.length) * 100));
    }
  }

  result.landSharePrivileges = Array.from(landShareSet).sort();
  result.scannedFiles = files.length;
  result.extractedEntries = totalEntries;
  for (const [k, obj] of Object.entries(result.categories)) {
    if (obj && typeof obj === 'object' && !Array.isArray(obj) && Object.keys(obj).length === 0) {
      delete result.categories[k];
    }
  }
  return result;
}

function extractHtmlHrefs(html) {
  const hrefs = [];
  const re = /href\s*=\s*"([^"]+)"/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const raw = m[1].split('?')[0].split('#')[0];
    if (!raw || raw.startsWith('..') || raw.startsWith('/')) continue;
    hrefs.push(decodeURIComponent(raw));
  }
  return hrefs;
}

export async function loadModFromHttpDirectory(baseUrl, metaInfo = {}, onProgress = null) {
  const cleanBase = String(baseUrl || '').replace(/\/+$/, '');
  const relFileSet = new Set();

  // 1. Load manifest.json if present
  try {
    const manRes = await fetch(`${cleanBase}/manifest.json`, { cache: 'no-store' });
    if (manRes.ok) {
      const list = await manRes.json();
      if (Array.isArray(list)) {
        for (const rel of list) {
          if (typeof rel === 'string' && detectModCategory(rel)) {
            relFileSet.add(rel.replace(/\\/g, '/').replace(/^\/+/, ''));
          }
        }
      }
    }
  } catch {
    // Fall back to optional HTML directory listing below
  }

  // 2. Optionally discover extra files if server exposes HTML directory listings
  try {
    const commonRes = await fetch(`${cleanBase}/common/`, { cache: 'no-store' });
    const ct = (commonRes.headers.get('content-type') || '').toLowerCase();
    if (commonRes.ok && ct.includes('text/html')) {
      const dirHrefs = extractHtmlHrefs(await commonRes.text());
      const subDirs = dirHrefs
        .map((h) => h.replace(/\/+$/, ''))
        .filter((h) => CATEGORY_FOLDERS.includes(h.toLowerCase()));
      await Promise.all(subDirs.map(async (catDir) => {
        try {
          const subRes = await fetch(`${cleanBase}/common/${catDir}/`, { cache: 'no-store' });
          const subCt = (subRes.headers.get('content-type') || '').toLowerCase();
          if (!subRes.ok || !subCt.includes('text/html')) return;
          for (const item of extractHtmlHrefs(await subRes.text())) {
            const rel = `common/${catDir}/${item.replace(/^\/+/, '')}`;
            if (detectModCategory(rel)) relFileSet.add(rel);
          }
        } catch {
          // Ignore unreadable category listing
        }
      }));
    }
  } catch {
    // Ignore servers without directory index support
  }

  const relFiles = Array.from(relFileSet).sort();
  if (relFiles.length === 0) {
    throw new Error(`No mod files discovered under ${cleanBase}`);
  }

  const result = createEmptyModDb(metaInfo);
  result.sourcePath = cleanBase;
  const landShareSet = new Set();
  let totalEntries = 0;
  let loadedCount = 0;
  const BATCH_SIZE = 12;

  for (let i = 0; i < relFiles.length; i += BATCH_SIZE) {
    const batch = relFiles.slice(i, i + BATCH_SIZE);
    const fetched = await Promise.all(batch.map(async (rel) => {
      const url = `${cleanBase}/${rel.split('/').map(encodeURIComponent).join('/')}`;
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(`Failed to fetch ${rel} (HTTP ${res.status})`);
      }
      const text = decodeEu4Bytes(new Uint8Array(await res.arrayBuffer()));
      return { rel, text };
    }));

    for (const { rel, text } of fetched) {
      const cat = detectModCategory(rel);
      if (!cat) continue;
      const fname = rel.split('/').pop();
      totalEntries += parseModFileIntoDb(cat, text, fname, result.categories, result.countryNames, landShareSet);
      loadedCount++;
    }

    if (onProgress) {
      onProgress(`Loading ${batch[batch.length - 1].split('/').pop()}...`, Math.round((loadedCount / relFiles.length) * 100));
    }
  }

  result.landSharePrivileges = Array.from(landShareSet).sort();
  result.scannedFiles = loadedCount;
  result.extractedEntries = totalEntries;
  for (const [k, obj] of Object.entries(result.categories)) {
    if (obj && typeof obj === 'object' && !Array.isArray(obj) && Object.keys(obj).length === 0) {
      delete result.categories[k];
    }
  }
  return result;
}

/* =========================================================================
   5. INDEXEDDB HANDLE PERSISTENCE (1-Click Workshop Re-Check)
   ========================================================================= */

const IDB_NAME = 'eu4_analyzer_handles';
const IDB_STORE = 'handles';

function openHandleDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      resolve(null);
      return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveDirectoryHandle(key, handle) {
  try {
    const db = await openHandleDb();
    if (!db) return;
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(handle, key);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

export async function loadDirectoryHandle(key) {
  try {
    const db = await openHandleDb();
    if (!db) return null;
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return null;
  }
}
