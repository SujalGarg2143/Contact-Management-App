import React, { useState, useEffect } from 'react';

const TAGS = ['Work', 'Family', 'Friend', 'Other'];

const initialFormState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  address: '',
  tags: [],
  notes: '',
};

const ContactForm = ({ contact, onSubmit, onCancel }) => {
  const [form, setForm] = useState(initialFormState);
  const [errors, setErrors] = useState({});

  // Pre-fill form when editing
  useEffect(() => {
    if (contact) {
      setForm({
        name: contact.name || '',
        email: contact.email || '',
        phone: contact.phone || '',
        company: contact.company || '',
        address: contact.address || '',
        tags: contact.tags || [],
        notes: contact.notes || '',
      });
    } else {
      setForm(initialFormState);
    }
    setErrors({});
  }, [contact]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const toggleTag = (tag) => {
    setForm((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter((t) => t !== tag)
        : [...prev.tags, tag],
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} id="contact-form">
      <div className="form-group">
        <label className="form-group__label" htmlFor="form-name">Name *</label>
        <input
          className="form-group__input"
          id="form-name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="John Doe"
        />
        {errors.name && <div className="form-group__error">{errors.name}</div>}
      </div>

      <div className="form-group">
        <label className="form-group__label" htmlFor="form-email">Email *</label>
        <input
          className="form-group__input"
          id="form-email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="john@example.com"
        />
        {errors.email && <div className="form-group__error">{errors.email}</div>}
      </div>

      <div className="form-group">
        <label className="form-group__label" htmlFor="form-phone">Phone</label>
        <input
          className="form-group__input"
          id="form-phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="+91 9876543210"
        />
      </div>

      <div className="form-group">
        <label className="form-group__label" htmlFor="form-company">Company</label>
        <input
          className="form-group__input"
          id="form-company"
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder="Acme Corp"
        />
      </div>

      <div className="form-group">
        <label className="form-group__label" htmlFor="form-address">Address</label>
        <input
          className="form-group__input"
          id="form-address"
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="123 Main St, City"
        />
      </div>

      <div className="form-group">
        <label className="form-group__label">Tags</label>
        <div className="form-group__tags" id="form-tags">
          {TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`form-tag ${form.tags.includes(tag) ? 'form-tag--selected' : ''}`}
              onClick={() => toggleTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="form-group">
        <label className="form-group__label" htmlFor="form-notes">Notes</label>
        <textarea
          className="form-group__textarea"
          id="form-notes"
          name="notes"
          value={form.notes}
          onChange={handleChange}
          placeholder="Any additional notes..."
          rows={3}
        />
      </div>

      <div className="modal__footer" style={{ padding: '16px 0 0', borderTop: '1px solid var(--border-color)', marginTop: '8px' }}>
        <button type="button" className="btn btn--ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn--primary" id="form-submit-btn">
          {contact ? '💾 Update Contact' : '＋ Add Contact'}
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
