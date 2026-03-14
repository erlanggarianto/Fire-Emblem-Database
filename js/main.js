// ============================================================
//  FIRE EMBLEM: THREE HOUSES DATABASE — Compact Character Page
// ============================================================

// ── Data ────────────────────────────────────────────────────

const STAT_META = {
  hp:  { label: 'HP',  max: 80 },
  str: { label: 'Str', max: 32 },
  mag: { label: 'Mag', max: 32 },
  dex: { label: 'Dex', max: 32 },
  spd: { label: 'Spd', max: 32 },
  lck: { label: 'Lck', max: 32 },
  def: { label: 'Def', max: 28 },
  res: { label: 'Res', max: 28 },
  cha: { label: 'Cha', max: 30 },
};

const bylethData = {
  male: {
    stats: {
      hp:  { base: 27, growth: 45 },
      str: { base: 13, growth: 45 },
      mag: { base:  6, growth: 30 },
      dex: { base:  9, growth: 45 },
      spd: { base:  8, growth: 45 },
      lck: { base:  8, growth: 35 },
      def: { base:  6, growth: 25 },
      res: { base:  6, growth: 25 },
      cha: { base:  7, growth: 40 },
    },
    proficiencies: [
      { name: 'Sword',    icon: '⚔️', rank: 'D+', cls: 'rank-Dp', budding: false },
      { name: 'Lance',    icon: '🔱', rank: 'E',  cls: 'rank-E',  budding: false },
      { name: 'Axe',      icon: '🪓', rank: 'E',  cls: 'rank-E',  budding: false },
      { name: 'Bow',      icon: '🏹', rank: 'E',  cls: 'rank-E',  budding: false },
      { name: 'Brawl',   icon: '👊', rank: 'E',  cls: 'rank-E',  budding: false },
      { name: 'Reason',   icon: '📘', rank: 'E',  cls: 'rank-E',  budding: true  },
      { name: 'Faith',    icon: '✨', rank: 'D',  cls: 'rank-D',  budding: false },
      { name: 'Authority',icon: '📜', rank: 'D+', cls: 'rank-Dp', budding: false },
      { name: 'H.Armor',  icon: '🛡️', rank: 'E',  cls: 'rank-E',  budding: false },
      { name: 'Riding',   icon: '🐴', rank: 'E',  cls: 'rank-E',  budding: false },
      { name: 'Flying',   icon: '🦅', rank: 'E',  cls: 'rank-E',  budding: false },
    ],
  },
  female: {
    stats: {
      hp:  { base: 27, growth: 45 },
      str: { base: 11, growth: 40 },
      mag: { base:  8, growth: 35 },
      dex: { base: 11, growth: 45 },
      spd: { base:  9, growth: 45 },
      lck: { base:  9, growth: 40 },
      def: { base:  5, growth: 20 },
      res: { base:  7, growth: 30 },
      cha: { base:  7, growth: 40 },
    },
    proficiencies: [
      { name: 'Sword',    icon: '⚔️', rank: 'D+', cls: 'rank-Dp', budding: false },
      { name: 'Lance',    icon: '🔱', rank: 'E',  cls: 'rank-E',  budding: false },
      { name: 'Axe',      icon: '🪓', rank: 'E',  cls: 'rank-E',  budding: false },
      { name: 'Bow',      icon: '🏹', rank: 'E',  cls: 'rank-E',  budding: false },
      { name: 'Brawl',   icon: '👊', rank: 'E',  cls: 'rank-E',  budding: false },
      { name: 'Reason',   icon: '📘', rank: 'E',  cls: 'rank-E',  budding: true  },
      { name: 'Faith',    icon: '✨', rank: 'D',  cls: 'rank-D',  budding: false },
      { name: 'Authority',icon: '📜', rank: 'D+', cls: 'rank-Dp', budding: false },
      { name: 'H.Armor',  icon: '🛡️', rank: 'E',  cls: 'rank-E',  budding: false },
      { name: 'Riding',   icon: '🐴', rank: 'E',  cls: 'rank-E',  budding: false },
      { name: 'Flying',   icon: '🦅', rank: 'E',  cls: 'rank-E',  budding: false },
    ],
  },
};

const sharedData = {

  magic: {
    reason: [
      { spell: 'Wind',        req: 'D',  cls: 'rank-D',  uses: '5/5', type: 'attack', typeLabel: 'Atk'  },
      { spell: 'Cutting Gale',req: 'C',  cls: 'rank-C',  uses: '3/3', type: 'attack', typeLabel: 'Atk'  },
      { spell: 'Thoron',      req: 'B',  cls: 'rank-B',  uses: '3/3', type: 'attack', typeLabel: 'Atk'  },
      { spell: 'Bolting',     req: 'A',  cls: 'rank-A',  uses: '1/1', type: 'attack', typeLabel: 'Atk'  },
    ],
    faith: [
      { spell: 'Heal',      req: 'D',  cls: 'rank-D',  uses: '7/7', type: 'heal',   typeLabel: 'Heal' },
      { spell: 'Nosferatu', req: 'D+', cls: 'rank-Dp', uses: '3/3', type: 'attack', typeLabel: 'Atk'  },
      { spell: 'Recover',   req: 'C',  cls: 'rank-C',  uses: '4/4', type: 'heal',   typeLabel: 'Heal' },
      { spell: 'Aura',      req: 'A',  cls: 'rank-A',  uses: '3/3', type: 'attack', typeLabel: 'Atk'  },
    ],
  },

  abilities: {
    personal: [
      { name: "Professor's Guidance",
        desc: "Adjacent allies gain Atk/Spd +2 during combat.",
        upgrade: "Ch.10 → Professor's Guidance+: Atk/Spd +4." },
    ],
    learned: [
      { name: 'Battalion Vantage',     desc: 'HP ≤ 25%: unit attacks first even when defending (battalion required).' },
      { name: 'Model Leader',          desc: '+5 to all battalion stats.' },
      { name: 'Battalion Desperation', desc: 'HP ≤ 50%: follow-up attacks precede enemy retaliation (battalion required).' },
      { name: 'Rally Movement',        desc: 'Rally: grant Mov+1 to an adjacent ally until end of turn.' },
    ],
  },

  combatArts: [
    { name: 'Bane of Monsters', weapon: 'Sword', desc: 'Effective vs. monsters.',                        might: '+12', hit: '±0',  crit: '±0'  },
    { name: 'Windsweep',        weapon: 'Sword', desc: 'Prevents counter if Spd > foe.',                 might: '+3',  hit: '+20', crit: '±0'  },
    { name: 'Draining Blow',    weapon: 'Sword', desc: 'Restores HP equal to 50% of damage dealt.',      might: '+3',  hit: '±0',  crit: '±0'  },
    { name: 'Mystic Blow',      weapon: 'Sword', desc: 'Damage calculated with higher of Str or Mag.',   might: '+3',  hit: '±0',  crit: '+10' },
  ],

  support: [
    { name: 'Sothis',       max: 'A',  hasS: false },
    { name: 'Edelgard',     max: 'A+', hasS: true  },
    { name: 'Hubert',       max: 'A+', hasS: false },
    { name: 'Ferdinand',    max: 'A+', hasS: false },
    { name: 'Bernadetta',   max: 'A+', hasS: true  },
    { name: 'Caspar',       max: 'A+', hasS: false },
    { name: 'Petra',        max: 'A+', hasS: true  },
    { name: 'Linhardt',     max: 'A+', hasS: false },
    { name: 'Dorothea',     max: 'A+', hasS: true  },
    { name: 'Dimitri',      max: 'A+', hasS: true  },
    { name: 'Dedue',        max: 'A+', hasS: false },
    { name: 'Sylvain',      max: 'A+', hasS: true  },
    { name: 'Felix',        max: 'A+', hasS: false },
    { name: 'Annette',      max: 'A+', hasS: true  },
    { name: 'Mercedes',     max: 'A+', hasS: true  },
    { name: 'Ingrid',       max: 'A+', hasS: true  },
    { name: 'Claude',       max: 'A+', hasS: true  },
    { name: 'Lorenz',       max: 'A+', hasS: false },
    { name: 'Hilda',        max: 'A+', hasS: true  },
    { name: 'Lysithea',     max: 'A+', hasS: true  },
    { name: 'Raphael',      max: 'A+', hasS: false },
    { name: 'Ignatz',       max: 'A+', hasS: false },
    { name: 'Marianne',     max: 'A+', hasS: true  },
    { name: 'Leonie',       max: 'A+', hasS: true  },
    { name: 'Seteth',       max: 'B',  hasS: false },
    { name: 'Flayn',        max: 'B',  hasS: false },
    { name: 'Hanneman',     max: 'B',  hasS: false },
    { name: 'Manuela',      max: 'B',  hasS: true  },
    { name: 'Alois',        max: 'B',  hasS: false },
    { name: 'Shamir',       max: 'B',  hasS: false },
    { name: 'Cyril',        max: 'B',  hasS: false },
    { name: 'Catherine',    max: 'B',  hasS: true  },
  ],

  classes: {
    beginner: [
      { name: 'Myrmidon',  type: 'Infantry', bumps: { Spd: 2 },          ability: 'Avoid +10',     exclusive: false },
      { name: 'Soldier',   type: 'Infantry', bumps: { Def: 1 },          ability: 'Gallop',         exclusive: false },
      { name: 'Fighter',   type: 'Infantry', bumps: { Str: 2 },          ability: 'Prowl',          exclusive: false },
      { name: 'Monk',      type: 'Infantry', bumps: { Mag: 2, Res: 1 }, ability: 'Miracle',        exclusive: false },
    ],
    intermediate: [
      { name: 'Mercenary',   type: 'Infantry', bumps: { Str: 2, Spd: 1 },     ability: 'Vantage',        exclusive: false },
      { name: 'Thief',       type: 'Infantry', bumps: { Spd: 4 },              ability: 'Steal',          exclusive: false },
      { name: 'Swordmaster', type: 'Infantry', bumps: { Str: 2, Spd: 4 },     ability: 'Swordfaire',     exclusive: false },
      { name: 'Assassin',    type: 'Infantry', bumps: { Spd: 3, Dex: 2 },     ability: 'Lethality',      exclusive: false },
      { name: 'Brigand',     type: 'Infantry', bumps: { Str: 4 },              ability: 'Death Blow',     exclusive: false },
      { name: 'Warrior',     type: 'Infantry', bumps: { Str: 5, HP: 5 },       ability: 'Wrath',          exclusive: false },
      { name: 'Brawler',     type: 'Infantry', bumps: { Str: 4, Spd: 2 },     ability: 'Unarmed Combat', exclusive: false },
      { name: 'Mage',        type: 'Infantry', bumps: { Mag: 4, Res: 2 },     ability: 'Fiendish Blow',  exclusive: false },
      { name: 'Dark Mage',   type: 'Infantry', bumps: { Mag: 4 },              ability: 'Heartseeker',    exclusive: false },
      { name: 'Priest',      type: 'Infantry', bumps: { Mag: 3, Res: 3 },     ability: 'Renewal',        exclusive: false },
    ],
    advanced: [
      { name: 'Hero',            type: 'Infantry', bumps: { Str: 5, Spd: 3 },          ability: 'Vantage',         exclusive: false },
      { name: 'Fortress Knight', type: 'Infantry', bumps: { Def: 8, Str: 2, Spd: -3 }, ability: 'Pavise',          exclusive: false },
      { name: 'Grappler',        type: 'Infantry', bumps: { Str: 7, Spd: 2 },          ability: 'Counterstrike',   exclusive: false },
      { name: 'Warlock',         type: 'Infantry', bumps: { Mag: 7 },                  ability: 'Black Tomefaire', exclusive: false },
      { name: 'Bishop',          type: 'Infantry', bumps: { Mag: 5, Res: 5 },          ability: 'White Tomefaire', exclusive: false },
      { name: 'Wyvern Rider',    type: 'Flying',   bumps: { Str: 5, Def: 2 },          ability: 'Triangle Attack', exclusive: false },
      { name: 'Pegasus Knight',  type: 'Flying',   bumps: { Spd: 5, Res: 4 },          ability: 'Darting Blow',    exclusive: false },
      { name: 'Paladin',         type: 'Mounted',  bumps: { Str: 4, Def: 3 },          ability: 'Lancefaire',      exclusive: false },
      { name: 'Mortal Savant',   type: 'Infantry', bumps: { Str: 3, Mag: 3, Spd: 3 }, ability: 'Swordfaire',      exclusive: false },
    ],
    master: [
      { name: 'Falcon Knight', type: 'Flying',   bumps: { Spd: 8, Res: 6 },     ability: 'Lancefaire',           exclusive: false },
      { name: 'Wyvern Lord',   type: 'Flying',   bumps: { Str: 8, Def: 3 },     ability: 'Axefaire',             exclusive: false },
      { name: 'Great Knight',  type: 'Mounted',  bumps: { Str: 7, Def: 5 },     ability: 'Armored Blow',         exclusive: false },
      { name: 'Holy Knight',   type: 'Mounted',  bumps: { Mag: 5, Res: 5 },     ability: 'Sacred Power',         exclusive: false },
      { name: 'Dark Knight',   type: 'Mounted',  bumps: { Mag: 6, Def: 3 },     ability: 'Fiendish Blow',        exclusive: false },
      { name: 'Bow Knight',    type: 'Mounted',  bumps: { Str: 5, Spd: 5 },     ability: 'Bowfaire',             exclusive: false },
      { name: 'War Master',    type: 'Infantry', bumps: { Str: 9, Def: 2 },     ability: 'Axefaire',             exclusive: false },
      { name: 'Gremory',       type: 'Infantry', bumps: { Mag: 8, Res: 5 },     ability: 'Black/White Magic ×2', exclusive: false },
    ],
    unique: [
      { name: 'Enlightened One', type: 'Lord',
        bumps: { Str: 5, Mag: 5, Spd: 4, Def: 3, Res: 3 },
        ability: 'Sword/Brawl/Reason/Faith mastery', exclusive: true },
    ],
    dlc: [
      { name: 'Dark Flier', type: 'Flying',   bumps: { Mag: 6, Spd: 5 }, ability: 'Transmute',      exclusive: false },
      { name: 'Trickster',  type: 'Infantry', bumps: { Spd: 5, Mag: 4 }, ability: 'Trick',          exclusive: false },
      { name: 'Valkyrie',   type: 'Mounted',  bumps: { Mag: 8 },          ability: 'Dark Tomefaire', exclusive: false },
      { name: 'War Cleric', type: 'Infantry', bumps: { Str: 5, Res: 3 }, ability: 'Brawlfaire',     exclusive: false },
      { name: 'War Monk',   type: 'Infantry', bumps: { Str: 5, Res: 3 }, ability: 'Brawlfaire',     exclusive: false },
    ],
  },
};

// ── State ────────────────────────────────────────────────────

let gender   = 'male';
let magicTab = 'reason';
let classTab = 'beginner';

// ── Render: Quick-stat strip ─────────────────────────────────

function renderQuickStats() {
  const stats = bylethData[gender].stats;
  const bst   = Object.entries(stats).filter(([k]) => k !== 'hp').reduce((s, [, v]) => s + v.base, 0);

  document.getElementById('heroQuickStats').innerHTML =
    Object.entries(stats).map(([key, val]) =>
      `<span class="qs-item"><span class="qs-k">${STAT_META[key].label}</span><span class="qs-v">${val.base}</span></span>`
    ).join('') +
    `<span class="qs-item qs-bst"><span class="qs-k">BST</span><span class="qs-v">${bst}</span></span>`;
}

// ── Render: Stats ────────────────────────────────────────────

function renderStats() {
  const stats = bylethData[gender].stats;
  const grid  = document.getElementById('statsGrid');

  grid.innerHTML = Object.entries(stats).map(([key, val]) => {
    const pct = Math.round((val.base / STAT_META[key].max) * 100);
    return `
      <div class="stat-row" data-stat="${key}">
        <div class="stat-label">${STAT_META[key].label}</div>
        <div class="stat-bar-wrap">
          <div class="stat-bar-track"><div class="stat-bar-fill" data-pct="${pct}"></div></div>
          <div class="stat-growth">${val.growth}%</div>
        </div>
        <div class="stat-value">${val.base}</div>
      </div>`;
  }).join('');

  requestAnimationFrame(() => requestAnimationFrame(() => {
    grid.querySelectorAll('.stat-bar-fill').forEach(b => { b.style.width = b.dataset.pct + '%'; });
  }));
}

// ── Render: Proficiencies ────────────────────────────────────

function renderProficiencies() {
  document.getElementById('proficiencyGrid').innerHTML =
    bylethData[gender].proficiencies.map(p =>
      `<div class="proficiency-item${p.budding ? ' budding' : ''}" title="${p.name}${p.budding ? ' (Budding Talent)' : ''}">
        <span class="prof-icon">${p.icon}</span>
        <span class="prof-name">${p.name}</span>
        <span class="rank-badge ${p.cls}">${p.rank}</span>
      </div>`
    ).join('');
}

// ── Render: Magic ────────────────────────────────────────────

function renderMagic() {
  document.getElementById('magicContent').innerHTML =
    sharedData.magic[magicTab].map(s =>
      `<div class="magic-row">
        <div class="magic-req"><span class="rank-badge ${s.cls}">${s.req}</span></div>
        <div class="magic-name">${s.spell}</div>
        <span class="magic-type-badge type-${s.type}">${s.typeLabel}</span>
        <span class="magic-uses">${s.uses}</span>
      </div>`
    ).join('');
}

// ── Render: Abilities ────────────────────────────────────────

function renderAbilities() {
  const { personal, learned } = sharedData.abilities;

  const group = (label, items) =>
    `<div class="abilities-group">
      <div class="abilities-group-label">${label}</div>
      ${items.map(a =>
        `<div class="ability-row">
          <span class="ability-name">${a.name}</span>
          <span class="ability-desc">${a.desc}</span>
          ${a.upgrade ? `<span class="ability-upgrade">${a.upgrade}</span>` : ''}
        </div>`
      ).join('')}
    </div>`;

  document.getElementById('abilitiesContent').innerHTML =
    group('Personal Ability', personal) + group('Learned Abilities', learned);
}

// ── Render: Combat Arts ──────────────────────────────────────

function renderCombatArts() {
  document.getElementById('combatArtsGrid').innerHTML =
    sharedData.combatArts.map(ca =>
      `<div class="ca-row">
        <span class="ca-name">${ca.name}</span>
        <span class="ca-weapon">${ca.weapon}</span>
        <span class="ca-desc">${ca.desc}</span>
        <span class="ca-num">${ca.might}</span>
        <span class="ca-num">${ca.hit}</span>
        <span class="ca-num">${ca.crit}</span>
      </div>`
    ).join('');
}

// ── Render: Support ──────────────────────────────────────────

function renderSupport() {
  document.getElementById('supportGrid').innerHTML =
    sharedData.support.map(s =>
      `<a href="#" class="support-card">
        <div class="support-initial">${s.name[0]}</div>
        <div>
          <div class="support-name">${s.name}</div>
          <div class="support-max${s.hasS ? ' s-rank' : ''}">Max ${s.max}${s.hasS ? '+S' : ''}</div>
        </div>
      </a>`
    ).join('');
}

// ── Render: Classes ──────────────────────────────────────────

function renderClasses() {
  document.getElementById('classContent').innerHTML =
    sharedData.classes[classTab].map(cls => {
      const bumps = Object.entries(cls.bumps).map(([s, v]) =>
        `<span class="bump ${v > 0 ? 'pos' : 'neg'}">${s}${v > 0 ? '+' : ''}${v}</span>`
      ).join('');
      return `<div class="class-row${cls.exclusive ? ' exclusive' : ''}">
        <span class="class-name">
          ${cls.name}${cls.exclusive ? '<span class="excl-tag">Only</span>' : ''}
        </span>
        <span class="class-type-tag">${cls.type}</span>
        <div class="class-bumps">${bumps}</div>
        <span class="class-ability">${cls.ability}</span>
      </div>`;
    }).join('');
}

// ── Interactions ─────────────────────────────────────────────

function setupGenderToggle() {
  document.querySelectorAll('.toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      gender = btn.dataset.gender;
      document.querySelectorAll('.toggle-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderQuickStats();
      renderStats();
      renderProficiencies();
    });
  });
}

function setupGrowthsToggle() {
  const cb   = document.getElementById('growthsToggle');
  const grid = document.getElementById('statsGrid');
  cb.addEventListener('change', () => grid.classList.toggle('show-growths', cb.checked));
}

function setupMagicTabs() {
  document.querySelectorAll('#magicTabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      magicTab = btn.dataset.tab;
      document.querySelectorAll('#magicTabs .tab-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderMagic();
    });
  });
}

function setupClassTabs() {
  document.querySelectorAll('#classTabs .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      classTab = btn.dataset.tab;
      document.querySelectorAll('#classTabs .tab-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderClasses();
    });
  });
}

function setupSupportToggle() {
  const btn  = document.getElementById('supportToggle');
  const grid = document.getElementById('supportGrid');
  btn.addEventListener('click', () => {
    const exp = grid.classList.toggle('expanded');
    btn.textContent = exp ? 'Show less' : 'Show all';
  });
}

function setupSpoilerReveal() {
  document.querySelectorAll('.spoiler-tag').forEach(el =>
    el.addEventListener('click', () => el.classList.toggle('revealed')));
}

function setupScrollSpy() {
  const sections = document.querySelectorAll('.content-section[id]');
  const links    = document.querySelectorAll('.section-link');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const id = e.target.id;
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
    });
  }, { rootMargin: '-15% 0px -75% 0px' });
  sections.forEach(s => io.observe(s));
}

// ── Init ─────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  renderQuickStats();
  renderStats();
  renderProficiencies();
  renderMagic();
  renderAbilities();
  renderCombatArts();
  renderSupport();
  renderClasses();

  setupGenderToggle();
  setupGrowthsToggle();
  setupMagicTabs();
  setupClassTabs();
  setupSupportToggle();
  setupSpoilerReveal();
  setupScrollSpy();
});
