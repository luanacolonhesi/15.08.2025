const cardArray = [
  { name: 'moranguinho', img: 'https://static.wikia.nocookie.net/moranguinho-aventuras-em-tutti-frutti-pt/images/8/88/6a7cf5b737ad33b0fbdae09e8944c3d4--strawberry-shortcake-party-berry-berry.jpg/revision/latest?cb=20180122211904&path-prefix=pt' },
  { name: 'moranguinho', img: 'https://static.wikia.nocookie.net/moranguinho-aventuras-em-tutti-frutti-pt/images/8/88/6a7cf5b737ad33b0fbdae09e8944c3d4--strawberry-shortcake-party-berry-berry.jpg/revision/latest?cb=20180122211904&path-prefix=pt' },
  { name: 'limonada', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRIBJdJmZzmYG02BzP8HeHpjsnyht4v9S9iw&s' },
  { name: 'limonada', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRIBJdJmZzmYG02BzP8HeHpjsnyht4v9S9iw&s' },
  { name: 'blueberry', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1FMatnYIChTIz4UaMgm0ZtYd5xXfoQlCxWw&s' },
  { name: 'blueberry', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1FMatnYIChTIz4UaMgm0ZtYd5xXfoQlCxWw&s' },
  { name: 'framboesa', img: 'https://i.pinimg.com/236x/5d/a0/2f/5da02f655555bd8db1eaefee03e262af.jpg' },
  { name: 'framboesa', img: 'https://i.pinimg.com/236x/5d/a0/2f/5da02f655555bd8db1eaefee03e262af.jpg' },
  { name: 'laranjinha', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrNXOvReIRTi8vH7RY0TnwCYH7_yIrNTvSkg&s' },
  { name: 'laranjinha', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrNXOvReIRTi8vH7RY0TnwCYH7_yIrNTvSkg&s' },
  { name: 'ameixinha', img: 'https://static.wikia.nocookie.net/moranguinho/images/7/7f/Ameixinha.png/revision/latest?cb=20230219183009&path-prefix=pt-br' },
  { name: 'ameixinha', img: 'https://static.wikia.nocookie.net/moranguinho/images/7/7f/Ameixinha.png/revision/latest?cb=20230219183009&path-prefix=pt-br' },
  { name: 'cerejinha', img: 'https://static.wikia.nocookie.net/moranguinho/images/8/8a/Cerejinha.jpg/revision/latest/thumbnail/width/360/height/450?cb=20230219184032&path-prefix=pt-br' },
  { name: 'cerejinha', img: 'https://static.wikia.nocookie.net/moranguinho/images/8/8a/Cerejinha.jpg/revision/latest/thumbnail/width/360/height/450?cb=20230219184032&path-prefix=pt-br' },
  { name: 'uvinha', img: 'https://i.pinimg.com/474x/36/e9/5c/36e95cfc123cac071c8eea3a20418efd.jpg' },
  { name: 'uvinha', img: 'https://i.pinimg.com/474x/36/e9/5c/36e95cfc123cac071c8eea3a20418efd.jpg' }
];

const grid = document.getElementById('grid');
let cardsChosen = [];
let cardsChosenId = [];
let cardsWon = [];

cardArray.sort(() => 0.5 - Math.random());

function createBoard() {
  cardArray.forEach((card, index) => {
    const cardElement = document.createElement('div');
    cardElement.classList.add('card');
    cardElement.setAttribute('data-id', index);
    cardElement.addEventListener('click', flipCard);

    const front = document.createElement('div');
    front.classList.add('front');

    const back = document.createElement('div');
    back.classList.add('back');

    cardElement.append(front, back);
    grid.appendChild(cardElement);
  });
}

function flipCard() {
  const id = this.getAttribute('data-id');
  if (cardsChosenId.includes(id)) return; // impede clicar na mesma carta

  cardsChosen.push(cardArray[id].name);
  cardsChosenId.push(id);
  this.classList.add('flip');
  this.querySelector('.back').innerHTML =
    `<img src="${cardArray[id].img}" alt="${cardArray[id].name}">`;

  if (cardsChosen.length === 2) {
    setTimeout(checkForMatch, 500);
  }
}

function checkForMatch() {
  const cards = document.querySelectorAll('.card');
  const [firstId, secondId] = cardsChosenId;

  if (cardsChosen[0] === cardsChosen[1]) {
    cards[firstId].removeEventListener('click', flipCard);
    cards[secondId].removeEventListener('click', flipCard);
    cardsWon.push(cardsChosen);
  } else {
    cards[firstId].classList.remove('flip');
    cards[secondId].classList.remove('flip');
    cards[firstId].querySelector('.back').innerHTML = '';
    cards[secondId].querySelector('.back').innerHTML = '';
  }

  cardsChosen = [];
  cardsChosenId = [];

  if (cardsWon.length === cardArray.length / 2) {
    alert('Parabéns! Você encontrou todos os pares da Moranguinho! 🍓');
  }
}

createBoard();
