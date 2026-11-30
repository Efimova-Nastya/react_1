import photo1 from '../assets/images/photo1.jpg';
import photo2 from '../assets/images/photo2.jpg';
import photo3 from '../assets/images/i.webp';

const MediaPage = () => (
  <div className="page-container">
    <h1 className="page-title">Медиа</h1>
    <div className="media-grid">
      <img src={photo1} alt="Фото 1" className="media-item" />
      <img src={photo2} alt="Фото 2" className="media-item" />
      <img src={photo3} alt="Фото 3" className="media-item" />
    </div>
  </div>
);

export default MediaPage;