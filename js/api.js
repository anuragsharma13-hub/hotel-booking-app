const API_BASE_URL = 'https://demohotelsapi.pythonanywhere.com';
const HOTELS_ENDPOINT = `${API_BASE_URL}/hotels/`;


async function fetchHotels() {
    try {
        const response = await fetch(HOTELS_ENDPOINT);
        
        if (!response.ok) {
            throw new Error(`HTTP network error! Status: ${response.status}`);
        }
        
        const jsonResponse = await response.json();
        
       
        return jsonResponse.data; 
    } catch (error) {
        console.error("Critical API fetching failure:", error);
        throw error;
    }
}