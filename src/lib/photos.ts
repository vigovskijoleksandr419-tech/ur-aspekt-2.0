import group from '../assets/team/group.jpg';
import lawyer1 from '../assets/team/lawyer-1.jpg';
import lawyer2 from '../assets/team/lawyer-2.jpg';
import lawyer3 from '../assets/team/lawyer-3.jpg';

export const photos = {
  group,
  'lawyer-1': lawyer1,
  'lawyer-2': lawyer2,
  'lawyer-3': lawyer3,
};

export type PhotoId = keyof typeof photos;
