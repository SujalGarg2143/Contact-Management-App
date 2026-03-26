import { useState, useEffect, useCallback } from 'react';
import {
  fetchContacts,
  createContact,
  updateContact,
  deleteContact,
} from '../api/contactApi';

const useContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [stats, setStats] = useState({ total: 0, favorites: 0, recent: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    tag: 'All',
    sort: 'newest',
  });

  // Load contacts with current filters
  const loadContacts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.tag !== 'All') params.tag = filters.tag;
      if (filters.sort) params.sort = filters.sort;

      const response = await fetchContacts(params);

      if (response.success) {
        setContacts(response.data);
        setStats(response.stats);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to load contacts');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    loadContacts();
  }, [loadContacts]);

  // Create
  const addContact = async (contactData) => {
    const response = await createContact(contactData);
    if (response.success) {
      await loadContacts();
    }
    return response;
  };

  // Update
  const editContact = async (id, contactData) => {
    const response = await updateContact(id, contactData);
    if (response.success) {
      await loadContacts();
    }
    return response;
  };

  // Delete
  const removeContact = async (id) => {
    const response = await deleteContact(id);
    if (response.success) {
      await loadContacts();
    }
    return response;
  };

  // Toggle favorite
  const toggleFavorite = async (contact) => {
    const response = await updateContact(contact._id, {
      isFavorite: !contact.isFavorite,
    });
    if (response.success) {
      setContacts((prev) =>
        prev.map((c) =>
          c._id === contact._id ? { ...c, isFavorite: !c.isFavorite } : c
        )
      );
      // Update stats
      setStats((prev) => ({
        ...prev,
        favorites: contact.isFavorite ? prev.favorites - 1 : prev.favorites + 1,
      }));
    }
    return response;
  };

  return {
    contacts,
    stats,
    loading,
    error,
    filters,
    setFilters,
    addContact,
    editContact,
    removeContact,
    toggleFavorite,
    refresh: loadContacts,
  };
};

export default useContacts;
