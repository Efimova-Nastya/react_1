import photo1 from '../assets/images/photo1.jpg';
import photo2 from '../assets/images/photo2.jpg';
import photo3 from '../assets/images/i.webp';

const MediaPage = () => {
  const mediaItems = [
    { id: 1, img: photo1, title: 'Экспонат: Цифровой разум' },
    { id: 2, img: photo2, title: 'Зона интерактивных технологий' },
    { id: 3, img: photo3, title: 'Робот-ассистент' },
  ];
  return (
    <div className="page-container">
      <h1 className="page-title">Медиа</h1>
      <div className="media-grid">
        {mediaItems.map(item => (
          <div key={item.id} className="media-card">
            <img src={item.img} alt={item.title} className="media-item" />
            <p className="media-caption">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MediaPage;