import assert from 'node:assert/strict';
import {TRANSLATIONS, getTranslations} from '../app/lib/translations.ts';
import {getLocalizedCollectionsNav, LOCALIZED_TITLES, LOCALIZED_DESCRIPTIONS} from '../app/lib/navigation.ts';

for (const lang of ['EN', 'ID', 'AR']) {
  const t = getTranslations(lang);
  assert.ok(t.home, `Missing home translations for ${lang}`);
  assert.ok(t.home.hero.kicker.includes('2014'), `${lang} hero kicker missing 2014`);
  assert.ok(t.home.hero.headline1, `${lang} hero headline1 missing`);
  assert.ok(t.home.hero.headline2, `${lang} hero headline2 missing`);
  assert.ok(t.home.hero.exploreCta, `${lang} hero exploreCta missing`);
  assert.ok(t.home.collections.title, `${lang} collections title missing`);
  assert.ok(t.home.bestsellers.title, `${lang} bestsellers title missing`);
  assert.ok(t.home.leatherStories.archiveHallmark, `${lang} leatherStories archiveHallmark missing`);
  assert.ok(t.home.leatherStories.crazyHorse.title, `${lang} crazyHorse title missing`);
  assert.ok(t.home.leatherStories.fullGrain.title, `${lang} fullGrain title missing`);
  assert.ok(t.home.leatherStories.nappa.title, `${lang} nappa title missing`);
  assert.ok(t.home.pillars.title, `${lang} pillars title missing`);
  assert.ok(t.home.pillars.warrantyTitle, `${lang} warrantyTitle missing`);
  assert.ok(t.home.pillars.cowhideTitle, `${lang} cowhideTitle missing`);
  assert.ok(t.home.patina.title, `${lang} patina title missing`);
  assert.ok(t.home.patina.phase1Name, `${lang} phase1Name missing`);
  assert.ok(t.home.patina.quote, `${lang} quote missing`);

  const cols = getLocalizedCollectionsNav(lang);
  assert.equal(cols.length, 10, `${lang} collections count mismatch`);
  for (const c of cols) {
    assert.ok(c.title, `${lang} collection ${c.handle} missing title`);
    assert.ok(c.description, `${lang} collection ${c.handle} missing description`);
  }
}

console.log('homepage localization: all EN, ID, and AR checks passed successfully');
