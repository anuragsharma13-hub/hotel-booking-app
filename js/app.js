const hotelGrid = document.getElementById('hotelGrid');
const loadingState = document.getElementById('loadingState');
const errorState = document.getElementById('errorState');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const priceFilter = document.getElementById('priceFilter');

let allHotels = [];

document.addEventListener('DOMContentLoaded', initializeApp);

async function initializeApp() {
    try {
        allHotels = await fetchHotels();
        loadingState.classList.add('hidden');
        hotelGrid.classList.remove('hidden');
        renderHotels(allHotels);
        searchInput.addEventListener('input', handleFilterChange);
        priceFilter.addEventListener('change', handleFilterChange);
    } catch (error) {
        loadingState.classList.add('hidden');
        errorState.classList.remove('hidden');
    }
}

function renderHotels(hotelsList) {
    hotelGrid.innerHTML = '';
    
    if (hotelsList.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }
    emptyState.classList.add('hidden');

    hotelsList.forEach(hotel => {
        const name = hotel.name || 'Premium Hideaway';
        const price = hotel.price ? parseFloat(hotel.price).toLocaleString('en-IN') : 'N/A';
        const image = hotel.thumbnail || 'https://images.unsplash.com/photo-1566073771259-6a8506099945';
        const rating = hotel.rating || 'New';
        const location = hotel.location || 'Explore';
        const description = hotel.description || 'Enjoy premium modern infrastructure and personalized guest amenities.';

        const cardHTML = `
            <div class="hotel-card rounded-xl overflow-hidden flex flex-col">
                <div class="card-img-container relative h-52 w-full overflow-hidden bg-neutral-900">
                    <img src="${image}" alt="${name}" class="w-full h-full object-cover" onerror="this.src='https://images.unsplash.com/photo-1566073771259-6a8506099945'">
                    <span class="glass-badge absolute top-3 right-3 px-2.5 py-1 rounded-md text-xs font-bold shadow-md flex items-center gap-1">
                        <i class="fa-solid fa-star text-amber-500"></i> ${rating}
                    </span>
                </div>
                <div class="p-6 flex-1 flex flex-col justify-between">
                    <div>
                        <p class="text-xs font-semibold text-neutral-500 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                            <i class="fa-solid fa-location-dot text-indigo-500"></i> ${location}
                        </p>
                        <h3 class="text-lg font-bold text-neutral-100 tracking-tight line-clamp-1">${name}</h3>
                        <p class="text-xs text-neutral-500 mt-2 line-clamp-2 leading-relaxed">${description}</p>
                    </div>
                    <div class="mt-6 pt-4 border-t border-neutral-900 flex items-center justify-between">
                        <div>
                            <span class="text-xl font-black text-white">₹${price}</span>
                            <span class="text-[10px] font-bold text-neutral-600 uppercase tracking-wider"> / night</span>
                        </div>
                        <button onclick="simulateBooking('${name}')" class="bg-white hover:bg-neutral-200 text-black px-4 py-2 rounded-md text-xs font-bold transition-all duration-200 active:scale-95 shadow-sm">
                            Book Space
                        </button>
                    </div>
                </div>
            </div>
        `;
        hotelGrid.insertAdjacentHTML('beforeend', cardHTML);
    });
}

function handleFilterChange() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const sortOrder = priceFilter.value;

    let filteredResult = allHotels.filter(hotel => {
        const titleMatch = (hotel.name || '').toLowerCase().includes(searchTerm);
        const areaMatch = (hotel.location || '').toLowerCase().includes(searchTerm);
        return titleMatch || areaMatch;
    });

    if (sortOrder === 'low') {
        filteredResult.sort((a, b) => parseFloat(a.price || 0) - parseFloat(b.price || 0));
    } else if (sortOrder === 'high') {
        filteredResult.sort((a, b) => parseFloat(b.price || 0) - parseFloat(a.price || 0));
    }

    renderHotels(filteredResult);
}

function simulateBooking(hotelName) {
    alert(`🎉 Success!\nYour booking confirmation flow for "${hotelName}" was triggered successfully.`);
}