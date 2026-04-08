import { useMemo } from 'react';
import { useWorldScrapperSocket } from './includes/useWorldScrapperSocket';
import './includes/worldScrapper.css';

const getStatusLabel = (status: string): string => {
  switch (status) {
    case 'connected':
      return 'Conectado';
    case 'connecting':
      return 'Conectando';
    case 'disconnected':
      return 'Desconectado';
    case 'error':
      return 'Erro';
    default:
      return status;
  }
};

const WorldScrapperPage = () => {
  const { status, data, backendError, connectionError, lastDataTimestamp } =
    useWorldScrapperSocket();

  const entries = useMemo(() => {
    if (!data) {
      return [] as Array<[string, string]>;
    }

    return (Object.entries(data) as Array<[string, string]>).sort(([a], [b]) =>
      a.localeCompare(b),
    );
  }, [data]);

  return (
    <section className="world-scrapper-page">
      <header className="world-scrapper-page__header">
        <div>
          <h1 className="world-scrapper-page__title">World Scrapper</h1>
        </div>
        <span className={`socket-status socket-status--${status}`}>
          Socket: {getStatusLabel(status)}
        </span>
      </header>

      {backendError && (
        <section className="world-scrapper-page__error" role="alert">
          <p>
            <strong>Erro do scrapper:</strong> {backendError.message}
          </p>
          <p>
            <strong>Codigo:</strong> {backendError.errorCode}
          </p>
          <p>
            <strong>Timestamp:</strong> {backendError.timestamp}
          </p>
        </section>
      )}

      {connectionError && (
        <section className="world-scrapper-page__error" role="alert">
          <p>
            <strong>Erro de conexao:</strong> {connectionError}
          </p>
        </section>
      )}

      <p className="world-scrapper-page__meta">
        Ultima atualizacao: {lastDataTimestamp ?? 'aguardando primeiro payload'}
      </p>

      <section className="world-scrapper-page__cards">
        {entries.map(([key, value]) => {
          return (
            <article key={key} className="world-scrapper-card">
              <p className="world-scrapper-card__key">{key}</p>
              <p className="world-scrapper-card__value">{value}</p>
            </article>
          );
        })}
      </section>
    </section>
  );
};

export default WorldScrapperPage;
