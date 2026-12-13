const cards = [
    {
        id: 1,
        value: "🍎",
        isFlipped: false,
        isMatched: false
    },
    {
        id: 2,
        value: "🐶",
        isFlipped: false,
        isMatched: false
    },
    {
        id: 3,
        value: "🍕",
        isFlipped: false,
        isMatched: false
    },
    {
        id: 4,
        value: "🏓",
        isFlipped: false,
        isMatched: false
    },
    {
        id: 5,
        value: "✨",
        isFlipped: false,
        isMatched: false
    },
    {
        id: 6,
        value: "🎨",
        isFlipped: false,
        isMatched: false
    },
    {
        id: 7,
        value: "🎯",
        isFlipped: false,
        isMatched: false
    },
    {
        id: 8,
        value: "👜",
        isFlipped: false,
        isMatched: false
    },
    {
        id: 9,
        value: "🎲",
        isFlipped: false,
        isMatched: false
    },
    {
        id: 10,
        value: "🎵",
        isFlipped: false,
        isMatched: false
    },
];


//מסך פתיחה
const OpenScreen = document.querySelector("#start-screen")
const gameScreen = document.querySelector("#game-screen")
const endScreen = document.querySelector("#end-screen")
const btnStart = document.querySelector("#start-btn")
const gameBoard = document.querySelector("#game-board")
const finaltime = document.querySelector("#final-time")
const finalmoves = document.querySelector("#final-moves")
const playagine = document.querySelector("#play-again-btn")
const restartbtn = document.querySelector("#restart-btn")
const back1 = document.querySelector("#back-to-start-btn")
const back = document.querySelector("#end-back-to-start-btn")
let moveDOM = document.querySelector("#moves-count")
let matchedPairsDOM = document.querySelector("#matched-pairs")
let totalpairs = document.querySelector("#total-pairs")
let timeElapsedDOM = document.querySelector("#timer-display")
let cardsInGame = [];
let flippedCards = [];
let moves = 0;
let matchedPairs = 0;
let timeElapsed = 0;
let timer = null;
let isBoardLocked = false;
let gameStarted = false;
let NumOfCards
let isActive = "easy"
function createCards() {
    cardsInGame = []
    if(isActive === "easy"){NumOfCards=6}
    if(isActive === "medium"){NumOfCards=8}
    if(isActive === "hard"){NumOfCards=10}
    for(let i=0; i<NumOfCards;i++)
    {
        cardsInGame.push({
            id: i*2 +1,
            value: cards[i].value,
            isFlipped: false,
            isMatched: false
        })
        cardsInGame.push({
            id: i*2 +2,
            value: cards[i].value,
            isFlipped: false,
            isMatched: false
        })
    }
}
function shuffleCards() {
    for(let i = 0; i<cardsInGame.length;i++)
    {
        const j = Math.floor(Math.random() * cardsInGame.length);
        [cardsInGame[i], cardsInGame[j]] = [cardsInGame[j], cardsInGame[i]]
    }
}

function renderCards() {
    gameBoard.innerHTML = ""
    cardsInGame.forEach((card)=>{
        const div = document.createElement("div")
        div.id=card.id
        div.classList.add("card")
        div.innerHTML = `<div class="card-inner"> 
            <div class="card-front">?</div>
            <div class="card-back">${card.value}</div>
        </div>`;
        div.addEventListener("click",()=>{
            handleCardClick(div)
        })
        gameBoard.appendChild(div)
    })
}
function startGame(){
    stopTimer()
    moves = 0;
    matchedPairs = 0;
    timeElapsed = 0;
    flippedCards = [];
    cardsInGame = [];
    isBoardLocked = false;
    moveDOM.textContent = moves
    matchedPairsDOM.textContent = matchedPairs
    OpenScreen.classList.add("hidden")
    gameScreen.classList.remove("hidden")
    endScreen.classList.add("hidden")
    createCards()
    shuffleCards()
    renderCards()
    gameBoard.classList.remove("easy")
    gameBoard.classList.remove("medium")
    gameBoard.classList.remove("hard")
    gameBoard.classList.add(isActive)
    gameStarted = true
    totalpairs.textContent = NumOfCards
    timeElapsedDOM.textContent = "00:00";
}
btnStart.addEventListener("click",()=>{
    startGame();
})
function handleCardClick(card) {
    const clickCard = cardsInGame.find((c)=>c.id === Number(card.id))
    if(isBoardLocked || !gameStarted || clickCard.isFlipped || clickCard.isMatched)
        return;
    else{
        clickCard.isFlipped = true
        flippedCards.push(clickCard)
        card.classList.add("flipped")
        if(timer==null)
            startTimer()

    }
    if(flippedCards.length===2)
        checkMatch(card);
}
function checkMatch(card) {
    if(flippedCards[0].value===flippedCards[1].value)
    {
        flippedCards[0].isMatched=true
        flippedCards[1].isMatched=true
        document.getElementById(flippedCards[0].id).classList.add("matched")
       document.getElementById(flippedCards[1].id).classList.add("matched")
        matchedPairs++
        flippedCards = []
        updateStats()
        if(matchedPairs===NumOfCards)
            finishGame()
    }
    else
        hideCards()
}

function hideCards() {
    isBoardLocked = true
    setTimeout(()=>{
        flippedCards[0].isFlipped=false
    flippedCards[1].isFlipped=false
    let curentcard = document.getElementById(flippedCards[0].id)
    curentcard.classList.remove("flipped")
    curentcard = document.getElementById(flippedCards[1].id)
    curentcard.classList.remove("flipped")
    flippedCards = []
    isBoardLocked = false
    updateStats()
    },1000)
}

function updateMoves() {
    moves ++
    moveDOM.textContent = moves
}
function updateStats() {
    updateMoves()
    matchedPairsDOM.textContent = matchedPairs
}
function formatTime(seconds) {
    if(seconds/60>0)
        return `${String(Math.floor(seconds/60)).padStart(2, "0")}:${String(Math.floor(seconds%60)).padStart(2, "0")}`
}
function startTimer() {
    if (timer!==null)
        clearInterval(timer)
    timeElapsed=0
    timeElapsedDOM.textContent = "00:00"
    timer=setInterval(()=>{
        timeElapsed++
        timeElapsedDOM.textContent = formatTime(timeElapsed)
    },1000)

}
function stopTimer() {
    clearInterval(timer)
    timer=null
}

function finishGame() {
    stopTimer()
    gameStarted = false;
    gameScreen.classList.add("hidden")
    endScreen.classList.remove("hidden")
    finaltime.textContent = formatTime(timeElapsed)
    finalmoves.textContent = moves
}

function resetGame() {
    startGame()
}

function backgame() {
    stopTimer()
    gameScreen.classList.add("hidden")
    endScreen.classList.add("hidden")
    OpenScreen.classList.remove("hidden")
}
const difficultyBTN = document.querySelectorAll(".difficulty-btn")

playagine.addEventListener("click",()=>{resetGame()})
back.addEventListener("click",()=>{backgame()})
back1.addEventListener("click",()=>{backgame()})
restartbtn.addEventListener("click",()=>{resetGame()})
difficultyBTN.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        difficultyBTN.forEach((bt)=>{bt.classList.remove("active")})
        btn.classList.add("active")
        isActive = btn.dataset.difficulty
    })
})
