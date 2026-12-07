import React, { useState } from 'react';

function validateRegistration(formData) {
  const errors = {};
  const email = String(formData.get('email') || '').trim();
  const phone = String(formData.get('phone') || '').trim();
  const identifier = String(formData.get('identifier') || '').trim();
  const password = String(formData.get('password') || '');
  const passwordConfirmation = String(formData.get('passwordConfirmation') || '');
  const customerType = formData.get('customer_type');

  if (!email) {
    errors.email = 'Vui lòng nhập email.';
  } else if (!/^[^\s@]+@[^\s@]+$/.test(email)) {
    errors.email = 'Email không hợp lệ.';
  }

  if (!phone) {
    errors.phone = 'Vui lòng nhập số điện thoại.';
  } else if (!/^\d+$/.test(phone)) {
    errors.phone = 'Số điện thoại chỉ được chứa chữ số.';
  }

  if (!identifier) {
    errors.identifier = customerType === 'business'
      ? 'Vui lòng nhập mã số thuế.'
      : 'Vui lòng nhập CCCD.';
  } else if (customerType === 'business' && !/^\d+$/.test(identifier)) {
    errors.identifier = 'Mã số thuế chỉ được chứa chữ số.';
  } else if (customerType === 'individual' && !/^\d{12}$/.test(identifier)) {
    errors.identifier = 'CCCD phải gồm 12 chữ số.';
  }

  if (!password.trim()) {
    errors.password = 'Vui lòng nhập mật khẩu.';
  } else if (password.length < 8) {
    errors.password = 'Mật khẩu phải có ít nhất 8 ký tự.';
  }

  if (!passwordConfirmation.trim()) {
    errors.passwordConfirmation = 'Vui lòng xác nhận mật khẩu.';
  } else if (password !== passwordConfirmation) {
    errors.passwordConfirmation = 'Mật khẩu xác nhận không khớp.';
  }

  return errors;
}

function FieldError({ id, message }) {
  if (!message) return null;
  return <p className="field-error" id={id} role="alert">{message}</p>;
}

function PasswordInput({ id, name, placeholder, autoComplete, error }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="in">
      <input
        id={id}
        name={name}
        type={visible ? 'text' : 'password'}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        required
      />
      <button type="button" aria-label="Hiện mật khẩu" onClick={() => setVisible((value) => !value)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
      </button>
    </div>
  );
}

export default function Register() {
  const [customerType, setCustomerType] = useState('individual');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function handleFormChange(event) {
    const formData = new FormData(event.currentTarget);
    const selectedType = formData.get('customer_type') || 'individual';
    setCustomerType(selectedType);
    setFormError('');

    if (Object.keys(fieldErrors).length) {
      setFieldErrors(validateRegistration(formData));
    }
  }

  async function submit(event) {
    event.preventDefault();
    setFormError('');
    setSuccess('');

    const form = event.currentTarget;
    const formData = new FormData(form);
    const errors = validateRegistration(formData);
    setFieldErrors(errors);
    if (Object.keys(errors).length) return;

    const password = formData.get('password');
    const passwordConfirmation = formData.get('passwordConfirmation');

    setSubmitting(true);
    try {
      const response = await fetch('/api/v1/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          email: formData.get('email'),
          phone: formData.get('phone'),
          identifier: formData.get('identifier'),
          password,
          passwordConfirmation,
          customerType: formData.get('customer_type'),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        if (result.field) {
          setFieldErrors((current) => ({ ...current, [result.field]: result.error }));
        } else {
          setFormError(result.error || 'Không thể đăng ký. Vui lòng thử lại.');
        }
        return;
      }

      setSuccess(result.message || 'Đăng ký thành công. Vui lòng đăng nhập.');
      setFieldErrors({});
      form.reset();
      setCustomerType('individual');
    } catch {
      setFormError('Không thể kết nối máy chủ. Vui lòng thử lại sau.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth white">
      <form className="fm" noValidate onChange={handleFormChange} onSubmit={submit}>
        <a className="lg" href="/"><img src="https://gsafe.com.vn/_next/static/media/logo.2ox-utlwikofu.webp" alt="GTINX GEIC" /></a>
        <h1>Đăng ký tài khoản</h1>
        <label htmlFor="register-email">Email <i>*</i></label>
        <div className="in"><input id="register-email" name="email" type="email" autoComplete="email" placeholder="Nhập Email" aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? 'register-email-error' : undefined} required /></div>
        <FieldError id="register-email-error" message={fieldErrors.email} />
        <label htmlFor="register-phone">Số điện thoại <i>*</i></label>
        <div className="in"><input id="register-phone" name="phone" type="text" inputMode="numeric" pattern="[0-9]+" autoComplete="tel" placeholder="Nhập số điện thoại" aria-invalid={Boolean(fieldErrors.phone)} aria-describedby={fieldErrors.phone ? 'register-phone-error' : undefined} required /></div>
        <FieldError id="register-phone-error" message={fieldErrors.phone} />
        <label htmlFor="register-identifier">{customerType === 'business' ? 'Mã số thuế' : 'CCCD'} <i>*</i></label>
        <div className="in"><input id="register-identifier" name="identifier" type="text" inputMode="numeric" pattern={customerType === 'business' ? '[0-9]+' : '[0-9]{12}'} placeholder={customerType === 'business' ? 'Nhập mã số thuế' : 'Nhập CCCD'} aria-invalid={Boolean(fieldErrors.identifier)} aria-describedby={fieldErrors.identifier ? 'register-identifier-error' : undefined} required /></div>
        <FieldError id="register-identifier-error" message={fieldErrors.identifier} />
        <label htmlFor="register-password">Mật khẩu <i>*</i></label>
        <PasswordInput id="register-password" name="password" autoComplete="new-password" placeholder="Nhập mật khẩu" error={fieldErrors.password} />
        <FieldError id="register-password-error" message={fieldErrors.password} />
        <label htmlFor="register-password-confirmation">Xác nhận mật khẩu <i>*</i></label>
        <PasswordInput id="register-password-confirmation" name="passwordConfirmation" autoComplete="new-password" placeholder="Nhập lại mật khẩu" error={fieldErrors.passwordConfirmation} />
        <FieldError id="register-password-confirmation-error" message={fieldErrors.passwordConfirmation} />
        <div className="types">
          <label><input type="radio" name="customer_type" value="individual" checked={customerType === 'individual'} onChange={() => setCustomerType('individual')} required /> Cá nhân</label>
          <label><input type="radio" name="customer_type" value="business" checked={customerType === 'business'} onChange={() => setCustomerType('business')} /> Doanh nghiệp</label>
        </div>
        {formError && <p className="form-error" role="alert">{formError}</p>}
        {success && <p className="form-success" role="status">{success} <a href="/login">Đăng nhập ngay</a></p>}
        <button className="submit" type="submit" disabled={submitting}>
          {submitting ? 'Đang đăng ký...' : 'Đăng ký'}
        </button>
        <p className="alt">Bạn đã có tài khoản? <a href="/login">Đăng nhập ngay</a></p>
      </form>
      <div className="pic"><img src="https://gsafe.com.vn/_next/static/media/auth.18h4x2-v9ox55.png" alt="" /></div>
    </div>
  );
}
