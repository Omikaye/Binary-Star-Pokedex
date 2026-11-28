import assert from 'node:assert';
import fs from 'node:fs';
import { splitExportEncounterPokemon, parseShopInfo, parseShopEntries, parseShopMoveName } from '../js/location-export-parsing.mjs';

const mons = splitExportEncounterPokemon('Yungoos [10%], Rattata 1 [10%] (Rattata), Pikipek');
assert.deepStrictEqual(mons[0], { name: 'Yungoos', chance: 10, sos: [] });
assert.deepStrictEqual(mons[1], { name: 'Rattata 1', chance: 10, sos: ['Rattata'] });
assert.strictEqual(mons[2].chance, null);

const items = JSON.parse(fs.readFileSync(new URL('../data/items.json', import.meta.url)));
const shop = parseShopInfo('Poké Doll, Ultra Ball, Ultra Ball, Not An Item', items);
assert.deepStrictEqual(shop.map(i => i.item), ['Poké Doll', 'Ultra Ball', 'Not An Item']);
assert.strictEqual(shop[1].price, '$1,200');
assert.strictEqual(shop[2].price, '');
const groups = parseShopEntries([
  { ShopName: 'A', Item: 'Ultra Ball', Price: '' },
  { ShopName: 'A', Item: 'Not An Item', Price: '' },
  { ShopName: 'B', Item: 'Ultra Ball', Price: 'Free' },
], items);
assert.deepStrictEqual(groups.map(g => g.name), ['A', 'B']);
assert.deepStrictEqual(groups[0].items.map(i => i.price), ['$1,200', 'Unpriced']);
assert.strictEqual(groups[1].items[0].price, 'Free');
assert.strictEqual(parseShopMoveName('Tutor: Snore'), 'Snore');
assert.strictEqual(parseShopMoveName('TM33 (Water Pulse)'), 'Water Pulse');
assert.strictEqual(parseShopMoveName('Ultra Ball'), '');
console.log('✓ location export parsing tests passed');
