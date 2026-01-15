import Card from '@/components/card';
import Navigation from '@/components/navigation';
import NoMoreMatches from '@/components/NoMoreMatches';
import { CardData } from '@/types';
import { cardData } from '@/utils/data';
import { AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { SetStateAction, useState, useEffect, useRef } from 'react';
import Lights from '../public/lights.png';

export default function Home() {
  const [displayedCards, setDisplayedCards] = useState<CardData[]>([]);
  const currentIndexRef = useRef(0);
  const loopCounterRef = useRef(0);
  const [rightSwipe, setRightSwipe] = useState(0);
  const [leftSwipe, setLeftSwipe] = useState(0);
  const [loopCounter, setLoopCounter] = useState(0);
  const [isActiveCardDragging, setIsActiveCardDragging] = useState(false);
  const totalSwipes = rightSwipe + leftSwipe;
  const showNoMoreMatches = totalSwipes >= 10;

  // Initialize with first 3 cards
  useEffect(() => {
    const initialCards = cardData.slice(0, Math.min(3, cardData.length));
    setDisplayedCards(initialCards);
    currentIndexRef.current = initialCards.length;
  }, []);

  const activeIndex = displayedCards.length - 1;
  const removeCard = (id: number | string, action: 'right' | 'left') => {
    setDisplayedCards((prev) => {
      const filtered = prev.filter((card) => String(card.id) !== String(id));
      
      // Fetch next card if we have less than 3 cards
      if (filtered.length < 3) {
        const nextIndex = currentIndexRef.current >= cardData.length ? 0 : currentIndexRef.current;
        const nextCard = cardData[nextIndex];
        
        if (nextCard) {
          // Increment loop counter if we're looping back
          if (nextIndex === 0) {
            loopCounterRef.current += 1;
            setLoopCounter(loopCounterRef.current);
          }
          
          // Create a unique card with loop counter to ensure React key uniqueness
          const uniqueCard = {
            ...nextCard,
            id: `${nextCard.id}-${loopCounterRef.current}-${nextIndex}`,
          };
          
          // Update the ref for next time
          currentIndexRef.current = (nextIndex + 1) % cardData.length;
          
          return [...filtered, uniqueCard];
        }
      }
      
      return filtered;
    });
    
    if (action === 'right') {
      setRightSwipe((prev) => {
        const newCount = prev + 1;
        // If this is the 10th swipe, clear cards
        if (newCount + leftSwipe >= 10) {
          setTimeout(() => {
            setDisplayedCards([]);
          }, 300);
        }
        return newCount;
      });
    } else {
      setLeftSwipe((prev) => {
        const newCount = prev + 1;
        // If this is the 10th swipe, clear cards
        if (newCount + rightSwipe >= 10) {
          setTimeout(() => {
            setDisplayedCards([]);
          }, 300);
        }
        return newCount;
      });
    }
  };

  const stats = [
    {
      name: 'Left',
      count: leftSwipe,
    },
    {
      name: 'Right',
      count: rightSwipe,
    },
  ];

  return (
    <div className="relative flex h-screen w-full items-center justify-center overflow-clip bg-bgBlack text-textGrey pb-20">
      {showNoMoreMatches ? (
        <NoMoreMatches />
      ) : (
        <>
          <div className="absolute bottom-0 h-[50%] w-screen scale-125 sm:h-[80%] sm:scale-110 md:scale-100">
            <Image
              src={Lights}
              fill
              alt=""
              className="relative -mt-6 h-auto w-[100%] sm:mt-1"
            />
          </div>
          <AnimatePresence mode="popLayout">
            {displayedCards.map((card, index) => (
              <Card
                key={`${card.id}-${index}`}
                data={card}
                active={index === activeIndex}
                index={index}
                totalCards={displayedCards.length}
                removeCard={removeCard}
                isActiveCardDragging={isActiveCardDragging}
                onDragStateChange={index === activeIndex ? setIsActiveCardDragging : undefined}
              />
            ))}
          </AnimatePresence>
        </>
      )}
      <Navigation />
      {/* <div className="absolute bottom-6 flex space-x-8 items-center  text-slate-200">
        {stats.map((stat) => (
          <div key={stat.name} className="flex flex-col items-center space-y-3">
            <div className="w-12 h-12 flex justify-center items-center text-slate-800 rounded-full bg-slate-200">
              {stat.count}
            </div>
            <p className="font-semibold text-slate-400 text-lg">{stat.name}</p>
          </div>
        ))}
      </div> */}
    </div>
  );
}
