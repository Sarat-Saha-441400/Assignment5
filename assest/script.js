document.addEventListener('DOMContentLoaded', () => {

    //  1. Get all necessary DOM elements 
    const heartCountEl = document.getElementById('heart-count');
    const coinCountEl = document.getElementById('coin-count');
    const copyCountEl = document.getElementById('copy-count');
    const historyContainerEl = document.getElementById('history-container');
    const clearHistoryBtn = document.getElementById('clear-history-btn');
    const cardsContainer = document.querySelector('section.lg\\:col-span-2');

    //  2. Initialize state variables 
    let heartCount = 0;
    let coinCount = 100;
    let copyCount = 0;

    //  3. Main event handler for all card interactions 
    cardsContainer.addEventListener('click', (event) => {
        const target = event.target;
        
        const heartButton = target.closest('.heart-btn');
        const copyButton = target.closest('.copy-btn');
        const callButton = target.closest('.call-btn');
        
        const card = target.closest('.card');

        if (heartButton) {
            handleHeartClick(heartButton);
        } else if (copyButton) {
            handleCopyClick(card);
        } else if (callButton) {
            handleCallClick(card);
        }
    });

    //  4. Event handler for the "Clear History" button 
    clearHistoryBtn.addEventListener('click', () => {
        historyContainerEl.innerHTML = '';
        alert('Call history has been cleared.');
    });


    //  5. Handler Functions with MODIFIED Functionality 

   
    function handleHeartClick(button) {
        const svg = button.querySelector('svg');
        console.log("heart is clicked??")

        
        if (button.classList.contains('favorited')) {
           
            button.classList.remove('favorited');
            svg.style.fill = 'none'; 

            heartCount--;
            console.log("heart count", heartCount)
           

        } else {
            
            button.classList.add('favorited');
            svg.style.fill = 'red';

            heartCount++;
           
            console.log("heart count", heartCount)
            
            console.log(" coin count", coinCount)
        }

        
        heartCountEl.innerText = heartCount;
        coinCountEl.innerText = coinCount;
    }

    function handleCopyClick(card) {
        const numberToCopy = card.querySelector('.service-number').innerText;

        navigator.clipboard.writeText(numberToCopy)
            .then(() => {
                alert(`"${numberToCopy}" has been copied! `);
                copyCount++;
                copyCountEl.innerText = copyCount;
                
            })
            .catch(err => {
                console.error('Could not copy text: ', err);
                alert('Failed to copy text.');
            });
    }

   
    function handleCallClick(card) {
        if (coinCount === 0) {
            alert("Sorry, you don't have enough coins to make a call. Each call costs 20 coins.");
            return;
        }

        coinCount -= 20; 
        coinCountEl.innerText = coinCount;

        const serviceName = card.querySelector('.service-name').innerText;
        const serviceNumber = card.querySelector('.service-number').innerText;
        
        alert(`Calling ${serviceName} at ${serviceNumber}... (20 coins spent)`);

        addToCallHistory(serviceName, serviceNumber);
    }

    function addToCallHistory(name, number) {
        const now = new Date();
        const currentTime = now.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });

        const historyItem = document.createElement('div');
        historyItem.className = 'flex justify-between items-center text-sm p-2 rounded-lg transition-colors duration-200 hover:bg-gray-100';
        
        historyItem.innerHTML = `
            <div>
                <p class="font-semibold">${name}</p>
                <p class="text-gray-500">${number}</p>
            </div>
            <span class="text-gray-500">${currentTime}</span>
        `;

        historyContainerEl.prepend(historyItem);
    }
});