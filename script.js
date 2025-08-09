document.addEventListener('DOMContentLoaded', function() {
    let flashcards = [];
    let currentIndex = 0;
    const BACKEND_URL = 'https://flashcard-backend-y91q.onrender.com';

    loadCards();

    const currentFlashcardDisplay = document.getElementById('currentFlashcardDisplay');
    const frontInput = document.getElementById('frontInput');
    const backInput = document.getElementById('backInput');
    const addCardBtn = document.getElementById('addCardBtn');

    const prevCardBtn = document.getElementById('prevCardBtn');
    const nextCardBtn = document.getElementById('nextCardBtn');

    const shuffleCardBtn = document.getElementById('shuffleCardBtn');

    const clearCardBtn = document.getElementById('clearCardBtn');


    function addFlashcard() {
        const frontText = frontInput.value.trim();
        const backText = backInput.value.trim();

        if (frontText && backText) {
            const newCard = { front: frontText, back: backText};
            flashcards.push(newCard);
            currentIndex = flashcards.length - 1;
            frontInput.value = '';
            backInput.value = '';
            frontInput.focus();
            renderCard();
            saveCards();
        } else {
            alert('Please enter both front and back content for the flashcard.');
        }
    };

    function renderCard () {
        if (flashcards.length === 0) {
            currentFlashcardDisplay.innerHTML = '';
            return;
        }

        currentFlashcardDisplay.innerHTML = '';
        

        const currentCardData = flashcards[currentIndex];
        const flashcardDiv = document.createElement('div');
        const frontFace = document.createElement('div');
        const backFace = document.createElement('div');
        const deleteBtn = document.createElement('button');

        deleteBtn.innerHTML = '&times;';

        frontFace.textContent = currentCardData.front;
        backFace.textContent = currentCardData.back;

        flashcardDiv.classList.add('flashcard');
        frontFace.classList.add('flashcard-face', 'flashcard-front');
        backFace.classList.add('flashcard-face', 'flashcard-back');
        deleteBtn.classList.add('delete-card-btn');

        flashcardDiv.appendChild(frontFace);
        flashcardDiv.appendChild(backFace);
        flashcardDiv.appendChild(deleteBtn);

        flashcardDiv.addEventListener('click', function () {
           flashcardDiv.classList.toggle('flipped'); 
        });

        deleteBtn.addEventListener('click', deleteCard); 

        currentFlashcardDisplay.appendChild(flashcardDiv);
    };

    function deleteCard() {
        flashcards.splice(currentIndex, 1);
        if (currentIndex > 0 && currentIndex === flashcards.length) {
            currentIndex--;
        }
        renderCard();
        saveCards();
    }

    function nextCard() {
        if (flashcards.length <= 1) {
            return;
        }
        currentIndex++;
        if (currentIndex === flashcards.length) {
            currentIndex = 0;
        }
        renderCard();
    }

    function prevCard() {
        if (flashcards.length <= 1) {
            return;
        }
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = flashcards.length - 1;
        }
        renderCard();
    }

    function shuffleCards() {
        for (let i = flashcards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [flashcards[i], flashcards[j]] = [flashcards[j], flashcards[i]];
        }
        currentIndex = 0;
        renderCard();
        saveCards();
    }

    function clearCards() {
        flashcards = [];
        currentIndex = 0;
        renderCard();
        saveCards();
    }

    async function saveCards() {
        try {
            const response = await fetch(`${BACKEND_URL}/api/cards`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(flashcards)
            });
            if (!response.ok) {
                console.error('Failed to save cards to server:', response.statusText);
            }
        } catch (error) {
            console.error('Failed to connect to server:', error);
        }
    }

    async function loadCards() {
        try {
            const response = await fetch(`${BACKEND_URL}/api/cards`);
            if (response.ok) {
                const cards = await response.json();
                flashcards = cards;
            }
        } catch (error) {
            console.error('Failed to connect to server:', error);
        }
        renderCard();
    }





    nextCardBtn.addEventListener('click', nextCard);
    prevCardBtn.addEventListener('click', prevCard);
    addCardBtn.addEventListener('click', addFlashcard);
    shuffleCardBtn.addEventListener('click', shuffleCards);
    clearCardBtn.addEventListener('click', clearCards);
});