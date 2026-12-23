(() => {
  'use strict';

  const SAVE_KEY = 'guild_and_coin_save_v1';
  const RECORDS_KEY = 'guild_and_coin_records_v1';
  const RENT_AMOUNT = 100;
  const TAX_RATE = 0.15;
  const STARTING_GOLD = 150;
  const MINE_COST = 450;
  const MINE_UPKEEP_COST = 70;
  const FORGE_UPKEEP_COST = 50;
  const MINER_WAGE = 20;
  const MINER_IRON_OUTPUT = 3;
  const MAX_MINERS = 3;
  const FORGE_FEE = 5;
  const RENT_PER_SPECIALIST = 25;
  const RENT_PER_MINER = 20;
  const APPRENTICE_QUEUE_MAX = 5;
  const CHARTER_COST = 3000;
  const MAX_FOCUS = 300;
  const FOCUS_DAILY_REGEN = 100;
  const RRR_CAP = 0.50;
  const AH_LISTING_FEE = 0.03;
  const AH_ORDER_DAYS = 3;
  const AH_PERMIT_WEEKLY_COST = 80;
  const MASTERY_CATS = ['weapon', 'armor', 'clothes', 'boots'];
  const CAT_LABELS = { weapon: 'Weapons', armor: 'Armor', clothes: 'Clothes', boots: 'Leatherwork' };

  const SPECIALISTS = [
    { id: 'weaponSpec',  category: 'weapon',  name: 'Bren the Arms Apprentice', cost: 95,  skill: 'swift',   skillLabel: 'Swift (-1h craft time)',         desc: 'Can auto-craft Weapons (Standard).', quote: '"Hot steel, quick hands — let me at it!"' },
    { id: 'armorSpec',   category: 'armor',   name: 'Hilda Armor-Smith',        cost: 105, skill: 'thrifty', skillLabel: 'Thrifty (-1 primary material)',  desc: 'Can auto-craft Armor (Standard).',   quote: '"Not a scrap of iron wasted on my watch."' },
    { id: 'clothesSpec', category: 'clothes', name: 'Mina Master Seamstress',   cost: 95,  skill: 'swift',   skillLabel: 'Swift (-1h) & +8% Journal fill', desc: 'Can auto-craft Clothes (Standard).', quote: '"Every stitch neat, every ledger full."' },
    { id: 'bootsSpec',   category: 'boots',   name: 'Tomas the Cobbler',        cost: 90,  skill: 'thrifty', skillLabel: 'Thrifty (-1 primary material)',  desc: 'Can auto-craft Boots (Standard).',   quote: '"Good boots save a traveler a week."' }
  ];

  const PORTRAITS = {
    weaponSpec:  `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#d9e3ec"/><path d="M10 46c2-11 26-11 28 0z" fill="#5b6a75"/><circle cx="24" cy="21" r="9.5" fill="#f0c7a0"/><path d="M14 18c2-8 18-8 20 0-3-3-17-3-20 0z" fill="#6b4423"/><circle cx="20.5" cy="21" r="1.4" fill="#2e1d12"/><circle cx="27.5" cy="21" r="1.4" fill="#2e1d12"/><path d="M20 26q4 2.5 8 0" fill="none" stroke="#6e4226" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    armorSpec:   `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#ebd9cc"/><path d="M9 46c2-12 28-12 30 0z" fill="#824930"/><circle cx="24" cy="21" r="9.5" fill="#e6b891"/><path d="M14 17c1-7 19-7 20 0 1 6-3 8-3 8-2-6-12-6-14 0 0 0-4-2-3-8z" fill="#a84a28"/><circle cx="20.5" cy="21" r="1.4" fill="#2e1d12"/><circle cx="27.5" cy="21" r="1.4" fill="#2e1d12"/><path d="M21 26h6" stroke="#6e4226" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    clothesSpec: `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#ddeaf5"/><path d="M10 46c2-11 26-11 28 0z" fill="#4f7cac"/><circle cx="24" cy="21" r="9.5" fill="#f5d1b0"/><path d="M13 20c0-10 22-10 22 0 1 8-4 10-4 10-1-7-13-7-14 0 0 0-5-2-4-10z" fill="#3e2c22"/><circle cx="20.5" cy="21" r="1.4" fill="#2e1d12"/><circle cx="27.5" cy="21" r="1.4" fill="#2e1d12"/><path d="M20 26q4 3 8 0" fill="none" stroke="#a64b4b" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    bootsSpec:   `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#f0e3cf"/><path d="M10 46c2-11 26-11 28 0z" fill="#7d4f28"/><circle cx="24" cy="21" r="9.5" fill="#ecc098"/><path d="M13 17h22l-3-7H16z" fill="#54361d"/><circle cx="20.5" cy="21" r="1.4" fill="#2e1d12"/><circle cx="27.5" cy="21" r="1.4" fill="#2e1d12"/><path d="M18 25q6 5 12 0" fill="none" stroke="#6b4423" stroke-width="2" stroke-linecap="round"/></svg>`,
    recruit:     `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#e6ecf2"/><path d="M9 46c2-11 28-11 30 0z" fill="#5e6b78"/><circle cx="24" cy="21" r="9.5" fill="#f2cba5"/><path d="M13 20c0-11 22-11 22 0v-3H13z" fill="#82929e"/><circle cx="20.5" cy="22" r="1.4" fill="#2e1d12"/><circle cx="27.5" cy="22" r="1.4" fill="#2e1d12"/><path d="M21 27q3-1.5 6 0" fill="none" stroke="#6e4226" stroke-width="1.6"/></svg>`,
    peddler:     `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#e8dcf2"/><path d="M9 46c2-12 28-12 30 0z" fill="#4f3566"/><path d="M12 20L24 6l12 14z" fill="#3a234d"/><circle cx="24" cy="22" r="8.5" fill="#e3b68e"/><circle cx="21" cy="22" r="1.4" fill="#2e1d12"/><circle cx="27" cy="22" r="1.4" fill="#2e1d12"/><path d="M20 27q4 3 8-1" fill="none" stroke="#4a2e14" stroke-width="1.6"/></svg>`,
    herald:      `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#fff0c7"/><path d="M10 46c2-11 26-11 28 0z" fill="#9c2f2f"/><circle cx="24" cy="21" r="9.5" fill="#f5d1b0"/><polygon points="15,14 20,7 24,13 28,7 33,14" fill="#f5c34a" stroke="#9c6a12" stroke-width="1.2"/><circle cx="20.5" cy="21" r="1.4" fill="#2e1d12"/><circle cx="27.5" cy="21" r="1.4" fill="#2e1d12"/><path d="M20 26q4 2.5 8 0" fill="none" stroke="#6e4226" stroke-width="1.6"/></svg>`,
    bard:        `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#daf2e0"/><path d="M10 46c2-11 26-11 28 0z" fill="#2f7d4a"/><circle cx="24" cy="21" r="9.5" fill="#f0c7a0"/><path d="M13 17l22-3-2-5-18 3z" fill="#b84232"/><circle cx="20.5" cy="21" r="1.4" fill="#2e1d12"/><circle cx="27.5" cy="21" r="1.4" fill="#2e1d12"/><path d="M19 25q5 4.5 10 0" fill="none" stroke="#6e4226" stroke-width="1.7" stroke-linecap="round"/></svg>`,
    smith:       `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#f0dfd4"/><path d="M9 46c2-12 28-12 30 0z" fill="#4f4642"/><circle cx="24" cy="21" r="9.5" fill="#dfa980"/><path d="M15 24c1 8 17 8 18 0-3 3-15 3-18 0z" fill="#423127"/><circle cx="20.5" cy="20" r="1.4" fill="#2e1d12"/><circle cx="27.5" cy="20" r="1.4" fill="#2e1d12"/></svg>`,
    inspector:   `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#ebe3d5"/><path d="M10 46c2-11 26-11 28 0z" fill="#3a332e"/><circle cx="24" cy="21" r="9.5" fill="#ecc4a2"/><circle cx="20.5" cy="21" r="3" fill="none" stroke="#9c6a12" stroke-width="1.4"/><circle cx="27.5" cy="21" r="3" fill="none" stroke="#9c6a12" stroke-width="1.4"/><path d="M21 27h6" stroke="#5e3b24" stroke-width="1.6"/></svg>`
  };

  const TOOLS_DATA = [
    { id: 'hammer', style: 'metal',   name: 'Blacksmith Hammer', buyCost: 110, repairCost: 25, repairMat: 'ironIngot', maxDurability: 12, rrrBonus: 0.08, sweetBonus: 0.05 },
    { id: 'shears', style: 'cloth',   name: 'Tailor Shears',     buyCost: 95,  repairCost: 20, repairMat: 'cloth',     maxDurability: 12, rrrBonus: 0.08, sweetBonus: 0.05 },
    { id: 'awl',    style: 'leather', name: 'Leather Awl',       buyCost: 90,  repairCost: 20, repairMat: 'leather',   maxDurability: 12, rrrBonus: 0.08, sweetBonus: 0.05 }
  ];

  const TOOL_TIER_META = {
    1: { label: 'Iron',       upCost: 140, maxDur: 12, rrr: 0.08, sweet: 0.05 },
    2: { label: 'Steel',      upCost: 240, maxDur: 18, rrr: 0.12, sweet: 0.08 },
    3: { label: 'Masterwork', upCost: 0,   maxDur: 25, rrr: 0.16, sweet: 0.11 }
  };

  const REP_RANKS = [
    { min: 0,   label: 'Apprentice',  fee: 0.03,  permit: 80, contracts: 2 },
    { min: 80,  label: 'Merchant',    fee: 0.025, permit: 70, contracts: 2 },
    { min: 180, label: 'Baron',       fee: 0.02,  permit: 60, contracts: 3 },
    { min: 320, label: 'Grandmaster', fee: 0.015, permit: 50, contracts: 3 }
  ];

  const DIFFICULTY_MODES = {
    standard: { id: 'standard', label: 'Merchant (Standard)', startGold: 150, disasterChance: 0.16, desc: 'Balanced rent, taxes, and disasters.' },
    hard:     { id: 'hard',     label: 'Hard Times',          startGold: 120, disasterChance: 0.28, desc: 'Lower starting gold and more frequent disasters.' },
    selfMade: { id: 'selfMade', label: 'Self-Made (No Bank)', startGold: 150, disasterChance: 0.18, desc: 'The Bank is locked — pure cash-flow mastery!' }
  };

  const SEASONS = [
    { id: 'spring', name: 'Spring', icon: '🌸', desc: 'Cloth & Thread -10% to buy.' },
    { id: 'summer', name: 'Summer', icon: '☀',  desc: 'Weapons & Armor sell +15%.' },
    { id: 'autumn', name: 'Autumn', icon: '🍂', desc: 'All raw materials -10% to buy.' },
    { id: 'winter', name: 'Winter', icon: '❄',  desc: 'Clothes & Boots sell +25% • Wood +20% • Higher disaster risk.' }
  ];

  function getSeason(week = getWeek()) {
    return SEASONS[(Math.max(1, week) - 1) % 4];
  }

  const DISASTERS = [
    {
      id: 'storm', name: '⛈ Severe Storm', cssClass: 'storm', duration: 2, fixCost: 55,
      desc: 'Wood costs +30% • Crafting uses +1 extra Wood (or Thread) on matching recipes.',
      canFixLabel: 'Repair Roof (55g)'
    },
    {
      id: 'flood', name: '🌊 Mine Flood', cssClass: 'flood', duration: 3, fixCost: 65,
      desc: 'Mine output paused • Iron/Steel +35% price • Raw Iron sells +40% • Metal gear uses +1 extra Iron Ingot.',
      canFixLabel: 'Pump Out Mine (65g)'
    },
    {
      id: 'blight', name: '🦠 Silk & Crop Blight', cssClass: 'blight', duration: 2, fixCost: 50,
      desc: 'Cloth & Silk stock halved, prices +35% • Clothes use +1 extra Cloth.',
      canFixLabel: 'Import Relief (50g)'
    },
    {
      id: 'freeze', name: '❄ Sudden Freeze', cssClass: 'freeze', duration: 2, fixCost: 45,
      desc: 'Clothes & Boots sell +45% • Wood +35% • Manual crafting takes +1h longer.',
      canFixLabel: 'Buy Coal (45g)'
    }
  ];

  const QUALITY_META = {
    poor:       { label: 'Poor',       mult: 0.80, tagClass: 'tag-poor' },
    standard:   { label: 'Standard',   mult: 1.0,  tagClass: '' },
    fine:       { label: 'Fine',       mult: 1.2,  tagClass: 'tag-fine' },
    masterwork: { label: 'Masterwork', mult: 1.45, tagClass: 'tag-masterwork' }
  };

  const ENCHANT_META = {
    0: { label: '',   mult: 1.0,  tagClass: '' },
    1: { label: '.1', mult: 1.35, tagClass: 'tag-e1' },
    2: { label: '.2', mult: 1.75, tagClass: 'tag-e2' },
    3: { label: '.3', mult: 2.25, tagClass: 'tag-e3' }
  };

  // =========================================================================
  // SOUND EFFECTS (Procedural Web Audio API — no external files needed!)
  // =========================================================================
  let audioCtx = null;
  let sellStreak = 0;
  let lastSellTime = 0;

  function getCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.12, type = 'triangle', gainVal = 0.12, slideTo = null, delay = 0) {
    if (!state || state.muted) return;
    const ctx = getCtx();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + duration);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(gainVal, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  const SFX = {
    click() { playTone(320, 0.055, 'triangle', 0.08, 220); },
    open() { playTone(260, 0.09, 'sine', 0.07, 420); },
    buy() { playTone(520, 0.09, 'triangle', 0.1, 400); playTone(740, 0.12, 'sine', 0.07, 680, 0.05); },
    sell() {
      const now = performance.now();
      if (now - lastSellTime < 1400) sellStreak = Math.min(8, sellStreak + 1);
      else sellStreak = 0;
      lastSellTime = now;
      const boost = Math.pow(1.06, sellStreak);
      playTone(880 * boost, 0.1, 'sine', 0.1, 1180 * boost);
      playTone(1320 * boost, 0.18, 'triangle', 0.09, 1520 * boost, 0.06);
    },
    error() { playTone(180, 0.14, 'sawtooth', 0.06, 130); },
    craftTap(step, total, style = 'metal', rating = 'ok') {
      const ratio = step / Math.max(1, total);
      const base = style === 'cloth' ? 520 : style === 'leather' ? 300 : 420;
      const bonus = rating === 'perfect' ? 120 : rating === 'good' ? 55 : 0;
      const freq = base + ratio * 340 + bonus;
      if (style === 'metal') {
        playTone(freq, 0.14, 'square', 0.055, freq * 0.85);
        playTone(freq * 2.1, 0.11, 'sine', rating === 'perfect' ? 0.08 : 0.05, freq * 1.9);
      } else {
        playTone(freq, 0.09, 'triangle', 0.09, freq * 1.2);
      }
      if (rating === 'perfect') playTone(1046, 0.12, 'sine', 0.06, 1318, 0.04);
    },
    craftDone(quality = 'standard') {
      const notes = quality === 'masterwork'
        ? [523, 659, 784, 1046, 1318]
        : quality === 'fine'
          ? [523, 659, 784, 988]
          : [523, 659, 784];
      notes.forEach((f, i) => playTone(f, 0.24, 'triangle', 0.09, null, i * 0.07));
    },
    newDay() {
      playTone(440, 0.28, 'sine', 0.09);
      playTone(660, 0.42, 'sine', 0.08, null, 0.14);
    },
    unlock() {
      [392, 523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.32, 'triangle', 0.1, null, i * 0.08));
    },
    payBill() {
      playTone(392, 0.15, 'triangle', 0.09);
      playTone(587, 0.22, 'sine', 0.08, null, 0.09);
    },
    gameOver() {
      [294, 262, 220, 175].forEach((f, i) => playTone(f, 0.35, 'sawtooth', 0.06, f * 0.92, i * 0.16));
    }
  };

  // =========================================================================
  // SVG ICONS
  // =========================================================================
  const ICONS = {
    // Raw Materials
    thread: `<svg viewBox="0 0 48 48"><rect x="13" y="8" width="22" height="5" rx="2" fill="#8b5a2b"/><rect x="13" y="35" width="22" height="5" rx="2" fill="#8b5a2b"/><rect x="16" y="13" width="16" height="22" rx="2" fill="#c95b48"/><path d="M16 18h16M16 24h16M16 30h16" stroke="#f09a89" stroke-width="2"/><path d="M32 28c6 0 9 7 4 12" fill="none" stroke="#c95b48" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    wood: `<svg viewBox="0 0 48 48"><path d="M8 29l24-15c3-2 7 1 8 5 1 3 0 7-3 8L13 41z" fill="#9c6633" stroke="#5b3819" stroke-width="2"/><ellipse cx="11" cy="35" rx="5.5" ry="7.5" fill="#d9ad7c" stroke="#5b3819" stroke-width="2"/><circle cx="11" cy="35" r="2" fill="#9c6633"/><path d="M22 18l4 4" stroke="#6b431f" stroke-width="2.5" stroke-linecap="round"/></svg>`,
    cloth: `<svg viewBox="0 0 48 48"><path d="M10 17l14-8 14 8v15l-14 8-14-8z" fill="#4f7cac" stroke="#2c4a6b" stroke-width="2"/><path d="M10 17l14 8 14-8" fill="none" stroke="#85b0de" stroke-width="2.5"/><path d="M24 25v15" stroke="#2c4a6b" stroke-width="2"/><path d="M14 27l6 3.5" stroke="#a6cae8" stroke-width="2" stroke-linecap="round"/></svg>`,
    leather: `<svg viewBox="0 0 48 48"><path d="M11 12c6 3 20 3 26 0 2 8-2 16 1 24-7-2-21-2-28 0 3-8-1-16 1-24z" fill="#a86432" stroke="#5e3416" stroke-width="2"/><path d="M17 19c4 3 10 3 14 0M16 29c5-2 11-2 16 0" fill="none" stroke="#d48c52" stroke-width="2" stroke-linecap="round"/></svg>`,
    ironIngot: `<svg viewBox="0 0 48 48"><polygon points="8,31 15,17 33,17 40,31" fill="#8b969e" stroke="#454d54" stroke-width="2"/><polygon points="15,17 20,25 38,25 33,17" fill="#b9c4cc" opacity="0.7"/><polygon points="8,31 20,25 20,33 10,33" fill="#5e6870"/><line x1="16" y1="21" x2="29" y2="21" stroke="#eef4f8" stroke-width="2" stroke-linecap="round"/></svg>`,
    steelIngot: `<svg viewBox="0 0 48 48"><polygon points="7,32 15,15 33,15 41,32" fill="#7089a6" stroke="#2e4057" stroke-width="2"/><polygon points="15,15 21,24 39,24 33,15" fill="#bfd6f0" opacity="0.85"/><path d="M13 28l9-7" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/><circle cx="33" cy="19" r="2.2" fill="#fff"/></svg>`,
    goldThread: `<svg viewBox="0 0 48 48"><rect x="13" y="8" width="22" height="5" rx="2" fill="#6b4b12"/><rect x="13" y="35" width="22" height="5" rx="2" fill="#6b4b12"/><rect x="16" y="13" width="16" height="22" rx="2" fill="#e5ab27"/><path d="M16 18h16M16 24h16M16 30h16" stroke="#ffeb99" stroke-width="2"/><path d="M32 27c7 0 9 7 4 12" fill="none" stroke="#f5c34a" stroke-width="2.5" stroke-linecap="round"/><circle cx="20" cy="20" r="2" fill="#fff"/></svg>`,
    silk: `<svg viewBox="0 0 48 48"><path d="M9 32c5-12 10-20 18-20 6 0 11 5 12 13-6 2-12 8-19 11-5 2-9 0-11-4z" fill="#9c4f9b" stroke="#572456" stroke-width="2"/><path d="M15 28c5-7 9-11 16-10" fill="none" stroke="#e3a6e2" stroke-width="2.5" stroke-linecap="round"/><circle cx="31" cy="21" r="2" fill="#fff" opacity="0.8"/></svg>`,
    rawIron: `<svg viewBox="0 0 48 48"><polygon points="9,33 14,17 26,11 38,19 39,34 25,39" fill="#69625d" stroke="#3b3632" stroke-width="2"/><polygon points="18,22 25,15 31,21 24,28" fill="#a2a9b0"/><polygon points="14,29 20,25 22,33" fill="#c78a65" opacity="0.8"/></svg>`,
    arcaneEssence: `<svg viewBox="0 0 48 48"><polygon points="24,4 39,19 32,44 16,44 9,19" fill="#6f3cc2" stroke="#321463" stroke-width="2"/><polygon points="24,9 33,20 28,39 20,39 15,20" fill="#b485ff"/><polygon points="24,9 24,39 15,20" fill="#d9c2ff" opacity="0.72"/><polygon points="24,4 28,15 20,15" fill="#fff" opacity="0.7"/><circle cx="20" cy="17" r="2.6" fill="#fff"/></svg>`,

    // Crafted Items
    clothes: `<svg viewBox="0 0 48 48"><path d="M16 9l8 5 8-5 9 7-5 8-4-2v18H16V22l-4 2-5-8z" fill="#3f7cb0" stroke="#234866" stroke-width="2"/><path d="M24 14v26" stroke="#85bce8" stroke-width="2"/><rect x="16" y="29" width="16" height="4" fill="#8b5a2b"/></svg>`,
    boots: `<svg viewBox="0 0 48 48"><path d="M14 10h12v18l11 4c3 1 4 4 3 8H12V28z" fill="#8f5327" stroke="#4d2b12" stroke-width="2"/><rect x="12" y="10" width="14" height="5" fill="#c48a54"/><path d="M14 34h24" stroke="#4d2b12" stroke-width="2"/></svg>`,
    shield: `<svg viewBox="0 0 48 48"><path d="M24 5l17 7v14c0 10-7 16-17 19-10-3-17-9-17-19V12z" fill="#3e5c7a" stroke="#1e2e3d" stroke-width="2.5"/><path d="M24 9l13 5v11c0 8-5 13-13 15V9z" fill="#5e87ad"/><path d="M24 9L11 14v11c0 8 5 13 13 15V9z" fill="#7aa6cf" opacity="0.6"/><path d="M24 9v31M11 22h26" stroke="#f0be4a" stroke-width="3.2"/><circle cx="24" cy="22" r="4.5" fill="#ffe285" stroke="#9c6a12" stroke-width="1.5"/></svg>`,
    sword: `<svg viewBox="0 0 48 48"><polygon points="39,5 43,9 21,31 17,27" fill="#d8e3eb" stroke="#45525c" stroke-width="2"/><polygon points="39,5 41,7 19,29 17,27" fill="#ffffff" opacity="0.85"/><line x1="20" y1="28" x2="36" y2="12" stroke="#9eb1bf" stroke-width="1.6"/><path d="M10 22l16 16" stroke="#e5a928" stroke-width="4.5" stroke-linecap="round"/><path d="M10 22l16 16" stroke="#ffe285" stroke-width="1.5" stroke-linecap="round"/><line x1="15" y1="33" x2="9" y2="39" stroke="#6e421d" stroke-width="4.5" stroke-linecap="round"/><circle cx="8" cy="40" r="3.2" fill="#e5a928" stroke="#7c520d" stroke-width="1.2"/></svg>`,
    helmet: `<svg viewBox="0 0 48 48"><path d="M10 27c0-10 6-17 14-17s14 7 14 17v8H10z" fill="#929fa8" stroke="#444e57" stroke-width="2"/><path d="M10 26h28v4H26v6h-4v-6H10z" fill="#5e6973"/><path d="M24 6c4 0 7 3 8 7-3-2-6-2-8-2z" fill="#c94b3b"/></svg>`,
    armor: `<svg viewBox="0 0 48 48"><path d="M16 9l8 4 8-4 8 6-4 8-4-2v18l-8 3-8-3V21l-4 2-4-8z" fill="#8998a3" stroke="#3f4a52" stroke-width="2"/><path d="M24 13v29" stroke="#596670" stroke-width="2"/><path d="M16 20h16M16 27h16" stroke="#c8d4de" stroke-width="2"/><circle cx="24" cy="19" r="3" fill="#e5b84b"/></svg>`,
    warMace: `<svg viewBox="0 0 48 48"><line x1="12" y1="37" x2="30" y2="19" stroke="#6e421d" stroke-width="5" stroke-linecap="round"/><circle cx="33" cy="15" r="8" fill="#6f87a3" stroke="#2c3e52" stroke-width="2"/><polygon points="33,3 35,8 31,8" fill="#cbd9e8"/><polygon points="45,15 40,17 40,13" fill="#cbd9e8"/><polygon points="33,27 31,22 35,22" fill="#cbd9e8"/><polygon points="21,15 26,13 26,17" fill="#cbd9e8"/></svg>`,
    greatSword: `<svg viewBox="0 0 48 48"><polygon points="41,4 45,8 20,33 15,28" fill="#c5daf0" stroke="#243a52" stroke-width="2"/><polygon points="41,4 43,6 17,31 15,28" fill="#fff" opacity="0.85"/><line x1="19" y1="29" x2="40" y2="8" stroke="#6f94ba" stroke-width="1.8"/><path d="M9 21l18 18" stroke="#f0be4a" stroke-width="5" stroke-linecap="round"/><path d="M9 21l18 18" stroke="#fff0a6" stroke-width="1.6" stroke-linecap="round"/><line x1="15" y1="33" x2="7" y2="41" stroke="#4f2d12" stroke-width="4.5" stroke-linecap="round"/><circle cx="6" cy="42" r="3.5" fill="#f0be4a" stroke="#7c520d" stroke-width="1.2"/></svg>`,
    plateArmor: `<svg viewBox="0 0 48 48"><path d="M14 7l10 5 10-5 10 7-5 10-5-2v18l-10 4-10-4V22l-5 2-5-10z" fill="#6d89a6" stroke="#22354a" stroke-width="2"/><path d="M14 7l10 5v32l-10-4V22l-5 2-5-10z" fill="#8aa7c4" opacity="0.45"/><path d="M15 18l9 6 9-6" fill="none" stroke="#f2c44e" stroke-width="2.8"/><path d="M24 12v31" stroke="#d8e8f7" stroke-width="2"/><circle cx="24" cy="24" r="4" fill="#ffe285" stroke="#9c6a12" stroke-width="1.4"/><circle cx="14" cy="12" r="2.2" fill="#f2c44e"/><circle cx="34" cy="12" r="2.2" fill="#f2c44e"/></svg>`,
    silkCloak: `<svg viewBox="0 0 48 48"><path d="M18 9h12l9 29H9z" fill="#9c3f98" stroke="#4f1c4d" stroke-width="2"/><path d="M18 9c2 6 10 6 12 0" fill="#e5b84b"/><path d="M24 14l-5 24M24 14l5 24" stroke="#e3a6e2" stroke-width="1.8" opacity="0.75"/></svg>`,
    royalBoots: `<svg viewBox="0 0 48 48"><path d="M14 9h12v19l11 4c3 1 4 4 3 8H12V28z" fill="#7d3b79" stroke="#3f1a3d" stroke-width="2"/><rect x="12" y="9" width="14" height="6" fill="#f0be4a"/><path d="M14 34h24" stroke="#f0be4a" stroke-width="2.5"/></svg>`,
    nobleAttire: `<svg viewBox="0 0 48 48"><path d="M16 8l8 6 8-6 8 7-4 8-4-2v19H16V21l-4 2-4-8z" fill="#8e3568" stroke="#471632" stroke-width="2"/><path d="M20 12l4 10 4-10" fill="#fdf2d0"/><path d="M16 28h16" stroke="#f5c34a" stroke-width="3"/><circle cx="24" cy="18" r="2.2" fill="#f5c34a"/></svg>`,

    // Buildings
    workshop: `<svg viewBox="0 0 56 56"><rect x="37" y="7" width="8" height="16" fill="#75685f" stroke="#3b332e" stroke-width="2"/><polygon points="4,27 28,7 52,27" fill="#b85630" stroke="#522312" stroke-width="2.5"/><polygon points="10,27 28,12 46,27" fill="#d46b42" opacity="0.5"/><rect x="10" y="26" width="36" height="23" fill="#ebd3a7" stroke="#5b3b1e" stroke-width="2.5"/><line x1="10" y1="38" x2="46" y2="38" stroke="#8b5a2b" stroke-width="1.6" opacity="0.45"/><rect x="22" y="34" width="12" height="15" rx="2" fill="#6b4423" stroke="#3d2410" stroke-width="1.8"/><circle cx="31" cy="42" r="1.4" fill="#f5c34a"/><rect x="14" y="31" width="6" height="7" rx="1" fill="#ffe07d" stroke="#5b3b1e" stroke-width="1.5"/><rect x="36" y="31" width="6" height="7" rx="1" fill="#ffe07d" stroke="#5b3b1e" stroke-width="1.5"/><circle cx="28" cy="20" r="4.5" fill="#f5c34a" stroke="#7c520d" stroke-width="1.5"/></svg>`,
    blacksmith: `<svg viewBox="0 0 56 56"><rect x="6" y="42" width="44" height="7" rx="2" fill="#3a424a" stroke="#1f2529" stroke-width="2"/><path d="M9 30h30l10-7H29l-6-6H9z" fill="#5d6973" stroke="#262c30" stroke-width="2.5"/><polygon points="12,30 37,30 43,25 27,25" fill="#82929e" opacity="0.55"/><rect x="16" y="30" width="17" height="12" fill="#464f57" stroke="#262c30" stroke-width="2"/><path d="M22 14l14-7" stroke="#8b5a2b" stroke-width="4" stroke-linecap="round"/><rect x="31" y="4" width="8" height="10" rx="2" transform="rotate(-24 35 9)" fill="#6e7c87" stroke="#262c30" stroke-width="1.8"/><circle cx="44" cy="14" r="2.2" fill="#ffae34"/></svg>`,
    tannery: `<svg viewBox="0 0 56 56"><polygon points="8,26 28,11 48,26" fill="#9c6131" stroke="#4d2c12" stroke-width="2.5"/><rect x="12" y="26" width="32" height="22" fill="#d9b282" stroke="#4d2c12" stroke-width="2.5"/><path d="M20 31c4 2 12 2 16 0v12c-4-2-12-2-16 0z" fill="#8f5327"/></svg>`,
    tailor: `<svg viewBox="0 0 56 56"><polygon points="8,26 28,10 48,26" fill="#4f7cac" stroke="#233b54" stroke-width="2.5"/><rect x="12" y="26" width="32" height="22" fill="#f2e4cc" stroke="#4f3722" stroke-width="2.5"/><circle cx="28" cy="36" r="6" fill="#c95b48"/><path d="M22 36l12-6" stroke="#f5c34a" stroke-width="2.5"/></svg>`,
    market: `<svg viewBox="0 0 56 56"><rect x="10" y="24" width="36" height="24" fill="#eed7ad" stroke="#5e3b1e" stroke-width="2.5"/><rect x="16" y="33" width="24" height="8" rx="1" fill="#8b5a2b" stroke="#4d2e12" stroke-width="1.6"/><circle cx="21" cy="32" r="2.8" fill="#d94f3d"/><circle cx="28" cy="32" r="2.8" fill="#f5c34a"/><circle cx="35" cy="32" r="2.8" fill="#4ca66b"/><path d="M6 25l5-13h34l5 13z" fill="#d45842" stroke="#5e241b" stroke-width="2.5"/><path d="M17 12l-2 13M28 12v13M39 12l2 13" stroke="#fff4d9" stroke-width="4.5"/><path d="M6 25q5.5 5 11 0t11 0t11 0t11 0" fill="#d45842" stroke="#5e241b" stroke-width="1.8"/></svg>`,
    bank: `<svg viewBox="0 0 56 56"><polygon points="4,23 28,6 52,23" fill="#ebdcb9" stroke="#594522" stroke-width="2.5"/><polygon points="10,22 28,10 46,22" fill="#f7eed9" opacity="0.7"/><rect x="10" y="23" width="7" height="19" fill="#faf0dc" stroke="#594522" stroke-width="2"/><rect x="24.5" y="23" width="7" height="19" fill="#faf0dc" stroke="#594522" stroke-width="2"/><rect x="39" y="23" width="7" height="19" fill="#faf0dc" stroke="#594522" stroke-width="2"/><rect x="6" y="42" width="44" height="6" rx="1.5" fill="#cbb384" stroke="#594522" stroke-width="2"/><circle cx="28" cy="17" r="4.5" fill="#f0be4a" stroke="#7c520d" stroke-width="1.5"/><circle cx="28" cy="17" r="1.8" fill="#fff"/></svg>`,
    barracks: `<svg viewBox="0 0 56 56"><rect x="10" y="16" width="36" height="32" fill="#9ea8b0" stroke="#3c444a" stroke-width="2.5"/><rect x="8" y="10" width="9" height="8" fill="#838e96" stroke="#3c444a" stroke-width="2"/><rect x="23" y="10" width="10" height="8" fill="#838e96" stroke="#3c444a" stroke-width="2"/><rect x="39" y="10" width="9" height="8" fill="#838e96" stroke="#3c444a" stroke-width="2"/><path d="M28 24l9 4v7c0 5-4 8-9 10-5-2-9-5-9-10v-7z" fill="#b84232" stroke="#f5c34a" stroke-width="1.5"/></svg>`,
    castle: `<svg viewBox="0 0 56 56"><rect x="13" y="22" width="30" height="27" fill="#f0e8da" stroke="#544434" stroke-width="2.5"/><rect x="7" y="23" width="10" height="26" fill="#e6dccb" stroke="#544434" stroke-width="2"/><rect x="39" y="23" width="10" height="26" fill="#e6dccb" stroke="#544434" stroke-width="2"/><polygon points="5,24 12,8 19,24" fill="#6d3a87" stroke="#341842" stroke-width="2"/><polygon points="37,24 44,8 51,24" fill="#6d3a87" stroke="#341842" stroke-width="2"/><polygon points="19,20 28,4 37,20" fill="#9244b0" stroke="#341842" stroke-width="2"/><line x1="28" y1="4" x2="28" y2="1" stroke="#f5c34a" stroke-width="2"/><polygon points="28,1 35,3 28,6" fill="#f5c34a"/><path d="M23 49V37a5 5 0 0 1 10 0v12z" fill="#4f3320" stroke="#2d1a0d" stroke-width="1.8"/><circle cx="28" cy="26" r="3.2" fill="#f5c34a" stroke="#7c520d" stroke-width="1.2"/></svg>`,
    mine: `<svg viewBox="0 0 56 56"><path d="M4 47L17 15 31 21 44 12 53 47z" fill="#7d7267" stroke="#3a332d" stroke-width="2.5"/><path d="M17 15L26 30 31 21z" fill="#9c9184" opacity="0.65"/><path d="M19 47V32c0-6 18-6 18 0v15z" fill="#241d18"/><path d="M17 47V31h22v16" fill="none" stroke="#a66830" stroke-width="3.2"/><line x1="15" y1="31" x2="41" y2="31" stroke="#854f20" stroke-width="3"/><circle cx="13" cy="36" r="3.5" fill="#f5c34a" stroke="#7c520d" stroke-width="1.2"/><circle cx="43" cy="36" r="3.5" fill="#f5c34a" stroke="#7c520d" stroke-width="1.2"/></svg>`,
    forge: `<svg viewBox="0 0 56 56"><rect x="21" y="6" width="14" height="17" fill="#544842" stroke="#2e2723" stroke-width="2.2"/><rect x="9" y="21" width="38" height="28" rx="5" fill="#6b5e56" stroke="#2e2723" stroke-width="2.5"/><path d="M19 49V34c0-6 18-6 18 0v15z" fill="#26160f"/><path d="M28 28c5 6 6 9 6 13 0 3.5-2.5 7-6 7s-6-3.5-6-7c0-4 1-7 6-13z" fill="#ff9421"/><path d="M28 34c2.5 3.5 3 5.5 3 8 0 1.8-1.2 3.5-3 3.5s-3-1.7-3-3.5c0-2.5 .5-4.5 3-8z" fill="#fff2a6"/><circle cx="15" cy="28" r="1.5" fill="#d9c6b4" opacity="0.5"/><circle cx="41" cy="28" r="1.5" fill="#d9c6b4" opacity="0.5"/></svg>`
  };

  // =========================================================================
  // GAME DATA & BALANCE
  // =========================================================================
  const ITEMS = {
    // Raw Materials
    thread:      { id: 'thread',      name: 'Thread',      kind: 'raw', base: 6,  unlockWeek: 1 },
    wood:        { id: 'wood',        name: 'Wood',        kind: 'raw', base: 8,  unlockWeek: 1 },
    cloth:       { id: 'cloth',       name: 'Cloth',       kind: 'raw', base: 10, unlockWeek: 1 },
    leather:     { id: 'leather',     name: 'Leather',     kind: 'raw', base: 14, unlockWeek: 1 },
    ironIngot:   { id: 'ironIngot',   name: 'Iron Ingot',  kind: 'raw', base: 20, unlockWeek: 1 },
    steelIngot:  { id: 'steelIngot',  name: 'Steel Ingot', kind: 'raw', base: 32, unlockWeek: 3 },
    goldThread:  { id: 'goldThread',  name: 'Gold Thread', kind: 'raw', base: 24, unlockWeek: 4 },
    silk:        { id: 'silk',        name: 'Silk',        kind: 'raw', base: 28, unlockWeek: 4 },
    rawIron:       { id: 'rawIron',       name: 'Raw Iron',       kind: 'raw', base: 10, unlockWeek: 5 },
    arcaneEssence: { id: 'arcaneEssence', name: 'Arcane Essence', kind: 'raw', base: 55, unlockWeek: 1, noRRR: true },

    // Starter Crafted Items (Week 1)
    clothes:     { id: 'clothes',     name: 'Clothes',     kind: 'crafted', tier: 1, category: 'clothes', base: 46,  clicks: 3, style: 'cloth',   unlockWeek: 1, recipe: { cloth: 2, thread: 1 } },
    boots:       { id: 'boots',       name: 'Boots',       kind: 'crafted', tier: 1, category: 'boots',   base: 62,  clicks: 4, style: 'leather', unlockWeek: 1, recipe: { leather: 2, thread: 1 } },
    shield:      { id: 'shield',      name: 'Shield',      kind: 'crafted', tier: 1, category: 'weapon',  base: 66,  clicks: 4, style: 'metal',   unlockWeek: 1, recipe: { wood: 2, ironIngot: 1 } },
    sword:       { id: 'sword',       name: 'Sword',       kind: 'crafted', tier: 1, category: 'weapon',  base: 88,  clicks: 5, style: 'metal',   unlockWeek: 1, recipe: { ironIngot: 2, wood: 1 } },
    helmet:      { id: 'helmet',      name: 'Helmet',      kind: 'crafted', tier: 1, category: 'armor',   base: 98,  clicks: 5, style: 'metal',   unlockWeek: 1, recipe: { ironIngot: 2, leather: 1 } },
    armor:       { id: 'armor',       name: 'Armor',       kind: 'crafted', tier: 1, category: 'armor',   base: 168, clicks: 7, style: 'metal',   unlockWeek: 1, recipe: { ironIngot: 3, leather: 2, cloth: 1 } },

    // Barracks Recipes (Week 3)
    warMace:     { id: 'warMace',     name: 'War Mace',    kind: 'crafted', tier: 2, category: 'weapon',  base: 116, clicks: 5, style: 'metal',   unlockWeek: 3, recipe: { steelIngot: 1, ironIngot: 1, wood: 1 } },
    greatSword:  { id: 'greatSword',  name: 'Great Sword', kind: 'crafted', tier: 2, category: 'weapon',  base: 164, clicks: 6, style: 'metal',   unlockWeek: 3, recipe: { steelIngot: 2, leather: 1, wood: 1 } },
    plateArmor:  { id: 'plateArmor',  name: 'Plate Armor', kind: 'crafted', tier: 2, category: 'armor',   base: 260, clicks: 7, style: 'metal',   unlockWeek: 3, recipe: { steelIngot: 3, ironIngot: 1, leather: 2 } },

    // Castle Recipes (Week 4)
    silkCloak:   { id: 'silkCloak',   name: 'Silk Cloak',  kind: 'crafted', tier: 3, category: 'clothes', base: 155, clicks: 5, style: 'cloth',   unlockWeek: 4, recipe: { silk: 2, goldThread: 1 } },
    royalBoots:  { id: 'royalBoots',  name: 'Royal Boots', kind: 'crafted', tier: 3, category: 'clothes', base: 165, clicks: 6, style: 'leather', unlockWeek: 4, recipe: { leather: 2, silk: 1, goldThread: 1 } },
    nobleAttire: { id: 'nobleAttire', name: 'Noble Attire',kind: 'crafted', tier: 3, category: 'clothes', base: 278, clicks: 7, style: 'cloth',   unlockWeek: 4, recipe: { silk: 3, goldThread: 2, cloth: 1 } }
  };

  const CRAFTED_IDS = Object.keys(ITEMS).filter(id => ITEMS[id].kind === 'crafted');

  const TOWN_EVENTS = [
    { id: 'normal',     title: 'Normal Market Day',  desc: 'Steady prices across town.',                            tone: 'neutral' },
    { id: 'tournament', title: '⚔ Town Tournament',  desc: 'Weapons & Armor sell for +35% today!',                  tone: 'good' },
    { id: 'royalBall',  title: '👑 Royal Ball',      desc: 'Clothes & Royal Boots sell for +35% today!',            tone: 'good' },
    { id: 'caravan',    title: '🐫 Merchant Caravan', desc: 'All raw materials are 20% cheaper to buy today!',       tone: 'good' },
    { id: 'shortage',   title: '⛏ Iron Shortage',    desc: 'Iron & Steel Ingots cost +25%; Raw Iron sells +35%!',   tone: 'bad' },
    { id: 'festival',   title: '🎉 Harvest Festival', desc: 'All crafted items sell for +15% today!',                tone: 'good' }
  ];

  const BUILDINGS = [
    {
      id: 'workshop', name: 'Your Workshop', sub: 'Craft, Staff & Contracts', type: 'workshop',
      x: 50, y: 74, unlockWeek: 1
    },
    {
      id: 'blacksmith', name: 'Blacksmith', sub: 'Metals & Gear', type: 'shop',
      x: 24, y: 36, unlockWeek: 1,
      sells: [
        { id: 'ironIngot', min: 6, max: 10 },
        { id: 'wood', min: 4, max: 7 },
        { id: 'steelIngot', min: 4, max: 7, unlockWeek: 3 }
      ],
      buysFilter: (item) => item.kind === 'crafted' || item.id === 'rawIron' || item.id === 'ironIngot' || item.id === 'wood' || item.id === 'steelIngot',
      buyQuota: 6,
      rawIronBonusLimit: 15,
      preferred: ['sword', 'shield', 'helmet', 'armor', 'warMace', 'greatSword', 'plateArmor'],
      baseSellBonus: 1.0
    },
    {
      id: 'tannery', name: 'Tannery', sub: 'Leather & Boots', type: 'shop',
      x: 24, y: 68, unlockWeek: 1,
      sells: [
        { id: 'leather', min: 6, max: 10 },
        { id: 'thread', min: 5, max: 8 }
      ],
      buysFilter: (item) => item.kind === 'crafted' || item.id === 'leather' || item.id === 'thread' || item.id === 'cloth',
      buyQuota: 5,
      preferred: ['boots', 'armor', 'helmet', 'royalBoots'],
      baseSellBonus: 1.0
    },
    {
      id: 'tailor', name: 'Tailor', sub: 'Cloth & Silk', type: 'shop',
      x: 74, y: 36, unlockWeek: 1,
      sells: [
        { id: 'cloth', min: 6, max: 10 },
        { id: 'thread', min: 6, max: 10 },
        { id: 'silk', min: 4, max: 7, unlockWeek: 4 },
        { id: 'goldThread', min: 4, max: 7, unlockWeek: 4 },
        { id: 'arcaneEssence', min: 1, max: 2 }
      ],
      buysFilter: (item) => item.kind === 'crafted' || item.id === 'cloth' || item.id === 'thread' || item.id === 'silk' || item.id === 'goldThread',
      buyQuota: 5,
      preferred: ['clothes', 'boots', 'silkCloak', 'royalBoots', 'nobleAttire'],
      baseSellBonus: 1.0
    },
    {
      id: 'market', name: 'General Market', sub: 'Trades Anything', type: 'shop',
      x: 74, y: 68, unlockWeek: 1,
      sells: [
        { id: 'wood', min: 3, max: 5 },
        { id: 'thread', min: 3, max: 5 },
        { id: 'cloth', min: 3, max: 5 },
        { id: 'leather', min: 3, max: 5 },
        { id: 'ironIngot', min: 3, max: 5 },
        { id: 'steelIngot', min: 2, max: 3, unlockWeek: 3 },
        { id: 'silk', min: 2, max: 3, unlockWeek: 4 },
        { id: 'goldThread', min: 2, max: 3, unlockWeek: 4 },
        { id: 'arcaneEssence', min: 1, max: 2 }
      ],
      buysFilter: () => true,
      buyQuota: 8,
      preferred: ['clothes', 'boots', 'shield', 'sword', 'helmet', 'armor'],
      baseSellBonus: 1.0
    },
    {
      id: 'bank', name: 'The Bank', sub: 'Loans & Credit', type: 'bank',
      x: 50, y: 19, unlockWeek: 2
    },
    {
      id: 'barracks', name: 'The Barracks', sub: 'Sell Weapons (+10%)', type: 'shop', sellOnly: true,
      x: 12, y: 19, unlockWeek: 3,
      sells: [],
      buysFilter: (item) => item.kind === 'crafted' && (item.category === 'weapon' || item.category === 'armor'),
      buyQuota: 10,
      preferred: ['sword', 'shield', 'helmet', 'armor', 'warMace', 'greatSword', 'plateArmor'],
      baseSellBonus: 1.10
    },
    {
      id: 'castle', name: 'The Castle', sub: 'Fancy Clothes (+12%)', type: 'shop', sellOnly: true,
      x: 88, y: 19, unlockWeek: 4,
      sells: [],
      buysFilter: (item) => item.kind === 'crafted' && (item.category === 'clothes' || item.id === 'royalBoots'),
      buyQuota: 8,
      preferred: ['clothes', 'silkCloak', 'royalBoots', 'nobleAttire'],
      baseSellBonus: 1.12
    },
    {
      id: 'mine', name: 'The Mine', sub: 'Hire Miners', type: 'mine',
      x: 12, y: 84, unlockWeek: 5
    },
    {
      id: 'forge', name: 'The Forge', sub: 'Smelt Raw Iron', type: 'forge',
      x: 88, y: 84, unlockWeek: 6
    }
  ];

  const LOAN_OFFERS = [
    { weeks: 2, amount: 200, rate: 0.04, forecloseAt: 4 },
    { weeks: 3, amount: 300, rate: 0.05, forecloseAt: 5 },
    { weeks: 4, amount: 400, rate: 0.06, forecloseAt: 6 },
    { weeks: 5, amount: 500, rate: 0.07, forecloseAt: 7 }
  ];

  const UNLOCK_TEXT = {
    2: { id: 'bank', title: 'The Bank Unlocked!', desc: 'Take 2–5 week loans. Pay in full at the end of Week 1 for 0% interest!' },
    3: { id: 'barracks', title: 'The Barracks Unlocked!', desc: 'A new sell-only buyer for weapons & armor (+10%), plus 3 Steel recipes!' },
    4: { id: 'castle', title: 'The Castle Unlocked!', desc: 'A new sell-only buyer for fancy clothes (+12%), plus 3 Silk recipes!' },
    5: { id: 'mine', title: 'The Mine Unlocked!', desc: 'Buy the Mine (450g) and hire miners to bring in Raw Iron every day!' },
    6: { id: 'forge', title: 'The Forge Unlocked!', desc: 'Smelt Raw Iron + 5g fee into cheap Iron Ingots (almost half Blacksmith price)!' }
  };

  // =========================================================================
  // ITEM KEY HELPERS (backwards compatible: id | id:quality | id:quality:eN)
  // =========================================================================
  function makeItemKey(id, quality = 'standard', enchant = 0) {
    if (enchant > 0) return `${id}:${quality}:e${enchant}`;
    return quality === 'standard' ? id : `${id}:${quality}`;
  }

  function parseItemKey(key) {
    const parts = key.split(':');
    const id = parts[0];
    const quality = parts[1] && QUALITY_META[parts[1]] ? parts[1] : 'standard';
    let enchant = 0;
    if (parts[2] && parts[2].startsWith('e')) {
      const n = Number(parts[2].slice(1));
      if (n >= 1 && n <= 3) enchant = n;
    }
    return { id, quality, enchant };
  }

  function getItemDisplayTags(quality, enchant) {
    const qMeta = QUALITY_META[quality] || QUALITY_META.standard;
    const eMeta = ENCHANT_META[enchant] || ENCHANT_META[0];
    let out = '';
    if (quality !== 'standard') out += `<span class="tag ${qMeta.tagClass}">${qMeta.label}</span>`;
    if (enchant > 0) out += `<span class="tag ${eMeta.tagClass}">${eMeta.label}</span>`;
    return out;
  }

  function getItemValueMult(quality, enchant) {
    const qm = QUALITY_META[quality] ? QUALITY_META[quality].mult : 1.0;
    const em = ENCHANT_META[enchant] ? ENCHANT_META[enchant].mult : 1.0;
    return qm * em;
  }

  function getItemFairValue(key) {
    const { id, quality, enchant } = parseItemKey(key);
    const item = ITEMS[id];
    if (!item) return 10;
    const hist = state.auction && state.auction.history && state.auction.history[id];
    const baseAvg = (hist && hist.length > 0)
      ? hist.reduce((a, b) => a + b, 0) / hist.length
      : item.base;
    return Math.max(1, Math.round(baseAvg * getItemValueMult(quality, enchant)));
  }

  function getSellPriceForKey(shop, key) {
    const { id, quality, enchant } = parseItemKey(key);
    const base = shop.sellPrices[id];
    if (base === undefined) return undefined;
    return Math.max(1, Math.round(base * getItemValueMult(quality, enchant)));
  }

  function getTotalBaseItemQty(itemId) {
    let sum = 0;
    for (const [k, qty] of Object.entries(state.inventory)) {
      if (qty > 0 && parseItemKey(k).id === itemId) sum += qty;
    }
    return sum;
  }

  // Consumes lowest quality & lowest enchantment first when fulfilling a contract
  function consumeAnyQuality(itemId, qtyNeeded) {
    let left = qtyNeeded;
    const keys = Object.keys(state.inventory)
      .filter(k => state.inventory[k] > 0 && parseItemKey(k).id === itemId)
      .sort((a, b) => {
        const pa = parseItemKey(a);
        const pb = parseItemKey(b);
        return getItemValueMult(pa.quality, pa.enchant) - getItemValueMult(pb.quality, pb.enchant);
      });
    for (const key of keys) {
      if (left <= 0) break;
      const have = state.inventory[key] || 0;
      if (have > 0) {
        const take = Math.min(have, left);
        addInv(key, -take);
        left -= take;
      }
    }
  }

  // =========================================================================
  // FOCUS, MASTERY, RRR & JOURNALS HELPERS (Albion-Inspired)
  // =========================================================================
  function getMasteryLevel(cat) {
    const xp = (state.mastery && state.mastery[cat]) || 0;
    if (xp >= 450) return 5;
    if (xp >= 280) return 4;
    if (xp >= 150) return 3;
    if (xp >= 60) return 2;
    return 1;
  }

  function getMasteryProgress(cat) {
    const xp = (state.mastery && state.mastery[cat]) || 0;
    const thresholds = [0, 60, 150, 280, 450];
    const lv = getMasteryLevel(cat);
    if (lv >= 5) return { lv, xp, next: 450, pct: 100 };
    const prev = thresholds[lv - 1];
    const next = thresholds[lv];
    const pct = Math.min(100, Math.round(((xp - prev) / (next - prev)) * 100));
    return { lv, xp, next, pct };
  }

  function getEffectiveRRR(cat, useFocusFlag, style = null) {
    const lv = getMasteryLevel(cat);
    const masteryBonus = (lv - 1) * 0.03; // 0% to 12%
    const dailyBonus = state.dailySpecialty === cat ? 0.12 : 0;
    const focusBonus = useFocusFlag ? 0.25 : 0;
    let toolBonus = 0;
    if (style) {
      const t = getToolForStyle(style);
      if (t && t.active) toolBonus = t.def.rrrBonus;
    }
    return Math.min(RRR_CAP, masteryBonus + dailyBonus + focusBonus + toolBonus);
  }

  function getFocusCost(item) {
    const base = item.tier === 3 ? 55 : item.tier === 2 ? 42 : 30;
    const lv = getMasteryLevel(item.category);
    const eff = 1 - (lv - 1) * 0.06;
    return Math.max(15, Math.round(base * eff));
  }

  function rollRRRRefunds(item, useFocusFlag, recipeUsed = item.recipe) {
    const rrr = getEffectiveRRR(item.category, useFocusFlag, item.style);
    const refunded = [];
    if (rrr <= 0) return refunded;
    for (const [mat, need] of Object.entries(recipeUsed)) {
      if (ITEMS[mat] && ITEMS[mat].noRRR) continue;
      let back = 0;
      for (let i = 0; i < need; i++) {
        if (Math.random() < rrr) back += 1;
      }
      if (back > 0) {
        addInv(mat, back);
        refunded.push(`${back} ${ITEMS[mat].name}`);
      }
    }
    return refunded;
  }

  function gainMasteryAndJournal(item, isManual) {
    const cat = item.category;
    if (!MASTERY_CATS.includes(cat)) return;
    const xpGain = (item.tier === 3 ? 28 : item.tier === 2 ? 20 : 14) * (isManual ? 1 : 0.6);
    state.mastery[cat] = (state.mastery[cat] || 0) + Math.round(xpGain);
    let jGain = (item.tier === 3 ? 35 : item.tier === 2 ? 28 : 22) * (isManual ? 1 : 0.65);
    if (cat === 'clothes' && hasActiveSpecialist('clothes')) jGain += 8;
    const prevJ = state.journals[cat] || 0;
    state.journals[cat] = Math.min(100, Math.round(prevJ + jGain));
    if (prevJ < 100 && state.journals[cat] >= 100) {
      toast(`${CAT_LABELS[cat]} Journal filled (100%)! Give it to a Specialist in the Workshop.`);
    }
  }

  function getJournalRewardPool(cat) {
    if (cat === 'weapon') return ['ironIngot', 'wood', 'steelIngot'];
    if (cat === 'armor') return ['ironIngot', 'leather', 'steelIngot'];
    if (cat === 'clothes') return ['cloth', 'thread', 'silk', 'goldThread'];
    return ['leather', 'thread', 'cloth'];
  }

  function enchantItem(key, event = null) {
    const { id, quality, enchant } = parseItemKey(key);
    const item = ITEMS[id];
    if (!item || item.kind !== 'crafted' || enchant >= 3) { SFX.error(); return false; }
    if (getInvQty(key) <= 0 || getInvQty('arcaneEssence') <= 0) { SFX.error(); return false; }
    addInv(key, -1);
    addInv('arcaneEssence', -1);
    const newEnchant = enchant + 1;
    addInv(makeItemKey(id, quality, newEnchant), 1);
    SFX.unlock();
    burstConfetti(18);
    floatText(`${item.name} .${newEnchant}!`, 'gold', event);
    toast(`Enchanted ${item.name} to .${newEnchant} (+${Math.round((ENCHANT_META[newEnchant].mult - 1) * 100)}% value)!`);
    updateHUD();
    renderMap();
    saveGame();
    return true;
  }

  function recordPriceHistory(s) {
    if (!s.auction) return;
    if (!s.auction.history) s.auction.history = {};
    const week = Math.floor((s.day - 1) / 7) + 1;
    for (const itemId of Object.keys(ITEMS)) {
      const item = ITEMS[itemId];
      if (item.unlockWeek > week) continue;
      // Average across unlocked shops' prices (or slight drift around base)
      const prices = [];
      for (const shop of Object.values(s.shops || {})) {
        if (shop.sellPrices[itemId] !== undefined) prices.push(shop.sellPrices[itemId]);
        const st = shop.stock.find(x => x.id === itemId);
        if (st) prices.push(st.price);
      }
      const avg = prices.length > 0
        ? Math.round(prices.reduce((a, b) => a + b, 0) / prices.length)
        : Math.max(1, Math.round(item.base * randFloat(0.92, 1.08)));
      if (!s.auction.history[itemId]) s.auction.history[itemId] = [];
      s.auction.history[itemId].push(avg);
      if (s.auction.history[itemId].length > 7) s.auction.history[itemId].shift();
    }
  }

  function processAuctionHouseDaily() {
    if (!state.auction) return;
    // Sell Orders
    const remainingSell = [];
    for (const order of state.auction.sellOrders) {
      const fair = getItemFairValue(order.key);
      const ratio = order.price / Math.max(1, fair);
      const chance = ratio <= 0.95 ? 0.92 : ratio <= 1.10 ? 0.72 : ratio <= 1.25 ? 0.45 : ratio <= 1.45 ? 0.22 : 0.08;
      if (Math.random() < chance) {
        const total = order.price * order.qty;
        state.gold += total;
        state.weekSales += total;
        state.stats.totalEarned += total;
        trackBestSale(total);
        toast(`Auction Sold: ${order.qty}× ${ITEMS[parseItemKey(order.key).id].name} (+${total}g)!`);
      } else {
        order.daysLeft -= 1;
        if (order.daysLeft <= 0) {
          addInv(order.key, order.qty);
          toast(`Auction Expired: ${order.qty}× ${ITEMS[parseItemKey(order.key).id].name} returned to bag.`);
        } else {
          remainingSell.push(order);
        }
      }
    }
    state.auction.sellOrders = remainingSell;

    // Buy Orders
    const remainingBuy = [];
    for (const order of state.auction.buyOrders) {
      const item = ITEMS[order.itemId];
      const ratio = order.price / Math.max(1, item.base);
      const chance = ratio >= 1.10 ? 0.92 : ratio >= 0.95 ? 0.72 : ratio >= 0.85 ? 0.48 : 0.25;
      if (Math.random() < chance) {
        addInv(order.itemId, order.qty);
        state.weekPurchases += order.price * order.qty;
        toast(`Buy Order Filled: ${order.qty}× ${item.name} added to bag!`);
      } else {
        order.daysLeft -= 1;
        if (order.daysLeft <= 0) {
          const refund = order.price * order.qty;
          state.gold += refund;
          toast(`Buy Order Expired: ${refund}g refunded.`);
        } else {
          remainingBuy.push(order);
        }
      }
    }
    state.auction.buyOrders = remainingBuy;
  }

  function processAssignedJournals() {
    if (!state.assignedJournals || state.assignedJournals.length === 0) return;
    const week = getWeek();
    const list = [...state.assignedJournals];
    state.assignedJournals = [];
    for (const cat of list) {
      const pool = getJournalRewardPool(cat).filter(id => ITEMS[id] && ITEMS[id].unlockWeek <= week);
      const gains = [];
      for (let i = 0; i < 3; i++) {
        const mat = pool[randInt(0, pool.length - 1)];
        addInv(mat, 1);
        gains.push(ITEMS[mat].name);
      }
      if (Math.random() < 0.18) {
        addInv('arcaneEssence', 1);
        gains.push('Arcane Essence');
      }
      toast(`${CAT_LABELS[cat]} Journal returned: ${gains.join(', ')}!`);
    }
  }

  // =========================================================================
  // STATE
  // =========================================================================
  let state = null;
  let activeModal = null;
  let activeCraft = null;
  let workshopTab = 'recipes';
  let bagFilter = 'all';
  let ahTab = 'sell';
  let useFocus = false;
  let craftRaf = null;

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function randFloat(min, max) {
    return min + Math.random() * (max - min);
  }

  function createNewState(difficulty = 'standard') {
    const mode = DIFFICULTY_MODES[difficulty] || DIFFICULTY_MODES.standard;
    const s = {
      gold: mode.startGold,
      difficulty: mode.id,
      reputation: 0,
      day: 1,
      hour: 0,
      inventory: {},
      shops: {},
      prevPrices: {},
      event: TOWN_EVENTS[0],
      weekSales: 0,
      weekPurchases: 0,
      loan: null,
      mineOwned: false,
      miners: 0,
      mineUpkeepDaysLeft: 0,
      forgeUpkeepDaysLeft: 0,
      specialists: { weapon: 0, armor: 0, clothes: 0, boots: 0 },
      apprenticeQueue: [],
      tools: {
        hammer: { owned: false, durability: 0, tier: 1 },
        shears: { owned: false, durability: 0, tier: 1 },
        awl:    { owned: false, durability: 0, tier: 1 }
      },
      disaster: null,
      visitor: null,
      flashAuctions: [],
      creditScore: 1,
      bond: null,
      caravan: null,
      upgrades: { anvil: 1, cart: 1 },
      contracts: [],
      focus: 100,
      mastery: { weapon: 0, armor: 0, clothes: 0, boots: 0 },
      journals: { weapon: 0, armor: 0, clothes: 0, boots: 0 },
      assignedJournals: [],
      dailySpecialty: MASTERY_CATS[randInt(0, MASTERY_CATS.length - 1)],
      auctionPermitDaysLeft: 0,
      auction: { sellOrders: [], buyOrders: [], history: {} },
      stats: { totalEarned: 0, masterworks: 0, contractsDone: 0, itemsCrafted: 0, highestSale: 0 },
      charterOwned: false,
      muted: false,
      gameOver: null,
      pendingSettlement: null
    };
    s.contracts = generateWeeklyContracts(1, 2);
    generateDailyMarkets(s, true);
    s.flashAuctions = generateFlashAuctions(s);
    s.visitor = rollDailyVisitor(s, true);
    recordPriceHistory(s);
    return s;
  }

  function migrateState(s) {
    if (!s.difficulty) s.difficulty = 'standard';
    if (typeof s.reputation !== 'number') s.reputation = 0;
    if (!s.prevPrices) s.prevPrices = {};
    if (!s.event) s.event = TOWN_EVENTS[0];
    if (!s.specialists) {
      const legacy = typeof s.apprenticeDaysLeft === 'number' ? s.apprenticeDaysLeft : 0;
      s.specialists = { weapon: legacy, armor: 0, clothes: 0, boots: 0 };
    }
    if (typeof s.mineUpkeepDaysLeft !== 'number') s.mineUpkeepDaysLeft = s.mineOwned ? 7 : 0;
    if (typeof s.forgeUpkeepDaysLeft !== 'number') s.forgeUpkeepDaysLeft = 0;
    if (!Array.isArray(s.apprenticeQueue)) s.apprenticeQueue = [];
    if (!s.tools) {
      s.tools = {
        hammer: { owned: false, durability: 0, tier: 1 },
        shears: { owned: false, durability: 0, tier: 1 },
        awl:    { owned: false, durability: 0, tier: 1 }
      };
    } else {
      for (const k of ['hammer', 'shears', 'awl']) {
        if (!s.tools[k]) s.tools[k] = { owned: false, durability: 0, tier: 1 };
        if (!s.tools[k].tier) s.tools[k].tier = 1;
      }
    }
    if (s.disaster === undefined) s.disaster = null;
    if (s.visitor === undefined) s.visitor = rollDailyVisitor(s, false);
    if (!Array.isArray(s.flashAuctions)) s.flashAuctions = generateFlashAuctions(s);
    if (typeof s.creditScore !== 'number') s.creditScore = 1;
    if (s.bond === undefined) s.bond = null;
    if (s.caravan === undefined) s.caravan = null;
    if (!s.upgrades) s.upgrades = { anvil: 1, cart: 1 };
    if (!Array.isArray(s.contracts)) s.contracts = generateWeeklyContracts(getWeek(s.day));
    if (typeof s.focus !== 'number') s.focus = 100;
    if (!s.mastery) s.mastery = { weapon: 0, armor: 0, clothes: 0, boots: 0 };
    if (!s.journals) s.journals = { weapon: 0, armor: 0, clothes: 0, boots: 0 };
    if (!Array.isArray(s.assignedJournals)) s.assignedJournals = [];
    if (!s.dailySpecialty) s.dailySpecialty = 'weapon';
    if (typeof s.auctionPermitDaysLeft !== 'number') s.auctionPermitDaysLeft = 0;
    if (!s.auction) s.auction = { sellOrders: [], buyOrders: [], history: {} };
    if (!Array.isArray(s.auction.sellOrders)) s.auction.sellOrders = [];
    if (!Array.isArray(s.auction.buyOrders)) s.auction.buyOrders = [];
    if (!s.auction.history) s.auction.history = {};
    if (!s.stats) s.stats = { totalEarned: 0, masterworks: 0, contractsDone: 0, itemsCrafted: 0 };
    if (typeof s.charterOwned !== 'boolean') s.charterOwned = false;
    if (s.loan && !s.loan.forecloseAt) {
      s.loan.forecloseAt = (s.loan.totalWeeks || 5) + 2;
      s.loan.baseRate = s.loan.baseRate || 0.05;
    }
    return s;
  }

  function getWeek(day = state.day) {
    return Math.floor((day - 1) / 7) + 1;
  }

  function getDayInWeek(day = state.day) {
    return ((day - 1) % 7) + 1;
  }

  // =========================================================================
  // SPECIALISTS, TOOLS, UPKEEP, RENT OVERHEAD, DISASTERS & FLASH AUCTIONS
  // =========================================================================
  function getActiveSpecialistCount(s = state) {
    if (!s.specialists) return 0;
    return MASTERY_CATS.filter(cat => (s.specialists[cat] || 0) > 0).length;
  }

  function getStaffRentOverhead(s = state) {
    const specCost = getActiveSpecialistCount(s) * RENT_PER_SPECIALIST;
    const minerCost = (s.mineOwned ? (s.miners || 0) : 0) * RENT_PER_MINER;
    return specCost + minerCost;
  }

  function getTotalRentDue(s = state) {
    return RENT_AMOUNT + getStaffRentOverhead(s);
  }

  function getSpecialistForCategory(cat) {
    return SPECIALISTS.find(sp => sp.category === cat);
  }

  function hasActiveSpecialist(cat) {
    return Boolean(state.specialists && (state.specialists[cat] || 0) > 0);
  }

  function hasAnyActiveSpecialist() {
    return getActiveSpecialistCount() > 0;
  }

  // =========================================================================
  // REPUTATION RANKS, RECORDS, DIFFICULTY & ORDER BOOK HELPERS
  // =========================================================================
  function loadRecords() {
    try {
      const raw = localStorage.getItem(RECORDS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* ignore */ }
    return { fastestCharter: null, highestSale: 0, mostMasterworks: 0 };
  }

  function saveRecords(rec) {
    try {
      localStorage.setItem(RECORDS_KEY, JSON.stringify(rec));
    } catch (e) { /* ignore */ }
  }

  function trackBestSale(amount) {
    if (!state.stats) return;
    if (amount > (state.stats.highestSale || 0)) state.stats.highestSale = amount;
    const rec = loadRecords();
    if (amount > (rec.highestSale || 0)) {
      rec.highestSale = amount;
      saveRecords(rec);
    }
  }

  function getRankMeta(s = state) {
    const rep = s.reputation || 0;
    let rank = REP_RANKS[0];
    for (const r of REP_RANKS) {
      if (rep >= r.min) rank = r;
    }
    return rank;
  }

  function getDynamicAHFee() {
    return getRankMeta().fee;
  }

  function getDynamicPermitCost() {
    return getRankMeta().permit;
  }

  function getMaxContracts() {
    return getRankMeta().contracts;
  }

  function addReputation(amount, reason = '') {
    const prev = getRankMeta().label;
    state.reputation = (state.reputation || 0) + amount;
    const next = getRankMeta().label;
    if (next !== prev) {
      SFX.unlock();
      burstConfetti(32);
      toast(`🏆 Guild Rank Up! You are now a ${next}!`);
    } else if (reason) {
      toast(`+${amount} Reputation (${reason})`);
    }
  }

  function getOrderBookFor(key) {
    const fair = getItemFairValue(key);
    const seed = (state.day * 31 + key.length * 17) % 9;
    const topBid = Math.max(1, Math.round(fair * (0.90 + (seed % 4) * 0.02)));
    const lowAsk = Math.max(topBid + 2, Math.round(fair * (1.06 + (seed % 3) * 0.03)));
    return { fair, topBid, lowAsk };
  }

  function getToolForStyle(style) {
    const def = TOOLS_DATA.find(t => t.style === style);
    if (!def) return null;
    const owned = state.tools && state.tools[def.id];
    const tier = (owned && owned.tier) || 1;
    const tm = TOOL_TIER_META[tier] || TOOL_TIER_META[1];
    const active = Boolean(owned && owned.owned && owned.durability > 0);
    return {
      def: { ...def, maxDurability: tm.maxDur, rrrBonus: tm.rrr, sweetBonus: tm.sweet, tierLabel: tm.label, upCost: tm.upCost },
      state: owned,
      tier,
      active
    };
  }

  function getCreditMeta() {
    const score = state.creditScore ?? 1;
    if (score >= 2) return { label: 'Gold', cls: 'credit-gold', rateMod: -0.02 };
    if (score <= 0) return { label: 'Bronze', cls: 'credit-bronze', rateMod: 0.02 };
    return { label: 'Silver', cls: 'credit-silver', rateMod: 0.0 };
  }

  function getEffectiveRecipe(item, applySpecialist = false) {
    const recipe = { ...item.recipe };
    if (state.disaster) {
      if (state.disaster.id === 'storm') {
        if (recipe.wood !== undefined) recipe.wood += 1;
        else if (recipe.thread !== undefined) recipe.thread += 1;
      } else if (state.disaster.id === 'flood' && item.style === 'metal') {
        if (recipe.ironIngot !== undefined) recipe.ironIngot += 1;
      } else if (state.disaster.id === 'blight' && item.category === 'clothes') {
        if (recipe.cloth !== undefined) recipe.cloth += 1;
      }
    }
    if (applySpecialist && hasActiveSpecialist(item.category)) {
      const sp = getSpecialistForCategory(item.category);
      if (sp && sp.skill === 'thrifty') {
        const primaryMat = Object.keys(recipe)[0];
        if (primaryMat && recipe[primaryMat] > 1) recipe[primaryMat] -= 1;
      }
    }
    return recipe;
  }

  function canCraftWithRecipe(recipe) {
    return Object.entries(recipe).every(([mat, need]) => getInvQty(mat) >= need);
  }

  function getEffectiveCraftHours(item, { isAuto = false, useFocusFlag = false } = {}) {
    let hrs = item.clicks - ((state.upgrades?.anvil || 1) - 1);
    if (state.disaster && state.disaster.id === 'freeze') hrs += 1;
    if (isAuto && hasActiveSpecialist(item.category)) {
      const sp = getSpecialistForCategory(item.category);
      if (sp && sp.skill === 'swift') hrs -= 1;
    }
    if (useFocusFlag) hrs -= 1;
    return Math.max(1, hrs);
  }

  function generateFlashAuctions(s) {
    const week = Math.floor((s.day - 1) / 7) + 1;
    const pool = CRAFTED_IDS.filter(id => ITEMS[id].unlockWeek <= week);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const list = [];
    for (let i = 0; i < Math.min(2, shuffled.length); i++) {
      const id = shuffled[i];
      const item = ITEMS[id];
      const offer = Math.round(item.base * randFloat(1.18, 1.38));
      list.push({
        id: `fa_${s.day}_${i}_${id}`,
        itemId: id,
        offer,
        status: 'open'
      });
    }
    return list;
  }

  function rollDisaster(s) {
    if (s.disaster || s.day < 4) return;
    const mode = DIFFICULTY_MODES[s.difficulty] || DIFFICULTY_MODES.standard;
    const season = getSeason(Math.floor((s.day - 1) / 7) + 1);
    const chance = mode.disasterChance + (season.id === 'winter' ? 0.06 : 0);
    if (Math.random() < chance) {
      const d = DISASTERS[randInt(0, DISASTERS.length - 1)];
      s.disaster = { id: d.id, daysLeft: d.duration };
      toast(`${d.name} has struck town! Check the warning panel.`);
      SFX.error();
      if (s.caravan) {
        s.caravan.returnAmount = Math.round(s.caravan.amount * 0.5);
        toast('Your Trade Caravan was caught in the disaster! Return cut to 50%.');
      }
    }
  }

  function rollDailyVisitor(s, force = false) {
    if (!force && Math.random() > 0.78) return null;
    const week = Math.floor((s.day - 1) / 7) + 1;
    const pool = ['recruit', 'peddler', 'bard', 'smith', 'inspector'];
    if (week >= 2) pool.push('herald');
    const id = pool[randInt(0, pool.length - 1)];
    return { id, resolved: false };
  }

  function renderVisitorFab() {
    const fab = document.getElementById('visitor-fab');
    if (!fab) return;
    if (!state.visitor || state.visitor.resolved || state.gameOver || state.pendingSettlement) {
      fab.classList.add('hidden');
      return;
    }
    const labels = {
      recruit:   ['Young Recruit', 'Needs gear!'],
      peddler:   ['Shady Peddler', 'Psst… a deal!'],
      herald:    ['Royal Herald', 'Crown bounty!'],
      bard:      ['Traveling Bard', 'Make town sing?'],
      smith:     ['Tired Smith', 'Quick trade?'],
      inspector: ['Tax Inspector', 'Audit offer']
    };
    const [name, sub] = labels[state.visitor.id] || ['Visitor', 'Knock knock!'];
    fab.classList.remove('hidden');
    fab.innerHTML = `
      <div class="portrait-circle sm">${PORTRAITS[state.visitor.id] || ''}</div>
      <div style="text-align:left; line-height:1.15;">
        <div>${name}</div>
        <div style="font-size:11px; color:var(--ink-muted); font-weight:700;">${sub}</div>
      </div>
    `;
  }

  function openVisitorModal() {
    if (!state.visitor || state.visitor.resolved) return;
    SFX.open();
    const vid = state.visitor.id;
    let title = 'Visitor';
    let speech = '';
    let choices = [];

    if (vid === 'recruit') {
      title = 'Young Recruit';
      speech = '"Please, merchant! I report to the guard tomorrow and need a Sword or Shield. Help me out and the Captain will remember your name!"';
      const hasSword = getTotalBaseItemQty('sword') >= 1;
      const hasShield = getTotalBaseItemQty('shield') >= 1;
      choices = [
        { id: 'giveGear', title: hasSword ? 'Gift 1 Sword' : 'Gift 1 Shield', sub: '+30 Rep & +95g gratitude reward', disabled: !(hasSword || hasShield) },
        { id: 'loan25',   title: 'Give 25g Training Stipend', sub: '+15 Rep & +20 Focus today', disabled: state.gold < 25 },
        { id: 'decline',  title: 'Wish him luck & send off', sub: 'No cost, no penalty' }
      ];
    } else if (vid === 'peddler') {
      title = 'Shady Peddler';
      speech = '"Fell off a nobleman\'s wagon, friend — 3 bundles of fine Cloth & Leather for just 24g. Maybe a bit damp… you feeling lucky?"';
      choices = [
        { id: 'buyBundle', title: 'Buy Mystery Bundle (24g)', sub: '70% chance: 2 Leather + 2 Cloth • 30%: 1 Thread', disabled: state.gold < 24 },
        { id: 'pass',      title: '"No thanks, pal."', sub: '+5 Rep for honest trading' }
      ];
    } else if (vid === 'herald') {
      title = 'Royal Herald';
      speech = '"By decree of the Crown! Have you any Fine or Masterwork piece worthy of the court? I pay handsomely on the spot!"';
      const fineKey = Object.keys(state.inventory).find(k => state.inventory[k] > 0 && parseItemKey(k).quality !== 'standard');
      choices = [
        { id: 'sellFine', title: fineKey ? `Sell ${ITEMS[parseItemKey(fineKey).id].name}` : 'No Fine/Masterwork item', sub: '+60% bonus payout & +20 Rep', disabled: !fineKey },
        { id: 'askTip',   title: 'Ask about Court rumors', sub: '+35 Focus from inspiration!' }
      ];
    } else if (vid === 'bard') {
      title = 'Traveling Bard';
      speech = '"For a mere 35g, I\'ll sing songs of your workshop across the plaza! The whole town will be in a spending mood!"';
      choices = [
        { id: 'hireBard', title: 'Hire Bard (35g)', sub: 'Triggers Harvest Festival (+15% crafted sales today) & +15 Rep', disabled: state.gold < 35 },
        { id: 'decline',  title: 'Maybe another day', sub: 'Save your coin' }
      ];
    } else if (vid === 'smith') {
      title = 'Tired Blacksmith';
      speech = '"Long night at the furnace… Got 3 spare Wood? I\'ll trade you 2 Iron Ingots right now, no haggling."';
      choices = [
        { id: 'swapWood', title: 'Trade 3 Wood → 2 Iron Ingots', sub: 'Great value swap!', disabled: getInvQty('wood') < 3 },
        { id: 'shareTea', title: 'Share a warm drink (10g)', sub: '+50 Focus immediately', disabled: state.gold < 10 },
        { id: 'decline',  title: 'Tell him to get some rest', sub: 'No cost' }
      ];
    } else if (vid === 'inspector') {
      title = 'Tax Inspector';
      speech = '"Good day, merchant. Pay a small 25g pre-audit fee today and I\'ll stamp your ledger clean — lowering this week\'s tax burden."';
      choices = [
        { id: 'preAudit', title: 'Pay 25g Pre-Audit Fee', sub: 'Deducts 120g from taxable profit & +20 Rep', disabled: state.gold < 25 },
        { id: 'decline',  title: '"I\'ll settle on Day 7."', sub: 'Standard rules' }
      ];
    }

    const html = `
      <div class="encounter-header">
        <div class="portrait-circle" style="width:66px;height:66px;">${PORTRAITS[vid] || ''}</div>
        <div class="speech-bubble">
          <div class="speech-name">${title}</div>
          <div>${speech}</div>
        </div>
      </div>
      <div class="choice-list">
        ${choices.map(c => `
          <button class="choice-btn" data-visitor-choice="${c.id}" ${c.disabled ? 'disabled' : ''}>
            <div>
              <div class="choice-title">${c.title}</div>
              <div class="choice-sub">${c.sub}</div>
            </div>
            <span style="font-weight:900; color:var(--gold-deep);">→</span>
          </button>
        `).join('')}
      </div>
    `;
    openModal('A Visitor Arrives!', `Day ${state.day} Encounter`, '', html, true);

    document.querySelectorAll('[data-visitor-choice]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const ch = btn.dataset.visitorChoice;
        if (vid === 'recruit' && ch === 'giveGear') {
          if (getTotalBaseItemQty('sword') >= 1) consumeAnyQuality('sword', 1);
          else consumeAnyQuality('shield', 1);
          state.gold += 95;
          state.weekSales += 95;
          addReputation(30, 'Helped the Recruit');
          SFX.unlock(); burstConfetti(22); floatText('+95g & +30 Rep!', 'gold', e);
        } else if (vid === 'recruit' && ch === 'loan25') {
          state.gold -= 25; state.weekPurchases += 25;
          state.focus = Math.min(MAX_FOCUS, state.focus + 20);
          addReputation(15, 'Generous merchant');
          SFX.payBill();
        } else if (vid === 'peddler' && ch === 'buyBundle') {
          state.gold -= 24; state.weekPurchases += 24;
          if (Math.random() < 0.70) {
            addInv('leather', 2); addInv('cloth', 2);
            SFX.sell(); toast('Score! Got 2 Leather + 2 Cloth for 24g!');
          } else {
            addInv('thread', 1);
            SFX.error(); toast('Oof! It was mostly damp rags — only 1 Thread salvaged.');
          }
        } else if (vid === 'peddler' && ch === 'pass') {
          addReputation(5, 'Honest trade'); SFX.click();
        } else if (vid === 'herald' && ch === 'sellFine') {
          const fineKey = Object.keys(state.inventory).find(k => state.inventory[k] > 0 && parseItemKey(k).quality !== 'standard');
          if (fineKey) {
            const val = Math.round(getItemFairValue(fineKey) * 1.60);
            addInv(fineKey, -1);
            state.gold += val; state.weekSales += val; state.stats.totalEarned += val; trackBestSale(val);
            addReputation(20, 'Royal Herald sale');
            SFX.unlock(); burstConfetti(28); floatText(`+${val}g!`, 'gold', e);
          }
        } else if (vid === 'herald' && ch === 'askTip') {
          state.focus = Math.min(MAX_FOCUS, state.focus + 35);
          SFX.buy(); toast('+35 Focus from the Royal Herald\'s tales!');
        } else if (vid === 'bard' && ch === 'hireBard') {
          state.gold -= 35; state.weekPurchases += 35;
          state.event = TOWN_EVENTS.find(ev => ev.id === 'festival') || state.event;
          generateDailyMarkets(state, false);
          addReputation(15, 'Crowd pleaser');
          SFX.unlock(); toast('The Bard stirred a Harvest Festival (+15% crafted sales today)!');
        } else if (vid === 'smith' && ch === 'swapWood') {
          addInv('wood', -3); addInv('ironIngot', 2);
          SFX.buy(); toast('Traded 3 Wood for 2 Iron Ingots!');
        } else if (vid === 'smith' && ch === 'shareTea') {
          state.gold -= 10; state.weekPurchases += 10;
          state.focus = Math.min(MAX_FOCUS, state.focus + 50);
          SFX.buy(); toast('+50 Focus! Feel refreshed.');
        } else if (vid === 'inspector' && ch === 'preAudit') {
          state.gold -= 25; state.weekPurchases += 145;
          addReputation(20, 'Clean ledger');
          SFX.payBill(); toast('Pre-audit stamped! Weekly tax burden reduced.');
        } else {
          SFX.click();
        }
        state.visitor.resolved = true;
        bumpGold();
        updateHUD();
        renderMap();
        saveGame();
        closeModal();
      });
    });
  }

  function renderDisasterUI() {
    const fx = document.getElementById('disaster-fx');
    const widget = document.getElementById('disaster-widget');
    if (!fx || !widget) return;
    if (!state.disaster) {
      fx.className = 'disaster-fx hidden';
      widget.className = 'disaster-widget hidden';
      widget.innerHTML = '';
      return;
    }
    const def = DISASTERS.find(d => d.id === state.disaster.id);
    if (!def) return;
    fx.className = `disaster-fx ${def.cssClass}`;
    widget.className = `disaster-widget ${def.cssClass}`;
    const canFix = state.gold >= def.fixCost;
    widget.innerHTML = `
      <div class="dw-head">
        <span>${def.name}</span>
        <span class="dw-timer">${state.disaster.daysLeft}d left</span>
      </div>
      <div class="dw-desc">${def.desc}</div>
      <div class="dw-actions">
        <span style="font-size:11px; opacity:0.85;">Ends automatically or fix now:</span>
        <button class="btn btn-gold btn-sm" id="btn-fix-disaster" ${canFix ? '' : 'disabled'}>
          ${def.canFixLabel}
        </button>
      </div>
    `;
    const fixBtn = document.getElementById('btn-fix-disaster');
    if (fixBtn) {
      fixBtn.addEventListener('click', (e) => {
        if (state.gold < def.fixCost) { SFX.error(); return; }
        state.gold -= def.fixCost;
        state.weekPurchases += def.fixCost;
        state.disaster = null;
        addReputation(20, 'Fixed disaster');
        SFX.payBill();
        floatText('Disaster Fixed!', 'gold', e);
        toast(`Resolved ${def.name} for ${def.fixCost}g!`);
        bumpGold();
        updateHUD();
        renderMap();
        saveGame();
      });
    }
  }

  function getEstimatedTax(s = state) {
    const profit = s.weekSales - s.weekPurchases;
    return profit > 0 ? Math.round(profit * TAX_RATE) : 0;
  }

  function getInvQty(key) {
    return state.inventory[key] || 0;
  }

  function addInv(key, qty) {
    state.inventory[key] = (state.inventory[key] || 0) + qty;
    if (state.inventory[key] <= 0) delete state.inventory[key];
  }

  function totalBagItems() {
    return Object.values(state.inventory).reduce((a, b) => a + b, 0);
  }

  function getCraftHours(item) {
    const reduction = (state.upgrades?.anvil || 1) - 1;
    return Math.max(1, item.clicks - reduction);
  }

  function getQuotaBonus(s = state) {
    return ((s.upgrades?.cart || 1) - 1) * 3;
  }

  function getAnvilUpgradeCost(level) {
    return level === 1 ? 180 : 380;
  }

  function getCartUpgradeCost(level) {
    return level === 1 ? 160 : 340;
  }

  function generateWeeklyContracts(week, forcedCount = null) {
    const pool = CRAFTED_IDS.filter(id => ITEMS[id].unlockWeek <= week);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const targetCount = forcedCount !== null ? forcedCount : (state ? getMaxContracts() : 2);
    const count = Math.min(targetCount, shuffled.length);
    const list = [];
    for (let i = 0; i < count; i++) {
      const id = shuffled[i];
      const item = ITEMS[id];
      const qty = item.tier === 1 && item.base <= 100 ? randInt(2, 3) : 2;
      const bounty = Math.round(item.base * qty * 0.35 + 45);
      const reward = Math.round(item.base * qty + bounty);
      list.push({
        id: `c_${week}_${i}_${id}`,
        itemId: id,
        qty,
        reward,
        bounty,
        done: false
      });
    }
    return list;
  }

  function rollDailyEvent(isDay1 = false) {
    if (isDay1 || Math.random() < 0.35) return TOWN_EVENTS[0];
    const special = TOWN_EVENTS.slice(1);
    return special[randInt(0, special.length - 1)];
  }

  function generateDailyMarkets(s, isDay1 = false) {
    // Store previous prices for trend arrows
    const prev = {};
    if (s.shops) {
      for (const [shopId, shop] of Object.entries(s.shops)) {
        prev[shopId] = {
          buy: {},
          sell: { ...shop.sellPrices }
        };
        for (const st of shop.stock || []) {
          prev[shopId].buy[st.id] = st.price;
        }
      }
    }
    s.prevPrices = prev;

    const event = rollDailyEvent(isDay1);
    s.event = event;
    if (!isDay1) {
      s.dailySpecialty = MASTERY_CATS[randInt(0, MASTERY_CATS.length - 1)];
    }

    const week = Math.floor((s.day - 1) / 7) + 1;
    const season = getSeason(week);
    const quotaBonus = getQuotaBonus(s);
    s.shops = {};

    for (const b of BUILDINGS) {
      if (b.type !== 'shop') continue;
      const stock = [];
      for (const entry of b.sells) {
        if (entry.unlockWeek && week < entry.unlockWeek) continue;
        const item = ITEMS[entry.id];
        let mult = randFloat(0.85, 1.15);
        if (season.id === 'spring' && (entry.id === 'cloth' || entry.id === 'thread')) mult *= 0.90;
        if (season.id === 'autumn') mult *= 0.90;
        if (season.id === 'winter' && entry.id === 'wood') mult *= 1.20;
        if (event.id === 'caravan') mult *= 0.80;
        if (event.id === 'shortage' && (entry.id === 'ironIngot' || entry.id === 'steelIngot')) mult *= 1.25;
        if (s.disaster) {
          if (s.disaster.id === 'storm' && entry.id === 'wood') mult *= 1.30;
          if (s.disaster.id === 'flood' && (entry.id === 'ironIngot' || entry.id === 'steelIngot')) mult *= 1.35;
          if (s.disaster.id === 'blight' && (entry.id === 'cloth' || entry.id === 'silk')) mult *= 1.35;
          if (s.disaster.id === 'freeze' && entry.id === 'wood') mult *= 1.35;
        }
        let qty = randInt(entry.min, entry.max);
        if (s.disaster && s.disaster.id === 'blight' && (entry.id === 'cloth' || entry.id === 'silk')) {
          qty = Math.max(1, Math.floor(qty / 2));
        }
        const price = Math.max(1, Math.round(item.base * mult));
        stock.push({
          id: entry.id,
          qty,
          maxQty: entry.max,
          price,
          isBargain: price <= Math.round(item.base * 0.91)
        });
      }

      const prefPool = b.preferred.filter(id => ITEMS[id] && ITEMS[id].unlockWeek <= week);
      const demandIds = [];
      const wantCount = Math.min(prefPool.length, b.sellOnly ? 2 : 1 + (Math.random() < 0.55 ? 1 : 0));
      const shuffled = [...prefPool].sort(() => Math.random() - 0.5);
      for (let i = 0; i < wantCount; i++) demandIds.push(shuffled[i]);

      const sellPrices = {};
      for (const itemId of Object.keys(ITEMS)) {
        const item = ITEMS[itemId];
        if (item.unlockWeek > week) continue;
        if (!b.buysFilter(item)) continue;
        const isDemand = demandIds.includes(itemId);
        let mult;
        if (itemId === 'rawIron') {
          mult = randFloat(1.0, 1.2);
          if (event.id === 'shortage') mult *= 1.35;
          if (s.disaster && s.disaster.id === 'flood') mult *= 1.40;
        } else if (isDemand) {
          mult = 1.30 * (b.baseSellBonus || 1.0);
        } else {
          mult = randFloat(0.84, 0.98) * (b.baseSellBonus || 1.0);
        }
        if (item.kind === 'crafted') {
          if (season.id === 'summer' && (item.category === 'weapon' || item.category === 'armor')) mult *= 1.15;
          if (season.id === 'winter' && (item.category === 'clothes' || item.category === 'boots')) mult *= 1.25;
          if (event.id === 'tournament' && (item.category === 'weapon' || item.category === 'armor')) mult *= 1.35;
          if (event.id === 'royalBall' && (item.category === 'clothes' || item.id === 'royalBoots')) mult *= 1.35;
          if (event.id === 'festival') mult *= 1.15;
          if (s.disaster && s.disaster.id === 'freeze' && (item.category === 'clothes' || item.category === 'boots')) mult *= 1.45;
        }
        sellPrices[itemId] = Math.max(1, Math.round(item.base * mult));
      }

      s.shops[b.id] = {
        stock,
        demandIds,
        sellPrices,
        buyLeft: b.buyQuota + quotaBonus,
        buyMax: b.buyQuota + quotaBonus,
        rawIronLeft: (b.rawIronBonusLimit || 0) + (b.rawIronBonusLimit ? quotaBonus : 0)
      };
    }
  }

  function saveGame() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (e) { /* ignore */ }
  }

  function loadGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.gold === 'number' && parsed.shops) {
          return migrateState(parsed);
        }
      }
    } catch (e) { /* ignore */ }
    return null;
  }

  // =========================================================================
  // FX & TOASTS
  // =========================================================================
  function toast(msg) {
    const c = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => el.remove(), 3100);
  }

  function floatText(text, type = 'plus', event = null) {
    const layer = document.getElementById('fx-layer');
    const el = document.createElement('div');
    el.className = `float-text float-${type}`;
    el.textContent = text;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    if (event && event.clientX) {
      x = event.clientX;
      y = event.clientY - 12;
    }
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }

  function bumpGold() {
    const pill = document.querySelector('.gold-pill');
    if (!pill) return;
    pill.classList.remove('bump');
    void pill.offsetWidth;
    pill.classList.add('bump');
    setTimeout(() => pill.classList.remove('bump'), 200);
  }

  function spawnSparks(container, x, y, count = 12, colors = ['#ffe285', '#ff9d2e', '#ffffff']) {
    for (let i = 0; i < count; i++) {
      const sp = document.createElement('div');
      sp.className = 'spark';
      sp.style.left = `${x}px`;
      sp.style.top = `${y}px`;
      sp.style.background = colors[i % colors.length];
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const dist = 34 + Math.random() * 54;
      sp.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      sp.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
      container.appendChild(sp);
      setTimeout(() => sp.remove(), 600);
    }
  }

  function burstConfetti(count = 36) {
    const colors = ['#f5c34a', '#439b61', '#e35842', '#4281b5', '#b56ad6', '#fff3c4'];
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * 0.35;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'confetti';
      el.style.left = `${cx}px`;
      el.style.top = `${cy}px`;
      el.style.background = colors[i % colors.length];
      const angle = -Math.PI + Math.random() * Math.PI * 2;
      const dist = 120 + Math.random() * 280;
      el.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      el.style.setProperty('--dy', `${Math.sin(angle) * dist + 140}px`);
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1400);
    }
  }

  function showDayCurtain(dayNum, subText) {
    const curtain = document.getElementById('day-curtain');
    if (!curtain) return;
    document.getElementById('day-curtain-title').textContent = `Day ${dayNum}`;
    document.getElementById('day-curtain-sub').textContent = subText || 'A new morning dawns';
    curtain.classList.remove('hidden');
    curtain.style.animation = 'none';
    void curtain.offsetWidth;
    curtain.style.animation = '';
    setTimeout(() => curtain.classList.add('hidden'), 1180);
  }

  // =========================================================================
  // TIME & DAY ROLLOVER
  // =========================================================================
  function advanceHours(hours) {
    state.hour += hours;
    if (state.hour >= 24) {
      const daysPassed = Math.floor(state.hour / 24);
      state.hour = state.hour % 24;
      for (let i = 0; i < daysPassed; i++) {
        endDay();
        if (state.pendingSettlement || state.gameOver) break;
      }
    }
    updateHUD();
    renderMap();
    saveGame();
  }

  function waitUntilTomorrow() {
    if (state.gameOver || state.pendingSettlement) return;
    SFX.newDay();
    state.hour = 0;
    endDay();
    updateHUD();
    renderMap();
    saveGame();
  }

  function processApprenticeDailyWork() {
    if (!hasAnyActiveSpecialist()) return;
    if (state.apprenticeQueue.length > 0) {
      const idx = state.apprenticeQueue.findIndex(id => {
        const item = ITEMS[id];
        return item && hasActiveSpecialist(item.category) && canCraftWithRecipe(getEffectiveRecipe(item, true));
      });
      if (idx !== -1) {
        const itemId = state.apprenticeQueue.splice(idx, 1)[0];
        const item = ITEMS[itemId];
        const recipe = getEffectiveRecipe(item, true);
        for (const [mat, need] of Object.entries(recipe)) addInv(mat, -need);
        const refunds = rollRRRRefunds(item, false, recipe);
        addInv(makeItemKey(itemId, 'standard'), 1);
        gainMasteryAndJournal(item, false);
        state.stats.itemsCrafted += 1;
        toast(`Specialist auto-crafted 1 Standard ${item.name}!${refunds.length ? ` (Returned: ${refunds.join(', ')})` : ''}`);
      } else {
        toast('Specialist queue paused: missing materials or matching specialist.');
      }
    }
    for (const cat of MASTERY_CATS) {
      if ((state.specialists[cat] || 0) > 0) {
        state.specialists[cat] = Math.max(0, state.specialists[cat] - 1);
        if (state.specialists[cat] === 0) {
          const sp = getSpecialistForCategory(cat);
          toast(`${sp ? sp.name : cat}'s contract ended! Renew in Workshop (paid weekly in advance).`);
        }
      }
    }
  }

  function endDay() {
    const endingDay = state.day;
    const isWeekEnd = (endingDay % 7) === 0;

    // 1. Auction House fills, expirations, permit countdown & price history
    processAuctionHouseDaily();
    recordPriceHistory(state);
    if (state.auctionPermitDaysLeft > 0) {
      state.auctionPermitDaysLeft = Math.max(0, state.auctionPermitDaysLeft - 1);
      if (state.auctionPermitDaysLeft === 0) {
        toast("Merchant's Guild Permit expired! Renew in the Auction House (paid weekly in advance).");
      }
    }

    // 2. Specialists daily craft, assigned journals & upkeep countdowns
    processApprenticeDailyWork();
    processAssignedJournals();

    if (state.mineOwned && state.mineUpkeepDaysLeft > 0) {
      state.mineUpkeepDaysLeft = Math.max(0, state.mineUpkeepDaysLeft - 1);
      if (state.mineUpkeepDaysLeft === 0) toast('Mine weekly upkeep expired! Pay in advance at The Mine to reopen.');
    }
    if (getWeek(endingDay) >= 6 && state.forgeUpkeepDaysLeft > 0) {
      state.forgeUpkeepDaysLeft = Math.max(0, state.forgeUpkeepDaysLeft - 1);
      if (state.forgeUpkeepDaysLeft === 0) toast('Forge weekly upkeep expired! Pay in advance at The Forge to smelt.');
    }

    // 3. Bank investments (7-day Bond & Caravan Venture)
    if (state.bond) {
      state.bond.daysLeft -= 1;
      if (state.bond.daysLeft <= 0) {
        state.gold += state.bond.returnAmount;
        state.weekSales += Math.max(0, state.bond.returnAmount - state.bond.amount);
        toast(`Guild Bond matured! Received ${state.bond.returnAmount}g.`);
        state.bond = null;
      }
    }
    if (state.caravan) {
      state.caravan.daysLeft -= 1;
      if (state.caravan.daysLeft <= 0) {
        state.gold += state.caravan.returnAmount;
        const delta = state.caravan.returnAmount - state.caravan.amount;
        if (delta > 0) state.weekSales += delta;
        toast(`Trade Caravan returned with ${state.caravan.returnAmount}g!`);
        state.caravan = null;
      }
    }

    // 4. Mine daily cycle (paused if flood disaster or upkeep unpaid)
    if (state.mineOwned && state.miners > 0) {
      if (state.mineUpkeepDaysLeft <= 0) {
        toast('Mine is closed (unpaid weekly upkeep) — no ore delivered.');
      } else if (state.disaster && state.disaster.id === 'flood') {
        toast('Mine is flooded! No ore delivered until pumped out or flood passes.');
      } else {
        const totalWages = state.miners * MINER_WAGE;
        if (state.gold >= totalWages) {
          state.gold -= totalWages;
          state.weekPurchases += totalWages;
          const ore = state.miners * MINER_IRON_OUTPUT;
          addInv('rawIron', ore);
          toast(`Mine delivered ${ore} Raw Iron (-${totalWages}g wages)`);
        } else {
          toast('Not enough gold to pay miners today — no ore delivered.');
        }
      }
    }

    // 5. Disaster countdown
    if (state.disaster) {
      state.disaster.daysLeft -= 1;
      if (state.disaster.daysLeft <= 0) {
        const def = DISASTERS.find(d => d.id === state.disaster.id);
        state.disaster = null;
        if (def) toast(`${def.name} has finally passed!`);
      }
    }

    // 6. Focus regeneration (+100/day, cap 300)
    state.focus = Math.min(MAX_FOCUS, (state.focus || 0) + FOCUS_DAILY_REGEN);

    // 7. Settlement check (Day 7) — Rent = flat 100g + hired employee overhead!
    if (isWeekEnd) {
      const weekNum = getWeek(endingDay);
      const profit = state.weekSales - state.weekPurchases;
      const tax = profit > 0 ? Math.round(profit * TAX_RATE) : 0;
      const staffRent = getStaffRentOverhead(state);
      state.pendingSettlement = {
        week: weekNum,
        sales: state.weekSales,
        purchases: state.weekPurchases,
        profit,
        baseRent: RENT_AMOUNT,
        staffRent,
        rent: RENT_AMOUNT + staffRent,
        tax,
        billsPaid: false
      };
      openSettlementModal();
      return;
    }

    state.day += 1;
    rollDisaster(state);
    generateDailyMarkets(state, false);
    state.flashAuctions = generateFlashAuctions(state);
    state.visitor = rollDailyVisitor(state, false);
    showDayCurtain(state.day, state.disaster ? state.disaster.id.toUpperCase() + '!' : (state.event.id !== 'normal' ? state.event.title : 'Shops have restocked'));
    toast(`Day ${state.day}: ${state.event.title}`);
  }

  // =========================================================================
  // RENDERING — HUD & TOWN MAP
  // =========================================================================
  let currentParticleSeason = null;
  function renderSeasonParticles(seasonId) {
    if (currentParticleSeason === seasonId) return;
    currentParticleSeason = seasonId;
    const container = document.getElementById('season-particles');
    if (!container) return;
    container.innerHTML = '';
    const count = seasonId === 'winter' ? 24 : seasonId === 'autumn' ? 14 : seasonId === 'spring' ? 14 : 12;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = `s-particle ${seasonId}`;
      el.style.left = `${(Math.random() * 100).toFixed(1)}%`;
      el.style.setProperty('--dur', `${(7 + Math.random() * 8).toFixed(1)}s`);
      el.style.setProperty('--delay', `${(-Math.random() * 10).toFixed(1)}s`);
      el.style.setProperty('--sway', `${((Math.random() - 0.5) * 90).toFixed(0)}px`);
      container.appendChild(el);
    }
  }

  function getIconGlowClass(quality, enchant) {
    if (enchant >= 3) return 'glow-e3';
    if (enchant === 2) return 'glow-e2';
    if (enchant === 1) return 'glow-e1';
    if (quality === 'masterwork') return 'glow-masterwork';
    if (quality === 'fine') return 'glow-fine';
    return '';
  }

  function updateTimeTint() {
    const tint = document.getElementById('time-tint');
    const appEl = document.getElementById('app');
    if (!tint) return;
    tint.className = 'time-tint';
    let phase = 'morning';
    if (state.hour >= 19) { tint.classList.add('night'); phase = 'night'; }
    else if (state.hour >= 15) { tint.classList.add('dusk'); phase = 'dusk'; }
    else if (state.hour >= 10) { tint.classList.add('afternoon'); phase = 'afternoon'; }
    if (appEl) appEl.dataset.time = phase;
  }

  function updateHUD() {
    const week = getWeek();
    const daysLeft = 7 - getDayInWeek() + 1;
    const estTax = getEstimatedTax();
    const estTotal = getTotalRentDue() + estTax;

    const season = getSeason(week);
    const appEl = document.getElementById('app');
    if (appEl) appEl.dataset.season = season.id;
    renderSeasonParticles(season.id);

    document.getElementById('hud-week-label').textContent = `Week ${week} • ${season.icon} ${season.name}`;
    document.getElementById('hud-gold').textContent = `${state.gold}g`;
    document.getElementById('hud-day').textContent = `Day ${state.day}`;
    document.getElementById('hud-hour').textContent = `${String(state.hour).padStart(2, '0')}:00`;
    document.getElementById('day-bar-fill').style.width = `${Math.min(100, (state.hour / 24) * 100)}%`;

    document.getElementById('hud-rent-due').textContent = `Bills: ${estTotal}g`;
    document.getElementById('hud-days-left').textContent = `(${daysLeft}d)`;
    document.getElementById('hud-tax-pill').classList.toggle('warn', daysLeft <= 2 && state.gold < estTotal);

    const focusEl = document.getElementById('hud-focus');
    if (focusEl) focusEl.textContent = `${state.focus || 0}/${MAX_FOCUS}`;

    const ahBadge = document.getElementById('auction-badge');
    if (ahBadge && state.auction) {
      const totalOrders = state.auction.sellOrders.length + state.auction.buyOrders.length;
      ahBadge.textContent = totalOrders;
      ahBadge.classList.toggle('hidden', totalOrders === 0);
    }

    const charterBtn = document.getElementById('btn-charter');
    const charterText = document.getElementById('hud-charter');
    charterBtn.classList.remove('ready', 'won');
    if (state.charterOwned) {
      charterText.textContent = 'Guild Master';
      charterBtn.classList.add('won');
    } else if (state.gold >= CHARTER_COST) {
      charterText.textContent = `Buy Charter!`;
      charterBtn.classList.add('ready');
    } else {
      charterText.textContent = `${state.gold} / ${CHARTER_COST}g`;
    }

    document.getElementById('bag-count').textContent = totalBagItems();
    document.getElementById('btn-sound').textContent = state.muted ? '🔇' : '🔊';

    const eventRibbon = document.getElementById('event-ribbon');
    if (state.event && state.event.id !== 'normal') {
      eventRibbon.textContent = `${state.event.title}: ${state.event.desc}`;
      eventRibbon.className = `event-ribbon ${state.event.tone}`;
    } else {
      eventRibbon.className = 'event-ribbon hidden';
    }

    const ribbon = document.getElementById('loan-ribbon');
    if (state.loan) {
      const weeksLeft = (state.loan.forecloseAt || 10) - state.loan.weeksElapsed;
      ribbon.textContent = `Bank Loan: ${state.loan.balance}g owed • ${weeksLeft} wk${weeksLeft === 1 ? '' : 's'} until foreclosure`;
      ribbon.classList.remove('hidden');
    } else {
      ribbon.classList.add('hidden');
    }

    updateTimeTint();
    renderDisasterUI();
    renderVisitorFab();
  }

  function renderMap() {
    const container = document.getElementById('map-nodes');
    container.innerHTML = '';
    const week = getWeek();

    BUILDINGS.forEach((b, idx) => {
      const bankDisabled = b.id === 'bank' && state.difficulty === 'selfMade';
      const locked = week < b.unlockWeek || bankDisabled;
      const btn = document.createElement('button');
      const wsUpgraded = b.id === 'workshop' && ((state.upgrades?.anvil || 1) >= 2 || (state.upgrades?.cart || 1) >= 2);
      btn.className = `map-node ${b.type} ${wsUpgraded ? 'upgraded' : ''} ${locked ? 'locked' : ''}`;
      btn.style.left = `${b.x}%`;
      btn.style.top = `${b.y}%`;

      let tooltip = bankDisabled ? 'Disabled in Self-Made mode' : (locked ? `Unlocks in Week ${b.unlockWeek}` : b.name);
      let badges = '';
      if (bankDisabled) {
        badges += `<span class="node-badge badge-lock">No Bank</span>`;
      } else if (locked) {
        badges += `<span class="node-badge badge-lock">Wk ${b.unlockWeek}</span>`;
      } else if (b.type === 'shop' && state.shops[b.id]) {
        const shop = state.shops[b.id];
        if (shop.demandIds.length > 0 && shop.buyLeft > 0) {
          const names = shop.demandIds.map(id => ITEMS[id].name).join(', ');
          tooltip += ` • Demand: ${names}`;
          badges += `<span class="node-badge badge-demand">★ Demand</span>`;
        }
        const deals = shop.stock.filter(s => s.isBargain && s.qty > 0);
        if (deals.length > 0) {
          tooltip += ` • Deal: ${deals.map(d => ITEMS[d.id].name).join(', ')}`;
          badges += `<span class="node-badge badge-bargain">Deal</span>`;
        }
      } else if (b.id === 'mine' && state.mineOwned) {
        if (state.disaster && state.disaster.id === 'flood') {
          badges += `<span class="node-badge badge-demand">⚠ Flooded</span>`;
        } else if ((state.mineUpkeepDaysLeft || 0) <= 0) {
          badges += `<span class="node-badge badge-lock">Unpaid</span>`;
        }
      } else if (b.id === 'forge' && (state.forgeUpkeepDaysLeft || 0) <= 0) {
        badges += `<span class="node-badge badge-lock">Unpaid</span>`;
      } else if (b.type === 'workshop') {
        const craftableCount = CRAFTED_IDS.filter(id => ITEMS[id].unlockWeek <= week && canCraft(id)).length;
        const contractReady = state.contracts.some(c => !c.done && getTotalBaseItemQty(c.itemId) >= c.qty);
        if (contractReady) {
          badges += `<span class="node-badge badge-contract">📜 Turn In!</span>`;
        }
        if (craftableCount > 0) {
          badges += `<span class="node-badge badge-ready">${craftableCount} Ready</span>`;
        }
        const specCnt = getActiveSpecialistCount();
        if (specCnt > 0) {
          tooltip += ` • ${specCnt} specialist${specCnt === 1 ? '' : 's'} active`;
        }
      }

      btn.title = tooltip;
      const keyLabel = idx < 9 ? `<span class="node-key">${idx + 1}</span>` : '';

      const showSmoke = !locked && (b.id === 'workshop' || (b.id === 'forge' && (state.forgeUpkeepDaysLeft || 0) > 0));
      const smokeHtml = showSmoke ? `<span class="smoke-puff" aria-hidden="true"></span><span class="smoke-puff puff-2" aria-hidden="true"></span>` : '';

      btn.innerHTML = `
        <div class="node-card">
          ${smokeHtml}
          ${!locked ? keyLabel : ''}
          ${badges ? `<div class="node-badges">${badges}</div>` : ''}
          ${ICONS[b.id] || ''}
        </div>
        <span class="node-label">${b.name}</span>
        <span class="node-sub">${locked ? `Unlocks Week ${b.unlockWeek}` : b.sub}</span>
      `;

      btn.addEventListener('click', () => {
        if (state.gameOver || state.pendingSettlement) return;
        if (locked) {
          SFX.error();
          toast(`${b.name} unlocks in Week ${b.unlockWeek}!`);
          return;
        }
        SFX.open();
        openBuilding(b.id);
      });

      container.appendChild(btn);
    });
  }

  // =========================================================================
  // MODALS
  // =========================================================================
  function stopCraftLoop() {
    if (craftRaf) {
      cancelAnimationFrame(craftRaf);
      craftRaf = null;
    }
  }

  function openModal(title, subtitle, iconHtml, bodyHtml, compact = false) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-subtitle').textContent = subtitle || '';
    document.getElementById('modal-icon').innerHTML = iconHtml || '';
    document.getElementById('modal-body').innerHTML = bodyHtml;
    const win = document.getElementById('modal-window');
    win.classList.toggle('compact', compact);
    win.dataset.building = activeModal || '';
    document.getElementById('modal-backdrop').classList.remove('hidden');
  }

  function closeModal() {
    if (state.pendingSettlement || state.gameOver) return;
    stopCraftLoop();
    activeModal = null;
    activeCraft = null;
    document.getElementById('modal-backdrop').classList.add('hidden');
  }

  function openBuilding(id) {
    activeModal = id;
    const b = BUILDINGS.find(x => x.id === id);
    if (!b) return;
    if (b.type === 'shop') renderShopModal(b);
    else if (b.type === 'workshop') renderWorkshopModal();
    else if (b.type === 'bank') renderBankModal();
    else if (b.type === 'mine') renderMineModal();
    else if (b.type === 'forge') renderForgeModal();
  }

  // =========================================================================
  // SHOP WINDOW (Bulk Buy/Sell, Quality Tiers, Price Trends)
  // =========================================================================
  function renderTrendArrow(prevPrice, currPrice, higherIsGood = true) {
    if (!prevPrice || prevPrice === currPrice) return '';
    const up = currPrice > prevPrice;
    if (up) {
      return `<span class="${higherIsGood ? 'trend-up' : 'trend-down'}" title="Yesterday: ${prevPrice}g">↑</span>`;
    }
    return `<span class="${higherIsGood ? 'trend-down' : 'trend-up'}" title="Yesterday: ${prevPrice}g">↓</span>`;
  }

  function renderShopModal(b) {
    const shop = state.shops[b.id];
    const prevShop = state.prevPrices[b.id] || { buy: {}, sell: {} };
    const week = getWeek();
    const demandNames = shop.demandIds.map(id => ITEMS[id].name).join(', ');
    const buyMax = shop.buyMax || (b.buyQuota + getQuotaBonus());

    const sellableKeys = Object.keys(state.inventory).filter(key => {
      const { id } = parseItemKey(key);
      return ITEMS[id] && state.inventory[key] > 0 && shop.sellPrices[id] !== undefined;
    }).sort((a, bKey) => {
      const pa = getSellPriceForKey(shop, a);
      const pb = getSellPriceForKey(shop, bKey);
      return pb - pa;
    });

    const sellRows = sellableKeys.length === 0
      ? `<div class="empty-state">You don't have any items this shop wants to buy right now.</div>`
      : sellableKeys.map(key => {
          const { id, quality, enchant } = parseItemKey(key);
          const item = ITEMS[id];
          const qty = state.inventory[key];
          const price = getSellPriceForKey(shop, key);
          const isDemand = shop.demandIds.includes(id);
          const isRawIron = id === 'rawIron';
          const quotaLeft = isRawIron ? shop.rawIronLeft : shop.buyLeft;
          const canSellQty = Math.min(qty, quotaLeft);
          const canSell = canSellQty > 0;
          const baseRef = Math.round(item.base * getItemValueMult(quality, enchant));
          const diff = price - baseRef;
          const diffLabel = diff > 0 ? `+${diff}g vs base` : diff < 0 ? `${diff}g vs base` : 'base price';
          const prevBase = prevShop.sell[id];
          const prevScaled = prevBase ? Math.round(prevBase * getItemValueMult(quality, enchant)) : null;

          return `
            <div class="item-row ${isDemand ? 'demand' : ''}">
              <div class="item-icon-box ${getIconGlowClass(quality, enchant)}">${ICONS[id]}</div>
              <div class="item-info">
                <div class="item-name-line">
                  <span class="item-name">${item.name}</span>
                  ${getItemDisplayTags(quality, enchant)}
                  ${isDemand ? `<span class="tag tag-demand">High Demand</span>` : ''}
                  ${isRawIron ? `<span class="tag tag-high">Ore Quota</span>` : ''}
                </div>
                <div class="item-meta">Owned: <strong>${qty}</strong> • ${diffLabel}</div>
              </div>
              <div class="item-actions">
                <span class="price-tag good">${price}g${renderTrendArrow(prevScaled, price, true)}</span>
                <div class="action-btn-group">
                  <button class="btn btn-green btn-sm" data-sell="${key}" data-qty="1" ${canSell ? '' : 'disabled'}>
                    ${canSell ? 'Sell 1' : 'Limit'}
                  </button>
                  ${canSellQty > 1 ? `<button class="btn btn-gold btn-sm" data-sell="${key}" data-qty="${canSellQty}">All (${canSellQty})</button>` : ''}
                </div>
              </div>
            </div>
          `;
        }).join('');

    const buyRows = shop.stock.map(entry => {
      const item = ITEMS[entry.id];
      const soldOut = entry.qty <= 0;
      const affordQty = Math.floor(state.gold / entry.price);
      const maxBuy = Math.min(entry.qty, affordQty);
      const canAfford = maxBuy >= 1;
      const prevBuy = prevShop.buy[entry.id];

      return `
        <div class="item-row ${entry.isBargain ? 'bargain' : ''} ${soldOut ? 'sold-out' : ''}">
          <div class="item-icon-box">${ICONS[entry.id]}</div>
          <div class="item-info">
            <div class="item-name-line">
              <span class="item-name">${item.name}</span>
              ${entry.isBargain ? `<span class="tag tag-bargain">Bargain!</span>` : ''}
              ${item.unlockWeek >= 3 ? `<span class="tag tag-tier">Wk ${item.unlockWeek}</span>` : ''}
            </div>
            <div class="item-meta">Stock: <strong>${entry.qty}</strong> • Base: ${item.base}g</div>
          </div>
          <div class="item-actions">
            <span class="price-tag ${entry.isBargain ? 'good' : entry.price > item.base * 1.08 ? 'pricey' : ''}">${entry.price}g${renderTrendArrow(prevBuy, entry.price, false)}</span>
            <div class="action-btn-group">
              <button class="btn btn-blue btn-sm" data-buy="${entry.id}" data-qty="1" ${(!soldOut && canAfford) ? '' : 'disabled'}>
                ${soldOut ? 'Sold Out' : canAfford ? 'Buy 1' : 'Too Pricey'}
              </button>
              ${maxBuy > 1 ? `<button class="btn btn-parchment btn-sm" data-buy="${entry.id}" data-qty="${maxBuy}">All (${maxBuy})</button>` : ''}
            </div>
          </div>
        </div>
      `;
    }).join('');

    const banner = `
      <div class="shop-banner">
        <span>${demandNames ? `★ Paying <strong>+30%</strong> High Demand for: <strong>${demandNames}</strong>` : 'Trading open for business.'}</span>
        ${b.sellOnly ? `<span class="tag tag-high">Sell-Only Specialty (+${Math.round((b.baseSellBonus - 1) * 100)}%)</span>` : ''}
      </div>
    `;

    const body = `
      ${banner}
      <div class="shop-split ${b.sellOnly ? 'single-col' : ''}">
        <section class="shop-pane pane-sell">
          <div class="pane-head">
            <span>← Sell to Shop</span>
            <span class="quota-pill">${shop.buyLeft} / ${buyMax} left${b.rawIronBonusLimit && week >= 5 ? ` • Ore: ${shop.rawIronLeft}` : ''}</span>
          </div>
          <div class="item-list">${sellRows}</div>
        </section>
        ${b.sellOnly ? '' : `
          <section class="shop-pane pane-buy">
            <div class="pane-head">
              <span>Buy from Shop →</span>
              <span class="quota-pill">Gold: ${state.gold}g</span>
            </div>
            <div class="item-list">${buyRows}</div>
          </section>
        `}
      </div>
    `;

    openModal(b.name, b.sub, ICONS[b.id], body, b.sellOnly);

    document.querySelectorAll('[data-sell]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const key = btn.dataset.sell;
        const { id } = parseItemKey(key);
        const reqQty = Number(btn.dataset.qty) || 1;
        const isRawIron = id === 'rawIron';
        const quotaLeft = isRawIron ? shop.rawIronLeft : shop.buyLeft;
        const qty = Math.min(reqQty, quotaLeft, getInvQty(key));
        if (qty <= 0) { SFX.error(); return; }
        const total = getSellPriceForKey(shop, key) * qty;
        addInv(key, -qty);
        state.gold += total;
        state.weekSales += total;
        state.stats.totalEarned += total;
        trackBestSale(total);
        if (isRawIron) shop.rawIronLeft -= qty;
        else shop.buyLeft -= qty;
        SFX.sell();
        floatText(`+${total}g`, 'plus', e);
        bumpGold();
        updateHUD();
        renderMap();
        renderShopModal(b);
        saveGame();
      });
    });

    document.querySelectorAll('[data-buy]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.dataset.buy;
        const reqQty = Number(btn.dataset.qty) || 1;
        const entry = shop.stock.find(s => s.id === id);
        if (!entry) return;
        const qty = Math.min(reqQty, entry.qty, Math.floor(state.gold / entry.price));
        if (qty <= 0) { SFX.error(); return; }
        const total = entry.price * qty;
        state.gold -= total;
        state.weekPurchases += total;
        entry.qty -= qty;
        addInv(id, qty);
        SFX.buy();
        floatText(`-${total}g`, 'minus', e);
        bumpGold();
        updateHUD();
        renderMap();
        renderShopModal(b);
        saveGame();
      });
    });
  }

  // =========================================================================
  // WORKSHOP: RECIPES, APPRENTICE (PAID WEEKLY IN ADVANCE), UPGRADES, CONTRACTS
  // =========================================================================
  function canCraft(itemId) {
    const item = ITEMS[itemId];
    if (!item || !item.recipe) return false;
    return canCraftWithRecipe(getEffectiveRecipe(item, false));
  }

  function getRecipeMatCost(itemId) {
    return Object.entries(ITEMS[itemId].recipe).reduce((sum, [mat, need]) => sum + ITEMS[mat].base * need, 0);
  }

  function getBestSellOffer(itemKey) {
    const { id } = parseItemKey(itemKey);
    let best = { price: 0, shopName: '' };
    const week = getWeek();
    for (const b of BUILDINGS) {
      if (b.type !== 'shop' || week < b.unlockWeek) continue;
      const shop = state.shops[b.id];
      if (!shop || shop.sellPrices[id] === undefined) continue;
      const p = getSellPriceForKey(shop, itemKey);
      if (p > best.price) best = { price: p, shopName: b.name };
    }
    return best;
  }

  function renderWorkshopTabs() {
    const readyContracts = state.contracts.filter(c => !c.done && getTotalBaseItemQty(c.itemId) >= c.qty).length;
    const fullJournals = MASTERY_CATS.filter(cat => (state.journals[cat] || 0) >= 100).length;
    return `
      <div class="modal-tabs">
        <button class="tab-btn ${workshopTab === 'recipes' ? 'active' : ''}" data-ws-tab="recipes">
          ⚒ Recipes
        </button>
        <button class="tab-btn ${workshopTab === 'mastery' ? 'active' : ''}" data-ws-tab="mastery">
          📘 Mastery &amp; Journals
          ${fullJournals > 0 ? `<span class="tab-badge">${fullJournals}</span>` : ''}
        </button>
        <button class="tab-btn ${workshopTab === 'staff' ? 'active' : ''}" data-ws-tab="staff">
          🧑‍🔧 Staff, Tools &amp; Upgrades
          ${getActiveSpecialistCount() > 0 ? `<span class="tab-badge">${getActiveSpecialistCount()}</span>` : ''}
        </button>
        <button class="tab-btn ${workshopTab === 'contracts' ? 'active' : ''}" data-ws-tab="contracts">
          📜 Contracts
          ${readyContracts > 0 ? `<span class="tab-badge">${readyContracts}</span>` : ''}
        </button>
      </div>
    `;
  }

  function wireWorkshopTabs() {
    document.querySelectorAll('[data-ws-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        SFX.click();
        workshopTab = btn.dataset.wsTab;
        renderWorkshopModal();
      });
    });
  }

  function renderWorkshopModal() {
    const week = getWeek();
    let content = '';

    if (workshopTab === 'recipes') {
      const tiers = [
        { tier: 1, title: 'Starter Crafts (Week 1)', unlockWeek: 1 },
        { tier: 2, title: 'Barracks Gear (Week 3)', unlockWeek: 3 },
        { tier: 3, title: 'Royal Castle Clothes (Week 4)', unlockWeek: 4 }
      ];

      content += `
        <div class="focus-toggle-bar">
          <label class="focus-toggle-label">
            <input type="checkbox" id="toggle-use-focus" ${useFocus ? 'checked' : ''} />
            <span>✦ Use Focus (Available: <strong>${state.focus}/${MAX_FOCUS}</strong>)</span>
          </label>
          <span>Specialty: <strong>${CAT_LABELS[state.dailySpecialty]} (+12% RRR)</strong> • Focus adds <strong>+25% RRR</strong>, <strong>-1h time</strong> &amp; easier Masterwork</span>
        </div>
      `;

      for (const t of tiers) {
        if (week < t.unlockWeek) continue;
        const list = CRAFTED_IDS.filter(id => ITEMS[id].tier === t.tier);
        content += `<div class="tier-heading">${t.title}</div><div class="recipe-grid">`;
        for (const id of list) {
          const item = ITEMS[id];
          const manualRecipe = getEffectiveRecipe(item, false);
          const autoRecipe = getEffectiveRecipe(item, true);
          const okManual = canCraftWithRecipe(manualRecipe);
          const okAuto = canCraftWithRecipe(autoRecipe);
          const hasSpec = hasActiveSpecialist(item.category);
          const fCost = getFocusCost(item);
          const willFocus = useFocus && state.focus >= fCost;
          const hrsManual = getEffectiveCraftHours(item, { isAuto: false, useFocusFlag: willFocus });
          const hrsAuto = getEffectiveCraftHours(item, { isAuto: true, useFocusFlag: willFocus });
          const matCost = Object.entries(manualRecipe).reduce((s, [m, n]) => s + ITEMS[m].base * n, 0);
          const best = getBestSellOffer(id);
          const rrrPct = Math.round(getEffectiveRRR(item.category, willFocus, item.style) * 100);
          const isSpecialty = state.dailySpecialty === item.category;
          const chips = Object.entries(manualRecipe).map(([mat, need]) => {
            const have = getInvQty(mat);
            return `<span class="mat-chip ${have >= need ? 'ok' : 'miss'}">${ITEMS[mat].name} ${have}/${need}</span>`;
          }).join('');

          content += `
            <div class="recipe-card ${okManual ? 'craftable' : ''}">
              <div class="recipe-top">
                <div class="item-icon-box">${ICONS[id]}</div>
                <div>
                  <div class="recipe-title">${item.name} ${isSpecialty ? '<span class="tag tag-bargain">+12% RRR</span>' : ''}</div>
                  <div class="recipe-time">⏱ ${hrsManual}h • RRR ${rrrPct}%${willFocus ? ` • ${fCost}✦` : ''}</div>
                </div>
              </div>
              <div class="recipe-mats">${chips}</div>
              <div class="recipe-value">
                <span>Mat ~${matCost}g</span>
                <span class="best-price">Best: ${best.price}g (${best.shopName})</span>
              </div>
              <div class="recipe-actions">
                <button class="btn ${okManual ? 'btn-gold' : 'btn-parchment'} btn-sm" data-craft="${id}" ${okManual ? '' : 'disabled'}>
                  ${okManual ? `Craft (${hrsManual}h)` : 'Missing Mats'}
                </button>
                ${hasSpec ? `
                  <button class="btn btn-blue btn-sm" data-autocraft="${id}" data-batch="1" ${okAuto ? '' : 'disabled'} title="Specialist auto-crafts 1 Standard (${hrsAuto}h)">
                    Auto (${hrsAuto}h)
                  </button>
                  <button class="btn btn-parchment btn-sm" data-autocraft="${id}" data-batch="3" ${Object.entries(autoRecipe).every(([m, n]) => getInvQty(m) >= n * 3) ? '' : 'disabled'} title="Batch auto-craft 3 Standard">
                    ×3
                  </button>
                  <button class="btn btn-parchment btn-sm" data-queue="${id}" ${state.apprenticeQueue.length < APPRENTICE_QUEUE_MAX ? '' : 'disabled'} title="Queue for daily auto-craft">
                    +Q
                  </button>
                ` : ''}
              </div>
            </div>
          `;
        }
        content += `</div>`;
      }
    } else if (workshopTab === 'mastery') {
      const essenceQty = getInvQty('arcaneEssence');
      const hasAnySpec = hasAnyActiveSpecialist();
      const enchantableKeys = Object.keys(state.inventory).filter(k => {
        const { id, enchant } = parseItemKey(k);
        return state.inventory[k] > 0 && ITEMS[id] && ITEMS[id].kind === 'crafted' && enchant < 3;
      });

      content = `
        <div class="shop-banner">
          <span>Today's Specialty: <strong>${CAT_LABELS[state.dailySpecialty]} (+12% Resource Return Rate)</strong> • Max RRR cap: 50%</span>
        </div>
        <div class="panel-grid">
          ${MASTERY_CATS.map(cat => {
            const p = getMasteryProgress(cat);
            const jPct = state.journals[cat] || 0;
            const assignedCount = (state.assignedJournals || []).filter(c => c === cat).length;
            const rrrPct = Math.round((p.lv - 1) * 3);
            const effPct = (p.lv - 1) * 6;
            return `
              <div class="mastery-card journal-card ${jPct >= 100 ? 'full' : ''}">
                <div class="mastery-head">
                  <h4>${CAT_LABELS[cat]} Mastery</h4>
                  <span class="rrr-badge">Lv. ${p.lv} / 5</span>
                </div>
                <div class="xp-bar"><div class="xp-bar-fill" style="width:${p.pct}%"></div></div>
                <div class="item-meta">XP: ${p.xp} / ${p.next} • +${rrrPct}% RRR • -${effPct}% Focus cost</div>
                <div style="margin-top:4px;">
                  <div class="recipe-time" style="margin-bottom:3px;">Craft Journal: ${jPct}%${assignedCount ? ` (${assignedCount} with Specialist)` : ''}</div>
                  <div class="xp-bar"><div class="journal-bar-fill" style="width:${jPct}%"></div></div>
                </div>
                <button class="btn ${jPct >= 100 && hasAnySpec ? 'btn-gold' : 'btn-parchment'} btn-sm" data-assign-journal="${cat}" ${(jPct >= 100 && hasAnySpec) ? '' : 'disabled'}>
                  ${jPct < 100 ? 'Fill by Crafting' : hasAnySpec ? 'Give to Specialist (1d)' : 'Hire Specialist First'}
                </button>
              </div>
            `;
          }).join('')}
        </div>
        <div class="tier-heading" style="margin-top:16px;">✨ Enchant Gear (Arcane Essence: ${essenceQty})</div>
        ${enchantableKeys.length === 0
          ? `<div class="empty-state">Craft gear first, then buy <strong>Arcane Essence</strong> at the Market or Tailor to enchant it (.1 +35%, .2 +75%, .3 +125%).</div>`
          : `<div class="bag-grid">
              ${enchantableKeys.map(key => {
                const { id, quality, enchant } = parseItemKey(key);
                const item = ITEMS[id];
                return `
                  <div class="bag-card">
                    <div class="item-icon-box">${ICONS[id]}</div>
                    <div>
                      <strong>${item.name} ${getItemDisplayTags(quality, enchant)}</strong>
                      <span>Qty: ${state.inventory[key]} → .${enchant + 1}</span>
                      <button class="btn btn-blue btn-sm enchant-btn" data-enchant="${key}" ${essenceQty > 0 ? '' : 'disabled'}>
                        Enchant (1 Essence)
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>`
        }
      `;
    } else if (workshopTab === 'staff') {
      const anvilLv = state.upgrades.anvil;
      const cartLv = state.upgrades.cart;
      const specCount = getActiveSpecialistCount();

      content = `
        <div class="shop-banner">
          <span>Hire <strong>Specialized Employees</strong> (paid weekly in advance). Each adds <strong>+${RENT_PER_SPECIALIST}g</strong> to Day 7 rent while active. <strong>Auto-craft uses real time</strong> (reduced by Swift &amp; Focus).</span>
        </div>
        <div class="panel-grid">
          ${SPECIALISTS.map(sp => {
            const days = state.specialists[sp.category] || 0;
            const skillCls = sp.skill === 'swift' ? 'skill-tag-swift' : 'skill-tag-thrifty';
            return `
              <div class="info-card">
                <div class="contract-head">
                  <div class="portrait-circle sm">${PORTRAITS[sp.id] || ''}</div>
                  <div style="flex:1;">
                    <div class="mastery-head">
                      <h3 style="font-size:14px;">${sp.name}</h3>
                      <span class="tag ${skillCls}">${sp.skill.toUpperCase()}</span>
                    </div>
                    <div class="item-meta" style="font-style:italic;">${sp.quote}</div>
                  </div>
                </div>
                <div class="recipe-time">${sp.desc} • <strong>${sp.skillLabel}</strong></div>
                <div class="summary-row">
                  <span>Status:</span>
                  <span>${days > 0 ? `<strong style="color:var(--green);">${days}d left</strong>` : 'Not hired'}</span>
                </div>
                <button class="btn ${days > 0 ? 'btn-blue' : 'btn-gold'} btn-sm" data-hire-spec="${sp.category}" ${state.gold >= sp.cost ? '' : 'disabled'}>
                  ${days > 0 ? `Renew +7d (${sp.cost}g upfront)` : `Hire 7d (${sp.cost}g upfront)`}
                </button>
              </div>
            `;
          }).join('')}
        </div>

        ${specCount > 0 ? `
          <div class="summary-box" style="margin-top:12px;">
            <div class="recipe-time">Daily Auto-Craft Queue (${state.apprenticeQueue.length} / ${APPRENTICE_QUEUE_MAX}) — crafts 1 matching item each night:</div>
            <div class="queue-list">
              ${state.apprenticeQueue.length === 0
                ? `<span class="item-meta">Queue empty. Click <strong>+Q</strong> on recipes with an active specialist.</span>`
                : state.apprenticeQueue.map((id, i) => `<span class="queue-chip">${ITEMS[id].name} <button data-unqueue="${i}">✕</button></span>`).join('')
              }
            </div>
          </div>
        ` : ''}

        <div class="tier-heading" style="margin-top:16px;">🛠 Crafting Tools (Durability &amp; Bonuses)</div>
        <div class="panel-grid">
          ${TOOLS_DATA.map(t => {
            const st = state.tools[t.id] || { owned: false, durability: 0, tier: 1 };
            const info = getToolForStyle(t.style);
            const tier = info ? info.tier : 1;
            const maxDur = info ? info.def.maxDurability : t.maxDurability;
            const rrrPct = info ? Math.round(info.def.rrrBonus * 100) : 8;
            const tierLabel = info ? info.def.tierLabel : 'Iron';
            const upCost = info ? info.def.upCost : 0;
            const pct = st.owned ? Math.round((st.durability / maxDur) * 100) : 0;
            const canRepair = st.owned && st.durability < maxDur && state.gold >= t.repairCost && getInvQty(t.repairMat) >= 1;
            return `
              <div class="info-card">
                <div class="mastery-head">
                  <h3 style="font-size:15px;">${t.name}</h3>
                  ${st.owned ? `<span class="tag tag-tier">${tierLabel}</span>` : ''}
                </div>
                <div class="item-meta">+${rrrPct}% RRR • Wider sweet-spot ring (${t.style} crafts)</div>
                ${st.owned ? `
                  <div class="dura-bar"><div class="dura-fill ${pct <= 25 ? 'low' : ''}" style="width:${pct}%"></div></div>
                  <div class="recipe-time">Durability: ${st.durability} / ${maxDur}</div>
                  <div class="reprice-group">
                    <button class="btn btn-green btn-sm" data-repair-tool="${t.id}" ${canRepair ? '' : 'disabled'}>
                      ${st.durability >= maxDur ? 'Full' : `Repair (${t.repairCost}g)`}
                    </button>
                    ${tier < 3 ? `<button class="btn btn-gold btn-sm" data-upgrade-tool="${t.id}" ${state.gold >= upCost ? '' : 'disabled'}>Upgrade (${upCost}g)</button>` : ''}
                  </div>
                ` : `
                  <button class="btn btn-gold btn-sm" data-buy-tool="${t.id}" ${state.gold >= t.buyCost ? '' : 'disabled'}>
                    Buy (${t.buyCost}g)
                  </button>
                `}
              </div>
            `;
          }).join('')}
        </div>

        <div class="tier-heading" style="margin-top:16px;">🏛 Workshop Upgrades</div>
        <div class="panel-grid">
          <div class="info-card">
            <h3>🔨 Better Anvil &amp; Loom</h3>
            <div class="stat-big">Level ${anvilLv} / 3</div>
            <div class="item-meta">Reduces craft time by <strong>1h/level</strong> &amp; widens the green timing ring!</div>
            <button class="btn btn-gold btn-sm" id="btn-up-anvil" ${(anvilLv < 3 && state.gold >= getAnvilUpgradeCost(anvilLv)) ? '' : 'disabled'}>
              ${anvilLv >= 3 ? 'Max Level' : `Upgrade (${getAnvilUpgradeCost(anvilLv)}g)`}
            </button>
          </div>
          <div class="info-card">
            <h3>🛒 Bigger Cart &amp; Reputation</h3>
            <div class="stat-big">Level ${cartLv} / 3</div>
            <div class="item-meta">Expands every shop's daily buy quota by <strong>+3 items/level</strong>!</div>
            <button class="btn btn-gold btn-sm" id="btn-up-cart" ${(cartLv < 3 && state.gold >= getCartUpgradeCost(cartLv)) ? '' : 'disabled'}>
              ${cartLv >= 3 ? 'Max Level' : `Upgrade (${getCartUpgradeCost(cartLv)}g)`}
            </button>
          </div>
        </div>
      `;
    } else if (workshopTab === 'contracts') {
      content = `
        <div class="shop-banner">
          <span>📜 Complete weekly guild orders before Day ${Math.ceil(state.day / 7) * 7} ends for a huge bonus payout! Any quality counts.</span>
        </div>
        <div class="panel-grid">
          ${state.contracts.map(c => {
            const item = ITEMS[c.itemId];
            const have = getTotalBaseItemQty(c.itemId);
            const canTurnIn = !c.done && have >= c.qty;
            return `
              <div class="contract-card ${c.done ? 'done' : canTurnIn ? 'ready' : ''}">
                <div class="contract-head">
                  <div class="item-icon-box">${ICONS[c.itemId]}</div>
                  <div>
                    <h3 style="margin:0; font-family:'Cinzel',serif; font-size:16px;">${c.qty}× ${item.name}</h3>
                    <div class="item-meta">In bag: <strong>${have} / ${c.qty}</strong></div>
                  </div>
                </div>
                <div class="contract-reward">Reward: ${c.reward}g <span class="item-meta">(+${c.bounty}g bonus!)</span></div>
                <button class="btn ${canTurnIn ? 'btn-green' : 'btn-parchment'}" data-deliver="${c.id}" ${canTurnIn ? '' : 'disabled'}>
                  ${c.done ? '✓ Delivered' : canTurnIn ? 'Deliver Order' : 'Not Enough Items'}
                </button>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    openModal('Your Workshop', `Day ${state.day} • ${String(state.hour).padStart(2, '0')}:00`, ICONS.workshop, renderWorkshopTabs() + content);
    wireWorkshopTabs();

    const focusToggle = document.getElementById('toggle-use-focus');
    if (focusToggle) {
      focusToggle.addEventListener('change', () => {
        useFocus = focusToggle.checked;
        SFX.click();
        renderWorkshopModal();
      });
    }

    document.querySelectorAll('[data-assign-journal]').forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.assignJournal;
        if (!hasAnyActiveSpecialist() || (state.journals[cat] || 0) < 100) { SFX.error(); return; }
        state.journals[cat] = 0;
        if (!Array.isArray(state.assignedJournals)) state.assignedJournals = [];
        state.assignedJournals.push(cat);
        SFX.payBill();
        toast(`Gave ${CAT_LABELS[cat]} Journal to Specialist! Materials arrive tomorrow.`);
        renderWorkshopModal();
        saveGame();
      });
    });

    document.querySelectorAll('[data-enchant]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (enchantItem(btn.dataset.enchant, e)) renderWorkshopModal();
      });
    });

    document.querySelectorAll('[data-craft]').forEach(btn => {
      btn.addEventListener('click', () => startCrafting(btn.dataset.craft));
    });

    document.querySelectorAll('[data-autocraft]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.dataset.autocraft;
        const batch = Number(btn.dataset.batch) || 1;
        const item = ITEMS[id];
        if (!item || !hasActiveSpecialist(item.category)) { SFX.error(); return; }
        const recipe = getEffectiveRecipe(item, true);
        if (!Object.entries(recipe).every(([m, n]) => getInvQty(m) >= n * batch)) { SFX.error(); return; }
        let totalHrs = 0;
        let allRefunds = [];
        for (let i = 0; i < batch; i++) {
          const fCost = getFocusCost(item);
          const spendingFocus = Boolean(useFocus && state.focus >= fCost);
          if (spendingFocus) state.focus -= fCost;
          totalHrs += getEffectiveCraftHours(item, { isAuto: true, useFocusFlag: spendingFocus });
          for (const [mat, need] of Object.entries(recipe)) addInv(mat, -need);
          allRefunds = allRefunds.concat(rollRRRRefunds(item, spendingFocus, recipe));
          addInv(makeItemKey(id, 'standard'), 1);
          gainMasteryAndJournal(item, false);
          state.stats.itemsCrafted += 1;
        }
        SFX.craftDone('standard');
        floatText(`+${batch} ${item.name} (${totalHrs}h)`, 'gold', e);
        toast(`Specialist crafted ${batch}× Standard ${item.name} (${totalHrs}h)!${allRefunds.length ? ` Returned mats!` : ''}`);
        advanceHours(totalHrs);
        if (!state.pendingSettlement && !state.gameOver) renderWorkshopModal();
      });
    });

    document.querySelectorAll('[data-queue]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.apprenticeQueue.length >= APPRENTICE_QUEUE_MAX) { SFX.error(); return; }
        state.apprenticeQueue.push(btn.dataset.queue);
        SFX.click();
        toast(`Queued ${ITEMS[btn.dataset.queue].name} for apprentice.`);
        renderWorkshopModal();
        saveGame();
      });
    });

    document.querySelectorAll('[data-unqueue]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.apprenticeQueue.splice(Number(btn.dataset.unqueue), 1);
        SFX.click();
        renderWorkshopModal();
        saveGame();
      });
    });

    document.querySelectorAll('[data-hire-spec]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const cat = btn.dataset.hireSpec;
        const sp = getSpecialistForCategory(cat);
        if (!sp || state.gold < sp.cost) { SFX.error(); return; }
        state.gold -= sp.cost;
        state.weekPurchases += sp.cost;
        state.specialists[cat] = (state.specialists[cat] || 0) + 7;
        SFX.payBill();
        floatText(`-${sp.cost}g`, 'minus', e);
        toast(`Hired ${sp.name} (${state.specialists[cat]}d paid in advance)!`);
        bumpGold();
        updateHUD();
        renderMap();
        renderWorkshopModal();
        saveGame();
      });
    });

    document.querySelectorAll('[data-buy-tool]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const def = TOOLS_DATA.find(t => t.id === btn.dataset.buyTool);
        if (!def || state.gold < def.buyCost) { SFX.error(); return; }
        state.gold -= def.buyCost;
        state.weekPurchases += def.buyCost;
        state.tools[def.id] = { owned: true, durability: def.maxDurability };
        SFX.unlock();
        floatText(`Bought ${def.name}!`, 'gold', e);
        toast(`Bought ${def.name} (+${Math.round(def.rrrBonus * 100)}% RRR on ${def.style} crafts)!`);
        bumpGold();
        updateHUD();
        renderWorkshopModal();
        saveGame();
      });
    });

    document.querySelectorAll('[data-repair-tool]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const def = TOOLS_DATA.find(t => t.id === btn.dataset.repairTool);
        if (!def || state.gold < def.repairCost || getInvQty(def.repairMat) < 1) { SFX.error(); return; }
        const info = getToolForStyle(def.style);
        state.gold -= def.repairCost;
        state.weekPurchases += def.repairCost;
        addInv(def.repairMat, -1);
        state.tools[def.id].durability = info ? info.def.maxDurability : def.maxDurability;
        SFX.payBill();
        floatText('Repaired!', 'gold', e);
        toast(`Repaired ${def.name} to full durability!`);
        bumpGold();
        updateHUD();
        renderWorkshopModal();
        saveGame();
      });
    });

    document.querySelectorAll('[data-upgrade-tool]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const def = TOOLS_DATA.find(t => t.id === btn.dataset.upgradeTool);
        if (!def) return;
        const info = getToolForStyle(def.style);
        if (!info || info.tier >= 3 || state.gold < info.def.upCost) { SFX.error(); return; }
        state.gold -= info.def.upCost;
        state.weekPurchases += info.def.upCost;
        const nextTier = info.tier + 1;
        const tm = TOOL_TIER_META[nextTier];
        state.tools[def.id].tier = nextTier;
        state.tools[def.id].durability = tm.maxDur;
        SFX.unlock();
        floatText(`${tm.label} ${def.name}!`, 'gold', e);
        toast(`Upgraded ${def.name} to ${tm.label} (+${Math.round(tm.rrr * 100)}% RRR, ${tm.maxDur} dur)!`);
        bumpGold();
        updateHUD();
        renderWorkshopModal();
        saveGame();
      });
    });

    const anvilBtn = document.getElementById('btn-up-anvil');
    if (anvilBtn) {
      anvilBtn.addEventListener('click', (e) => {
        const cost = getAnvilUpgradeCost(state.upgrades.anvil);
        if (state.upgrades.anvil >= 3 || state.gold < cost) { SFX.error(); return; }
        state.gold -= cost;
        state.weekPurchases += cost;
        state.upgrades.anvil += 1;
        SFX.unlock();
        floatText(`Anvil Lv.${state.upgrades.anvil}!`, 'gold', e);
        toast(`Upgraded Anvil & Loom to Level ${state.upgrades.anvil}!`);
        bumpGold();
        updateHUD();
        renderWorkshopModal();
        saveGame();
      });
    }

    const cartBtn = document.getElementById('btn-up-cart');
    if (cartBtn) {
      cartBtn.addEventListener('click', (e) => {
        const cost = getCartUpgradeCost(state.upgrades.cart);
        if (state.upgrades.cart >= 3 || state.gold < cost) { SFX.error(); return; }
        state.gold -= cost;
        state.weekPurchases += cost;
        state.upgrades.cart += 1;
        // Immediately bump current shops' remaining quota
        for (const shop of Object.values(state.shops)) {
          shop.buyLeft += 3;
          shop.buyMax = (shop.buyMax || 6) + 3;
        }
        SFX.unlock();
        floatText(`Cart Lv.${state.upgrades.cart}!`, 'gold', e);
        toast(`Upgraded Cart & Reputation! Shop buy quotas +3.`);
        bumpGold();
        updateHUD();
        renderWorkshopModal();
        saveGame();
      });
    }

    document.querySelectorAll('[data-deliver]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const c = state.contracts.find(x => x.id === btn.dataset.deliver);
        if (!c || c.done || getTotalBaseItemQty(c.itemId) < c.qty) { SFX.error(); return; }
        consumeAnyQuality(c.itemId, c.qty);
        c.done = true;
        state.gold += c.reward;
        state.weekSales += c.reward;
        state.stats.totalEarned += c.reward;
        state.stats.contractsDone += 1;
        addReputation(35, 'Contract completed');
        trackBestSale(c.reward);
        SFX.unlock();
        burstConfetti(28);
        floatText(`+${c.reward}g Contract!`, 'gold', e);
        toast(`Contract completed! Earned ${c.reward}g.`);
        bumpGold();
        updateHUD();
        renderMap();
        renderWorkshopModal();
        saveGame();
      });
    });
  }

  // =========================================================================
  // SKILL-BASED CRAFTING MINI-GAME (Timing Ring + Quality Tiers)
  // =========================================================================
  function startCrafting(itemId) {
    if (!canCraft(itemId)) { SFX.error(); return; }
    const item = ITEMS[itemId];
    const fCost = getFocusCost(item);
    const spendingFocus = Boolean(useFocus && state.focus >= fCost);
    activeCraft = {
      itemId,
      step: 0,
      total: item.clicks,
      style: item.style,
      score: 0,
      combo: 0,
      spendingFocus,
      focusCost: spendingFocus ? fCost : 0,
      // Metal state
      heat: 78,
      // Cloth state
      loomPos: 10,
      loomDir: 1,
      sweetStart: 36,
      sweetWidth: 24,
      // Leather state (shrinking timing ring!)
      ringStart: performance.now(),
      ringPeriod: 1200,
      lastTick: performance.now()
    };
    SFX.open();
    renderCraftingMiniGame();
  }

  function getLeatherRingScale(now) {
    if (!activeCraft) return 1;
    const elapsed = (now - activeCraft.ringStart) % activeCraft.ringPeriod;
    const t = elapsed / activeCraft.ringPeriod;
    return 1.28 - t * 0.76;
  }

  function applyCraftHit(rating, label, sx, sy) {
    const pad = document.getElementById('craft-pad');
    const stage = document.getElementById('craft-stage');
    if (!pad || !activeCraft) return;
    const item = ITEMS[activeCraft.itemId];
    const pts = rating === 'perfect' ? 2 : rating === 'good' ? 1 : 0;

    if (rating === 'perfect') activeCraft.combo += 1;
    else if (rating === 'good') activeCraft.combo = Math.max(0, activeCraft.combo);
    else activeCraft.combo = 0;

    activeCraft.step += 1;
    activeCraft.score += pts;
    SFX.craftTap(activeCraft.step, activeCraft.total, activeCraft.style, rating);

    const sparkColors = rating === 'perfect'
      ? ['#5be07d', '#ffe285', '#ffffff']
      : item.style === 'metal' ? ['#ffe285', '#ff9d2e', '#fff'] : ['#f5c34a', '#a8d8f0', '#fff'];
    spawnSparks(pad, sx, sy, rating === 'perfect' ? 18 : 10, sparkColors);

    const fb = document.createElement('div');
    fb.className = `craft-hit-feedback ${rating}`;
    fb.textContent = label + (activeCraft.combo >= 2 && rating === 'perfect' ? ` ×${activeCraft.combo}` : '');
    fb.style.left = `${sx}px`;
    fb.style.top = `${sy - 20}px`;
    pad.appendChild(fb);
    setTimeout(() => fb.remove(), 750);

    if (stage) {
      stage.classList.remove('shake');
      void stage.offsetWidth;
      stage.classList.add('shake');
    }

    const fill = document.getElementById('craft-progress-fill');
    const stepLbl = document.getElementById('craft-step-label');
    const scoreLbl = document.getElementById('craft-score-label');
    if (fill) fill.style.width = `${(activeCraft.step / activeCraft.total) * 100}%`;
    const diffMult = (1 + activeCraft.step * 0.16).toFixed(1);
    if (stepLbl) stepLbl.textContent = `Step ${activeCraft.step} / ${activeCraft.total} • Diff ×${diffMult}`;
    const maxPts = activeCraft.total * 2;
    const pct = Math.round((activeCraft.score / maxPts) * 100);
    const estQ = pct >= 75 ? 'Masterwork (+45%)' : pct >= 45 ? 'Fine (+20%)' : pct >= 20 ? 'Standard' : 'Poor (-20%)';
    if (scoreLbl) scoreLbl.textContent = `Quality Pace: ${estQ}`;

    if (activeCraft.step >= activeCraft.total) {
      completeCrafting(item, pad);
    }
  }

  function hitCraftTarget() {
    if (!activeCraft) return;
    const pad = document.getElementById('craft-pad');
    if (!pad) return;
    const cx = pad.clientWidth / 2;
    const cy = pad.clientHeight / 2;

    if (activeCraft.style === 'metal') {
      const h = activeCraft.heat;
      const tighten = Math.min(9, activeCraft.step * 2.0);
      const rating = (h >= 60 + tighten && h <= 89 - tighten * 0.6) ? 'perfect' : (h >= 44 && h <= 96) ? 'good' : 'ok';
      const label = rating === 'perfect' ? 'WHITE-HOT!' : rating === 'good' ? 'Solid!' : 'Too Cold!';
      activeCraft.heat = Math.max(10, activeCraft.heat - (18 + activeCraft.step * 2.5));
      applyCraftHit(rating, label, cx, cy);
    } else if (activeCraft.style === 'cloth') {
      const pos = activeCraft.loomPos;
      const center = activeCraft.sweetStart + activeCraft.sweetWidth / 2;
      const dist = Math.abs(pos - center);
      const rating = dist <= activeCraft.sweetWidth * 0.34 ? 'perfect' : dist <= activeCraft.sweetWidth * 0.58 ? 'good' : 'ok';
      const label = rating === 'perfect' ? 'PERFECT STITCH!' : rating === 'good' ? 'Neat!' : 'Loose!';
      activeCraft.sweetWidth = Math.max(9, activeCraft.sweetWidth - 2.4);
      activeCraft.sweetStart = 16 + Math.random() * (68 - activeCraft.sweetWidth);
      const sweetEl = document.getElementById('loom-sweet');
      if (sweetEl) {
        sweetEl.style.width = `${activeCraft.sweetWidth}%`;
        sweetEl.style.left = `${activeCraft.sweetStart}%`;
      }
      applyCraftHit(rating, label, cx, cy);
    } else {
      const wrap = document.getElementById('craft-target-wrap');
      const rect = pad.getBoundingClientRect();
      const tRect = wrap ? wrap.getBoundingClientRect() : rect;
      const sx = tRect.left - rect.left + tRect.width / 2;
      const sy = tRect.top - rect.top + tRect.height / 2;
      const scale = getLeatherRingScale(performance.now());
      const item = ITEMS[activeCraft.itemId];
      const toolInfo = getToolForStyle(item.style);
      const sweetBonus = ((state.upgrades?.anvil || 1) - 1) * 0.03
        + (getMasteryLevel(item.category) - 1) * 0.01
        + (activeCraft.spendingFocus ? 0.05 : 0)
        + (toolInfo && toolInfo.active ? 0.03 : 0);
      const tighten = Math.min(0.04, activeCraft.step * 0.008);
      const dist = Math.abs(scale - 0.80);
      const rating = dist <= Math.max(0.06, 0.11 + sweetBonus - tighten) ? 'perfect' : dist <= 0.21 + sweetBonus ? 'good' : 'ok';
      const label = rating === 'perfect' ? 'PERFECT!' : rating === 'good' ? 'Good!' : 'Miss!';
      applyCraftHit(rating, label, sx, sy);
      if (activeCraft && wrap) {
        activeCraft.ringPeriod = Math.max(600, 1200 - activeCraft.step * 135);
        activeCraft.ringStart = performance.now();
        wrap.style.left = `${18 + Math.random() * 64}%`;
        wrap.style.top = `${22 + Math.random() * 50}%`;
      }
    }
  }

  function renderCraftingMiniGame() {
    const item = ITEMS[activeCraft.itemId];
    const hrs = getEffectiveCraftHours(item, { isAuto: false, useFocusFlag: activeCraft.spendingFocus });
    const toolInfo = getToolForStyle(item.style);
    const masteryLv = getMasteryLevel(item.category);
    const sweetBonus = ((state.upgrades?.anvil || 1) - 1) * 4
      + (masteryLv - 1) * 1.5
      + (activeCraft.spendingFocus ? 7 : 0)
      + (toolInfo && toolInfo.active ? 5 : 0);

    let subHint = '';
    let padInner = '';

    if (item.style === 'metal') {
      subHint = 'Pump the <strong>Bellows</strong> to keep heat in the golden zone, then <strong>STRIKE!</strong> (Space)';
      padInner = `
        <div class="heat-wrap" style="width:min(420px,92%);">
          <div class="heat-label-row">
            <span>Furnace Heat</span>
            <span id="heat-val">${Math.round(activeCraft.heat)}%</span>
          </div>
          <div class="heat-track">
            <div class="heat-sweet"></div>
            <div class="heat-fill" id="heat-fill" style="width:${activeCraft.heat}%"></div>
          </div>
        </div>
        <div class="forge-actions">
          <button class="btn btn-red" id="btn-bellows" style="height:92px; padding:0 20px; font-size:15px;">🔥 Bellows</button>
          <button class="forge-anvil-btn" id="craft-target">🔨 STRIKE!</button>
        </div>
      `;
    } else if (item.style === 'cloth') {
      activeCraft.sweetWidth = Math.min(38, 20 + sweetBonus);
      activeCraft.sweetStart = 38;
      subHint = 'Press <strong>Space</strong> or click <strong>Stitch!</strong> when the needle crosses the green zone!';
      padInner = `
        <div class="loom-track" id="loom-track">
          <div class="loom-sweet" id="loom-sweet" style="left:${activeCraft.sweetStart}%; width:${activeCraft.sweetWidth}%;"></div>
          <div class="loom-needle" id="loom-needle" style="left:${activeCraft.loomPos}%;"></div>
        </div>
        <button class="btn btn-gold" id="craft-target" style="padding:12px 28px; font-size:16px;">🧵 Stitch!</button>
      `;
    } else {
      subHint = 'Click (or press <strong>Space</strong>) when the shrinking ring turns <strong>GREEN</strong>! Gets faster every click!';
      padInner = `
        <div class="craft-target-wrap" id="craft-target-wrap" style="left:50%; top:48%;">
          <div class="craft-ring" id="craft-ring"></div>
          <button class="craft-target" id="craft-target" aria-label="Craft step">🪡</button>
        </div>
      `;
    }

    const html = `
      <div class="craft-stage" id="craft-stage">
        <div class="craft-header">
          <div class="item-icon-box">${ICONS[item.id]}</div>
          <div>
            <h3>Crafting ${item.name}</h3>
            <div class="recipe-time">${subHint}</div>
          </div>
        </div>
        <div class="craft-meter-row">
          <span id="craft-step-label">Step 0 / ${activeCraft.total}</span>
          <span>•</span>
          <span id="craft-score-label">Quality Pace: Standard</span>
        </div>
        <div class="craft-progress-wrap">
          <div class="craft-progress-fill" id="craft-progress-fill" style="width:0%"></div>
        </div>
        <div class="craft-pad style-${item.style}" id="craft-pad" style="display:flex; flex-direction:column; align-items:center; justify-content:center;">
          ${padInner}
        </div>
        <div style="margin-top:12px;">
          <button class="btn btn-parchment btn-sm" id="craft-cancel">Cancel</button>
        </div>
      </div>
    `;
    openModal('Crafting Bench', `Takes ${hrs} hour${hrs === 1 ? '' : 's'} once completed`, ICONS.workshop, html, true);

    stopCraftLoop();
    const tick = (now) => {
      if (!activeCraft) { craftRaf = null; return; }
      const dt = Math.min(0.08, (now - activeCraft.lastTick) / 1000);
      activeCraft.lastTick = now;

      if (activeCraft.style === 'metal') {
        const coolRate = 30 * (1 + activeCraft.step * 0.24);
        activeCraft.heat = Math.max(6, activeCraft.heat - dt * coolRate);
        const hFill = document.getElementById('heat-fill');
        const hVal = document.getElementById('heat-val');
        if (hFill) hFill.style.width = `${activeCraft.heat}%`;
        if (hVal) hVal.textContent = `${Math.round(activeCraft.heat)}%`;
      } else if (activeCraft.style === 'cloth') {
        const speed = 105 * (1 + activeCraft.step * 0.22);
        activeCraft.loomPos += activeCraft.loomDir * speed * dt;
        if (activeCraft.loomPos >= 96) { activeCraft.loomPos = 96; activeCraft.loomDir = -1; }
        if (activeCraft.loomPos <= 4) { activeCraft.loomPos = 4; activeCraft.loomDir = 1; }
        const n = document.getElementById('loom-needle');
        if (n) n.style.left = `${activeCraft.loomPos}%`;
      } else {
        const ring = document.getElementById('craft-ring');
        if (ring) {
          const scale = getLeatherRingScale(now);
          const item = ITEMS[activeCraft.itemId];
          const toolInfo = getToolForStyle(item.style);
          const sweetBonus = ((state.upgrades?.anvil || 1) - 1) * 0.03
            + (getMasteryLevel(item.category) - 1) * 0.01
            + (activeCraft.spendingFocus ? 0.05 : 0)
            + (toolInfo && toolInfo.active ? 0.03 : 0);
          const tighten = Math.min(0.04, activeCraft.step * 0.008);
          ring.style.transform = `scale(${scale.toFixed(3)})`;
          ring.classList.toggle('sweet', Math.abs(scale - 0.80) <= Math.max(0.06, 0.11 + sweetBonus - tighten));
        }
      }
      craftRaf = requestAnimationFrame(tick);
    };
    craftRaf = requestAnimationFrame(tick);

    document.getElementById('craft-cancel').addEventListener('click', () => {
      SFX.click();
      stopCraftLoop();
      activeCraft = null;
      renderWorkshopModal();
    });

    const bellowsBtn = document.getElementById('btn-bellows');
    if (bellowsBtn) {
      bellowsBtn.addEventListener('click', () => {
        if (!activeCraft) return;
        activeCraft.heat = Math.min(100, activeCraft.heat + 26);
        playTone(180, 0.14, 'triangle', 0.08, 300);
      });
    }

    const target = document.getElementById('craft-target');
    if (target) target.addEventListener('click', hitCraftTarget);
  }

  function completeCrafting(item, pad) {
    stopCraftLoop();
    const spentFocus = activeCraft.spendingFocus;
    const focusCost = activeCraft.focusCost || 0;
    const hrs = getEffectiveCraftHours(item, { isAuto: false, useFocusFlag: spentFocus });
    const maxPts = activeCraft.total * 2;
    const pct = (activeCraft.score / maxPts) * 100;
    const quality = pct >= 75 ? 'masterwork' : pct >= 45 ? 'fine' : pct >= 20 ? 'standard' : 'poor';
    const qMeta = QUALITY_META[quality];

    if (spentFocus && state.focus >= focusCost) {
      state.focus -= focusCost;
    }

    const recipe = getEffectiveRecipe(item, false);
    for (const [mat, need] of Object.entries(recipe)) addInv(mat, -need);
    const refunds = rollRRRRefunds(item, spentFocus, recipe);
    const toolInfo = getToolForStyle(item.style);
    if (toolInfo && toolInfo.active && toolInfo.state) {
      toolInfo.state.durability = Math.max(0, toolInfo.state.durability - 1);
      if (toolInfo.state.durability === 0) toast(`${toolInfo.def.name} broke! Repair it in Workshop → Staff & Tools.`);
    }
    addInv(makeItemKey(item.id, quality), 1);
    gainMasteryAndJournal(item, true);
    state.stats.itemsCrafted += 1;
    if (quality === 'masterwork') {
      state.stats.masterworks += 1;
      addReputation(10, 'Masterwork crafted');
      const rec = loadRecords();
      if (state.stats.masterworks > (rec.mostMasterworks || 0)) {
        rec.mostMasterworks = state.stats.masterworks;
        saveRecords(rec);
      }
    }

    SFX.craftDone(quality);
    if (quality === 'masterwork') burstConfetti(26);
    activeCraft = null;
    spawnSparks(pad, pad.clientWidth / 2, pad.clientHeight / 2, 26, ['#ffe285', '#6cd682', '#ff9d2e', '#fff']);
    const deltaPct = Math.round((qMeta.mult - 1) * 100);
    const valText = deltaPct > 0 ? `Sells for +${deltaPct}% more! • ` : deltaPct < 0 ? `Sells for ${deltaPct}% less • ` : '';
    pad.innerHTML = `
      <div class="craft-done-banner ${quality}">
        <div class="item-icon-box" style="width:62px;height:62px;">${ICONS[item.id]}</div>
        <h4>${qMeta.label} ${item.name}!</h4>
        <div class="recipe-time">${valText}+${hrs}h passed</div>
        ${refunds.length > 0 ? `<div class="rrr-badge">♻ Returned: ${refunds.join(', ')}</div>` : ''}
        <button class="btn btn-gold" id="craft-continue">Back to Workshop</button>
      </div>
    `;
    toast(`Crafted ${qMeta.label} ${item.name}!${refunds.length ? ` (Returned: ${refunds.join(', ')})` : ''}`);
    advanceHours(hrs);

    const cont = document.getElementById('craft-continue');
    if (cont && !state.pendingSettlement && !state.gameOver) {
      cont.addEventListener('click', () => {
        SFX.click();
        renderWorkshopModal();
      });
    }
  }

  // =========================================================================
  // THE BANK (Week 2+) — Aligned Loan Terms!
  // =========================================================================
  function renderBankModal() {
    const credit = getCreditMeta();
    let body = `
      <div class="shop-banner">
        <span>Credit Rating: <span class="credit-badge ${credit.cls}">${credit.label} (${credit.rateMod > 0 ? `+${Math.round(credit.rateMod * 100)}%` : `${Math.round(credit.rateMod * 100)}%`} rate)</span></span>
        <span>${state.mineOwned ? 'Mine eligible as collateral (-2% rate)' : 'Own Mine to unlock Collateral Loans'}</span>
      </div>
    `;
    if (!state.loan) {
      body += `
        <div class="panel-grid">
          ${LOAN_OFFERS.map(offer => {
            const adjRate = Math.max(0.02, offer.rate + credit.rateMod);
            return `
              <div class="info-card">
                <h3>${offer.weeks}-Week Loan</h3>
                <div class="stat-big">${offer.amount}g</div>
                <div class="recipe-time">Rate: ${Math.round(adjRate * 100)}%/wk • Due wk ${offer.weeks}</div>
                <div class="item-meta">0% if paid in full next week • Foreclosure at wk <strong>${offer.forecloseAt}</strong></div>
                <button class="btn btn-gold btn-sm" data-take-loan="${offer.weeks}" data-collateral="0">Take ${offer.amount}g Loan</button>
                ${state.mineOwned ? `<button class="btn btn-red btn-sm" data-take-loan="${offer.weeks}" data-collateral="1">Collateral: Mine (${Math.max(1, Math.round((adjRate - 0.02) * 100))}%)</button>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      const l = state.loan;
      const forecloseAt = l.forecloseAt || 10;
      const foreclosePct = Math.min(100, (l.weeksElapsed / forecloseAt) * 100);
      const weeksLeft = Math.max(0, forecloseAt - l.weeksElapsed);
      const baseRate = l.baseRate || 0.05;
      const fullCost = l.weeksElapsed === 0 ? l.balance : Math.round(l.balance * (1 + baseRate + l.missedWeeks * 0.03));
      body += `
        <div class="summary-box">
          <div class="summary-row"><span>Original Loan</span><span>${l.amount}g (${l.totalWeeks}-week term${l.collateralMine ? ' • Mine Collateral' : ''})</span></div>
          <div class="summary-row"><span>Current Balance</span><span class="price-tag pricey">${l.balance}g</span></div>
          <div class="summary-row"><span>Base Interest Rate</span><span>${Math.round(baseRate * 100)}% / week</span></div>
          <div class="summary-row"><span>Weeks Elapsed</span><span>${l.weeksElapsed} / ${forecloseAt}</span></div>
          <div class="summary-row"><span>Missed Payments</span><span>${l.missedWeeks}</span></div>
          <div class="meter" title="Foreclosure timer"><div class="meter-fill" style="width:${foreclosePct}%"></div></div>
          <div class="item-meta">If unpaid after <strong>${weeksLeft} more week${weeksLeft === 1 ? '' : 's'}</strong>, the Bank will ${l.collateralMine ? 'seize your Mine & shop' : 'seize your shop (Game Over)'}.</div>
        </div>
        <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-green" id="btn-pay-full-now" ${state.gold >= fullCost ? '' : 'disabled'}>
            Pay Off Full Loan (${fullCost}g)${l.weeksElapsed === 0 ? ' — 0% Interest!' : ''}
          </button>
          ${l.collateralMine && state.mineOwned ? `<button class="btn btn-red" id="btn-surrender-mine">Surrender Mine to Wipe Debt</button>` : ''}
        </div>
      `;
    }

    body += `
      <div class="tier-heading" style="margin-top:16px;">📈 Investments (Bond &amp; Caravan)</div>
      <div class="panel-grid">
        <div class="info-card">
          <h3>7-Day Guild Bond</h3>
          <div class="item-meta">Safe deposit: invest <strong>150g</strong> for 7 days → guaranteed <strong>162g (+8%)</strong>.</div>
          ${state.bond
            ? `<div class="recipe-time" style="color:var(--green);">Active: ${state.bond.returnAmount}g arriving in ${state.bond.daysLeft}d</div>`
            : `<button class="btn btn-blue btn-sm" id="btn-buy-bond" ${state.gold >= 150 ? '' : 'disabled'}>Invest 150g (Safe)</button>`
          }
        </div>
        <div class="info-card">
          <h3>Trade Caravan Venture</h3>
          <div class="item-meta">High risk: invest <strong>200g</strong> for 4 days → <strong>250g (+25%)</strong>, or lose half if a Natural Disaster hits!</div>
          ${state.caravan
            ? `<div class="recipe-time" style="color:var(--gold-deep);">Traveling: est. ${state.caravan.returnAmount}g in ${state.caravan.daysLeft}d</div>`
            : `<button class="btn btn-gold btn-sm" id="btn-buy-caravan" ${state.gold >= 200 ? '' : 'disabled'}>Fund 200g (Risky)</button>`
          }
        </div>
      </div>
    `;

    openModal('The Bank', 'Credit, Loans & Ventures', ICONS.bank, body, false);

    document.querySelectorAll('[data-take-loan]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const weeks = Number(btn.dataset.takeLoan);
        const collateralMine = btn.dataset.collateral === '1';
        const offer = LOAN_OFFERS.find(o => o.weeks === weeks);
        if (!offer || state.loan) return;
        const rate = Math.max(0.01, offer.rate + credit.rateMod - (collateralMine ? 0.02 : 0));
        state.loan = {
          amount: offer.amount,
          balance: offer.amount,
          totalWeeks: offer.weeks,
          baseRate: rate,
          forecloseAt: offer.forecloseAt,
          collateralMine,
          weeksElapsed: 0,
          missedWeeks: 0,
          startWeek: getWeek()
        };
        state.gold += offer.amount;
        SFX.sell();
        floatText(`+${offer.amount}g`, 'gold', e);
        toast(`Took ${offer.amount}g loan (${Math.round(rate * 100)}% rate${collateralMine ? ', Mine collateral' : ''}).`);
        bumpGold();
        updateHUD();
        renderBankModal();
        saveGame();
      });
    });

    const payBtn = document.getElementById('btn-pay-full-now');
    if (payBtn) {
      payBtn.addEventListener('click', (e) => {
        const l = state.loan;
        const baseRate = l.baseRate || 0.05;
        const cost = l.weeksElapsed === 0 ? l.balance : Math.round(l.balance * (1 + baseRate + l.missedWeeks * 0.03));
        if (state.gold < cost) { SFX.error(); return; }
        state.gold -= cost;
        if (l.missedWeeks === 0) state.creditScore = Math.min(2, (state.creditScore ?? 1) + 1);
        state.loan = null;
        SFX.payBill();
        floatText(`-${cost}g`, 'minus', e);
        toast('Loan paid off in full! Credit rating improved.');
        bumpGold();
        updateHUD();
        renderBankModal();
        saveGame();
      });
    }

    const surBtn = document.getElementById('btn-surrender-mine');
    if (surBtn) {
      surBtn.addEventListener('click', () => {
        if (!confirm('Surrender your Mine permanently to wipe out this loan?')) return;
        state.mineOwned = false;
        state.miners = 0;
        state.mineUpkeepDaysLeft = 0;
        state.loan = null;
        state.creditScore = 0;
        SFX.error();
        toast('Surrendered The Mine to clear your debt. Credit dropped to Bronze.');
        updateHUD();
        renderMap();
        renderBankModal();
        saveGame();
      });
    }

    const bondBtn = document.getElementById('btn-buy-bond');
    if (bondBtn) {
      bondBtn.addEventListener('click', (e) => {
        if (state.gold < 150 || state.bond) return;
        state.gold -= 150;
        state.bond = { amount: 150, daysLeft: 7, returnAmount: 162 };
        SFX.buy();
        floatText('-150g Bond', 'minus', e);
        toast('Invested 150g in a 7-Day Guild Bond (returns 162g).');
        bumpGold();
        updateHUD();
        renderBankModal();
        saveGame();
      });
    }

    const carBtn = document.getElementById('btn-buy-caravan');
    if (carBtn) {
      carBtn.addEventListener('click', (e) => {
        if (state.gold < 200 || state.caravan) return;
        state.gold -= 200;
        state.caravan = { amount: 200, daysLeft: 4, returnAmount: 250 };
        SFX.buy();
        floatText('-200g Caravan', 'minus', e);
        toast('Funded Trade Caravan (returns 250g in 4d if no disaster strikes).');
        bumpGold();
        updateHUD();
        renderBankModal();
        saveGame();
      });
    }
  }

  // =========================================================================
  // THE MINE (Week 5+) & THE FORGE (Week 6+)
  // =========================================================================
  function renderMineModal() {
    let body = '';
    if (!state.mineOwned) {
      body = `
        <div class="summary-box">
          <div class="summary-row"><span>Iron Mine Deed</span><span class="stat-big">${MINE_COST}g</span></div>
          <p class="item-meta">Includes 7 days of upkeep! Afterward, upkeep is <strong>${MINE_UPKEEP_COST}g/week paid in advance</strong>. Hire up to <strong>${MAX_MINERS} miners</strong> at <strong>${MINER_WAGE}g/day</strong> (+<strong>${RENT_PER_MINER}g</strong> rent each on Day 7).</p>
          <button class="btn btn-gold" id="btn-buy-mine" ${state.gold >= MINE_COST ? '' : 'disabled'}>
            Buy The Mine (${MINE_COST}g)
          </button>
        </div>
      `;
    } else {
      const upkeepOk = (state.mineUpkeepDaysLeft || 0) > 0;
      const dailyCost = state.miners * MINER_WAGE;
      const dailyOre = state.miners * MINER_IRON_OUTPUT;
      body = `
        <div class="upkeep-box ${upkeepOk ? '' : 'locked'}">
          <strong>${upkeepOk ? `Mine Upkeep Paid: ${state.mineUpkeepDaysLeft}d left` : '⚠ Mine Closed — Weekly Upkeep Unpaid!'}</strong>
          <span class="item-meta">${upkeepOk ? 'Operations open.' : 'Pay weekly upkeep in advance to reopen the Mine this week.'}</span>
          <button class="btn ${upkeepOk ? 'btn-blue' : 'btn-gold'} btn-sm" id="btn-pay-mine-upkeep" ${state.gold >= MINE_UPKEEP_COST ? '' : 'disabled'}>
            ${upkeepOk ? `Extend +7d (${MINE_UPKEEP_COST}g upfront)` : `Pay 7-Day Upkeep (${MINE_UPKEEP_COST}g upfront)`}
          </button>
        </div>
        <div class="summary-box">
          <div class="summary-row"><span>Miners Hired</span><span>${state.miners} / ${MAX_MINERS}</span></div>
          <div class="summary-row"><span>Daily Wages</span><span>${dailyCost}g / day</span></div>
          <div class="summary-row"><span>Day 7 Rent Surcharge</span><span>+${state.miners * RENT_PER_MINER}g</span></div>
          <div class="summary-row"><span>Daily Output</span><span>${upkeepOk ? `${dailyOre} Raw Iron / day` : 'Paused (Upkeep Unpaid)'}</span></div>
          <div class="summary-row"><span>Raw Iron in Bag</span><span>${getInvQty('rawIron')}</span></div>
          <div style="display:flex; gap:10px; margin-top:8px; flex-wrap:wrap;">
            <button class="btn btn-green" id="btn-hire-miner" ${(upkeepOk && state.miners < MAX_MINERS) ? '' : 'disabled'}>Hire Miner (+${MINER_WAGE}g/d)</button>
            <button class="btn btn-parchment" id="btn-fire-miner" ${state.miners > 0 ? '' : 'disabled'}>Dismiss Miner</button>
          </div>
        </div>
      `;
    }

    openModal('The Mine', 'Raw Iron Extraction', ICONS.mine, body, true);

    const buyBtn = document.getElementById('btn-buy-mine');
    if (buyBtn) {
      buyBtn.addEventListener('click', (e) => {
        if (state.gold < MINE_COST) { SFX.error(); return; }
        state.gold -= MINE_COST;
        state.weekPurchases += MINE_COST;
        state.mineOwned = true;
        state.mineUpkeepDaysLeft = 7;
        state.miners = 1;
        SFX.unlock();
        floatText(`-${MINE_COST}g`, 'minus', e);
        toast('You now own The Mine! (1 miner hired, 7d upkeep included)');
        bumpGold();
        updateHUD();
        renderMineModal();
        saveGame();
      });
    }

    const upkeepBtn = document.getElementById('btn-pay-mine-upkeep');
    if (upkeepBtn) {
      upkeepBtn.addEventListener('click', (e) => {
        if (state.gold < MINE_UPKEEP_COST) { SFX.error(); return; }
        state.gold -= MINE_UPKEEP_COST;
        state.weekPurchases += MINE_UPKEEP_COST;
        state.mineUpkeepDaysLeft = (state.mineUpkeepDaysLeft || 0) + 7;
        SFX.payBill();
        floatText(`-${MINE_UPKEEP_COST}g Upkeep`, 'gold', e);
        toast(`Mine upkeep paid! (${state.mineUpkeepDaysLeft}d remaining)`);
        bumpGold();
        updateHUD();
        renderMineModal();
        saveGame();
      });
    }

    const hireBtn = document.getElementById('btn-hire-miner');
    if (hireBtn) {
      hireBtn.addEventListener('click', () => {
        if (state.miners >= MAX_MINERS || (state.mineUpkeepDaysLeft || 0) <= 0) return;
        state.miners += 1;
        SFX.buy();
        toast(`Hired miner (${state.miners}/${MAX_MINERS}).`);
        renderMineModal();
        saveGame();
      });
    }

    const fireBtn = document.getElementById('btn-fire-miner');
    if (fireBtn) {
      fireBtn.addEventListener('click', () => {
        if (state.miners <= 0) return;
        state.miners -= 1;
        SFX.click();
        toast(`Dismissed miner (${state.miners}/${MAX_MINERS}).`);
        renderMineModal();
        saveGame();
      });
    }
  }

  function renderForgeModal() {
    const upkeepOk = (state.forgeUpkeepDaysLeft || 0) > 0;
    const rawQty = getInvQty('rawIron');
    const ingotQty = getInvQty('ironIngot');
    const maxBatch = Math.min(5, rawQty, Math.floor(state.gold / FORGE_FEE));

    const body = `
      <div class="upkeep-box ${upkeepOk ? '' : 'locked'}">
        <strong>${upkeepOk ? `Forge Upkeep Paid: ${state.forgeUpkeepDaysLeft}d left` : '⚠ Forge Closed — Weekly Upkeep Unpaid!'}</strong>
        <span class="item-meta">Weekly upkeep is <strong>${FORGE_UPKEEP_COST}g / 7 days paid in advance</strong> to keep the furnaces lit.</span>
        <button class="btn ${upkeepOk ? 'btn-blue' : 'btn-gold'} btn-sm" id="btn-pay-forge-upkeep" ${state.gold >= FORGE_UPKEEP_COST ? '' : 'disabled'}>
          ${upkeepOk ? `Extend +7d (${FORGE_UPKEEP_COST}g upfront)` : `Pay 7-Day Upkeep (${FORGE_UPKEEP_COST}g upfront)`}
        </button>
      </div>
      <div class="shop-banner">
        <span>Smelt <strong>1 Raw Iron + ${FORGE_FEE}g</strong> fee → <strong>1 Iron Ingot</strong> (1h per batch).</span>
      </div>
      <div class="summary-box">
        <div class="summary-row"><span>Raw Iron in Bag</span><span>${rawQty}</span></div>
        <div class="summary-row"><span>Iron Ingots in Bag</span><span>${ingotQty}</span></div>
        <div style="display:flex; gap:10px; margin-top:8px; flex-wrap:wrap;">
          <button class="btn btn-gold" id="btn-smelt-1" ${(upkeepOk && rawQty >= 1 && state.gold >= FORGE_FEE) ? '' : 'disabled'}>
            Smelt 1 (${FORGE_FEE}g • 1h)
          </button>
          <button class="btn btn-green" id="btn-smelt-batch" ${(upkeepOk && maxBatch >= 2) ? '' : 'disabled'}>
            Smelt ${maxBatch >= 2 ? maxBatch : 'Batch'} (${maxBatch >= 2 ? maxBatch * FORGE_FEE : 0}g • 1h)
          </button>
        </div>
      </div>
    `;
    openModal('The Forge', 'Cheap Iron Ingot Smelting', ICONS.forge, body, true);

    const fUp = document.getElementById('btn-pay-forge-upkeep');
    if (fUp) {
      fUp.addEventListener('click', (e) => {
        if (state.gold < FORGE_UPKEEP_COST) { SFX.error(); return; }
        state.gold -= FORGE_UPKEEP_COST;
        state.weekPurchases += FORGE_UPKEEP_COST;
        state.forgeUpkeepDaysLeft = (state.forgeUpkeepDaysLeft || 0) + 7;
        SFX.payBill();
        floatText(`-${FORGE_UPKEEP_COST}g Upkeep`, 'gold', e);
        toast(`Forge upkeep paid! (${state.forgeUpkeepDaysLeft}d remaining)`);
        bumpGold();
        updateHUD();
        renderForgeModal();
        saveGame();
      });
    }

    const doSmelt = (qty, e) => {
      const fee = qty * FORGE_FEE;
      if ((state.forgeUpkeepDaysLeft || 0) <= 0 || getInvQty('rawIron') < qty || state.gold < fee) { SFX.error(); return; }
      addInv('rawIron', -qty);
      addInv('ironIngot', qty);
      state.gold -= fee;
      state.weekPurchases += fee;
      SFX.craftDone('standard');
      floatText(`+${qty} Ingot`, 'gold', e);
      toast(`Smelted ${qty} Iron Ingot${qty === 1 ? '' : 's'} (-${fee}g).`);
      bumpGold();
      advanceHours(1);
      if (!state.pendingSettlement && !state.gameOver) renderForgeModal();
    };

    const s1 = document.getElementById('btn-smelt-1');
    if (s1) s1.addEventListener('click', (e) => doSmelt(1, e));
    const sb = document.getElementById('btn-smelt-batch');
    if (sb) sb.addEventListener('click', (e) => doSmelt(maxBatch, e));
  }

  // =========================================================================
  // AUCTION HOUSE (Sell Orders, Buy Orders, 7-Day Price History)
  // =========================================================================
  function buildSparkline(values) {
    if (!values || values.length < 2) {
      return `<span class="item-meta">Collecting…</span>`;
    }
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = Math.max(1, max - min);
    const pts = values.map((v, i) => {
      const x = (i / (values.length - 1)) * 104 + 3;
      const y = 24 - ((v - min) / span) * 20;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
    const isDown = values[values.length - 1] < values[0];
    return `<svg class="sparkline ${isDown ? 'down' : ''}" viewBox="0 0 110 28"><polyline points="${pts}" /></svg>`;
  }

  function openAuctionModal() {
    SFX.open();
    const week = getWeek();
    const tabs = `
      <div class="modal-tabs">
        <button class="tab-btn ${ahTab === 'sell' ? 'active' : ''}" data-ah-tab="sell">
          Sell Orders (${state.auction.sellOrders.length})
        </button>
        <button class="tab-btn ${ahTab === 'buy' ? 'active' : ''}" data-ah-tab="buy">
          Buy Orders (${state.auction.buyOrders.length})
        </button>
        <button class="tab-btn ${ahTab === 'history' ? 'active' : ''}" data-ah-tab="history">
          Price History (7d)
        </button>
      </div>
    `;

    let content = '';
    const ahFee = getDynamicAHFee();
    const permitCost = getDynamicPermitCost();
    const hasPermit = (state.auctionPermitDaysLeft || 0) > 0;
    const permitBanner = hasPermit
      ? `<div class="shop-banner">
          <span>🎫 <strong>Merchant's Guild Permit Active</strong> (${state.auctionPermitDaysLeft}d left) • Fee: <strong>${(ahFee * 100).toFixed(1)}%</strong> (${getRankMeta().label})</span>
          <button class="btn btn-blue btn-sm" id="btn-renew-permit" ${state.gold >= permitCost ? '' : 'disabled'}>
            Renew +7d (${permitCost}g)
          </button>
        </div>`
      : `<div class="summary-box" style="margin-bottom:14px; border-color:#d99b26; background:#fff9e6; text-align:center;">
          <h3 style="margin:0; font-family:'Cinzel',serif; font-size:18px;">🎫 Merchant's Guild Permit Required</h3>
          <p class="item-meta" style="margin:4px 0 8px;">
            Unlock <strong>Sell Orders</strong>, <strong>Buy Orders</strong> &amp; <strong>Flash Buyers</strong> with a weekly subscription of <strong>${permitCost}g / 7 days</strong>, paid in full in advance.
            (Counts as a weekly expense. <em>Price History</em> is free to browse, and existing orders stay safe!)
          </p>
          <div>
            <button class="btn btn-gold" id="btn-buy-permit" ${state.gold >= permitCost ? '' : 'disabled'}>
              Purchase 7-Day Permit (${permitCost}g upfront)
            </button>
          </div>
        </div>`;

    if (ahTab === 'sell') {
      const bagKeys = Object.keys(state.inventory).filter(k => state.inventory[k] > 0 && ITEMS[parseItemKey(k).id]);
      const form = !hasPermit
        ? ''
        : bagKeys.length === 0
        ? `<div class="empty-state">Your bag is empty. Craft or buy items first to list a Sell Order!</div>`
        : `<div class="ah-form">
            <div class="ah-field" style="grid-column: span 2;">
              <label for="ah-sell-item">Item from Bag</label>
              <select id="ah-sell-item">
                ${bagKeys.map(k => {
                  const { id, quality, enchant } = parseItemKey(k);
                  const qLbl = quality !== 'standard' ? ` (${QUALITY_META[quality].label})` : '';
                  const eLbl = enchant > 0 ? ` .${enchant}` : '';
                  return `<option value="${k}">${ITEMS[id].name}${qLbl}${eLbl} — Own ${state.inventory[k]}</option>`;
                }).join('')}
              </select>
            </div>
            <div class="ah-field">
              <label for="ah-sell-qty">Qty</label>
              <input type="number" id="ah-sell-qty" min="1" value="1" />
            </div>
            <div class="ah-field">
              <label for="ah-sell-price">Ask Price (each)</label>
              <input type="number" id="ah-sell-price" min="1" value="50" />
            </div>
            <div class="ah-summary-line">
              <span id="ah-sell-info">Fair value: — • Fee (${(ahFee * 100).toFixed(1)}%): —</span>
              <div class="reprice-group">
                <button class="btn btn-green btn-sm" id="btn-ah-instant-sell">Instant Sell</button>
                <button class="btn btn-gold btn-sm" id="btn-ah-list-sell">Post Order (3d)</button>
              </div>
            </div>
          </div>`;

      const listHtml = state.auction.sellOrders.length === 0
        ? `<div class="empty-state">No active Sell Orders. Well-priced listings sell overnight!</div>`
        : state.auction.sellOrders.map((o, idx) => {
            const { id, quality, enchant } = parseItemKey(o.key);
            const item = ITEMS[id];
            return `
              <div class="ah-order-row">
                <div class="item-icon-box">${ICONS[id]}</div>
                <div>
                  <strong>${o.qty}× ${item.name} ${getItemDisplayTags(quality, enchant)}</strong>
                  <div class="item-meta">Asking <strong>${o.price}g</strong> each (${o.price * o.qty}g total) • ${o.daysLeft}d left</div>
                </div>
                <div class="reprice-group">
                  <button class="btn btn-parchment btn-sm" data-sell-adj="${idx}" data-delta="-1" title="Lower price by 1g">-1g</button>
                  <button class="btn btn-parchment btn-sm" data-sell-adj="${idx}" data-delta="1" title="Raise price by 1g">+1g</button>
                  <button class="btn btn-parchment btn-sm" data-cancel-sell="${idx}">Cancel</button>
                </div>
              </div>
            `;
          }).join('');

      const flashHtml = (!hasPermit || !Array.isArray(state.flashAuctions) || state.flashAuctions.length === 0) ? '' : `
        <div class="tier-heading">⚡ Daily Flash Buyers (Accept or Haggle!)</div>
        <div class="panel-grid" style="margin-bottom:12px;">
          ${state.flashAuctions.map((fa, idx) => {
            const have = getTotalBaseItemQty(fa.itemId);
            const item = ITEMS[fa.itemId];
            return `
              <div class="flash-card ${fa.status !== 'open' ? 'gone' : ''}">
                <div class="contract-head">
                  <div class="item-icon-box">${ICONS[fa.itemId]}</div>
                  <div>
                    <strong>${item.name}</strong>
                    <div class="item-meta">Offer: <strong style="color:var(--green);">${fa.offer}g</strong> • Have: ${have}</div>
                  </div>
                </div>
                ${fa.status === 'open' ? `
                  <div class="reprice-group">
                    <button class="btn btn-green btn-sm" data-fa-accept="${idx}" ${have >= 1 ? '' : 'disabled'}>Sell Now</button>
                    <button class="btn btn-gold btn-sm" data-fa-haggle="${idx}">Haggle +15%</button>
                  </div>
                ` : `<div class="item-meta"><strong>${fa.status === 'sold' ? '✓ Sold!' : 'Buyer walked away'}</strong></div>`}
              </div>
            `;
          }).join('')}
        </div>
      `;

      content = `
        ${permitBanner}
        ${flashHtml}
        ${hasPermit ? `<div class="shop-banner">
          <span>List items above NPC prices! <strong>3% non-refundable listing fee</strong>. Use <strong>-1g / +1g</strong> to reprice live!</span>
        </div>` : ''}
        ${form}
        <div class="tier-heading">Active Sell Orders</div>
        ${listHtml}
      `;
    } else if (ahTab === 'buy') {
      const rawIds = Object.keys(ITEMS).filter(id => ITEMS[id].kind === 'raw' && ITEMS[id].unlockWeek <= week && !ITEMS[id].noRRR);
      const form = !hasPermit ? '' : `
        <div class="ah-form">
          <div class="ah-field" style="grid-column: span 2;">
            <label for="ah-buy-item">Raw Material</label>
            <select id="ah-buy-item">
              ${rawIds.map(id => `<option value="${id}">${ITEMS[id].name} (Base ${ITEMS[id].base}g)</option>`).join('')}
            </select>
          </div>
          <div class="ah-field">
            <label for="ah-buy-qty">Qty (1–10)</label>
            <input type="number" id="ah-buy-qty" min="1" max="10" value="3" />
          </div>
          <div class="ah-field">
            <label for="ah-buy-price">Bid Price (each)</label>
            <input type="number" id="ah-buy-price" min="1" value="6" />
          </div>
          <div class="ah-summary-line">
            <span id="ah-buy-info">Escrow total: — (refunded if cancelled or expired)</span>
            <div class="reprice-group">
              <button class="btn btn-green btn-sm" id="btn-ah-instant-buy">Instant Buy</button>
              <button class="btn btn-blue btn-sm" id="btn-ah-list-buy">Place Order (3d)</button>
            </div>
          </div>
        </div>
      `;

      const listHtml = state.auction.buyOrders.length === 0
        ? `<div class="empty-state">No active Buy Orders. Place bids below market price to stock up cheap!</div>`
        : state.auction.buyOrders.map((o, idx) => {
            const item = ITEMS[o.itemId];
            return `
              <div class="ah-order-row">
                <div class="item-icon-box">${ICONS[o.itemId]}</div>
                <div>
                  <strong>${o.qty}× ${item.name}</strong>
                  <div class="item-meta">Bidding <strong>${o.price}g</strong> each (${o.price * o.qty}g escrowed) • ${o.daysLeft}d left</div>
                </div>
                <div class="reprice-group">
                  <button class="btn btn-parchment btn-sm" data-buy-adj="${idx}" data-delta="-1" title="Lower bid by 1g">-1g</button>
                  <button class="btn btn-parchment btn-sm" data-buy-adj="${idx}" data-delta="1" title="Raise bid by 1g">+1g</button>
                  <button class="btn btn-parchment btn-sm" data-cancel-buy="${idx}">Cancel</button>
                </div>
              </div>
            `;
          }).join('');

      content = `
        ${permitBanner}
        ${hasPermit ? `<div class="shop-banner">
          <span>Gold is <strong>escrowed upfront</strong> and refunded in full if you cancel or the order expires after 3 days.</span>
        </div>` : ''}
        ${form}
        <div class="tier-heading">Active Buy Orders</div>
        ${listHtml}
      `;
    } else {
      const ids = Object.keys(ITEMS).filter(id => ITEMS[id].unlockWeek <= week);
      const rows = ids.map(id => {
        const item = ITEMS[id];
        const hist = (state.auction.history && state.auction.history[id]) || [];
        const avg = hist.length ? Math.round(hist.reduce((a, b) => a + b, 0) / hist.length) : item.base;
        const last = hist.length ? hist[hist.length - 1] : item.base;
        return `
          <tr>
            <td><strong>${item.name}</strong></td>
            <td>${item.base}g</td>
            <td><strong>${avg}g</strong></td>
            <td>${last}g</td>
            <td>${buildSparkline(hist)}</td>
          </tr>
        `;
      }).join('');
      content = `
        <table class="ledger-table">
          <thead>
            <tr><th>Item</th><th>Base</th><th>7d Avg</th><th>Latest</th><th>Trend</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
    }

    openModal('Auction House', 'Orders, Escrow & 7-Day Market Trends', '⚖', tabs + content, false);

    document.querySelectorAll('[data-ah-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        SFX.click();
        ahTab = btn.dataset.ahTab;
        openAuctionModal();
      });
    });

    const handlePermitPurchase = (e) => {
      const pCost = getDynamicPermitCost();
      if (state.gold < pCost) { SFX.error(); return; }
      state.gold -= pCost;
      state.weekPurchases += pCost;
      state.auctionPermitDaysLeft = (state.auctionPermitDaysLeft || 0) + 7;
      SFX.payBill();
      floatText(`-${pCost}g Permit`, 'gold', e);
      toast(`Merchant's Guild Permit active! (${state.auctionPermitDaysLeft} days paid in advance)`);
      bumpGold();
      updateHUD();
      openAuctionModal();
      saveGame();
    };
    const buyPermitBtn = document.getElementById('btn-buy-permit');
    if (buyPermitBtn) buyPermitBtn.addEventListener('click', handlePermitPurchase);
    const renewPermitBtn = document.getElementById('btn-renew-permit');
    if (renewPermitBtn) renewPermitBtn.addEventListener('click', handlePermitPurchase);

    // Sell order live preview & submit
    const sellSel = document.getElementById('ah-sell-item');
    const sellQty = document.getElementById('ah-sell-qty');
    const sellPrice = document.getElementById('ah-sell-price');
    const sellInfo = document.getElementById('ah-sell-info');
    if (sellSel && sellQty && sellPrice && sellInfo) {
      const refreshSellInfo = (resetPrice = false) => {
        const key = sellSel.value;
        const fair = getItemFairValue(key);
        const maxQ = getInvQty(key);
        sellQty.max = maxQ;
        if (Number(sellQty.value) > maxQ) sellQty.value = maxQ;
        if (Number(sellQty.value) < 1) sellQty.value = 1;
        if (resetPrice) sellPrice.value = Math.round(fair * 1.15);
        const qty = Number(sellQty.value) || 1;
        const price = Math.max(1, Number(sellPrice.value) || fair);
        const total = qty * price;
        const fee = Math.max(1, Math.round(total * ahFee));
        const ob = getOrderBookFor(key);
        const ratio = price / Math.max(1, fair);
        const chance = ratio <= 0.95 ? 'Very High' : ratio <= 1.10 ? 'High' : ratio <= 1.25 ? 'Medium' : ratio <= 1.45 ? 'Low' : 'Rare';
        sellInfo.textContent = `Top Bid: ${ob.topBid}g • Fair: ${fair}g • Fill: ${chance} • Fee: ${fee}g`;
      };
      sellSel.addEventListener('change', () => refreshSellInfo(true));
      sellQty.addEventListener('input', () => refreshSellInfo(false));
      sellPrice.addEventListener('input', () => refreshSellInfo(false));
      refreshSellInfo(true);

      document.getElementById('btn-ah-instant-sell').addEventListener('click', (e) => {
        const key = sellSel.value;
        const qty = Math.min(getInvQty(key), Math.max(1, Number(sellQty.value) || 1));
        if (qty <= 0) return;
        const ob = getOrderBookFor(key);
        const total = qty * ob.topBid;
        addInv(key, -qty);
        state.gold += total;
        state.weekSales += total;
        state.stats.totalEarned += total;
        trackBestSale(total);
        SFX.sell();
        floatText(`+${total}g Instant!`, 'plus', e);
        toast(`Instant-sold ${qty}× ${ITEMS[parseItemKey(key).id].name} at ${ob.topBid}g each.`);
        bumpGold();
        updateHUD();
        renderMap();
        openAuctionModal();
        saveGame();
      });

      document.getElementById('btn-ah-list-sell').addEventListener('click', (e) => {
        const key = sellSel.value;
        const qty = Math.min(getInvQty(key), Math.max(1, Number(sellQty.value) || 1));
        const price = Math.max(1, Math.round(Number(sellPrice.value) || 1));
        const fee = Math.max(1, Math.round(qty * price * ahFee));
        if (qty <= 0 || state.gold < fee) { SFX.error(); toast('Not enough gold for the 3% listing fee.'); return; }
        addInv(key, -qty);
        state.gold -= fee;
        state.weekPurchases += fee;
        state.auction.sellOrders.push({ key, qty, price, daysLeft: AH_ORDER_DAYS });
        SFX.payBill();
        floatText(`Listed! (-${fee}g fee)`, 'gold', e);
        toast(`Listed ${qty}× ${ITEMS[parseItemKey(key).id].name} at ${price}g each.`);
        updateHUD();
        renderMap();
        openAuctionModal();
        saveGame();
      });
    }

    document.querySelectorAll('[data-sell-adj]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.sellAdj);
        const delta = Number(btn.dataset.delta);
        const o = state.auction.sellOrders[idx];
        if (!o) return;
        o.price = Math.max(1, o.price + delta);
        SFX.click();
        openAuctionModal();
        saveGame();
      });
    });

    document.querySelectorAll('[data-fa-accept]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const fa = state.flashAuctions[Number(btn.dataset.faAccept)];
        if (!fa || fa.status !== 'open' || getTotalBaseItemQty(fa.itemId) < 1) { SFX.error(); return; }
        consumeAnyQuality(fa.itemId, 1);
        fa.status = 'sold';
        state.gold += fa.offer;
        state.weekSales += fa.offer;
        state.stats.totalEarned += fa.offer;
        SFX.sell();
        floatText(`+${fa.offer}g Flash!`, 'gold', e);
        toast(`Flash sale completed: ${ITEMS[fa.itemId].name} for ${fa.offer}g!`);
        bumpGold();
        updateHUD();
        renderMap();
        openAuctionModal();
        saveGame();
      });
    });

    document.querySelectorAll('[data-fa-haggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const fa = state.flashAuctions[Number(btn.dataset.faHaggle)];
        if (!fa || fa.status !== 'open') return;
        if (Math.random() < 0.60) {
          fa.offer = Math.round(fa.offer * 1.15);
          SFX.unlock();
          toast(`Haggle succeeded! Buyer raised offer to ${fa.offer}g!`);
        } else {
          fa.status = 'walked';
          SFX.error();
          toast('Haggle failed! The buyer walked away.');
        }
        openAuctionModal();
        saveGame();
      });
    });

    document.querySelectorAll('[data-cancel-sell]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.cancelSell);
        const o = state.auction.sellOrders.splice(idx, 1)[0];
        if (!o) return;
        addInv(o.key, o.qty);
        SFX.click();
        toast(`Cancelled listing — ${o.qty}× ${ITEMS[parseItemKey(o.key).id].name} returned to bag.`);
        updateHUD();
        openAuctionModal();
        saveGame();
      });
    });

    // Buy order live preview & submit
    const buySel = document.getElementById('ah-buy-item');
    const buyQty = document.getElementById('ah-buy-qty');
    const buyPrice = document.getElementById('ah-buy-price');
    const buyInfo = document.getElementById('ah-buy-info');
    if (buySel && buyQty && buyPrice && buyInfo) {
      const refreshBuyInfo = (resetPrice = false) => {
        const item = ITEMS[buySel.value];
        if (resetPrice) buyPrice.value = Math.max(1, Math.round(item.base * 0.85));
        const qty = Math.min(10, Math.max(1, Number(buyQty.value) || 1));
        const price = Math.max(1, Math.round(Number(buyPrice.value) || item.base));
        const ratio = price / Math.max(1, item.base);
        const chance = ratio >= 1.10 ? 'Very High' : ratio >= 0.95 ? 'High' : ratio >= 0.85 ? 'Medium' : 'Low';
        const ob = getOrderBookFor(buySel.value);
        buyInfo.textContent = `Low Ask: ${ob.lowAsk}g • Escrow: ${qty * price}g • Fill: ${chance}`;
      };
      buySel.addEventListener('change', () => refreshBuyInfo(true));
      buyQty.addEventListener('input', () => refreshBuyInfo(false));
      buyPrice.addEventListener('input', () => refreshBuyInfo(false));
      refreshBuyInfo(true);

      document.getElementById('btn-ah-instant-buy').addEventListener('click', (e) => {
        const itemId = buySel.value;
        const qty = Math.min(10, Math.max(1, Number(buyQty.value) || 1));
        const ob = getOrderBookFor(itemId);
        const total = qty * ob.lowAsk;
        if (state.gold < total) { SFX.error(); toast('Not enough gold for Instant Buy.'); return; }
        state.gold -= total;
        state.weekPurchases += total;
        addInv(itemId, qty);
        SFX.buy();
        floatText(`-${total}g Instant!`, 'minus', e);
        toast(`Instant-bought ${qty}× ${ITEMS[itemId].name} at ${ob.lowAsk}g each.`);
        bumpGold();
        updateHUD();
        renderMap();
        openAuctionModal();
        saveGame();
      });

      document.getElementById('btn-ah-list-buy').addEventListener('click', (e) => {
        const itemId = buySel.value;
        const qty = Math.min(10, Math.max(1, Number(buyQty.value) || 1));
        const price = Math.max(1, Math.round(Number(buyPrice.value) || 1));
        const escrow = qty * price;
        if (state.gold < escrow) { SFX.error(); toast('Not enough gold to escrow this Buy Order.'); return; }
        state.gold -= escrow;
        state.auction.buyOrders.push({ itemId, qty, price, daysLeft: AH_ORDER_DAYS });
        SFX.buy();
        floatText(`-${escrow}g escrow`, 'minus', e);
        toast(`Placed Buy Order: ${qty}× ${ITEMS[itemId].name} at ${price}g each.`);
        updateHUD();
        openAuctionModal();
        saveGame();
      });
    }

    document.querySelectorAll('[data-buy-adj]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.buyAdj);
        const delta = Number(btn.dataset.delta);
        const o = state.auction.buyOrders[idx];
        if (!o) return;
        const newPrice = Math.max(1, o.price + delta);
        const diff = (newPrice - o.price) * o.qty;
        if (diff > 0 && state.gold < diff) { SFX.error(); toast('Not enough gold to raise escrow.'); return; }
        state.gold -= diff;
        o.price = newPrice;
        SFX.click();
        updateHUD();
        openAuctionModal();
        saveGame();
      });
    });

    document.querySelectorAll('[data-cancel-buy]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.cancelBuy);
        const o = state.auction.buyOrders.splice(idx, 1)[0];
        if (!o) return;
        const refund = o.qty * o.price;
        state.gold += refund;
        SFX.click();
        toast(`Cancelled Buy Order — ${refund}g refunded.`);
        updateHUD();
        openAuctionModal();
        saveGame();
      });
    });
  }

  // =========================================================================
  // TOWN LEDGER MODAL (Market overview + weekly profit breakdown)
  // =========================================================================
  function openLedgerModal() {
    SFX.open();
    const week = getWeek();
    const profit = state.weekSales - state.weekPurchases;
    const estTax = getEstimatedTax();
    const shops = BUILDINGS.filter(b => b.type === 'shop' && week >= b.unlockWeek);

    const rows = shops.map(b => {
      const shop = state.shops[b.id];
      const demandHtml = shop.demandIds.map(id => `<span class="ledger-chip demand">${ITEMS[id].name} (${shop.sellPrices[id]}g)</span>`).join('') || '—';
      const dealsHtml = shop.stock.filter(s => s.isBargain && s.qty > 0).map(s => `<span class="ledger-chip deal">${ITEMS[s.id].name} (${s.price}g)</span>`).join('') || '—';
      return `
        <tr>
          <td><strong>${b.name}</strong></td>
          <td>${demandHtml}</td>
          <td>${b.sellOnly ? '<span class="item-meta">Sell-only</span>' : dealsHtml}</td>
          <td><strong>${shop.buyLeft}</strong> / ${shop.buyMax || b.buyQuota}</td>
        </tr>
      `;
    }).join('');

    const rank = getRankMeta();
    const rec = loadRecords();
    const seasonNow = getSeason(week);
    const tips = [];
    for (const b of shops) {
      const s = state.shops[b.id];
      const deal = s.stock.find(x => x.isBargain && x.qty > 0);
      if (deal) {
        tips.push(`<strong>Bargain:</strong> Buy ${ITEMS[deal.id].name} at <strong>${b.name}</strong> for ${deal.price}g.`);
        if (tips.length >= 2) break;
      }
    }
    tips.push(`<strong>Craft Specialty:</strong> ${CAT_LABELS[state.dailySpecialty]} gives <strong>+12% RRR</strong> today (combine with Focus!).`);
    const openFlash = (state.flashAuctions || []).find(fa => fa.status === 'open');
    if (openFlash) {
      tips.push(`<strong>Flash Buyer:</strong> Wants ${ITEMS[openFlash.itemId].name} for <strong>${openFlash.offer}g</strong> in the Auction House.`);
    }

    const body = `
      <div class="shop-banner">
        <span><strong>${seasonNow.icon} ${seasonNow.name}:</strong> ${seasonNow.desc} • <strong>Event:</strong> ${state.event.title}</span>
        <span class="rank-pill">🎖 ${rank.label} (${state.reputation || 0} rep)</span>
      </div>
      <div class="advisor-box">
        <h4>💡 Best Moves Today</h4>
        <ul>${tips.map(t => `<li>${t}</li>`).join('')}</ul>
      </div>
      <div class="summary-box" style="margin-bottom:14px;">
        <div class="summary-row"><span>Week ${week} Sales</span><span class="price-tag good">+${state.weekSales}g</span></div>
        <div class="summary-row"><span>Week ${week} Purchases, Wages &amp; Upkeep</span><span class="price-tag pricey">-${state.weekPurchases}g</span></div>
        <div class="summary-row"><span>Net Profit</span><span>${profit}g</span></div>
        <div class="summary-row"><span>Rent Breakdown</span><span>${RENT_AMOUNT}g base + ${getStaffRentOverhead()}g staff (${getActiveSpecialistCount()} spec, ${state.mineOwned ? state.miners : 0} miners)</span></div>
        <div class="summary-row total"><span>Est. End-of-Week Bills (Rent + 15% Tax)</span><span>${getTotalRentDue() + estTax}g</span></div>
      </div>
      <table class="ledger-table">
        <thead>
          <tr><th>Shop</th><th>★ High Demand (+30%)</th><th>Bargain Deals</th><th>Quota</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="save-backup-row">
        <span class="item-meta"><strong>Best Records:</strong> Charter ${rec.fastestCharter ? `${rec.fastestCharter}d` : '—'} • Best Sale ${rec.highestSale || 0}g • Most Masterworks ${rec.mostMasterworks || 0}</span>
        <div style="margin-left:auto; display:flex; gap:6px;">
          <button class="btn btn-parchment btn-sm" id="btn-export-save">Export Save</button>
          <button class="btn btn-parchment btn-sm" id="btn-import-save">Import Save</button>
        </div>
      </div>
    `;
    openModal('Town Ledger', `Day ${state.day} • Week ${week} • Mode: ${(DIFFICULTY_MODES[state.difficulty] || DIFFICULTY_MODES.standard).label}`, '📜', body, false);

    document.getElementById('btn-export-save').addEventListener('click', () => {
      try {
        const code = btoa(unescape(encodeURIComponent(JSON.stringify(state))));
        navigator.clipboard?.writeText(code).catch(() => {});
        prompt('Copy your save code below (also copied to clipboard if supported):', code);
      } catch (e) { toast('Could not export save.'); }
    });
    document.getElementById('btn-import-save').addEventListener('click', () => {
      const code = prompt('Paste your exported save code:');
      if (!code) return;
      try {
        const parsed = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
        if (parsed && typeof parsed.gold === 'number') {
          state = migrateState(parsed);
          saveGame();
          updateHUD();
          renderMap();
          closeModal();
          toast('Save imported successfully!');
        } else {
          toast('Invalid save code.');
        }
      } catch (e) { toast('Invalid save code.'); }
    });
  }

  // =========================================================================
  // GUILD CHARTER VICTORY MODAL
  // =========================================================================
  function openCharterModal() {
    SFX.open();
    if (state.charterOwned) {
      const html = `
        <div class="summary-box" style="text-align:center;">
          <h3 style="margin:0; font-family:'Cinzel',serif; color:#9c6200; font-size:24px;">🏆 Guild Master</h3>
          <p class="item-meta">You already hold the Royal Guild Charter! Playing in Endless Mode.</p>
          <div class="summary-row"><span>Total Gold Earned</span><span>${state.stats.totalEarned}g</span></div>
          <div class="summary-row"><span>Items Crafted</span><span>${state.stats.itemsCrafted}</span></div>
          <div class="summary-row"><span>Masterworks Forged</span><span>${state.stats.masterworks}</span></div>
          <div class="summary-row"><span>Contracts Completed</span><span>${state.stats.contractsDone}</span></div>
        </div>
      `;
      openModal('Guild Charter', 'Victory Achieved!', '🏆', html, true);
      return;
    }

    const canBuy = state.gold >= CHARTER_COST;
    const html = `
      <div class="summary-box" style="text-align:center;">
        <h3 style="margin:0; font-family:'Cinzel',serif; color:#9c6200; font-size:22px;">Royal Guild Charter</h3>
        <div class="stat-big">${CHARTER_COST}g</div>
        <p class="item-meta">Purchase the Royal Guild Charter to win the game and prove yourself as the realm's finest merchant! You can continue playing in Endless Mode afterwards.</p>
        <div style="margin-top:10px;">
          <button class="btn btn-gold" id="btn-purchase-charter" ${canBuy ? '' : 'disabled'}>
            ${canBuy ? `Purchase Charter (${CHARTER_COST}g)` : `Need ${CHARTER_COST - state.gold}g more`}
          </button>
        </div>
      </div>
    `;
    openModal('Guild Charter', 'Main Goal', '🏆', html, true);

    const buyBtn = document.getElementById('btn-purchase-charter');
    if (buyBtn) {
      buyBtn.addEventListener('click', () => {
        if (state.gold < CHARTER_COST) return;
        state.gold -= CHARTER_COST;
        state.charterOwned = true;
        const rec = loadRecords();
        if (!rec.fastestCharter || state.day < rec.fastestCharter) {
          rec.fastestCharter = state.day;
          saveRecords(rec);
        }
        SFX.unlock();
        burstConfetti(60);
        updateHUD();
        saveGame();
        const winHtml = `
          <div class="summary-box" style="text-align:center;">
            <h3 style="margin:0; font-family:'Cinzel',serif; color:#2f7d4a; font-size:26px;">Victory!</h3>
            <p style="font-weight:700; margin:6px 0;">You earned the Royal Guild Charter on Day ${state.day} (Week ${getWeek()})!</p>
            <div class="summary-row"><span>Total Gold Earned</span><span>${state.stats.totalEarned}g</span></div>
            <div class="summary-row"><span>Items Crafted</span><span>${state.stats.itemsCrafted}</span></div>
            <div class="summary-row"><span>Masterworks Forged</span><span>${state.stats.masterworks}</span></div>
            <div class="summary-row"><span>Contracts Completed</span><span>${state.stats.contractsDone}</span></div>
            <div style="display:flex; gap:10px; justify-content:center; margin-top:14px;">
              <button class="btn btn-gold" id="btn-endless">Continue Endless</button>
              <button class="btn btn-parchment" id="btn-new-run">New Game</button>
            </div>
          </div>
        `;
        openModal('Charter Claimed!', 'Congratulations, Guild Master!', '🏆', winHtml, true);
        document.getElementById('btn-endless').addEventListener('click', closeModal);
        document.getElementById('btn-new-run').addEventListener('click', resetGame);
      });
    }
  }

  // =========================================================================
  // ORGANIZED INVENTORY MODAL (Filter tabs + Best Sell Offer)
  // =========================================================================
  function openInventoryModal() {
    SFX.open();
    const allKeys = Object.keys(state.inventory).filter(k => state.inventory[k] > 0);
    const filtered = allKeys.filter(k => {
      const { id } = parseItemKey(k);
      const item = ITEMS[id];
      if (!item) return false;
      if (bagFilter === 'raw') return item.kind === 'raw';
      if (bagFilter === 'crafted') return item.kind === 'crafted';
      return true;
    });

    const tabs = `
      <div class="modal-tabs">
        <button class="tab-btn ${bagFilter === 'all' ? 'active' : ''}" data-bag-tab="all">All (${allKeys.length})</button>
        <button class="tab-btn ${bagFilter === 'raw' ? 'active' : ''}" data-bag-tab="raw">Raw Materials</button>
        <button class="tab-btn ${bagFilter === 'crafted' ? 'active' : ''}" data-bag-tab="crafted">Crafted Goods</button>
      </div>
    `;

    const essenceQty = getInvQty('arcaneEssence');
    const grid = filtered.length === 0
      ? `<div class="empty-state">No items in this category.</div>`
      : `<div class="bag-grid">
          ${filtered.map(key => {
            const { id, quality, enchant } = parseItemKey(key);
            const item = ITEMS[id];
            const best = getBestSellOffer(key);
            const canEnchant = item.kind === 'crafted' && enchant < 3 && essenceQty > 0;
            return `
              <div class="bag-card">
                <div class="item-icon-box ${getIconGlowClass(quality, enchant)}">${ICONS[id]}</div>
                <div>
                  <strong>${item.name} ${getItemDisplayTags(quality, enchant)}</strong>
                  <span>Qty: ${state.inventory[key]}</span>
                  ${best.price > 0 ? `<span class="best-mini">Best: ${best.price}g (${best.shopName})</span>` : ''}
                  ${canEnchant ? `<button class="btn btn-blue btn-sm enchant-btn" data-bag-enchant="${key}">Enchant → .${enchant + 1}</button>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>`;

    openModal('Your Bag', `${totalBagItems()} total items carried`, '🎒', tabs + grid, true);

    document.querySelectorAll('[data-bag-enchant]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (enchantItem(btn.dataset.bagEnchant, e)) openInventoryModal();
      });
    });

    document.querySelectorAll('[data-bag-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        SFX.click();
        bagFilter = btn.dataset.bagTab;
        openInventoryModal();
      });
    });
  }

  // =========================================================================
  // WEEKLY SETTLEMENT & GAME OVER
  // =========================================================================
  function openSettlementModal() {
    const p = state.pendingSettlement;
    if (!p) return;
    const totalDue = p.rent + p.tax;
    const nextWeek = p.week + 1;
    const unlockInfo = UNLOCK_TEXT[nextWeek];

    let loanSection = '';
    if (p.billsPaid && state.loan) {
      const l = state.loan;
      const forecloseAt = l.forecloseAt || 10;
      const isFirstDue = l.weeksElapsed === 0;
      const baseRate = l.baseRate || 0.05;
      const rate = baseRate + l.missedWeeks * 0.03;
      const fullCost = isFirstDue ? l.balance : Math.round(l.balance * (1 + rate));
      const instBase = Math.min(100, l.balance);
      const instCost = Math.round(instBase + l.balance * rate);
      loanSection = `
        <div class="summary-box" style="margin-top:12px; border-color:#d18373;">
          <div class="summary-row"><span>Active Bank Loan</span><span class="price-tag pricey">${l.balance}g</span></div>
          <div class="summary-row"><span>Weeks Elapsed</span><span>${l.weeksElapsed + 1} / ${forecloseAt}</span></div>
          <div class="item-meta">
            ${isFirstDue ? 'First week due! Pay in full right now for <strong>0% interest</strong>.' : `Installment interest rate: <strong>${Math.round(rate * 100)}%</strong>. Skipping raises interest and counts toward foreclosure.`}
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:6px;">
            <button class="btn btn-green btn-sm" id="settle-loan-full" ${state.gold >= fullCost ? '' : 'disabled'}>
              Pay Full (${fullCost}g)
            </button>
            <button class="btn btn-blue btn-sm" id="settle-loan-inst" ${state.gold >= instCost ? '' : 'disabled'}>
              Pay Installment (${instCost}g)
            </button>
            <button class="btn btn-parchment btn-sm" id="settle-loan-skip">
              Skip This Week
            </button>
          </div>
        </div>
      `;
    }

    const canAffordBills = state.gold >= totalDue;
    const body = `
      <div class="summary-box">
        <div class="summary-row"><span>Week ${p.week} Sales</span><span class="price-tag good">+${p.sales}g</span></div>
        <div class="summary-row"><span>Week ${p.week} Purchases, Wages &amp; Upkeep</span><span class="price-tag pricey">-${p.purchases}g</span></div>
        <div class="summary-row"><span>Net Weekly Profit</span><span>${p.profit}g</span></div>
        <div class="summary-row"><span>Weekly Rent (Base + Hired Staff)</span><span>${p.baseRent || RENT_AMOUNT}g + ${p.staffRent || 0}g = ${p.rent}g</span></div>
        <div class="summary-row"><span>Profit Tax (15%)</span><span>${p.tax}g</span></div>
        <div class="summary-row total"><span>Total Bills Due</span><span>${totalDue}g</span></div>
      </div>
      ${!p.billsPaid ? `
        <div style="margin-top:14px; display:flex; justify-content:flex-end; gap:10px; flex-wrap:wrap;">
          ${canAffordBills
            ? `<button class="btn btn-gold" id="btn-pay-bills">Pay ${totalDue}g Rent &amp; Tax</button>`
            : `${!state.loan ? `<button class="btn btn-blue" id="btn-bailout-loan">Emergency Bank Bailout (+20% fee)</button>` : ''}
               <button class="btn btn-red" id="btn-trigger-gameover">Cannot Pay (Game Over)</button>`
          }
        </div>
      ` : `
        ${unlockInfo ? `
          <div class="unlock-callout">
            ${ICONS[unlockInfo.id]}
            <div>
              <div>${unlockInfo.title}</div>
              <div class="item-meta">${unlockInfo.desc}</div>
            </div>
          </div>
        ` : ''}
        ${loanSection}
        ${!state.loan ? `
          <div style="margin-top:14px; display:flex; justify-content:flex-end;">
            <button class="btn btn-gold" id="btn-start-next-week">Begin Week ${nextWeek} →</button>
          </div>
        ` : ''}
      `}
    `;

    openModal(`End of Week ${p.week}`, `Settlement & Taxes`, ICONS.bank, body, true);

    const payBillsBtn = document.getElementById('btn-pay-bills');
    if (payBillsBtn) {
      payBillsBtn.addEventListener('click', () => {
        state.gold -= totalDue;
        p.billsPaid = true;
        addReputation(25, 'Bills paid on time');
        SFX.payBill();
        burstConfetti(unlockInfo ? 38 : 20);
        if (unlockInfo) SFX.unlock();
        bumpGold();
        updateHUD();
        openSettlementModal();
        saveGame();
      });
    }

    const bailBtn = document.getElementById('btn-bailout-loan');
    if (bailBtn) {
      bailBtn.addEventListener('click', () => {
        const shortfall = totalDue - state.gold;
        const principal = Math.ceil(shortfall * 1.20);
        state.loan = {
          amount: principal,
          balance: principal,
          totalWeeks: 2,
          baseRate: 0.08,
          forecloseAt: 3,
          weeksElapsed: 0,
          missedWeeks: 0,
          startWeek: p.week
        };
        state.creditScore = 0;
        state.gold += shortfall;
        SFX.error();
        toast(`Emergency bailout granted! Owe ${principal}g (tight 3-wk deadline, Bronze credit).`);
        openSettlementModal();
        saveGame();
      });
    }

    const goBtn = document.getElementById('btn-trigger-gameover');
    if (goBtn) {
      goBtn.addEventListener('click', () => {
        triggerGameOver(`You couldn't afford the ${totalDue}g weekly Rent & Tax at the end of Week ${p.week}.`);
      });
    }

    const loanFull = document.getElementById('settle-loan-full');
    if (loanFull) {
      loanFull.addEventListener('click', () => {
        const l = state.loan;
        const rate = (l.baseRate || 0.05) + l.missedWeeks * 0.03;
        const cost = l.weeksElapsed === 0 ? l.balance : Math.round(l.balance * (1 + rate));
        state.gold -= cost;
        state.loan = null;
        SFX.payBill();
        toast('Loan paid in full!');
        finishSettlement();
      });
    }

    const loanInst = document.getElementById('settle-loan-inst');
    if (loanInst) {
      loanInst.addEventListener('click', () => {
        const l = state.loan;
        const rate = (l.baseRate || 0.05) + l.missedWeeks * 0.03;
        const instBase = Math.min(100, l.balance);
        const interest = Math.round(l.balance * rate);
        const cost = instBase + interest;
        state.gold -= cost;
        l.balance = Math.max(0, l.balance - instBase);
        l.weeksElapsed += 1;
        SFX.payBill();
        if (l.balance <= 0) {
          state.loan = null;
          toast('Loan completely repaid!');
        } else {
          toast(`Paid ${cost}g installment (${l.balance}g remaining).`);
        }
        finishSettlement();
      });
    }

    const loanSkip = document.getElementById('settle-loan-skip');
    if (loanSkip) {
      loanSkip.addEventListener('click', () => {
        const l = state.loan;
        const forecloseAt = l.forecloseAt || 10;
        l.weeksElapsed += 1;
        l.missedWeeks += 1;
        const rate = (l.baseRate || 0.05) + l.missedWeeks * 0.03;
        l.balance = Math.round(l.balance * (1 + rate));
        SFX.error();
        if (l.weeksElapsed >= forecloseAt) {
          if (l.collateralMine && state.mineOwned) {
            state.mineOwned = false;
            state.miners = 0;
            state.mineUpkeepDaysLeft = 0;
            state.loan = null;
            state.creditScore = 0;
            toast('The Bank seized your Mine to settle your defaulted collateral loan!');
            finishSettlement();
            return;
          }
          triggerGameOver(`You failed to repay your loan within ${forecloseAt} weeks. The Bank seized your shop.`);
          return;
        }
        toast(`Skipped loan payment. Balance rose to ${l.balance}g!`);
        finishSettlement();
      });
    }

    const nextBtn = document.getElementById('btn-start-next-week');
    if (nextBtn) {
      nextBtn.addEventListener('click', finishSettlement);
    }
  }

  function finishSettlement() {
    state.weekSales = 0;
    state.weekPurchases = 0;
    state.pendingSettlement = null;
    state.day += 1;
    state.hour = 0;
    state.contracts = generateWeeklyContracts(getWeek());
    generateDailyMarkets(state, false);
    SFX.newDay();
    updateHUD();
    renderMap();
    saveGame();
    closeModal();
    const nextSeason = getSeason(getWeek());
    showDayCurtain(state.day, `Week ${getWeek()} • ${nextSeason.icon} ${nextSeason.name}!`);
    toast(`Welcome to Week ${getWeek()} — ${nextSeason.icon} ${nextSeason.name}: ${nextSeason.desc}`);
  }

  function triggerGameOver(reason) {
    state.gameOver = reason;
    state.pendingSettlement = null;
    SFX.gameOver();
    saveGame();
    const html = `
      <div class="summary-box" style="text-align:center;">
        <h3 style="margin:0; font-family:'Cinzel',serif; color:#b53a2d; font-size:24px;">Game Over</h3>
        <p style="font-size:14px; font-weight:700;">${reason}</p>
        <div class="item-meta">Reached Day ${state.day} (Week ${getWeek()}) • Final Gold: ${state.gold}g</div>
        <div style="margin-top:14px;">
          <button class="btn btn-gold" id="btn-play-again">Start New Game</button>
        </div>
      </div>
    `;
    openModal('Shop Closed', 'End of Run', ICONS.workshop, html, true);
    document.getElementById('btn-play-again').addEventListener('click', resetGame);
  }

  function openNewGameModal() {
    SFX.open();
    const html = `
      <div class="shop-banner">
        <span>Choose a difficulty mode for your new merchant run (current progress will be replaced):</span>
      </div>
      <div class="panel-grid">
        ${Object.values(DIFFICULTY_MODES).map(m => `
          <div class="mode-card">
            <h4>${m.label}</h4>
            <div class="recipe-time">Start: ${m.startGold}g</div>
            <div class="item-meta">${m.desc}</div>
            <button class="btn ${m.id === 'standard' ? 'btn-gold' : 'btn-parchment'} btn-sm" data-start-mode="${m.id}">
              Start ${m.id === 'standard' ? 'Standard' : m.id === 'hard' ? 'Hard Times' : 'Self-Made'}
            </button>
          </div>
        `).join('')}
      </div>
    `;
    openModal('New Game', 'Select Challenge Mode', '↺', html, true);
    document.querySelectorAll('[data-start-mode]').forEach(btn => {
      btn.addEventListener('click', () => resetGame(btn.dataset.startMode));
    });
  }

  function resetGame(difficulty = 'standard') {
    SFX.click();
    stopCraftLoop();
    localStorage.removeItem(SAVE_KEY);
    state = createNewState(difficulty);
    saveGame();
    document.getElementById('modal-backdrop').classList.add('hidden');
    updateHUD();
    renderMap();
    toast(`New ${(DIFFICULTY_MODES[difficulty] || DIFFICULTY_MODES.standard).label} run started!`);
  }

  // =========================================================================
  // INIT & WIRE EVENTS + KEYBOARD SHORTCUTS
  // =========================================================================
  function init() {
    state = loadGame() || createNewState();

    document.getElementById('btn-inventory').addEventListener('click', openInventoryModal);
    document.getElementById('btn-auction').addEventListener('click', openAuctionModal);
    document.getElementById('btn-ledger').addEventListener('click', openLedgerModal);
    document.getElementById('hud-tax-pill').addEventListener('click', openLedgerModal);
    document.getElementById('btn-charter').addEventListener('click', openCharterModal);
    document.getElementById('btn-wait').addEventListener('click', waitUntilTomorrow);
    document.getElementById('visitor-fab').addEventListener('click', openVisitorModal);
    const toggleHelp = (forceState = null) => {
      const drawer = document.getElementById('help-drawer');
      if (!drawer) return;
      const shouldOpen = forceState !== null ? forceState : !drawer.classList.contains('open');
      drawer.classList.toggle('open', shouldOpen);
      drawer.setAttribute('aria-hidden', shouldOpen ? 'false' : 'true');
      if (shouldOpen) SFX.open(); else SFX.click();
    };
    document.getElementById('btn-help').addEventListener('click', () => toggleHelp());
    document.getElementById('help-close').addEventListener('click', () => toggleHelp(false));
    document.getElementById('btn-sound').addEventListener('click', () => {
      state.muted = !state.muted;
      updateHUD();
      saveGame();
      if (!state.muted) SFX.click();
    });
    document.getElementById('btn-reset').addEventListener('click', openNewGameModal);
    document.getElementById('modal-close').addEventListener('click', closeModal);
    document.getElementById('modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

      if (e.key === 'Escape') {
        const drawer = document.getElementById('help-drawer');
        if (drawer && drawer.classList.contains('open')) {
          toggleHelp(false);
          return;
        }
        closeModal();
        return;
      }

      if (e.code === 'Space' && activeCraft) {
        e.preventDefault();
        hitCraftTarget();
        return;
      }
      if (e.key.toLowerCase() === 'f' && activeCraft && activeCraft.style === 'metal') {
        activeCraft.heat = Math.min(100, activeCraft.heat + 26);
        playTone(180, 0.14, 'triangle', 0.08, 300);
        return;
      }

      const modalOpen = !document.getElementById('modal-backdrop').classList.contains('hidden');
      if (modalOpen || state.pendingSettlement || state.gameOver) return;

      const k = e.key.toLowerCase();
      if (k === 'h') { toggleHelp(); return; }
      if (k === 'w') waitUntilTomorrow();
      else if (k === 'a') openAuctionModal();
      else if (k === 'b') openInventoryModal();
      else if (k === 'l') openLedgerModal();
      else if (k >= '1' && k <= '9') {
        const b = BUILDINGS[Number(k) - 1];
        if (b && getWeek() >= b.unlockWeek) {
          SFX.open();
          openBuilding(b.id);
        }
      }
    });

    updateHUD();
    renderMap();

    if (state.gameOver) triggerGameOver(state.gameOver);
    else if (state.pendingSettlement) openSettlementModal();
  }

  init();
})();
