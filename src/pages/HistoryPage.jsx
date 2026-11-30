import history1 from '../assets/images/history1.jpg';
import history2 from '../assets/images/history2.jpg';
import history3 from '../assets/images/history3.jpg';

const HistoryPage = () => {
  const timeline = [
    { year: '2020', text: 'Начало проекта.', img: history1 },
    { year: '2022', text: 'Открытие первой постоянной экспозиции.', img: history2 },
    { year: '2024', text: 'Запуск образовательных программ для школьников.', img: history3 },
  ];
  return (
    <div className="page-container">
      <h1 className="page-title">История</h1>
      <p className="history-text">
        Наш проект начался в 2020 году как инициатива энтузиастов. А сеголня мы уже объединяем тысячи людей
      </p>
      <div className="timeline-grid">
        {timeline.map((item, index) => (
          <div key={index} className="timeline-card">
            <img src={item.img} alt={item.year} className="timeline-bg" />
            <div className="timeline-overlay"></div>
            <div className="timeline-content">
              <span className="timeline-year">{item.year}</span>
              <p className="timeline-text">{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default HistoryPage;