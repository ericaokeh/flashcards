const Flashcard = ({ card, isFlipped, onFlip }) => {
  return (
    <div className="flashcard-container" onClick={onFlip}>
      <div className={`flashcard ${isFlipped ? 'flipped' : ''} ${card.category}`}>
        <div className="flashcard-front">
          <span className="category-label">{card.category}</span>
          <p className="card-text">{card.question}</p>
          <span className="hint">Click to reveal answer</span>
        </div>
        <div className="flashcard-back">
          <p className="card-text">{card.answer}</p>
          <span className="hint">Click to flip back</span>
        </div>
      </div>
    </div>
  );
};

export default Flashcard;
