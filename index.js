// Function to fetch pet disease information from API
async function fetchPetDiseases(query) {
    try {
        // Since the Canada health API might not be directly accessible or might require specific parameters,
        // let's use a mock API or a different approach for demonstration
        // You can replace this with your actual API endpoint
        
        // For now, let's use a mock response or a public API
        const response = await fetch(`https://api.mocki.io/v2/549b4ffd/pets?search=${encodeURIComponent(query)}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching pet disease information:', error);
        // Return mock data if API fails
        return getMockPetData(query);
    }
}

// Mock data function for demonstration
function getMockPetData(query) {
    const mockData = [
        {
            name: "Parvovirus",
            description: "A highly contagious viral illness that affects dogs, especially puppies.",
            symptoms: ["Vomiting", "Diarrhea", "Lethargy", "Loss of appetite"],
            treatment: "Supportive care, fluids, antibiotics for secondary infections"
        },
        {
            name: "Distemper",
            description: "A serious and often deadly viral disease affecting dogs' respiratory, gastrointestinal, and nervous systems.",
            symptoms: ["Fever", "Coughing", "Nasal discharge", "Seizures"],
            treatment: "Supportive care, no specific cure"
        },
        {
            name: "Feline Leukemia",
            description: "A retrovirus that can cause cancer and weaken the immune system in cats.",
            symptoms: ["Weight loss", "Fever", "Lethargy", "Enlarged lymph nodes"],
            treatment: "Supportive care, no cure"
        },
        {
            name: "Rabies",
            description: "A deadly viral disease that affects the nervous system of mammals.",
            symptoms: ["Aggression", "Excessive drooling", "Paralysis", "Seizures"],
            treatment: "Vaccination is prevention, no treatment once symptoms appear"
        }
    ];
    
    // Filter mock data based on query
    if (query && query.trim()) {
        const searchTerm = query.toLowerCase();
        return mockData.filter(item => 
            item.name.toLowerCase().includes(searchTerm) || 
            item.description.toLowerCase().includes(searchTerm) ||
            item.symptoms.some(symptom => symptom.toLowerCase().includes(searchTerm))
        );
    }
    
    return mockData;
}

// Function to display search results
function displayResults(data) {
    const display = document.getElementById('fill');
    
    if (!data || data.length === 0) {
        display.innerHTML = '<p style="text-align: center; color: #666; font-style: italic;">No information found for your search. Please try a different term.</p>';
        return;
    }
    
    let html = '<div class="search-results">';
    
    data.forEach(item => {
        html += `
            <div class="disease-card">
                <h3>${item.name}</h3>
                <p><strong>Description:</strong> ${item.description}</p>
                <p><strong>Symptoms:</strong> ${item.symptoms.join(', ')}</p>
                <p><strong>Treatment:</strong> ${item.treatment}</p>
            </div>
        `;
    });
    
    html += '</div>';
    display.innerHTML = html;
}

// Function to handle search
async function performSearch() {
    const input = document.querySelector('#info input[type="text"]');
    const query = input.value.trim();
    
    if (!query) {
        alert('Please enter a disease or symptom to search for.');
        return;
    }
    
    // Show loading state
    const display = document.getElementById('fill');
    display.innerHTML = '<p style="text-align: center; color: #007bff; font-style: italic;">Searching for information...</p>';
    
    try {
        const data = await fetchPetDiseases(query);
        displayResults(data);
    } catch (error) {
        console.error('Search failed:', error);
        display.innerHTML = '<p style="text-align: center; color: red; font-style: italic;">Search failed. Please try again later.</p>';
    }
}

// Add event listeners for search functionality
document.addEventListener('DOMContentLoaded', function() {
    // Add click event to search button
    const searchButton = document.querySelector('#info button');
    if (searchButton) {
        searchButton.addEventListener('click', performSearch);
    }
    
    // Add enter key support to search input
    const searchInput = document.querySelector('#info input[type="text"]');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
    
    // Add navigation functionality for mobile select dropdown
    const navSelect = document.getElementById('nav-select');
    
    if (navSelect) {
        navSelect.addEventListener('change', function() {
            const selectedValue = this.value;
            if (selectedValue) {
                // Scroll to the selected section
                const targetElement = document.querySelector(selectedValue);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    }
});
