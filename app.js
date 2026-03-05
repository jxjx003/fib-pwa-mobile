const RETRACEMENT = [0.236, 0.382, 0.5, 0.618, 0.786];
const EXTENSION_FACTOR = [0.236, 0.382, 0.5, 0.618, 0.786];

const highEl = document.getElementById('high');
const lowEl = document.getElementById('low');
const directionEl = document.getElementById('direction');
const calcTypeEl = document.getElementById('calcType');
const resultBody = document.getElementById('resultBody');
const desc = document.getElementById('desc');

function format(n) {
  return Number(n).toFixed(6);
}

function getDescription(direction, calcType) {
  if (calcType === 'retracement') {
    return direction === 'up'
      ? '回撤：上涨时，从高点向下回调潜在价位'
      : '回撤：下跌时，从低点向上反弹潜在价位';
  }
  return direction === 'up'
    ? '扩展：上涨时，从高点向上延展目标价位'
    : '扩展：下跌时，从低点向下延展目标价位';
}

function calculate(high, low, direction, calcType) {
  if (!(high > low)) {
    throw new Error('高价必须大于低价');
  }

  const diff = high - low;
  const levels = calcType === 'retracement' ? RETRACEMENT : EXTENSION_FACTOR;

  return levels.map((level) => {
    let price;
    let displayLevel;
    if (calcType === 'retracement') {
      price = direction === 'up' ? high - diff * level : low + diff * level;
      displayLevel = level;
    } else {
      price = direction === 'up' ? high + diff * level : low - diff * level;
      displayLevel = 1 + level;
    }
    return { level: displayLevel, price };
  });
}

function renderRows(rows) {
  resultBody.innerHTML = rows
    .map((r) => `<tr><td>${r.level.toFixed(3)}</td><td>${format(r.price)}</td></tr>`)
    .join('');
}

function onCalc() {
  const high = Number(highEl.value);
  const low = Number(lowEl.value);
  const direction = directionEl.value;
  const calcType = calcTypeEl.value;

  if (!Number.isFinite(high) || !Number.isFinite(low)) {
    alert('请输入有效的高价和低价');
    return;
  }

  try {
    const rows = calculate(high, low, direction, calcType);
    renderRows(rows);
    desc.textContent = getDescription(direction, calcType);
  } catch (error) {
    alert(error.message);
  }
}

function onClear() {
  highEl.value = '';
  lowEl.value = '';
  directionEl.value = 'up';
  calcTypeEl.value = 'retracement';
  resultBody.innerHTML = '';
  desc.textContent = '';
}

document.getElementById('calcBtn').addEventListener('click', onCalc);
document.getElementById('clearBtn').addEventListener('click', onClear);

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
