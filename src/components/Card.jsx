import React from 'react';
import './Card.css';

/**
 * Card component estilizado com o design system premium.
 *
 * @param {Object} props
 * @param {string} props.title      - Título do card.
 * @param {string} [props.description] - Texto descritivo opcional.
 * @param {string} [props.status]  - Rótulo de status (ex.: 'Ativo', 'Em Atenção').
 * @param {React.ReactNode} props.children - Conteúdo interno do card.
 */
export default function Card({ title, description, status, children }) {
  return (
    <div className="card">
      <div className="card-header">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        {status && <span className="status-badge">{status}</span>}
      </div>
      {description && <p className="text-sm text-slate-300 mb-3">{description}</p>}
      <div className="card-content">{children}</div>
    </div>
  );
}
