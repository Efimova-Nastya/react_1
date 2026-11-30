const EventsPage = () => {
  const events = [
    { id: 1, title: 'Лекция "Будущее AI"', date: '12 декабря', desc: 'Обсуждение этики искусственного интеллекта.' },
    { id: 2, title: 'Воркшоп "Дизайн-мышление"', date: '15 декабря', desc: 'Практическое занятие по созданию интерфейсов.' },
    { id: 3, title: 'Выставка "Ретро-гаджеты"', date: '20 декабря', desc: 'Легендарные устройства прошлого века.' },
  ];
    const handleRegister = (title) => {
    alert(`Вы записались на событие: ${title}`);
  };

  return (
  <div className="page-container">
    <h1 className="page-title">События</h1>
    <div className="events-list">
      {events.map(event => (
        <div key={event.id} className="event-item">
          <div className="event-info">
            <h3>{event.title}</h3>
            <p>{event.desc}</p>
          </div>
          <div className="event-action">
            <span className="event-date">{event.date}</span>
            <button onClick={() => handleRegister(event.title)} className="btn-register">Записаться</button>
          </div> 
        </div>
      ))}
    </div>
  </div>
  );
};

export default EventsPage;