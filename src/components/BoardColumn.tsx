type Card = { id: number; title: string; column: "Todo" | "Doing" | "Done" };

type Props = {
  name: Card["column"];
  cards: Card[];
  moveCard: (id: number, column: Card["column"]) => void;
};

export function BoardColumn({ name, cards, moveCard }: Props) {
  return (
    <article className="column">
      <h2>{name}</h2>
      {cards.length === 0 ? <p className="empty">No cards yet</p> : null}
      {cards.map((card) => (
        <div key={card.id} className="card">
          <span>{card.title}</span>
          <select value={card.column} onChange={(event) => moveCard(card.id, event.target.value as Card["column"])}>
            <option value="Todo">Todo</option>
            <option value="Doing">Doing</option>
            <option value="Done">Done</option>
          </select>
        </div>
      ))}
    </article>
  );
}
