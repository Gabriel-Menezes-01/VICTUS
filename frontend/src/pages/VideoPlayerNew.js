import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/VideoPlayer.css';
import { 
  ArrowLeft, 
  Star,
  Heart,
  Check,
  Play,
  ChevronDown,
  Lock
} from 'lucide-react';

const VideoPlayer = () => {
  const { id: courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [expandedSection, setExpandedSection] = useState(null);

  useEffect(() => {
    // Mock course data based on the image
    const mockCourse = {
      id: courseId,
      title: "Liberdade Alimentar",
      progress: 80,
      currentLesson: "Boas-vindas",
      description: "Lorem ipsum dolor sit amet consectetur. Malesuada amet magna senectus in dictumst. Eternas fusce facilisis proin gravida elit purus facilibus sit facilisis. Justo proin non ipsum fermentum hendrerit. Imperdiet tortor volutpat molestie mattis.",
      nextLesson: "Métodos e princípios",
      instructor: {
        name: "Professora Joana",
        image: "/api/placeholder/300/200"
      },
      lessons: [
        {
          id: 1,
          title: "Bem-vindas",
          completed: true,
          locked: false
        },
        {
          id: 2,
          title: "Guias Alimentares",
          completed: true,
          locked: false
        },
        {
          id: 3,
          title: "Alimentação Saudável",
          completed: false,
          locked: true
        },
        {
          id: 4,
          title: "Emagrecimento",
          completed: false,
          locked: true
        },
        {
          id: 5,
          title: "Planeamento Alimentar",
          completed: false,
          locked: true
        }
      ]
    };
    
    setCourse(mockCourse);
  }, [courseId]);

  const handleBack = () => {
    navigate('/library');
  };

  const toggleSection = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  if (!course) {
    return <div className="video-player-loading">Carregando...</div>;
  }

  return (
    <div className="video-player">
      {/* Header */}
      <div className="video-header">
        <button className="back-button" onClick={handleBack}>
          <ArrowLeft size={24} />
        </button>
        <div className="course-info">
          <h1 className="course-title">{course.title}</h1>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${course.progress}%` }}
            ></div>
            <span className="progress-text">{course.progress}%</span>
          </div>
        </div>
      </div>

      {/* Video Section */}
      <div className="video-section">
        <div className="video-container">
          <img 
            src={course.instructor.image} 
            alt="Video thumbnail"
            className="video-thumbnail"
          />
          <div className="video-overlay">
            <button className="play-button">
              <Play size={40} fill="white" />
            </button>
          </div>
        </div>
      </div>

      {/* Current Lesson Info */}
      <div className="lesson-info">
        <h2 className="lesson-title">{course.currentLesson}</h2>
        <div className="lesson-actions">
          <button className="action-button">
            <Star size={20} />
          </button>
          <button className="action-button">
            <Heart size={20} />
          </button>
          <button className="action-button completed">
            <Check size={20} />
          </button>
        </div>
      </div>

      {/* Description */}
      <div className="lesson-description">
        <p>{course.description}</p>
      </div>

      {/* Next Lesson */}
      <div className="next-lesson">
        <span className="next-label">Próxima aula</span>
        <div className="next-lesson-info">
          <h3>{course.nextLesson}</h3>
          <button className="next-play-button">
            <Play size={16} fill="white" />
          </button>
        </div>
      </div>

      {/* Lessons List */}
      <div className="lessons-section">
        {course.lessons.map((lesson, index) => (
          <div key={lesson.id} className="lesson-item">
            <div className="lesson-status">
              {lesson.completed ? (
                <Check size={20} className="completed-icon" />
              ) : lesson.locked ? (
                <Lock size={20} className="locked-icon" />
              ) : (
                <span className="lesson-number">{index + 1}</span>
              )}
            </div>
            <div className="lesson-content">
              <span className="lesson-title">{lesson.title}</span>
              <button 
                className="expand-button"
                onClick={() => toggleSection(lesson.id)}
              >
                <ChevronDown 
                  size={20} 
                  className={expandedSection === lesson.id ? 'rotated' : ''}
                />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoPlayer;
