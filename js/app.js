
const hotelGrid = document.getElementById('hotelGrid');
const loadingState = document.getElementById('loadingState');
const errorState = document.getElementById('errorState');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const priceFilter = document.getElementById('priceFilter');

let allHotels = []; // Local dataset store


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
        // Exact schema keys verified from API target payload payload
        const name = hotel.name || 'Premium Hideaway';
        const price = hotel.price ? parseFloat(hotel.price).toLocaleString('en-IN') : 'N/A';
        const image = hotel.thumbnail || 'https://images.unsplash.com/photo-1566073771259-6a8506099945';
        const rating = hotel.rating || 'New';
        const location = hotel.location || 'Explore';
        const description = hotel.description || 'Enjoy premium modern infrastructure and personalized guest amenities.';

        const cardHTML = `
            <div class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col transform hover:-translate-y-1">
                <div class="relative h-48 w-full bg-gray-100">
                    <img src="${image}" alt="${name}" class="w-full h-full object-cover" onerror="this.src='https://images.unsplash.com/photo-1566073771259-6a8506099945'">
                    <span class="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-2 py-1 rounded-md text-xs font-bold text-gray-800 shadow-xs flex items-center gap-1">
                        <i class="fa-solid fa-star text-amber-500"></i> ${rating}
                    </span>
                </div>
                
                <div class="p-5 flex-1 flex flex-col justify-between">
                    <div>
                        <p class="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1 flex items-center gap-1">
                            <i class="fa-solid fa-location-dot"></i> ${location}
                        </p>
                        <h3 class="text-lg font-bold text-gray-900 line-clamp-1">${name}</h3>
                        <p class="text-sm text-gray-500 mt-2 line-clamp-2">${description}</p>
                    </div>
                    
                    <div class="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                        <div>
                            <span class="text-xl font-extrabold text-gray-950">₹${price}</span>
                            <span class="text-xs text-gray-500">/ night</span>
                        </div>
                        <button onclick="simulateBooking('${name}')" class="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-xs">
                            Book Now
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