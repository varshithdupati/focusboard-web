import { useMemo, useState } from "react";

import { BoardColumn } from "./components/BoardColumn";

type Card = { id: number; title: string; column: "Todo" | "Doing" | "Done" };

const initialCards: Card[] = [
  { id: 1, title: "Design sprint goals", column: "Todo" },
  { id: 2, title: "Build prototype", column: "Doing" },
  { id: 3, title: "Collect user feedback", column: "Done" }
];

export function App() {
  const [cards, setCards] = useState<Card[]>(initialCards);

  const grouped = useMemo(
    () => ({
      Todo: cards.filter((card) => card.column === "Todo"),
      Doing: cards.filter((card) => card.column === "Doing"),
      Done: cards.filter((card) => card.column === "Done")
    }),
    [cards]
  );

  const moveCard = (id: number, column: Card["column"]) => {
    setCards((current) => current.map((card) => (card.id === id ? { ...card, column } : card)));
  };

  return (
    <main>
      <h1>FocusBoard</h1>
      <p>Lightweight planning board for focused engineering sprints.</p>
      <section className="grid">
        <BoardColumn name="Todo" cards={grouped.Todo} moveCard={moveCard} />
        <BoardColumn name="Doing" cards={grouped.Doing} moveCard={moveCard} />
        <BoardColumn name="Done" cards={grouped.Done} moveCard={moveCard} />
      </section>
    </main>
  );
}
