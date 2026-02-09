export interface TimelineItem {
  id: number
  Header: string
  year: string
  SubHeader: string
  description: string
  image: string
}

export const TimelineVerticalCarouselData: TimelineItem[] = [
  {
    id: 1,
    Header: 'Translating research into better health outcomes',
    year: '2022',
    SubHeader: 'Lorem Ipsum SubHeader',
    description: '',
    image: 'img/bg-image-1.jpg',
  },
  {
    id: 2,
    Header: 'In Conversation: Implementation in Complex Health Systems',
    year: '2023',
    SubHeader: 'Lorem Ipsum SubHeader',
    description: '',
    image: 'img/bg-image-2.png',
  },

]
