import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaSync } from "react-icons/fa";
import { useLog } from "../contexts/LogContext.jsx";
import TasksPriorityChart from "../components/charts/TasksPriorityChart.jsx";

const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:8080";

const Dashboard = () => {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { logApiRequest, logApiResponse, logApiError, addLog } = useLog();

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    const url = `${apiUrl}/api/tarefas/stats/priority`;
    logApiRequest('GET', url);
    
    try {
      const res = await fetch(url);
      const data = await res.json();
      
      logApiResponse('GET', url, res.status, data);
      
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }
      
      setStats(data);
      addLog('SUCCESS', 'Estatísticas carregadas', 'Dashboard atualizado com sucesso');
    } catch (error) {
      logApiError('GET', url, error);
      setError(error.message);
      addLog('ERROR', 'Falha ao carregar estatísticas', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleRefresh = () => {
    addLog('INFO', 'Atualizando dashboard', 'Usuário solicitou atualização');
    fetchStats();
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="dashboard-nav">
          <Link to="/" className="btn-back">
            <FaArrowLeft /> Voltar
          </Link>
          <button onClick={handleRefresh} className="btn-refresh" disabled={loading}>
            <FaSync className={loading ? 'spinning' : ''} /> Atualizar
          </button>
        </div>
        <h2>📊 Dashboard de Tarefas</h2>
        <p className="dashboard-subtitle">Visualize a distribuição de tarefas por prioridade</p>
      </div>

      {loading && (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Carregando estatísticas...</p>
        </div>
      )}

      {error && !loading && (
        <div className="error-state">
          <h3>⚠️ Erro ao carregar dados</h3>
          <p>{error}</p>
          <button onClick={handleRefresh} className="btn-retry">
            Tentar novamente
          </button>
        </div>
      )}

      {!loading && !error && stats.length === 0 && (
        <div className="empty-state">
          <h3>📭 Nenhuma tarefa encontrada</h3>
          <p>Adicione tarefas para visualizar as estatísticas.</p>
          <Link to="/" className="btn btn-primary">
            Ir para Tarefas
          </Link>
        </div>
      )}

      {!loading && !error && stats.length > 0 && (
        <div className="chart-container">
          <div className="chart-card">
            <h3>Tarefas por Prioridade</h3>
            <TasksPriorityChart data={stats} />
          </div>
          
          <div className="stats-summary">
            <h3>Resumo</h3>
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <div key={index} className="stat-card" style={{ borderLeftColor: stat.fill }}>
                  <span className="stat-label">{stat.prioridade}</span>
                  <span className="stat-value">{stat.count}</span>
                  <span className="stat-description">
                    {stat.count === 1 ? 'tarefa' : 'tarefas'}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="total-tasks">
              <strong>Total:</strong> {stats.reduce((acc, stat) => acc + stat.count, 0)} tarefas
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
