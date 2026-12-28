import { getRandomNumber, getRandomElements } from './util.js';


const USER_NAME = [
  'Катя',
  'Света',
  'Иван',
  'Элина',
  'Виталий',
  'Максим',
  'Василий',
  'Петр',
  'Анна',
  'Александр',
  'Арсений',
  'Марина',
  'Ксения',
  'Валерий',
];
const COMMENT_LIST = [
  'Всё отлично!',
  'В целом всё неплохо.',
  'Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра.',
  'В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают.',
  'Как можно было поймать такой неудачный момент?!',
];

const PHOTO_DESCRIPTIONS = [
  'Закат над морем',
  'Улыбка ребёнка',
  'Осенний лес',
  'Городской пейзаж',
  'Звёздное небо',
  'Весенний сад',
  'Горный пейзаж',
  'Морской берег',
  'Летний день',
  'Зимний город',
  'Речной пейзаж',
  'Пустынный простор',
  'Осенняя аллея',
  'Весеннее поле',
  'Летний пляж',
  'Зимний лес',
  'Горный ручей',
  'Морской прибой',
  'Городской закат',
  'Звёздная ночь',
  'Весенний парк',
  'Осенний город',
  'Летний вечер',
  'Зимний рассвет',
  'Горный пик'
];
const PHOTO_COUNT = 25;
const LIKES_MIN = 15;
const LIKES_MAX = 200;
const AVATAR_MIN = 1;
const AVATAR_MAX = 6;
const MESSAGE_COUNT_MIN = 1;
const MESSAGE_COUNT_MAX = 2;
const COMMENT_COUNT_MIN = 0;
const COMMENT_COUNT_MAX = 30;


const createIdGenerator = () => {
  let lastGeneratedId = 0;

  return () => {
    lastGeneratedId += 1;
    return lastGeneratedId;
  };
};

const generateCommentId = createIdGenerator();

const createMessage = () => {
  const messageCount = getRandomNumber(MESSAGE_COUNT_MIN, MESSAGE_COUNT_MAX);
  const messages = getRandomElements (COMMENT_LIST, messageCount);

  return messages.join(' ');
};

const createComment = () => ({
  id: generateCommentId(),
  avatar: `img/avatar-${getRandomNumber(AVATAR_MIN, AVATAR_MAX)}.svg`,
  message: createMessage(),
  name: getRandomElements(USER_NAME),
});

const createPhoto = (index) => ({
  id: index,
  url: `photos/${index}.jpg`,
  description: getRandomElements(PHOTO_DESCRIPTIONS),
  likes: getRandomNumber(LIKES_MIN, LIKES_MAX),
  comments: Array.from(
    { length: getRandomNumber(COMMENT_COUNT_MIN, COMMENT_COUNT_MAX) },
    createComment,
  ),
});

const getPhotos = () => Array.from(
  { length: PHOTO_COUNT },
  (_, photoIndex) => createPhoto(photoIndex + 1),
);

getPhotos();
