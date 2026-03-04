document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const cardContainer = document.getElementById('cardContainer');
    const localStorageKey = 'selectedItems';

    // Load selected items from local storage on page load
    let selectedItems = JSON.parse(localStorage.getItem(localStorageKey)) || [];

    // Function to render cards
    function renderCards(filteredItems) {
        cardContainer.innerHTML = ''; // Clear existing cards

        filteredItems.forEach(item => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.dataset.itemId = item.id;

            // Check if the current item is selected and apply the 'selected' class
            if (selectedItems.some(selected => selected.id === item.id)) {
                card.classList.add('selected');
            }
/* -------------WHOLE CARD SELECTION-------------- */
            // card.innerHTML = `
            //     <h3>${item.name}</h3>
            //     <p>${item.description}</p>
            // `;
//             -------------ROUND CHECKBOX--------------
//             card.innerHTML = `
//     <div class="checkmark ${selectedItems.some(s => s.id === item.id) ? 'checked' : ''}"></div>
//     <h3>${item.name}</h3>
//     <p>${item.description}</p>
// `;

card.innerHTML = `
    
    <div class="checkmark ${selectedItems.some(s => s.id === item.id) ? 'checked' : ''}">
        <span class="tick">✔</span>
    </div>

    <h3>${item.name}</h3>
    <p>${item.description}</p>
`;



            card.addEventListener('click', () => {
                toggleSelection(item, card);
            });
            cardContainer.appendChild(card);
        });
    }

    // Function to filter cards based on search input
    function filterCards() {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredItems = items.filter(item => 
            item.name.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm)
        );
        renderCards(filteredItems);
    }
//-------------WHOLE CARD SELECTION-------------- 
    // Function to handle card selection/deselection
    // function toggleSelection(item, cardElement) {
    //     const index = selectedItems.findIndex(selected => selected.id === item.id);

    //     if (index > -1) {
    //         // Item is already selected, so deselect it
    //         selectedItems.splice(index, 1);
    //         cardElement.classList.remove('selected');
    //     } else {
    //         // Item is not selected, so select it
    //         selectedItems.push(item);
    //         cardElement.classList.add('selected');
    //     }

    //     // Save the updated array to local storage
    //     localStorage.setItem(localStorageKey, JSON.stringify(selectedItems));
    // }

    //-------------ROUND CHECKBOX-------------- 
// function toggleSelection(item, cardElement) {
//     const index = selectedItems.findIndex(selected => selected.id === item.id);
//     const checkmark = cardElement.querySelector('.checkmark');

//     if (index > -1) {
//         selectedItems.splice(index, 1);
//         checkmark.classList.remove('checked');
//     } else {
//         selectedItems.push(item);
//         checkmark.classList.add('checked');
//     }

//     localStorage.setItem(localStorageKey, JSON.stringify(selectedItems));
// }
function toggleSelection(item, cardElement) {
    const index = selectedItems.findIndex(selected => selected.id === item.id);
    const checkmark = cardElement.querySelector('.checkmark');

    if (index > -1) {
        selectedItems.splice(index, 1);
        checkmark.classList.remove('checked');
    } else {
        selectedItems.push(item);
        checkmark.classList.add('checked');
    }

    localStorage.setItem(localStorageKey, JSON.stringify(selectedItems));
}

    // Event listener for the search input
    searchInput.addEventListener('input', filterCards);

    // Initial rendering of all cards
    renderCards(items);
});