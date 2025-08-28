import axios from 'axios';
import Cookies from 'js-cookie';

const API_BASE_URL = 'http://localhost:8000/api';

// Configurar axios
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token em todas as requests
api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratar erros de resposta
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove('auth_token');
      Cookies.remove('user_data');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: async (email, password) => {
    try {
      console.log('Tentando login com:', { email });
      const response = await api.post('/endpoints/auth/login', { email, password });
      console.log('Resposta do login:', response);
      
      const { data } = response.data;
      
      if (data.token) {
        Cookies.set('auth_token', data.token, { expires: 7 });
        Cookies.set('user_data', JSON.stringify(data.user), { expires: 7 });
      }
      
      return data;
    } catch (error) {
      console.error('Erro no login:', error);
      
      // Fallback para teste local sem API
      if (error.code === 'ERR_NETWORK' || error.message?.includes('Network Error')) {
        console.warn('API não disponível, usando dados de demonstração');
        
        // Verificar credenciais demo
        const demoUsers = {
          'admin@victus.com': { 
            id: 1, 
            name: 'Admin', 
            email: 'admin@victus.com', 
            role: 'admin',
            password: 'password' 
          },
          'joao@example.com': { 
            id: 2, 
            name: 'João Silva', 
            email: 'joao@example.com', 
            role: 'user',
            password: 'password' 
          }
        };
        
        const user = demoUsers[email];
        if (user && user.password === password) {
          const demoToken = 'demo_token_' + btoa(email + Date.now());
          Cookies.set('auth_token', demoToken, { expires: 7 });
          Cookies.set('user_data', JSON.stringify({
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
          }), { expires: 7 });
          
          return {
            token: demoToken,
            user: {
              id: user.id,
              name: user.name,
              email: user.email,
              role: user.role
            }
          };
        } else {
          throw new Error('Credenciais inválidas');
        }
      }
      
      throw error.response?.data || { message: 'Erro no login' };
    }
  },

  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      const { data } = response.data;
      
      if (data.token) {
        Cookies.set('auth_token', data.token, { expires: 7 });
        Cookies.set('user_data', JSON.stringify(data.user), { expires: 7 });
      }
      
      return data;
    } catch (error) {
      throw error.response?.data || { message: 'Erro no registo' };
    }
  },

  logout: () => {
    Cookies.remove('auth_token');
    Cookies.remove('user_data');
    window.location.href = '/login';
  },

  getCurrentUser: () => {
    const userData = Cookies.get('user_data');
    return userData ? JSON.parse(userData) : null;
  },

  isAuthenticated: () => {
    return !!Cookies.get('auth_token');
  }
};

export const dashboardService = {
  getDashboardData: async () => {
    try {
      const response = await api.get('/dashboard');
      return response.data.data;
    } catch (error) {
      console.error('Erro na API do dashboard:', error);
      
      // Fallback com dados mock quando a API falha
      if (error.code === 'ERR_NETWORK' || error.message?.includes('Network Error') || error.response?.status === 404) {
        console.warn('API do dashboard não disponível, usando dados mock');
        
        return {
          stats: {
            total_videos: 25,
            total_views: 1547,
            user_favorites: 8,
            completed_videos: 12
          },
          recent_videos: [
            {
              id: 1,
              title: 'Introdução ao React',
              thumbnail: 'https://via.placeholder.com/300x200?text=React',
              duration: '00:15:30',
              views: 125,
              category_name: 'React',
              category_color: '#61DAFB',
              user_progress: 75,
              is_favorite: 1
            },
            {
              id: 2,
              title: 'CSS Grid Layout',
              thumbnail: 'https://via.placeholder.com/300x200?text=CSS+Grid',
              duration: '00:22:15',
              views: 89,
              category_name: 'CSS',
              category_color: '#1572B6',
              user_progress: 45,
              is_favorite: 0
            },
            {
              id: 3,
              title: 'JavaScript ES6+',
              thumbnail: 'https://via.placeholder.com/300x200?text=JavaScript',
              duration: '00:18:45',
              views: 203,
              category_name: 'JavaScript',
              category_color: '#F7DF1E',
              user_progress: 30,
              is_favorite: 1
            }
          ],
          popular_categories: [
            {
              id: 1,
              name: 'React',
              color: '#61DAFB',
              video_count: 8,
              total_views: 456
            },
            {
              id: 2,
              name: 'CSS',
              color: '#1572B6',
              video_count: 6,
              total_views: 334
            },
            {
              id: 3,
              name: 'JavaScript',
              color: '#F7DF1E',
              video_count: 12,
              total_views: 578
            }
          ]
        };
      }
      
      throw error.response?.data || { message: 'Erro ao carregar dashboard' };
    }
  }
};

export const libraryService = {
  getVideos: async (params = {}) => {
    try {
      const response = await api.get('/library', { params });
      return response.data.data;
    } catch (error) {
      throw error.response?.data || { message: 'Erro ao carregar biblioteca' };
    }
  }
};

export const videoService = {
  getVideoDetails: async (videoId) => {
    try {
      const response = await api.get(`/video/player?id=${videoId}`);
      return response.data.data;
    } catch (error) {
      throw error.response?.data || { message: 'Erro ao carregar vídeo' };
    }
  },

  updateProgress: async (videoId, progress, completed = false) => {
    try {
      const response = await api.post('/video/player', {
        video_id: videoId,
        progress,
        completed
      });
      return response.data.data;
    } catch (error) {
      throw error.response?.data || { message: 'Erro ao atualizar progresso' };
    }
  }
};

export default api;
