const Card = ({ card }) => {
  return (
    <div className="card" data-id={card.id}>
      <img src={card.image} />
      <p className="card__title">{card.name}</p>
    </div>
  );
};

export default Card;
