import expo1 from '../assets/images/expo1.jpg';
import expo2 from '../assets/images/expo2.jpg';
import expo3 from '../assets/images/expo3.jpg';

const ExpositionPage = () => {
  const items = [
    { id: 1, title: 'Зал 1: История', desc: 'Ретроспектива развития технологий.', img: expo1 },
    { id: 2, title: 'Зал 2: Инновации', desc: 'Современные решения и разработки.', img: expo2 },
    { id: 3, title: 'Зал 3: Будущее', desc: 'Концепты и идеи завтрашнего дня.', img: expo3 },
  ];
  
  return(
  <div className="page-container">
    <h1 className="page-title">Экспозиция</h1>
    <div className="expo-grid">
      {items.map(item => (
          <div key={item.id} className="expo-card">
            <img src={item.img} alt={item.title} className="expo-img" />
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default ExpositionPage;