import { Link } from 'react-router-dom'; 
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <p className="hero__top-text">ИДЕИ И ВОЗМОЖНОСТИ</p>
      <div className="hero__content">
        <div className="hero__big-card">
          <span className="hero__number">01</span>
          <span className="hero__card-title">ИССЛЕДУЙТЕ</span>
        </div>
        <div className="hero__right">
          <h1 className="hero__title">Технологии для<br/>смелых решений</h1>
          <p className="hero__subtitle">
            Мы соединяем функциональность, выразительный визуальный<br/>
            язык и внимание к деталям.
          </p>
          <div className="hero__actions">
            <Link to="/about" className="btn-yellow btn-link">Подробнее</Link>
            <div className="dots">
              <div className="dot dot-yellow"></div>
              <div className="dot dot-orange"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;