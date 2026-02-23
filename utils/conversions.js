// utils/conversions.js

export const categories = [
  { id: 'length',      label: 'Length',      icon: 'resize-outline' },
  { id: 'weight',      label: 'Weight',      icon: 'barbell-outline' },
  { id: 'temperature', label: 'Temp',        icon: 'thermometer-outline' },
  { id: 'area',        label: 'Area',        icon: 'square-outline' },
  { id: 'volume',      label: 'Volume',      icon: 'beaker-outline' },
  { id: 'speed',       label: 'Speed',       icon: 'speedometer-outline' },
  { id: 'time',        label: 'Time',        icon: 'time-outline' },
  { id: 'data',        label: 'Data',        icon: 'server-outline' },
];

export const units = {
  length: [
    { id: 'mm',  label: 'Millimeter',    short: 'mm'  },
    { id: 'cm',  label: 'Centimeter',    short: 'cm'  },
    { id: 'm',   label: 'Meter',         short: 'm'   },
    { id: 'km',  label: 'Kilometer',     short: 'km'  },
    { id: 'in',  label: 'Inch',          short: 'in'  },
    { id: 'ft',  label: 'Foot',          short: 'ft'  },
    { id: 'yd',  label: 'Yard',          short: 'yd'  },
    { id: 'mi',  label: 'Mile',          short: 'mi'  },
    { id: 'nmi', label: 'Nautical Mile', short: 'nmi' },
  ],
  weight: [
    { id: 'mg',  label: 'Milligram',  short: 'mg'  },
    { id: 'g',   label: 'Gram',       short: 'g'   },
    { id: 'kg',  label: 'Kilogram',   short: 'kg'  },
    { id: 't',   label: 'Metric Ton', short: 't'   },
    { id: 'oz',  label: 'Ounce',      short: 'oz'  },
    { id: 'lb',  label: 'Pound',      short: 'lb'  },
    { id: 'st',  label: 'Stone',      short: 'st'  },
    { id: 'ton', label: 'Short Ton',  short: 'ton' },
  ],
  temperature: [
    { id: 'c', label: 'Celsius',    short: '°C' },
    { id: 'f', label: 'Fahrenheit', short: '°F' },
    { id: 'k', label: 'Kelvin',     short: 'K'  },
    { id: 'r', label: 'Rankine',    short: '°R' },
  ],
  area: [
    { id: 'mm2', label: 'Sq. Millimeter', short: 'mm²' },
    { id: 'cm2', label: 'Sq. Centimeter', short: 'cm²' },
    { id: 'm2',  label: 'Sq. Meter',      short: 'm²'  },
    { id: 'km2', label: 'Sq. Kilometer',  short: 'km²' },
    { id: 'in2', label: 'Sq. Inch',       short: 'in²' },
    { id: 'ft2', label: 'Sq. Foot',       short: 'ft²' },
    { id: 'ac',  label: 'Acre',           short: 'ac'  },
    { id: 'ha',  label: 'Hectare',        short: 'ha'  },
    { id: 'mi2', label: 'Sq. Mile',       short: 'mi²' },
  ],
  volume: [
    { id: 'ml',   label: 'Milliliter',  short: 'mL'    },
    { id: 'l',    label: 'Liter',       short: 'L'     },
    { id: 'm3',   label: 'Cubic Meter', short: 'm³'    },
    { id: 'tsp',  label: 'Teaspoon',    short: 'tsp'   },
    { id: 'tbsp', label: 'Tablespoon',  short: 'tbsp'  },
    { id: 'floz', label: 'Fl. Ounce',   short: 'fl oz' },
    { id: 'cup',  label: 'Cup',         short: 'cup'   },
    { id: 'pt',   label: 'Pint',        short: 'pt'    },
    { id: 'qt',   label: 'Quart',       short: 'qt'    },
    { id: 'gal',  label: 'Gallon (US)', short: 'gal'   },
    { id: 'ft3',  label: 'Cubic Foot',  short: 'ft³'   },
  ],
  speed: [
    { id: 'mps',  label: 'Meters/sec', short: 'm/s'  },
    { id: 'kph',  label: 'Km/hour',    short: 'km/h' },
    { id: 'mph',  label: 'Miles/hour', short: 'mph'  },
    { id: 'fps',  label: 'Feet/sec',   short: 'ft/s' },
    { id: 'kn',   label: 'Knot',       short: 'kn'   },
    { id: 'mach', label: 'Mach',       short: 'Mach' },
  ],
  time: [
    { id: 'ms',  label: 'Millisecond', short: 'ms'  },
    { id: 's',   label: 'Second',      short: 's'   },
    { id: 'min', label: 'Minute',      short: 'min' },
    { id: 'hr',  label: 'Hour',        short: 'hr'  },
    { id: 'day', label: 'Day',         short: 'day' },
    { id: 'wk',  label: 'Week',        short: 'wk'  },
    { id: 'mo',  label: 'Month',       short: 'mo'  },
    { id: 'yr',  label: 'Year',        short: 'yr'  },
  ],
  data: [
    { id: 'bit', label: 'Bit',      short: 'bit' },
    { id: 'B',   label: 'Byte',     short: 'B'   },
    { id: 'KB',  label: 'Kilobyte', short: 'KB'  },
    { id: 'MB',  label: 'Megabyte', short: 'MB'  },
    { id: 'GB',  label: 'Gigabyte', short: 'GB'  },
    { id: 'TB',  label: 'Terabyte', short: 'TB'  },
    { id: 'PB',  label: 'Petabyte', short: 'PB'  },
    { id: 'KiB', label: 'Kibibyte', short: 'KiB' },
    { id: 'MiB', label: 'Mebibyte', short: 'MiB' },
    { id: 'GiB', label: 'Gibibyte', short: 'GiB' },
  ],
};

// --- Base-unit conversion tables ---
const toMeter = {
  mm: 0.001, cm: 0.01, m: 1, km: 1000,
  in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344, nmi: 1852,
};
const toGram = {
  mg: 0.001, g: 1, kg: 1000, t: 1e6,
  oz: 28.349523125, lb: 453.59237, st: 6350.29318, ton: 907184.74,
};
const toM2 = {
  mm2: 1e-6, cm2: 1e-4, m2: 1, km2: 1e6,
  in2: 0.00064516, ft2: 0.09290304, ac: 4046.8564224, ha: 10000, mi2: 2589988.110336,
};
const toMl = {
  ml: 1, l: 1000, m3: 1e6,
  tsp: 4.92892, tbsp: 14.7868, floz: 29.5735,
  cup: 236.588, pt: 473.176, qt: 946.353, gal: 3785.41, ft3: 28316.8,
};
const toMps = {
  mps: 1, kph: 1 / 3.6, mph: 0.44704,
  fps: 0.3048, kn: 0.514444, mach: 343,
};
const toSec = {
  ms: 0.001, s: 1, min: 60, hr: 3600,
  day: 86400, wk: 604800, mo: 2629746, yr: 31556952,
};
const toBit = {
  bit: 1, B: 8, KB: 8e3, MB: 8e6, GB: 8e9, TB: 8e12, PB: 8e15,
  KiB: 8192, MiB: 8388608, GiB: 8589934592,
};

function linear(value, from, to, table) {
  return (value * table[from]) / table[to];
}

function convertTemperature(value, from, to) {
  let c;
  switch (from) {
    case 'c': c = value; break;
    case 'f': c = (value - 32) * 5 / 9; break;
    case 'k': c = value - 273.15; break;
    case 'r': c = (value - 491.67) * 5 / 9; break;
    default: return NaN;
  }
  switch (to) {
    case 'c': return c;
    case 'f': return c * 9 / 5 + 32;
    case 'k': return c + 273.15;
    case 'r': return (c + 273.15) * 9 / 5;
    default: return NaN;
  }
}

export function convert(value, from, to, category) {
  if (value === '' || value === null || value === undefined) return '';
  const num = parseFloat(value);
  if (isNaN(num)) return '';
  if (from === to) return num.toString();

  let result;
  switch (category) {
    case 'length':      result = linear(num, from, to, toMeter); break;
    case 'weight':      result = linear(num, from, to, toGram);  break;
    case 'temperature': result = convertTemperature(num, from, to); break;
    case 'area':        result = linear(num, from, to, toM2);    break;
    case 'volume':      result = linear(num, from, to, toMl);    break;
    case 'speed':       result = linear(num, from, to, toMps);   break;
    case 'time':        result = linear(num, from, to, toSec);   break;
    case 'data':        result = linear(num, from, to, toBit);   break;
    default: return '';
  }

  if (isNaN(result)) return '';
  if (result === 0) return '0';
  const abs = Math.abs(result);
  if (abs >= 1e12 || (abs < 1e-6 && abs > 0)) return result.toExponential(6);
  return parseFloat(result.toPrecision(8)).toString();
}
