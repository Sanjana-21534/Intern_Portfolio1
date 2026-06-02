// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {
    const fetchBtn = document.getElementById('fetch-btn');
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');

    // ES6 Arrow Function with Async/Await for API Integration
    const fetchLiveQuote = async () => {
        quoteText.textContent = "Loading quote...";
        quoteAuthor.textContent = "";

        try {
            // Fetching from a free, public API
            const response = await fetch('https://dummyjson.com/quotes/random');
            
            if (!response.ok) {
                throw new Error('Network response failed');
            }

            const data = await response.json();
            
            // Updating DOM using template literals
            quoteText.textContent = `"${data.quote}"`;
            quoteAuthor.textContent = data.author;

        } catch (error) {
            console.error('Error fetching data:', error);
            quoteText.textContent = "Oops! Failed to load quote. Please try again.";
            quoteAuthor.textContent = "Error";
        }
    };

    // Event Listener for the button
    fetchBtn.addEventListener('click', fetchLiveQuote);
});