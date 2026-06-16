import Card from "./Card";

const CardList = ({ cards, onClick }) => {
  return (
    <div className="card-list" onClick={onClick}>
      {cards.map((card) => (
        <Card key={card.id} card={card} />
      ))}
    </div>
  );
};

export default CardList;
