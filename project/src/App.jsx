import { useState } from 'react';
import { useAppeals } from './hooks/useAppeals';
import Filters from './component/Filters/Filter';
import Table from './component/Table/Table';
import Map from './component/Map/Map';
import Modal from './component/Modal/Modal';
import Pagination from './component/Pagination/Pagination';
import './App.css';

function App() {
  const {
    appeals,
    allFilteredAppeals,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    currentPage,
    setCurrentPage,
    totalPages,
    totalItems
  } = useAppeals();

  const [selectedAppeal, setSelectedAppeal] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const handleRowClick = (appeal) => {
    setSelectedAppeal(appeal);
    setSelectedId(appeal.id);
  };

  const handleMarkerClick = (appeal) => {
    setSelectedAppeal(appeal);
    setSelectedId(appeal.id);
  };

  const handleCloseModal = () => {
    setSelectedAppeal(null);
    setSelectedId(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Система управления обращениями</h1>
        <p>Найдено обращений: {totalItems}</p>
      </header>

      <Filters
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <div className="main-content">
        <div className="table-section">
          <Table
            appeals={appeals}
            onRowClick={handleRowClick}
            selectedId={selectedId}
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>

        <div className="map-section">
          <Map
            appeals={allFilteredAppeals}
            onMarkerClick={handleMarkerClick}
            selectedId={selectedId}
          />
        </div>
      </div>

      <Modal appeal={selectedAppeal} onClose={handleCloseModal} />
    </div>
  );
}

export default App;