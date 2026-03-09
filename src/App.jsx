import { useState } from 'react';
import './App.css';
import Flashcard from './components/Flashcard';

const cards = [
  { id: 1,  question: "What does CPU stand for?",                              answer: "Central Processing Unit",                                                       category: "easy"   },
  { id: 2,  question: "What does RAM stand for?",                              answer: "Random Access Memory",                                                          category: "easy"   },
  { id: 3,  question: "What does HTML stand for?",                             answer: "HyperText Markup Language",                                                     category: "easy"   },
  { id: 4,  question: "What does CSS stand for?",                              answer: "Cascading Style Sheets",                                                        category: "easy"   },
  { id: 5,  question: "What is a recursive function?",                         answer: "A function that calls itself until a base case is reached",                     category: "easy"   },
  { id: 6,  question: "What does API stand for?",                              answer: "Application Programming Interface",                                             category: "medium" },
  { id: 7,  question: "What data structure operates on the LIFO principle?",   answer: "Stack (Last In, First Out)",                                                    category: "medium" },
  { id: 8,  question: "What data structure operates on the FIFO principle?",   answer: "Queue (First In, First Out)",                                                   category: "medium" },
  { id: 9,  question: "What does SQL stand for?",                              answer: "Structured Query Language",                                                     category: "medium" },
  { id: 10, question: "What is the binary representation of decimal 10?",      answer: "1010",                                                                          category: "medium" },
  { id: 11, question: "What is Big O notation used for?",                      answer: "Describing the time or space complexity of an algorithm",                      category: "medium" },
  { id: 12, question: "What is the time complexity of binary search?",         answer: "O(log n)",                                                                      category: "hard"   },
  { id: 13, question: "What is the average time complexity of quicksort?",     answer: "O(n log n)",                                                                    category: "hard"   },
  { id: 14, question: "What is a deadlock?",                                   answer: "Two or more processes waiting indefinitely for each other to release resources", category: "hard"   },
  { id: 15, question: "What is memoization?",                                  answer: "Caching the results of function calls to avoid redundant computation",          category: "hard"   },
];

const App = () => {
  const [currentCard, setCurrentCard] = useState(cards[0]);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => setIsFlipped((prev) => !prev);

  const handleNext = () => {
    let nextCard;
    do {
      nextCard = cards[Math.floor(Math.random() * cards.length)];
    } while (nextCard.id === currentCard.id && cards.length > 1);
    setCurrentCard(nextCard);
    setIsFlipped(false);
  };

  return (
    <div className="App">
      <div className="header">
        <h1>CS Trivia Flashcards</h1>
        <p className="description">Test your computer science knowledge — from basics to advanced topics!</p>
        <p className="card-count">{cards.length} cards total</p>
      </div>
      <Flashcard card={currentCard} isFlipped={isFlipped} onFlip={handleFlip} />
      <button className="next-btn" onClick={handleNext}>Next &rarr;</button>
    </div>
  );
};

export default App;
