//  TODO: update search code

import { useState } from 'react';
import './Resources.css';

const QUICK_FILTERS = [
  { label: 'Suffolk County', location: 'Suffolk County', service: '' },
  { label: 'Nassau County', location: 'Nassau County', service: '' },
  { label: 'Outpatient Mental Health', location: '', service: 'Outpatient' },
  { label: 'Family & Youth', location: '', service: 'Family & Youth' },
];

const SearchIcon = ({ className = '' }) => (
  <svg
    className={className}
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
);

export default function Resources({
  onSearch,
  results = [],
  isLoading = false,
  error = '',
  hasSearched = false,
}) {
  
  const [location, setLocation] = useState('');
  const [serviceType, setServiceType] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({
        location: location.trim(),
        serviceType: serviceType.trim(),
      });
    }
  };

  const handleQuickFilter = (filter) => {
    const nextLocation = filter.location || location;
    const nextService = filter.service || serviceType;
    setLocation(nextLocation);
    setServiceType(nextService);

    if (onSearch) {
      onSearch({
        location: nextLocation.trim(),
        serviceType: nextService.trim(),
      });
    }
  };

  return (
    <section
      className="resources-section"
      id="resources"
      aria-labelledby="resources-heading"
    >
      <div className="resources-section__container">
        <div className="resources-section__card">
          <h2 id="resources-heading" className="resources-section__title">
            New York State Support Directory
          </h2>
          <p className="resources-section__subtitle">
            Search public New York State mental health and community listings by
            location and type of service.
          </p>

          <form className="resources-form" onSubmit={handleSubmit} noValidate>
            <div className="resources-form__fields">
              <div className="resources-form__field">
                <label htmlFor="nys-location" className="resources-form__label">
                  Location
                </label>
                <input
                  id="nys-location"
                  type="text"
                  className="resources-form__input"
                  placeholder="City, ZIP, or NY county (e.g., Lake Grove)"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div className="resources-form__field">
                <label htmlFor="nys-service" className="resources-form__label">
                  Type of Service
                </label>
                <input
                  id="nys-service"
                  type="text"
                  className="resources-form__input"
                  placeholder="e.g., Outpatient, Counseling, Youth"
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                />
              </div>

              <button
                type="submit"
                className="resources-form__submit"
                disabled={isLoading}
              >
                <SearchIcon className="resources-form__btn-icon" />
                <span>{isLoading ? 'Searching…' : 'Search NYS Resources'}</span>
              </button>
            </div>

            <div className="resources-chips" aria-label="Quick filters">
              {QUICK_FILTERS.map((filter) => (
                <button
                  key={filter.label}
                  type="button"
                  className="resources-chips__btn"
                  onClick={() => handleQuickFilter(filter)}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </form>

          {error && (
            <p className="resources-feedback resources-feedback--error" role="alert">
              {error}
            </p>
          )}

          {!error && hasSearched && !isLoading && results.length === 0 && (
            <p className="resources-feedback">
              No public listings matched that search. Try broadening your
              county, ZIP code, or service keyword.
            </p>
          )}

          {results.length > 0 && (
            <ul className="resources-results">
              {results.map((item, idx) => (
                <li key={item.id || idx} className="resources-result-card">
                  <h3 className="resources-result-card__name">
                    {item.name || item.program_name || 'State Listing'}
                  </h3>
                  {(item.address || item.county) && (
                    <p className="resources-result-card__meta">
                      {[item.address, item.county].filter(Boolean).join(' · ')}
                    </p>
                  )}
                  {item.serviceType && (
                    <p className="resources-result-card__service">
                      {item.serviceType}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}

          <p className="resources-section__disclaimer">
            Listings reflect public New York State Open Data records rather than
            emergency care. If you or someone you know is in immediate crisis,
            call or text <strong>988</strong> for the Suicide & Crisis
            Lifeline, or call <strong>911</strong> for emergency response.
          </p>
        </div>
      </div>
    </section>
  );
}