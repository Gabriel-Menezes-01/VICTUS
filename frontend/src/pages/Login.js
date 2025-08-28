import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Eye, EyeOff, Mail, Lock, AlertCircle } from 'lucide-react';
import '../styles/Login.css';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || '/dashboard';

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.email) {
            newErrors.email = 'Email é obrigatório';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email inválido';
        }

        if (!formData.password) {
            newErrors.password = 'Password é obrigatória';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        setLoading(true);
        try {
            await login(formData.email, formData.password);
            navigate(from, { replace: true });
        } catch (error) {
            setErrors({ general: error.message || 'Erro no login' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            {/* Background decorativo aprimorado */}
            <div className="login-background"></div>
            <div className="login-bg-blur-1"></div>
            <div className="login-bg-blur-2"></div>
            <div className="login-bg-blur-3"></div>

            {/* Grid pattern overlay */}
            <div className="login-grid-pattern"></div>

            {/* Side Panel com informações */}
            <div className="login-side-panel">
                <div className="login-brand-container">
                    <div className="login-brand-logo">
                        <span>V</span>
                    </div>
                    <h1 className="login-brand-title">
                        Victus
                        <span className="login-brand-subtitle">
                            Sua plataforma de vídeos
                        </span>
                    </h1>

                    <div className="login-features">
                        <div className="login-feature-item">
                            <div className="login-feature-icon primary">
                                <span>📱</span>
                            </div>
                            <div className="login-feature-content">
                                <h3>Interface Moderna</h3>
                                <p>Design responsivo e intuitivo para todas as suas necessidades</p>
                            </div>
                        </div>

                        <div className="login-feature-item">
                            <div className="login-feature-icon secondary">
                                <span>🎬</span>
                            </div>
                            <div className="login-feature-content">
                                <h3>Biblioteca Completa</h3>
                                <p>Acesse milhares de vídeos organizados por categoria</p>
                            </div>
                        </div>

                        <div className="login-feature-item">
                            <div className="login-feature-icon success">
                                <span>⚡</span>
                            </div>
                            <div className="login-feature-content">
                                <h3>Rápido e Seguro</h3>
                                <p>Streaming otimizado com máxima segurança dos dados</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Login Form */}
            <div className="login-form-section">
                <div className="login-form-container">
                    {/* Header do form */}
                    <div className="login-form-header">
                        <div className="login-mobile-logo">
                            <span>V</span>
                        </div>
                        <h2 className="login-form-title">Entrar na sua conta</h2>
                        <p className="login-form-subtitle">Bem-vindo de volta! Entre com suas credenciais</p>
                    </div>

                    {/* Form Card */}
                    <div className="login-form-card">
                        <form onSubmit={handleSubmit}>
                            {/* Error geral */}
                            {errors.general && (
                                <div className="login-error-alert">
                                    <div className="login-error-icon">
                                        <AlertCircle size={16} />
                                    </div>
                                    <span className="login-error-text">{errors.general}</span>
                                </div>
                            )}

                            {/* Email */}
                            <div className="login-form-group">
                                <label htmlFor="email" className="login-form-label">
                                    <Mail size={16} />
                                    Email
                                </label>
                                <div className="login-input-container">
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className={`login-input ${errors.email ? 'error' : ''}`}
                                        placeholder="seu@email.com"
                                    />
                                    <div className="login-input-status">
                                        <div className={`login-input-dot ${formData.email ? 'filled' : 'empty'}`}></div>
                                    </div>
                                </div>
                                {errors.email && (
                                    <p className="login-field-error">{errors.email}</p>
                                )}
                            </div>

                            {/* Password */}
                            <div className="login-form-group">
                                <label htmlFor="password" className="login-form-label">
                                    <Lock size={16} />
                                    Password
                                </label>
                                <div className="login-input-container">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className={`login-input login-input-password ${errors.password ? 'error' : ''}`}
                                        placeholder="Sua password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="login-password-toggle"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="login-field-error">{errors.password}</p>
                                )}
                            </div>

                            {/* Forgot Password */}
                            <div className="login-forgot-password">
                                <button type="button" className="login-forgot-link">
                                    Esqueceu a password?
                                </button>
                            </div>

                            {/* Submit button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="login-submit-button"
                            >
                                {loading ? (
                                    <>
                                        <div className="login-loading-spinner"></div>
                                        Entrando...
                                    </>
                                ) : (
                                    <>
                                        Entrar
                                        <span>→</span>
                                    </>
                                )}
                            </button>
                        </form>

                        {/* Divider */}
                        <div className="login-divider">
                            <div className="login-divider-line">
                                <div className="login-divider-border"></div>
                            </div>
                            <div className="login-divider-text">
                                <span>ou</span>
                            </div>
                        </div>

                        {/* Link para registo */}
                        <div className="login-register-section">
                            <p className="login-register-text">
                                Não tem conta?
                            </p>
                            <Link to="/register" className="login-register-link">
                                Criar conta gratuita
                                <span className="login-register-arrow">→</span>
                            </Link>
                        </div>
                    </div>

                    {/* Demo accounts */}
                    <div className="login-demo-container">
                        <div className="login-demo-header">
                            <div className="login-demo-icon">
                                <span>⚡</span>
                            </div>
                            <h3 className="login-demo-title">Contas de demonstração</h3>
                        </div>
                        <div>
                            <div className="login-demo-account">
                                <div className="login-demo-account-info">
                                    <p className="login-demo-account-role">Admin</p>
                                    <p className="login-demo-account-email">admin@victus.com</p>
                                </div>
                                <div className="login-demo-account-password">password</div>
                            </div>
                            <div className="login-demo-account">
                                <div className="login-demo-account-info">
                                    <p className="login-demo-account-role">Usuário</p>
                                    <p className="login-demo-account-email">joao@example.com</p>
                                </div>
                                <div className="login-demo-account-password">password</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
