import React, { useState, useEffect } from 'react';
import { convert, conversionCategories } from '../utils/conversion';

const Converter = () => {
  const categories = Object.keys(conversionCategories);
  const [activeCategory, setActiveCategory] = useState(categories[0]);
  const [value, setValue] = useState(1);
  const [fromUnit, setFromUnit] = useState(conversionCategories[activeCategory][0]);
  const [toUnit, setToUnit] = useState(conversionCategories[activeCategory][1] || conversionCategories[activeCategory][0]);
  const [result, setResult] = useState(0);

  useEffect(() => {
    // Reset units when category changes
    const units = conversionCategories[activeCategory];
    setFromUnit(units[0]);
    setToUnit(units[1] || units[0]);
  }, [activeCategory]);

  useEffect(() => {
    const converted = convert(parseFloat(value), fromUnit, toUnit, activeCategory);
    setResult(converted);
  }, [value, fromUnit, toUnit, activeCategory]);

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  return (
    <div className="glass-card">
      <div className="category-selector">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div className="input-group">
        <div className="field">
          <label>Amount</label>
          <input
            type="number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter value..."
          />
        </div>

        <div className="field">
          <label>From</label>
          <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
            {conversionCategories[activeCategory].map((unit) => (
              <option key={unit} value={unit}>
                {unit.charAt(0).toUpperCase() + unit.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <button className="swap-btn" onClick={handleSwap} title="Swap Units">
          ⇄
        </button>

        <div className="field">
          <label>To</label>
          <select value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
            {conversionCategories[activeCategory].map((unit) => (
              <option key={unit} value={unit}>
                {unit.charAt(0).toUpperCase() + unit.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="result-container">
        <p className="result-label">Converted Result</p>
        <div className="result-value">
          {typeof result === 'number' ? result.toLocaleString(undefined, { maximumFractionDigits: 6 }) : '---'}
          <span className="result-unit">{toUnit}</span>
        </div>
      </div>
    </div>
  );
};

export default Converter;
