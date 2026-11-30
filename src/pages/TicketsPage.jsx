const TicketsPage = () => {
  const tickets = [
    { id: 1, name: 'Стандартный', price: '500 ₽', desc: 'Доступ ко всем экспозициям.' },
    { id: 2, name: 'VIP', price: '1500 ₽', desc: 'Экскурсия с гидом + доступ в закрытые секции.' },
  ];
  const handleBuy = (name) => {
    alert(`Вы купили билет: ${name}`);
  };
  return (
    <div className="page-container">
      <h1 className="page-title">Билеты</h1>
      <div className="ticket-grid">
        {tickets.map(ticket => (
          <div key={ticket.id} className="ticket-card">
          <h3>{ticket.name}</h3>
          <p className="ticket-price">{ticket.price}</p>
          <p className="ticket-desc">{ticket.desc}</p>
          <button onClick={() => handleBuy(ticket.name)} className="btn btn--orange ticket-btn">Купить</button>
        </div>
        ))}
      </div>
    </div>
  );
};
export default TicketsPage;