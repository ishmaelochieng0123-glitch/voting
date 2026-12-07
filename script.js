// Initialize or fetch global vote tallies from local storage
let votes = JSON.parse(localStorage.getItem('voteData')) || { optionA: 0, optionB: 0 };
let currentVoter = "";

// Element Selectors
const loginCard = document.getElementById('login-card');
const votingCard = document.getElementById('voting-card');
const startBtn = document.getElementById('start-btn');
const voterNameInput = document.getElementById('voter-name');
const displayVoterName = document.getElementById('display-voter-name');
const loginError = document.getElementById('login-error');
const confirmationMsg = document.getElementById('confirmation-msg');

// Display initial tallies on page load
updateDOMCounts();

// Step 1: Validate Name and Switch Screens
startBtn.addEventListener('click', () => {
    const enteredName = voterNameInput.value.trim();

    if (enteredName === "") {
        loginError.textContent = "Name field cannot be blank!";
        return;
    }

    // Save voter identity and swap UI cards
    currentVoter = enteredName;
    displayVoterName.textContent = currentVoter;
    
    loginCard.classList.add('hidden');
    votingCard.classList.remove('hidden');
});

// Step 2: Cast Vote Logic
function castVote(selectedOption) {
    // Check if this explicit user has already voted during this window
    if (localStorage.getItem(`voted_${currentVoter}`)) {
        confirmationMsg.style.color = "#e74c3c";
        confirmationMsg.textContent = `Sorry ${currentVoter}, you have already cast your vote!`;
        disableVoteButtons();
        return;
    }

    // Increment selected data track
    if (selectedOption === 'Option A') {
        votes.optionA += 1;
    } else if (selectedOption === 'Option B') {
        votes.optionB += 1;
    }

    // Persist global data to LocalStorage
    localStorage.setItem('voteData', JSON.stringify(votes));
    // Flag this specific name token as voted
    localStorage.setItem(`voted_${currentVoter}`, 'true');

    // UI Updates
    updateDOMCounts();
    disableVoteButtons();
    confirmationMsg.style.color = "#27ae60";
    confirmationMsg.textContent = `Thank you, ${currentVoter}! Your vote for ${selectedOption} has been recorded.`;
}

// Helper: Update numbers on screen
function updateDOMCounts() {
    document.getElementById('count-a').textContent = `${votes.optionA} votes`;
    document.getElementById('count-b').textContent = `${votes.optionB} votes`;
}

// Helper: Block further clicks
function disableVoteButtons() {
    const buttons = document.querySelectorAll('.vote-btn');
    buttons.forEach(btn => {
        btn.disabled = true;
        btn.style.background = '#bdc3c7';
        btn.style.cursor = 'not-allowed';
    });
}