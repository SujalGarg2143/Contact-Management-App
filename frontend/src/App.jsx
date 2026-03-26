import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Modal from './components/Modal';
import ContactForm from './components/ContactForm';
import Toast, { useToast } from './components/Toast';
import useContacts from './hooks/useContacts';

function App() {
  const {
    contacts,
    stats,
    loading,
    filters,
    setFilters,
    addContact,
    editContact,
    removeContact,
    toggleFavorite,
  } = useContacts();

  const { toasts, addToast, removeToast } = useToast();

  // Modal states
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [deletingContact, setDeletingContact] = useState(false);
  const [contactToDelete, setContactToDelete] = useState(null);

  // --- Handlers ---
  const handleAddClick = () => {
    setEditingContact(null);
    setShowForm(true);
  };

  const handleEditClick = (contact) => {
    setEditingContact(contact);
    setShowForm(true);
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingContact) {
        await editContact(editingContact._id, formData);
        addToast('Contact updated successfully!', 'success');
      } else {
        await addContact(formData);
        addToast('Contact added successfully!', 'success');
      }
      setShowForm(false);
      setEditingContact(null);
    } catch (err) {
      const msg = err.response?.data?.error || 'Something went wrong';
      addToast(msg, 'error');
    }
  };

  const handleDeleteClick = (contact) => {
    setContactToDelete(contact);
    setDeletingContact(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await removeContact(contactToDelete._id);
      addToast('Contact deleted successfully!', 'success');
    } catch (err) {
      const msg = err.response?.data?.error || 'Failed to delete contact';
      addToast(msg, 'error');
    } finally {
      setDeletingContact(false);
      setContactToDelete(null);
    }
  };

  const handleToggleFavorite = async (contact) => {
    try {
      await toggleFavorite(contact);
      addToast(
        contact.isFavorite ? 'Removed from favorites' : 'Added to favorites!',
        'info'
      );
    } catch (err) {
      addToast('Failed to update favorite', 'error');
    }
  };

  return (
    <>
      <Navbar onAddClick={handleAddClick} />

      <Home
        contacts={contacts}
        loading={loading}
        filters={filters}
        setFilters={setFilters}
        stats={stats}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* Add / Edit Modal */}
      <Modal
        isOpen={showForm}
        onClose={() => { setShowForm(false); setEditingContact(null); }}
        title={editingContact ? 'Edit Contact' : 'Add New Contact'}
      >
        <ContactForm
          contact={editingContact}
          onSubmit={handleFormSubmit}
          onCancel={() => { setShowForm(false); setEditingContact(null); }}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={deletingContact}
        onClose={() => { setDeletingContact(false); setContactToDelete(null); }}
        title="Delete Contact"
        footer={
          <>
            <button
              className="btn btn--ghost"
              onClick={() => { setDeletingContact(false); setContactToDelete(null); }}
            >
              Cancel
            </button>
            <button className="btn btn--danger" id="confirm-delete-btn" onClick={handleDeleteConfirm}>
              🗑 Delete
            </button>
          </>
        }
      >
        <p className="confirm-text">
          Are you sure you want to delete{' '}
          <span className="confirm-name">{contactToDelete?.name}</span>?
          This action cannot be undone.
        </p>
      </Modal>

      {/* Toast Notifications */}
      <Toast toasts={toasts} removeToast={removeToast} />
    </>
  );
}

export default App;
