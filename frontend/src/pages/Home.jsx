import React from 'react';
import SearchBar from '../components/SearchBar';
import ContactList from '../components/ContactList';

const Home = ({ contacts, loading, filters, setFilters, stats, onEdit, onDelete, onToggleFavorite }) => {
  return (
    <main className="container" id="home-page">
      {/* Stats Section */}
      <div className="stats" id="stats-section">
        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--total">👥</div>
          <div className="stat-card__info">
            <h3>{stats.total}</h3>
            <p>Total Contacts</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--fav">⭐</div>
          <div className="stat-card__info">
            <h3>{stats.favorites}</h3>
            <p>Favorites</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card__icon stat-card__icon--recent">📅</div>
          <div className="stat-card__info">
            <h3>{stats.recent}</h3>
            <p>Added This Week</p>
          </div>
        </div>
      </div>

      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-header__title">Contacts ({contacts.length})</h1>
      </div>

      {/* Toolbar: Search + Filter + Sort */}
      <SearchBar filters={filters} setFilters={setFilters} />

      {/* Contacts Grid */}
      <ContactList
        contacts={contacts}
        loading={loading}
        onEdit={onEdit}
        onDelete={onDelete}
        onToggleFavorite={onToggleFavorite}
      />
    </main>
  );
};

export default Home;
