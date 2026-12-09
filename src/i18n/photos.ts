import group from '../assets/team/group.jpg';
import ivan from '../assets/team/shlinchak-ivan.jpg';
import yaroslav from '../assets/team/yaroslav-dzyuba.jpg';
import yurij from '../assets/team/yurij-lukyanchuk.jpg';

export const photos = {
  group,
  'shlinchak-ivan': ivan,
  'yaroslav-dzyuba': yaroslav,
  'yurij-lukyanchuk': yurij,
};

export type PhotoId = keyof typeof photos;
