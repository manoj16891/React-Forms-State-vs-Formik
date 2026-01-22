// src/components/StateForm.jsx
import React, { useState } from 'react';
import FormInput from './FormInput';

const StateForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    addresses: ['']
  });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  // Validation function (returns boolean, no state updates)
  const isValidForm = () => {
    return (
      formData.name.length >= 3 &&
      /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(formData.email) &&
      formData.password.length >= 6 &&
      formData.password === formData.confirmPassword &&
      formData.addresses.every(a => a.trim() !== '') &&
      (formData.phone === '' || /^\d+$/.test(formData.phone))
    );
  };

  // Validate single field and update errors state
  const validateField = (name, value) => {
    let error = '';
    if (name === 'name') error = !value ? 'Required' : value.length < 3 ? 'Minimum 3 characters' : '';
    if (name === 'email')
      error = !value ? 'Required' : /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value) ? '' : 'Invalid email';
    if (name === 'password') error = !value ? 'Required' : value.length < 6 ? 'Minimum 6 characters' : '';
    if (name === 'confirmPassword')
      error = value !== formData.password ? 'Passwords must match' : '';
    if (name === 'phone') error = value && !/^\d+$/.test(value) ? 'Must be a number' : '';
    return error;
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleAddressChange = (idx, value) => {
    const newAddresses = [...formData.addresses];
    newAddresses[idx] = value;
    setFormData(prev => ({ ...prev, addresses: newAddresses }));
    const addrErrors = newAddresses.map(a => (a.trim() === '' ? 'Required' : ''));
    setErrors(prev => ({ ...prev, addresses: addrErrors }));
  };

  const addAddress = () => {
    setFormData(prev => ({ ...prev, addresses: [...prev.addresses, ''] }));
    setErrors(prev => ({ ...prev, addresses: [...(prev.addresses || []), 'Required'] }));
  };

  const removeAddress = idx => {
    const newAddresses = [...formData.addresses];
    newAddresses.splice(idx, 1);
    setFormData(prev => ({ ...prev, addresses: newAddresses }));
    const addrErrors = [...(errors.addresses || [])];
    addrErrors.splice(idx, 1);
    setErrors(prev => ({ ...prev, addresses: addrErrors }));
  };

  const handleSubmit = e => {
    e.preventDefault();

    // Validate all fields before submit
    const newErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      password: validateField('password', formData.password),
      confirmPassword: validateField('confirmPassword', formData.confirmPassword),
      phone: validateField('phone', formData.phone),
      addresses: formData.addresses.map(a => (a.trim() === '' ? 'Required' : ''))
    };

    setErrors(newErrors);

    const hasError =
      Object.values(newErrors).some(v => (typeof v === 'string' ? v !== '' : false)) ||
      newErrors.addresses.some(v => v !== '');

    if (!hasError) {
      console.log('Form Submitted:', formData);
      setSuccess(true);
      // Reset form
      setFormData({ name: '', email: '', password: '', confirmPassword: '', phone: '', addresses: [''] });
      setErrors({});
    } else {
      setSuccess(false);
    }
  };

  return (
    <div className="container mt-4">
      <h2>State-Based Form</h2>
      <form onSubmit={handleSubmit}>
        <FormInput
          label="Name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
        />

        <FormInput
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />

        <FormInput
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
        />

        <FormInput
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        <FormInput
          label="Phone"
          name="phone"
          type="text"
          value={formData.phone}
          onChange={handleChange}
          error={errors.phone}
        />

        <label>Addresses</label>
        {formData.addresses.map((addr, idx) => (
          <div className="d-flex align-items-center mb-2" key={idx}>
            <input
              type="text"
              className={`form-control ${errors.addresses?.[idx] ? 'is-invalid' : ''}`}
              value={addr}
              onChange={e => handleAddressChange(idx, e.target.value)}
              placeholder={`Address ${idx + 1}`}
            />
            <button type="button" className="btn btn-danger ms-2" onClick={() => removeAddress(idx)}>
              -
            </button>
            <button type="button" className="btn btn-success ms-2" onClick={addAddress}>
              +
            </button>
            {errors.addresses?.[idx] && <div className="invalid-feedback d-block">{errors.addresses[idx]}</div>}
          </div>
        ))}

        <button type="submit" className="btn btn-primary mt-3" disabled={!isValidForm()}>
          Submit
        </button>
        {success && <div className="alert alert-success mt-2">Form submitted successfully!</div>}
      </form>
    </div>
  );
};

export default StateForm;
