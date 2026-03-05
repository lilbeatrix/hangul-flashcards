import { useState } from 'react'

type Flashcard = {
  id: number
  korean: string
  pronunciation: string
  meaning: string
}

const VOCABULARY: Flashcard[] = [
  { id: 1, korean: '학교', pronunciation: 'Hakgyo', meaning: 'School' },
  { id: 2, korean: '학생', pronunciation: 'Haksaeng', meaning: 'Student' },
  { id: 3, korean: '사람', pronunciation: 'Saram', meaning: 'Person' },
  { id: 4, korean: '친구', pronunciation: 'Chingu', meaning: 'Friend' },
  { id: 5, korean: '가족', pronunciation: 'Gajok', meaning: 'Family' },
  { id: 6, korean: '먹다', pronunciation: 'Meokda', meaning: 'To eat' },
  { id: 7, korean: '마시다', pronunciation: 'Masida', meaning: 'To drink' },
  { id: 8, korean: '가다', pronunciation: 'Gada', meaning: 'To go' },
  { id: 9, korean: '시간', pronunciation: 'Sigan', meaning: 'Time' },
  { id: 10, korean: '집', pronunciation: 'Jip', meaning: 'House / Home' },
]

export default function App() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)

  // Function to navigate to the next card
  const handleNext = () => {
    setIsFlipped(false) // Flip the card back to the front first
    setTimeout(() => {
      // Move to the next word or loop back to the first word if at the end
      setCurrentIndex((prev) => (prev + 1) % VOCABULARY.length)
    }, 150) // Delay to let the flip animation finish before changing content
  }

  // Function to navigate to the previous card
  const handlePrev = () => {
    setIsFlipped(false)
    setTimeout(() => {
      // Move to the previous word or loop to the last word if at the beginning
      setCurrentIndex((prev) => (prev === 0 ? VOCABULARY.length - 1 : prev - 1))
    }, 150)
  }

  const currentCard = VOCABULARY[currentIndex]

  return (
    <div className="min-h-screen bg-indigo-50 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold text-indigo-600 mb-8 tracking-wide">
        🇰🇷 Hangul Flashcards
      </h1>

      {/* Card container with perspective for a realistic 3D effect */}
      <div 
        className="w-full max-w-sm h-72 cursor-pointer group [perspective:1000px]"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        {/* The rotating wrapper */}
        <div className={`relative w-full h-full transition-all duration-500 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}>
          
          {/* Front of the card: Korean word */}
          <div className="absolute inset-0 bg-white rounded-3xl shadow-xl flex items-center justify-center border-4 border-indigo-100 [backface-visibility:hidden]">
            <h2 className="text-7xl font-black text-gray-800">{currentCard.korean}</h2>
          </div>

          {/* Back of the card: Pronunciation and Meaning (Pre-rotated 180deg) */}
          <div className="absolute inset-0 bg-indigo-600 rounded-3xl shadow-xl flex flex-col items-center justify-center text-white border-4 border-indigo-200 [backface-visibility:hidden] [transform:rotateY(180deg)]">
            <p className="text-2xl mb-3 font-medium text-indigo-200">{currentCard.pronunciation}</p>
            <h2 className="text-4xl font-bold">{currentCard.meaning}</h2>
          </div>

        </div>
      </div>

      <p className="mt-8 text-gray-400 font-medium bg-white px-4 py-1 rounded-full shadow-sm">
        Click the card to flip!
      </p>

      {/* Navigation Buttons */}
      <div className="flex items-center gap-8 mt-6">
        <button 
          onClick={handlePrev} 
          className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-full shadow-md hover:bg-indigo-100 transition-colors active:scale-95"
        >
          ← Prev
        </button>
        <span className="text-indigo-400 font-bold text-lg">
          {currentIndex + 1} / {VOCABULARY.length}
        </span>
        <button 
          onClick={handleNext} 
          className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-full shadow-md hover:bg-indigo-100 transition-colors active:scale-95"
        >
          Next →
        </button>
      </div>
    </div>
  )
}