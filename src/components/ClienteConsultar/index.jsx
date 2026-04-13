import React from 'react';
import './styles.css';

export const ClienteConsultar = () => {
  return (
    <div className="cliente-consultar-container">
      <div className="glass-card">
        <header className="component-header">
          <h1>Consultar Clientes</h1>
          <p className="subtitle">Pesquise e gerencie os registros da base de dados</p>
        </header>
        
        <div className="search-section">
          <div className="input-group">
            <input type="text" placeholder="Buscar por nome, CPF ou ID..." className="search-input" />
            <span className="input-focus-border"></span>
          </div>
          <button className="search-button">
            <span>Pesquisar</span>
          </button>
        </div>

        <div className="results-placeholder">
          <div className="empty-state">
            <div className="icon-placeholder">🔍</div>
            <p>Nenhum resultado para exibir</p>
            <small>Tente buscar por um termo diferente</small>
          </div>
        </div>
      </div>
    </div>
  );
};
