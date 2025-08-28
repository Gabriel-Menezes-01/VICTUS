import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { dashboardService } from '../services/api';
import Navbar from '../components/Navbar';
import BottomNavigation from '../components/BottomNavigation';
import '../styles/Dashboard.css';
import {
    Play,
    Eye,
    Heart,
    CheckCircle
} from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [dashboardData, setDashboardData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Mock user para teste se não houver usuário logado
    // eslint-disable-next-line no-unused-vars
    const currentUser = user || { name: 'Usuário Teste' };

    useEffect(() => {
        const loadDashboardData = async () => {
            try {
                const data = await dashboardService.getDashboardData();
                setDashboardData(data);
            } catch (err) {
                console.error('Erro ao carregar dashboard:', err);
                setError(err.message || 'Erro ao carregar dashboard');
            } finally {
                setLoading(false);
            }
        };

        loadDashboardData();
    }, []);

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="dashboard-loading">
                    <div className="loading-spinner"></div>
                </div>
            </>
        );
    }

    if (error) {
        return (
            <>
                <Navbar />
                <div className="dashboard-container">
                    <div className="dashboard-main">
                        <div className="dashboard-error">
                            <p>{error}</p>
                        </div>
                    </div>
                </div>
            </>
        );
    }

    const { stats } = dashboardData;

    return (
        <>
            <Navbar />
            <div className="dashboard-container">
                <div className="dashboard-main">
                    {/* Welcome Header */}
                    <div className="dashboard-welcome-section">
                        <div className="dashboard-welcome-content">
                            <h1 className="dashboard-welcome-title">
                                Olá, {currentUser?.name}! 👋
                            </h1>
                            <p className="dashboard-welcome-subtitle">
                                Bem-vinda à sua jornada de aprendizado
                            </p>
                            <button className="dashboard-cta-button">
                                Começar agora!
                            </button>
                        </div>
                        <div className="dashboard-welcome-avatar">
                            <div className="dashboard-avatar-container">
                                <img
                                    src="https://images.unsplash.com/photo-1494790108755-2616b612b77c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                                    alt="Avatar de usuário"
                                    className="dashboard-avatar-image"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.nextSibling.style.display = 'flex';
                                    }}
                                />
                                <div className="dashboard-avatar-placeholder" style={{ display: 'none' }}>
                                    <span className="dashboard-avatar-initials">
                                        {currentUser?.name?.charAt(0) || 'U'}
                                    </span>
                                </div>
                                <div className="dashboard-avatar-decoration"></div>
                            </div>
                        </div>
                    </div>

                    {/* Daily Reminder Card */}
                    <div className="dashboard-reminder-card">
                        <div className="dashboard-reminder-content">
                            <h2 className="dashboard-reminder-title">LEMBRETE DO DIA:</h2>
                            <p className="dashboard-reminder-text">
                                É importante agradecer pelo hoje, sem nunca desistir do amanhã!
                            </p>
                        </div>
                        <div className="dashboard-reminder-stats">
                            <div className="dashboard-circular-progress">
                                <div className="circular-chart">
                                    <svg viewBox="0 0 36 36" className="circular-chart-svg">
                                        <path
                                            className="circle-bg"
                                            d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                                        />
                                        <path
                                            className="circle"
                                            strokeDasharray="75, 100"
                                            d="M18 2.0845
                        a 15.9155 15.9155 0 0 1 0 31.831
                        a 15.9155 15.9155 0 0 1 0 -31.831"
                                        />
                                    </svg>
                                    <div className="percentage">
                                        <span className="percentage-number">2kg</span>
                                        <span className="percentage-label">perdidos</span>
                                    </div>
                                </div>
                            </div>
                            <div className="dashboard-reminder-events">
                                <h3 className="events-title">Próximos eventos:</h3>
                                <div className="event-item">
                                    <span className="event-date">23/05</span>
                                    <span className="event-name">Masterclass</span>
                                </div>
                                <div className="event-item">
                                    <span className="event-date">12/06</span>
                                    <span className="event-name">Workshop</span>
                                </div>
                                <div className="event-more">+ 1 evento</div>
                            </div>
                        </div>
                    </div>

                    {/* Statistics Cards */}
                    <div className="dashboard-stats-section">
                        <h2 className="dashboard-section-title">Suas Estatísticas</h2>
                        <div className="dashboard-stats-grid">
                            <div className="dashboard-stat-card modern">
                                <div className="dashboard-stat-icon-wrapper primary">
                                    <Play size={24} />
                                </div>
                                <div className="dashboard-stat-content">
                                    <p className="dashboard-stat-label">Total de Vídeos</p>
                                    <p className="dashboard-stat-value">{stats.total_videos}</p>
                                    <span className="dashboard-stat-trend positive">+12%</span>
                                </div>
                            </div>

                            <div className="dashboard-stat-card modern">
                                <div className="dashboard-stat-icon-wrapper success">
                                    <Eye size={24} />
                                </div>
                                <div className="dashboard-stat-content">
                                    <p className="dashboard-stat-label">Total de Views</p>
                                    <p className="dashboard-stat-value">{stats.total_views.toLocaleString()}</p>
                                    <span className="dashboard-stat-trend positive">+8%</span>
                                </div>
                            </div>

                            <div className="dashboard-stat-card modern">
                                <div className="dashboard-stat-icon-wrapper warning">
                                    <Heart size={24} />
                                </div>
                                <div className="dashboard-stat-content">
                                    <p className="dashboard-stat-label">Favoritos</p>
                                    <p className="dashboard-stat-value">{stats.user_favorites}</p>
                                    <span className="dashboard-stat-trend positive">+3</span>
                                </div>
                            </div>

                            <div className="dashboard-stat-card modern">
                                <div className="dashboard-stat-icon-wrapper success">
                                    <CheckCircle size={24} />
                                </div>
                                <div className="dashboard-stat-content">
                                    <p className="dashboard-stat-label">Completos</p>
                                    <p className="dashboard-stat-value">{stats.completed_videos}</p>
                                    <span className="dashboard-stat-trend positive">+5</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Vídeos Recentes */}
                    {dashboardData.recent_videos && dashboardData.recent_videos.length > 0 && (
                        <div className="dashboard-section">
                            <h2 className="dashboard-section-title">Vídeos Recentes</h2>
                            <div className="dashboard-videos-grid">
                                {dashboardData.recent_videos.map((video) => (
                                    <div key={video.id} className="dashboard-video-card">
                                        <div className="dashboard-video-thumbnail">
                                            <img src={video.thumbnail} alt={video.title} />
                                            <div className="dashboard-video-duration">{video.duration}</div>
                                            {video.user_progress > 0 && (
                                                <div className="dashboard-video-progress">
                                                    <div
                                                        className="dashboard-video-progress-bar"
                                                        style={{ width: `${video.user_progress}%` }}
                                                    ></div>
                                                </div>
                                            )}
                                        </div>
                                        <div className="dashboard-video-info">
                                            <h3 className="dashboard-video-title">{video.title}</h3>
                                            <div className="dashboard-video-meta">
                                                <span className="dashboard-video-category"
                                                    style={{ color: video.category_color }}>
                                                    {video.category_name}
                                                </span>
                                                <span className="dashboard-video-views">
                                                    <Eye size={14} /> {video.views} views
                                                </span>
                                                {video.is_favorite && (
                                                    <Heart size={14} className="dashboard-video-favorite" />
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Categorias Populares */}
                    {dashboardData.popular_categories && dashboardData.popular_categories.length > 0 && (
                        <div className="dashboard-section">
                            <h2 className="dashboard-section-title">Categorias Populares</h2>
                            <div className="dashboard-categories-grid">
                                {dashboardData.popular_categories.map((category) => (
                                    <div key={category.id} className="dashboard-category-card">
                                        <div className="dashboard-category-icon"
                                            style={{ backgroundColor: category.color }}>
                                            <span>{category.name.charAt(0)}</span>
                                        </div>
                                        <div className="dashboard-category-info">
                                            <h3 className="dashboard-category-name">{category.name}</h3>
                                            <p className="dashboard-category-stats">
                                                {category.video_count} vídeos • {category.total_views} views
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <BottomNavigation />
        </>
    );
};

export default Dashboard;
