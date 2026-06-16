import { useEffect, useState } from "react";
import "./App.css";
import CardList from "./CardList";
import Pagination from "./Pagination";

function App() {
  const [cards, setCards] = useState(null);
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [selected, setSelected] = useState(null);
  const [debouncedValue, setDebouncedValue] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(inputValue)
    }, 400);

    return () => clearTimeout(timer);
  }, [inputValue]);


  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      setError(null);
      setCards(null);

      try {
        const query = debouncedValue.trim().toLowerCase();
        const response = await fetch(
          `https://rickandmortyapi.com/api/character/?name=${query}&page=${currentPage}`,
        );

        if (response.status === 404) {
          throw new Error("NOT_FOUND");
        }

        if (!response.ok) {
          throw new Error("SERVER_ERROR");
        }

        const result = await response.json();
        setCards(result.results);
        setTotalPages(result.info.pages);
      } catch (error) {
        if (error.message === "NOT_FOUND") {
          setError("Нет результатов");
        } else {
          setError("Что-то пошло не так");
        }

        setCards(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [debouncedValue, currentPage]);

  function handleNextClick() {
    if (currentPage < totalPages) {
      setCurrentPage((page) => page + 1);
    }
  }

  function handlePrevClick() {
    if (currentPage > 1) {
      setCurrentPage((page) => page - 1);
    }
  }

  function handleCardClick(e) {
    const cardElement = e.target.closest("[data-id]");
    if (!cardElement) return;

    const id = Number(cardElement.dataset.id);

    const selectedCard = cards.find((card) => card.id === id);
    setSelected(selectedCard);
  }

  return (
    <div className="container">
      <h1>Поиск Rick & Morty</h1>
      <input
        placeholder="Введите имя"
        className="search-input"
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
          setCurrentPage(1);
        }}
      />
      <Pagination
        current={currentPage}
        total={totalPages}
        onPrevLick={handlePrevClick}
        onNextClick={handleNextClick}
      />
      {isLoading ? (
        <p>Loading...</p>
      ) : cards ? (
        <CardList cards={cards} onClick={handleCardClick} />
      ) : null}

      {error && <p>{error}</p>}

      {selected && <p className="card-details">{JSON.stringify(selected, null, 2)}</p>}
    </div>
  );
}

export default App;
