import { StaticImageData } from 'next/image';
import { SetStateAction } from 'react';

export type CardData = {
  id: number | string;
  title: string;
  src: StaticImageData;
  price: number;
  time: string;
  guests: number;
  location: string;
  startsIn: string;
  badge?: {
    icon: string;
    text: string;
  };
};

export type CardProps = {
  data: CardData;
  active: boolean;
  index: number;
  totalCards: number;
  removeCard: (id: number | string, action: 'right' | 'left') => void;
  isActiveCardDragging?: boolean;
  onDragStateChange?: (isDragging: boolean) => void;
};

export type SwipeButtonProps = {
  exit: (value: SetStateAction<number>) => void;
  removeCard: (id: number | string, action: 'right' | 'left') => void;
  id: number | string;
};
