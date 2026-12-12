'use strict';

const get = id => document.getElementById(id);
const tables = {
  all: abilities,
  minor: abilities.filter(([, type]) => type === 'Minor Super Ability'),
  major: abilities.filter(([, type]) => type === 'Major Super Ability'),
};

const selector = get('table');
const resultFields = ['ability', 'category', 'description', 'source'].map(get);

function roll() {
  const table = tables[selector.value];
  const index = Math.floor(Math.random() * table.length);
  const [entry, type, description = ''] = table[index];
  const sourceStart = entry.lastIndexOf(' (');
  const values = [
    entry.slice(0, sourceStart),
    type + ' · Roll ' + (index + 1) + ' of ' + table.length,
    description,
    entry.slice(sourceStart + 2, -1),
  ];
  resultFields.forEach((field, position) => {
    field.textContent = values[position];
    field.hidden = values[position] === '';
  });
  get('status').textContent = '';
}

async function copy() {
  const text = resultFields.map(field => field.textContent).filter(Boolean).join('\n');
  try {
    await navigator.clipboard.writeText(text);
    get('status').textContent = 'Power copied.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.setStartBefore(resultFields[0]);
    range.setEndAfter(resultFields.at(-1));
    selection.removeAllRanges();
    selection.addRange(range);
    get('status').textContent = 'Power selected. Press Command+C or Ctrl+C to copy.';
  }
}

get('roll').addEventListener('click', roll);
selector.addEventListener('change', roll);
get('copy').addEventListener('click', copy);
get('print').addEventListener('click', () => window.print());
roll();
