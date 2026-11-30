import './InfoCards.css';

const cardsData = [
  { id: '01', title: 'Идея' },
  { id: '02', title: 'Подход' },
  { id: '03', title: 'Результат' },
];

const InfoCards = () => {
  return (
    <section className="info-cards">
      {cardsData.map((card, index) => (
        <div key={index} className="info-card">
          <span className="info-card__id">{card.id}</span>
          <span className="info-card__title">{card.title}</span>
        </div>
      ))}
    </section>
  );
};

export default InfoCards;