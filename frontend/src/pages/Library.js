import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import BottomNavigation from '../components/BottomNavigation';
import '../styles/Library.css';
import { 
  Search, 
  Play,
  Plus
} from 'lucide-react';

const Library = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const handleCourseClick = (courseId) => {
    navigate(`/video-player/${courseId}`);
  };

  useEffect(() => {
    // Mock data similar to the image
    const mockCourses = [
      {
        id: 1,
        title: "Liberdade Alimentar",
        description: "Programa Alimentar do Victus",
        progress: 80,
        image: "/api/placeholder/80/80",
        type: "course",
        color: "#8B0000"
      },
      {
        id: 2,
        title: "Olimpo",
        subtitle: "Corpo e mente invencíveis.",
        image: "/api/placeholder/80/80",
        type: "course",
        color: "#2D5016"
      },
      {
        id: 3,
        title: "Joanaflix",
        subtitle: "Desvenda o poder da nutrição com aulas didáticas.",
        image: "/api/placeholder/80/80",
        type: "course",
        color: "#B22222"
      },
      {
        id: 4,
        title: "Workshops",
        subtitle: "Lorem Ipsum is simply d text\nLorem Ipsum is simply d text",
        image: "/api/placeholder/80/80",
        type: "workshop",
        color: "#C0C0C0"
      },
      {
        id: 5,
        title: "Masterclasses",
        subtitle: "Lorem Ipsum is simply d\nLorem Ipsum is simply d text",
        image: "/api/placeholder/80/80",
        type: "masterclass",
        color: "#C0C0C0"
      },
      {
        id: 6,
        title: "Desafio Corpo & Mente Sã",
        subtitle: "Lorem Ipsum is simply d text",
        image: "/api/placeholder/80/80",
        type: "challenge",
        color: "#C0C0C0"
      }
    ];

    // Simulate loading
    setTimeout(() => {
      setCourses(mockCourses);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredCourses = courses.filter(course =>
    course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (course.subtitle && course.subtitle.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading) {
    return (
      <div className="library-page">
        <Navbar />
        <div className="library-loading">
          <div className="loading-spinner"></div>
          <p>Carregando biblioteca...</p>
        </div>
        <BottomNavigation />
      </div>
    );
  }

  return (
    <div className="library-page">
      <Navbar />
      
      <div className="library-container">
        <div className="library-header">
          <h1 className="library-title">Biblioteca</h1>
        </div>

        <div className="library-search">
          <div className="search-container">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Buscar cursos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="library-content">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="course-card"
              onClick={() => handleCourseClick(course.id)}
              style={{ cursor: 'pointer' }}
            >
              <div className="course-image-container">
                <div 
                  className="course-image"
                  style={{ backgroundColor: course.color }}
                >
                  <img 
                    src={course.image} 
                    alt={course.title}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  {course.type === 'course' && (
                    <div className="play-overlay">
                      <Play size={24} className="play-icon" />
                    </div>
                  )}
                </div>
              </div>
              
              <div className="course-info">
                <h3 className="course-title">{course.title}</h3>
                
                {course.progress && (
                  <div className="course-progress">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                    <span className="progress-text">{course.progress}%</span>
                  </div>
                )}
                
                {course.subtitle && (
                  <p className="course-subtitle">{course.subtitle}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="add-button">
          <button className="add-btn">
            <Plus size={24} />
          </button>
        </div>
      </div>
      
      <BottomNavigation />
    </div>
  );
};

export default Library;

