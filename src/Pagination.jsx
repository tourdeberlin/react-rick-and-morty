const Pagination = ({ current, total, onPrevLick, onNextClick }) => {
  return (
    <div className="pagination">
      <button className="prev-btn" onClick={onPrevLick}>
        Назад
      </button>
      <span className="page-info">Страница {current} из {total}</span>
      <button className="next-btn" onClick={onNextClick}>
        Вперед
      </button>
    </div>
  );
};

export default Pagination;
