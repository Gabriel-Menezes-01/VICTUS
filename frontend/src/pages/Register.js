import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Eye, EyeOff, Mail, Lock, User, AlertCircle, CheckCircle } from 'lucide-react';
import '../styles/Register.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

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
    
    if (!formData.name) {
      newErrors.name = 'Nome é obrigatório';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password é obrigatória';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password deve ter pelo menos 6 caracteres';
    }
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Confirmação de password é obrigatória';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords não coincidem';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });
      navigate('/dashboard');
    } catch (error) {
      setErrors({ general: error.message || 'Erro no registo' });
    } finally {
      setLoading(false);
    }
  };

  const getPasswordStrength = (password) => {
    if (password.length === 0) return { strength: 0, label: '', color: '' };
    if (password.length < 4) return { strength: 25, label: 'Fraca', color: 'bg-error-color' };
    if (password.length < 6) return { strength: 50, label: 'Média', color: 'bg-warning-color' };
    if (password.length < 8) return { strength: 75, label: 'Boa', color: 'bg-success-color' };
    return { strength: 100, label: 'Forte', color: 'bg-success-color' };
  };

  const passwordStrength = getPasswordStrength(formData.password);

  return (
    <div className="min-h-screen flex bg-background-primary relative overflow-hidden">
      {/* Background decorativo */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-color/10 via-transparent to-secondary-color/10"></div>
      <div className="absolute top-0 right-0 w-72 h-72 bg-secondary-color/20 rounded-full filter blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-color/20 rounded-full filter blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
      
      {/* Side Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-12">
        <div className="relative z-10 max-w-lg">
          <div className="mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-secondary-color to-primary-color rounded-3xl flex items-center justify-center mb-6 shadow-2xl animate-float">
              <span className="text-white font-bold text-3xl">V</span>
            </div>
            <h1 className="text-5xl font-bold text-primary mb-4 leading-tight">
              Junte-se ao
              <span className="block text-secondary-color">Victus</span>
            </h1>
            <p className="text-secondary text-lg mb-8">
              Crie sua conta e tenha acesso a milhares de vídeos e conteúdos exclusivos
            </p>
          </div>
          
          <div className="space-y-6 text-secondary">
            <div className="flex items-start gap-4 animate-slide-in-left">
              <div className="w-8 h-8 bg-primary-color/20 rounded-full flex items-center justify-center mt-1">
                <CheckCircle size={16} className="text-primary-color" />
              </div>
              <div>
                <h3 className="text-primary font-semibold mb-1">Acesso Completo</h3>
                <p className="text-sm">Acesse toda a biblioteca de vídeos sem limitações</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 animate-slide-in-left" style={{animationDelay: '0.2s'}}>
              <div className="w-8 h-8 bg-secondary-color/20 rounded-full flex items-center justify-center mt-1">
                <CheckCircle size={16} className="text-secondary-color" />
              </div>
              <div>
                <h3 className="text-primary font-semibold mb-1">Favoritos e Playlists</h3>
                <p className="text-sm">Organize seus vídeos favoritos em playlists personalizadas</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 animate-slide-in-left" style={{animationDelay: '0.4s'}}>
              <div className="w-8 h-8 bg-success-color/20 rounded-full flex items-center justify-center mt-1">
                <CheckCircle size={16} className="text-success-color" />
              </div>
              <div>
                <h3 className="text-primary font-semibold mb-1">Progresso Sincronizado</h3>
                <p className="text-sm">Continue assistindo de onde parou em qualquer dispositivo</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Register Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 relative z-10">
        <div className="w-full max-w-md">
          {/* Header do form */}
          <div className="text-center mb-8">
            <div className="lg:hidden w-16 h-16 bg-gradient-to-br from-secondary-color to-primary-color rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <span className="text-white font-bold text-2xl">V</span>
            </div>
            <h2 className="text-3xl font-bold text-primary mb-2">Criar nova conta</h2>
            <p className="text-secondary">Preencha os dados abaixo para começar</p>
          </div>

          {/* Form Card */}
          <div className="bg-background-secondary/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-border-color/50 p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Error geral */}
              {errors.general && (
                <div className="bg-error-color/10 border border-error-color/30 rounded-xl p-4 flex items-center gap-3 animate-fade-in">
                  <div className="w-8 h-8 bg-error-color/20 rounded-full flex items-center justify-center">
                    <AlertCircle size={16} className="text-error-color" />
                  </div>
                  <span className="text-error-color text-sm font-medium">{errors.general}</span>
                </div>
              )}

              {/* Nome */}
              <div className="form-group">
                <label htmlFor="name" className="form-label flex items-center gap-2 mb-3">
                  <User size={16} className="text-primary-color" />
                  Nome completo
                </label>
                <div className="relative group">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-4 bg-background-tertiary/50 border-2 rounded-xl transition-all duration-200 text-primary placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary-color/50 focus:border-primary-color group-hover:border-primary-color/30 ${errors.name ? 'border-error-color focus:ring-error-color/50' : 'border-border-color'}`}
                    placeholder="Seu nome completo"
                  />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                    <div className={`w-2 h-2 rounded-full transition-colors ${formData.name ? 'bg-success-color' : 'bg-border-color'}`}></div>
                  </div>
                </div>
                {errors.name && (
                  <p className="text-error-color text-sm mt-2 animate-fade-in">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email" className="form-label flex items-center gap-2 mb-3">
                  <Mail size={16} className="text-primary-color" />
                  Email
                </label>
                <div className="relative group">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-4 bg-background-tertiary/50 border-2 rounded-xl transition-all duration-200 text-primary placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary-color/50 focus:border-primary-color group-hover:border-primary-color/30 ${errors.email ? 'border-error-color focus:ring-error-color/50' : 'border-border-color'}`}
                    placeholder="seu@email.com"
                  />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                    <div className={`w-2 h-2 rounded-full transition-colors ${formData.email && !/\S+@\S+\.\S+/.test(formData.email) ? 'bg-warning-color' : formData.email ? 'bg-success-color' : 'bg-border-color'}`}></div>
                  </div>
                </div>
                {errors.email && (
                  <p className="text-error-color text-sm mt-2 animate-fade-in">{errors.email}</p>
                )}
              </div>

              {/* Password */}
              <div className="form-group">
                <label htmlFor="password" className="form-label flex items-center gap-2 mb-3">
                  <Lock size={16} className="text-primary-color" />
                  Password
                </label>
                <div className="relative group">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`w-full px-4 py-4 pr-12 bg-background-tertiary/50 border-2 rounded-xl transition-all duration-200 text-primary placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary-color/50 focus:border-primary-color group-hover:border-primary-color/30 ${errors.password ? 'border-error-color focus:ring-error-color/50' : 'border-border-color'}`}
                    placeholder="Sua password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted hover:text-primary-color transition-colors"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                
                {/* Password Strength */}
                {formData.password && (
                  <div className="mt-2 animate-fade-in">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-secondary">Força da password</span>
                      <span className={`text-xs font-medium ${passwordStrength.color.replace('bg-', 'text-')}`}>
                        {passwordStrength.label}
                      </span>
                    </div>
                    <div className="w-full bg-background-tertiary rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${passwordStrength.color}`}
                        style={{ width: `${passwordStrength.strength}%` }}
                      ></div>
                    </div>
                  </div>
                )}
                
                {errors.password && (
                  <p className="text-error-color text-sm mt-2 animate-fade-in">{errors.password}</p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label flex items-center gap-2 mb-3">
                  <Lock size={16} className="text-primary-color" />
                  Confirmar password
                </label>
                <div className="relative group">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`w-full px-4 py-4 pr-12 bg-background-tertiary/50 border-2 rounded-xl transition-all duration-200 text-primary placeholder-muted focus:outline-none focus:ring-2 focus:ring-primary-color/50 focus:border-primary-color group-hover:border-primary-color/30 ${errors.confirmPassword ? 'border-error-color focus:ring-error-color/50' : 'border-border-color'}`}
                    placeholder="Confirme sua password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-muted hover:text-primary-color transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-error-color text-sm mt-2 animate-fade-in">{errors.confirmPassword}</p>
                )}
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-secondary-color to-primary-color hover:from-primary-color hover:to-secondary-color text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Criando conta...
                  </>
                ) : (
                  <>
                    Criar conta
                    <span className="text-lg">→</span>
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border-color"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-background-secondary text-secondary">ou</span>
              </div>
            </div>

            {/* Link para login */}
            <div className="text-center">
              <p className="text-secondary mb-4">
                Já tem conta?
              </p>
              <Link 
                to="/login" 
                className="inline-flex items-center gap-2 text-primary-color hover:text-primary-dark font-medium transition-colors group"
              >
                Fazer login
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
