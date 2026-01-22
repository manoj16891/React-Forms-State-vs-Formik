// src/components/FormInput.jsx
import React from 'react';

const FormInput = ({ label, name, type, value, onChange, onBlur, error, options }) => {
  if (type === 'select') {
    return (
      <div className="mb-3">
        <label className="form-label">{label}</label>
        <select name={name} value={value} onChange={onChange} onBlur={onBlur} className={`form-select ${error ? 'is-invalid' : ''}`}>
          <option value="">Select</option>
          {options.map((opt, idx) => <option key={idx} value={opt}>{opt}</option>)}
        </select>
        {error && <div className="invalid-feedback">{error}</div>}
      </div>
    );
  }

  if (type === 'radio' || type === 'checkbox') {
    return (
      <div className="mb-3">
        <label className="form-label">{label}</label>
        {options.map((opt, idx) => (
          <div className={type} key={idx}>
            <input
              type={type}
              name={name}
              value={opt}
              checked={type === 'radio' ? value === opt : value.includes(opt)}
              onChange={onChange}
              className={`form-check-input ${error ? 'is-invalid' : ''}`}
            />
            <label className="form-check-label ms-2">{opt}</label>
          </div>
        ))}
        {error && <div className="text-danger">{error}</div>}
      </div>
    );
  }

  return (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        className={`form-control ${error ? 'is-invalid' : ''}`}
      />
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  );
};

export default FormInput;
