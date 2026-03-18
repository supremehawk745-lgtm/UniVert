import React, { useState, useEffect } from 'react';
import { convert, calculateBMI, ftInToCm } from '../utils/conversion';

const BodyMetrics = () => {
  const [heightMode, setHeightMode] = useState('cm'); // 'cm' or 'ftin'
  const [weightMode, setWeightMode] = useState('kg'); // 'kg' or 'lbs'
  
  const [cm, setCm] = useState(170);
  const [ft, setFt] = useState(5);
  const [inch, setInch] = useState(7);
  
  const [kg, setKg] = useState(70);
  const [lbs, setLbs] = useState(154);
  
  const [bmi, setBmi] = useState(null);

  // Sync Height
  useEffect(() => {
    if (heightMode === 'cm') {
      const totalInches = cm / 2.54;
      setFt(Math.floor(totalInches / 12));
      setInch(Math.round(totalInches % 12));
    } else {
      setCm(Math.round(ftInToCm(ft, inch)));
    }
  }, [cm, ft, inch, heightMode]);

  // Sync Weight
  useEffect(() => {
    if (weightMode === 'kg') {
      setLbs(Math.round(kg * 2.20462));
    } else {
      setKg(Math.round(lbs / 2.20462));
    }
  }, [kg, lbs, weightMode]);

  // Calculate BMI
  useEffect(() => {
    setBmi(calculateBMI(kg, cm));
  }, [kg, cm]);

  return (
    <div className="glass-card">
      <div className="input-group">
        {/* Height Section */}
        <div className="section">
          <div className="section-header">
            <label>Height</label>
            <div className="toggle-group">
              <button 
                className={`toggle-btn ${heightMode === 'cm' ? 'active' : ''}`}
                onClick={() => setHeightMode('cm')}
              >CM</button>
              <button 
                className={`toggle-btn ${heightMode === 'ftin' ? 'active' : ''}`}
                onClick={() => setHeightMode('ftin')}
              >FT/IN</button>
            </div>
          </div>
          
          {heightMode === 'cm' ? (
            <input 
              type="number" 
              value={cm} 
              onChange={(e) => setCm(e.target.value)} 
              placeholder="170"
            />
          ) : (
            <div className="dual-input">
              <input 
                type="number" 
                value={ft} 
                onChange={(e) => setFt(e.target.value)} 
                placeholder="Ft"
              />
              <input 
                type="number" 
                value={inch} 
                onChange={(e) => setInch(e.target.value)} 
                placeholder="In"
              />
            </div>
          )}
        </div>

        {/* Weight Section */}
        <div className="section">
          <div className="section-header">
            <label>Weight</label>
            <div className="toggle-group">
              <button 
                className={`toggle-btn ${weightMode === 'kg' ? 'active' : ''}`}
                onClick={() => setWeightMode('kg')}
              >KG</button>
              <button 
                className={`toggle-btn ${weightMode === 'lbs' ? 'active' : ''}`}
                onClick={() => setWeightMode('lbs')}
              >LBS</button>
            </div>
          </div>
          
          <input 
            type="number" 
            value={weightMode === 'kg' ? kg : lbs} 
            onChange={(e) => weightMode === 'kg' ? setKg(e.target.value) : setLbs(e.target.value)} 
            placeholder={weightMode === 'kg' ? "70" : "154"}
          />
        </div>
      </div>

      {bmi && (
        <div className="result-container bmi-result">
          <p className="result-label">Body Mass Index (BMI)</p>
          <div className="result-value">{bmi.value}</div>
          <p className={`bmi-category ${bmi.category.toLowerCase()}`}>
            {bmi.category}
          </p>
        </div>
      )}
    </div>
  );
};

export default BodyMetrics;
