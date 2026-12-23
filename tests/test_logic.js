// Runs the workflow's Code nodes with sample data. Usage: node tests/test_logic.js
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const load = f => JSON.parse(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'));
const main = load('kissan_workflow.json');
const inbound = load('workflows/kissan_inbound_sms.json');

function run(wf, name, data, input = [], staticData = {}) {
  const code = wf.nodes.find(n => n.name === name).parameters.jsCode;
  const wrap = items => ({ all: () => items, first: () => items[0] });
  const $ = n => wrap(data[n] ?? []);
  return new Function('$', '$input', '$getWorkflowStaticData', code)($, wrap(input), () => staticData).map(i => i.json);
}
const j = a => a.map(json => ({ json }));

const cfg = { ...run(main, 'Config', {})[0], dryRun: false };
const contacts = j([
  { Name: 'A', Phone: '03001234567', City: 'Mardan', Language: 'ur', Crop: 'wheat', Active: 'yes' },
  { Name: 'Duplicate', Phone: '+92 300 1234567' },
  { Name: 'B', Phone: 3007654321, Language: 'roman-ur' },
  { Name: 'Stopped', Phone: '03009999999', Active: 'no' },
  { Name: 'Bad', Phone: '12' },
]);
const groups = run(main, 'Group Farmers', { Config: j([cfg]), 'Read Contacts': contacts, 'Read Log': j([{}]) });
assert.deepStrictEqual(groups.flatMap(g => g.farmers.map(f => f.phone)), ['923001234567', '923007654321']);

const today = new Intl.DateTimeFormat('en-CA', { timeZone: cfg.timezone }).format(new Date());
const again = run(main, 'Group Farmers', { Config: j([cfg]), 'Read Contacts': contacts,
  'Read Log': j([{ Date: today, Phone: '923001234567', Status: 'QUEUED' }]) });
assert.deepStrictEqual(again.flatMap(g => g.farmers.map(f => f.name)), ['B'], 'never text twice in a day');

const daily = { temperature_2m_max: [43, 40, 39], temperature_2m_min: [27, 26, 26], precipitation_probability_max: [80],
  precipitation_sum: [30, 0, 0], wind_speed_10m_max: [25] };
const prompts = run(main, 'Build Prompt', { Config: j([cfg]), 'Group Farmers': j(groups), 'Find City': j(groups.map(() => ({ results: [{ name: 'Mardan' }] }))) },
  j([{ daily }, { error: 'weather down' }]));
assert.deepStrictEqual(prompts[0].flags, ['SEVERE_RAIN', 'HEAT', 'WIND']);
assert.strictEqual(prompts[1].ok, false);
assert(!prompts[0].prompt.includes('3001234567'), 'phone numbers never go to the AI');

// AI down: built-in template; weather down: nothing sent
const msgs = run(main, 'Build Messages', { Config: j([cfg]), 'Build Prompt': j(prompts) }, j([{ error: 'quota' }, {}]));
assert.strictEqual(msgs[0].source, 'TEMPLATE');
assert(msgs[0].message.length > 20 && msgs[0].message.length <= 201);
assert(msgs[0].waitSeconds >= msgs[0].parts * 60, 'stays under 30 parts per 30 minutes');
assert.strictEqual(msgs[1].send, false);

const long = 'This is a sentence about the weather. '.repeat(20);
const ai = run(main, 'Build Messages', { Config: j([cfg]), 'Build Prompt': j(prompts.map(p => ({ ...p, ok: true, w: prompts[0].w, flags: [], maxChars: 201 }))) },
  j([{ candidates: [{ content: { parts: [{ text: long }] } }] }, {}]));
assert.strictEqual(ai[0].source, 'AI');
assert(ai[0].message.length <= 201 && ai[0].message.endsWith('.'));

// Farmer replies
const inCfg = q => j([{ secretKey: 's', query: q }]);
const reply = (q, store = {}) => run(inbound, 'Handle Command', { Config: inCfg(q), 'Read Contacts': j([{ row_number: 2, Phone: '03001234567', Language: 'en' }]),
  'Read Log': j([{ Phone: '923001234567', Status: 'QUEUED', Message: 'Sunny' }]) }, [], store);
assert.strictEqual(reply({ key: 's', from: '+923001234567', text: 'STOP' })[0].active, 'no');
assert.strictEqual(reply({ key: 'wrong', from: '+923001234567', text: 'STOP' }).length, 0);
assert.strictEqual(reply({ key: 's', from: '+923111111111', text: 'STOP' }).length, 0);
const store = {};
assert.strictEqual(reply({ key: 's', from: '03001234567', text: 'weather' }, store)[0].reply, 'Sunny');
assert.strictEqual(reply({ key: 's', from: '03001234567', text: 'weather' }, store).length, 0, 'one repeat per hour');
console.log('All logic tests passed');
