// src/components/FormikForm.jsx
import React, { useState } from 'react';
import { Formik, Form, Field, FieldArray } from 'formik';
import * as Yup from 'yup';
import FormInput from './FormInput';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { isValidPhoneNumber , parsePhoneNumberFromString} from 'libphonenumber-js';
import '../styles/phoneInput.css';


const validationSchema = Yup.object({
  name: Yup.string().min(3, 'Minimum 3 characters').required('Required'),
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(6, 'Minimum 6 characters').required('Required'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password'), null], 'Passwords must match')
    .required('Required'),
  phone: Yup.string()
  .required('Phone is required')
  .test('is-valid-phone', 'Invalid phone number', value => {
    if (!value) return false;

    const phoneNumber = parsePhoneNumberFromString(value);
    return phoneNumber?.isValid();
  }),
  addresses: Yup.array().of(Yup.string().required('Required'))
});

const FormikForm = () => {
  const [success, setSuccess] = useState(false);

  return (
    <div className="container mt-4">
      <h2>Formik Form</h2>
      <Formik
        initialValues={{ name: '', email: '', password: '', confirmPassword: '', phone: '', addresses: [''] , constact:['']}}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          console.log('Submitted data:', values);
          setSuccess(true);
          resetForm();
        }}
      >
        {({ values, errors, touched, handleChange, handleBlur, isValid, dirty,setFieldValue ,setFieldTouched }) => (
          <Form>
            <FormInput
              label="Name"
              name="name"
              type="text"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.name && errors.name}
            />
            <FormInput
              label="Email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.email && errors.email}
            />
            <FormInput
              label="Password"
              name="password"
              type="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.password && errors.password}
            />
            <FormInput
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={values.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.confirmPassword && errors.confirmPassword}
            />
          <div className="mb-3">
  <label className="form-label">Phone</label>

  <PhoneInput
    country="in"
    enableSearch
    value={values.phone}
    onChange={(value) => {
      setFieldValue('phone', `+${value}`);
    }}
    onBlur={() => setFieldTouched('phone', true)}
    inputClass={`form-control ${
      errors.phone && touched.phone ? 'is-invalid' : ''
    }`}
    containerClass="w-100"
  />

  {errors.phone && touched.phone && (
    <div className="invalid-feedback d-block">{errors.phone}</div>
  )}
</div>

            <FieldArray name="addresses">
              {({ push, remove }) => (
                <div>
                  <label className="form-label">Addresses</label>
                  {values.addresses.map((addr, idx) => (
                  
                    <div key={idx} className="d-flex align-items-center mb-2">
                      <Field
                        name={`addresses[${idx}]`}
                        type="text"
                        className={`form-control ${errors.addresses?.[idx] && touched.addresses?.[idx] ? 'is-invalid' : ''}`}
                        placeholder={`Address ${idx + 1}`}
                      />
                      <button type="button" className="btn btn-danger ms-2" onClick={() => remove(idx)}>
                        -
                      </button>
                      <button type="button" className="btn btn-success ms-2" onClick={() => push('')}>
                        +
                      </button>
                      {errors.addresses?.[idx] && touched.addresses?.[idx] && (
                        <div className="invalid-feedback d-block">{errors.addresses[idx]}</div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </FieldArray>

            <FieldArray name="addresses">
              {({ push, remove }) => (
                <div>
                  <label className="form-label">Contact</label>
                  {values.addresses.map((addr, idx) => (
                  
                    <div key={idx} className="d-flex align-items-center mb-2">
                      <Field
                        name={`addresses[${idx}]`}
                        type="text"
                        className={`form-control ${errors.addresses?.[idx] && touched.addresses?.[idx] ? 'is-invalid' : ''}`}
                        placeholder={`Address ${idx + 1}`}
                      />
                      <button type="button" className="btn btn-danger ms-2" onClick={() => remove(idx)}>
                        -
                      </button>
                      <button type="button" className="btn btn-success ms-2" onClick={() => push('')}>
                        +
                      </button>
                      {errors.addresses?.[idx] && touched.addresses?.[idx] && (
                        <div className="invalid-feedback d-block">{errors.addresses[idx]}</div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </FieldArray>

            <button type="submit" className="btn btn-primary mt-3" disabled={!(dirty && isValid)}>
              Submit
            </button>
            {success && <div className="alert alert-success mt-2">Form submitted successfully!</div>}
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default FormikForm;
