/**
 * Unified unit conversion logic for the Unit Converter App.
 */

const conversionFactors = {
  length: {
    meters: 1,
    kilometers: 1000,
    centimeters: 0.01,
    millimeters: 0.001,
    inches: 0.0254,
    feet: 0.3048,
    yards: 0.9144,
    miles: 1609.344,
  },
  mass: {
    kilograms: 1,
    grams: 0.001,
    milligrams: 0.000001,
    pounds: 0.45359237,
    ounces: 0.0283495,
    stone: 6.35029,
  },
  volume: {
    liters: 1,
    milliliters: 0.001,
    gallons: 3.78541,
    quarts: 0.946353,
    pints: 0.473176,
    cups: 0.236588,
  },
};

/**
 * Converts a value from one unit to another in a specific category.
 * @param {number} value - The numerical value to convert.
 * @param {string} fromUnit - The source unit.
 * @param {string} toUnit - The target unit.
 * @param {string} category - The conversion category (length, mass, volume, temperature).
 * @returns {number|null} - The converted value.
 */
export function convert(value, fromUnit, toUnit, category) {
  if (isNaN(value)) return null;

  if (category === 'temperature') {
    // Temperature conversion logic (special case)
    let celsius;
    if (fromUnit === 'celsius') celsius = value;
    else if (fromUnit === 'fahrenheit') celsius = (value - 32) * (5 / 9);
    else if (fromUnit === 'kelvin') celsius = value - 273.15;

    if (toUnit === 'celsius') return celsius;
    else if (toUnit === 'fahrenheit') return celsius * (9 / 5) + 32;
    else if (toUnit === 'kelvin') return celsius + 273.15;
    return value;
  }

  const factors = conversionFactors[category];
  if (!factors || !factors[fromUnit] || !factors[toUnit]) return value;

  // Convert to base unit then to target unit
  const baseValue = value * factors[fromUnit];
  return baseValue / factors[toUnit];
}

/**
 * Calculates BMI (Body Mass Index).
 * @param {number} weightKg - Weight in kilograms.
 * @param {number} heightCm - Height in centimeters.
 * @returns {Object} - BMI value and category.
 */
export function calculateBMI(weightKg, heightCm) {
  if (!weightKg || !heightCm) return null;
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  
  let category = '';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 25) category = 'Normal';
  else if (bmi < 30) category = 'Overweight';
  else category = 'Obese';

  return { value: bmi.toFixed(1), category };
}

/**
 * Converts feet and inches to centimeters.
 */
export function ftInToCm(ft, inch) {
  return (parseFloat(ft || 0) * 30.48) + (parseFloat(inch || 0) * 2.54);
}

export const conversionCategories = {
  length: Object.keys(conversionFactors.length),
  mass: Object.keys(conversionFactors.mass),
  volume: Object.keys(conversionFactors.volume),
  temperature: ['celsius', 'fahrenheit', 'kelvin'],
};
