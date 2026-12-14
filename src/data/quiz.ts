import type { CareTime, Humidity, Light, Size } from './types'

export type QuizAnswers = {
  light?: Light
  care?: CareTime
  size?: Size
  humidity?: Humidity
  pets?: 'yes' | 'no'
}

export type QuizKey = keyof QuizAnswers

export interface QuizOption {
  value: string
  label: string
  hint: string
  icon: 'sun-low' | 'sun-mid' | 'sun-high' | 'clock-1' | 'clock-2' | 'clock-3' | 'size-s' | 'size-m' | 'size-l' | 'drop' | 'wave' | 'dry' | 'paw' | 'no-paw'
}

export interface QuizQuestion {
  key: QuizKey
  eyebrow: string
  title: string
  options: QuizOption[]
}

export const quizQuestions: QuizQuestion[] = [
  {
    key: 'light',
    eyebrow: 'Light',
    title: 'How much natural light does the spot get?',
    options: [
      { value: 'low', label: 'Soft and low', hint: 'North facing, or a few metres from a window', icon: 'sun-low' },
      { value: 'medium', label: 'Bright but indirect', hint: 'Near a window, no sun on the leaves', icon: 'sun-mid' },
      { value: 'bright', label: 'Sunny', hint: 'Direct sun for a few hours a day', icon: 'sun-high' },
    ],
  },
  {
    key: 'care',
    eyebrow: 'Care time',
    title: 'How much time do you want to spend on care?',
    options: [
      { value: 'minimal', label: 'As little as possible', hint: 'I sometimes forget to water', icon: 'clock-1' },
      { value: 'some', label: 'A little each week', hint: 'Happy with a weekly routine', icon: 'clock-2' },
      { value: 'devoted', label: 'I enjoy fussing', hint: 'Misting, rotating, the lot', icon: 'clock-3' },
    ],
  },
  {
    key: 'size',
    eyebrow: 'Size',
    title: 'What size are you imagining?',
    options: [
      { value: 'small', label: 'Small', hint: 'Shelves, sills and tabletops', icon: 'size-s' },
      { value: 'medium', label: 'Medium', hint: 'Floor plant, up to about 70 cm', icon: 'size-m' },
      { value: 'large', label: 'Statement', hint: 'Tall and sculptural, 1 m and up', icon: 'size-l' },
    ],
  },
  {
    key: 'humidity',
    eyebrow: 'Air',
    title: 'Is the room humid or dry?',
    options: [
      { value: 'humid', label: 'Humid', hint: 'Bathroom or kitchen, steamy air', icon: 'drop' },
      { value: 'average', label: 'Somewhere between', hint: 'A typical living space', icon: 'wave' },
      { value: 'dry', label: 'Dry', hint: 'Heating or air conditioning often on', icon: 'dry' },
    ],
  },
  {
    key: 'pets',
    eyebrow: 'Pets',
    title: 'Do you share your home with cats or dogs?',
    options: [
      { value: 'yes', label: 'Yes, I have pets', hint: 'Only show pet-friendly plants', icon: 'paw' },
      { value: 'no', label: 'No pets', hint: 'Every plant is an option', icon: 'no-paw' },
    ],
  },
]
