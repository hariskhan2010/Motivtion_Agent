// script.js
document.addEventListener('DOMContentLoaded', function() {
    const moodSelect = document.getElementById('mood');
    const getMotivationBtn = document.getElementById('get-motivation-btn');
    const motivationMessage = document.getElementById('motivation-message');
    const loadingElement = document.getElementById('loading');
    
    getMotivationBtn.addEventListener('click', async function() {
        const selectedMood = moodSelect.value;
        
        if (!selectedMood) {
            alert('Please select a mood first!');
            return;
        }
        
        // Show loading state
        motivationMessage.classList.add('hidden');
        loadingElement.classList.remove('hidden');
        getMotivationBtn.disabled = true;
        
        try {
            // Send request to backend
            const response = await fetch('/api/motivate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ mood: selectedMood })
            });
            
            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }
            
            const data = await response.json();
            
            // Display the motivation message
            motivationMessage.textContent = data.message;
            motivationMessage.classList.remove('hidden');
        } catch (error) {
            console.error('Error getting motivation:', error);
            motivationMessage.textContent = 'Sorry, there was an error getting your motivation. Please try again.';
            motivationMessage.classList.remove('hidden');
        } finally {
            // Hide loading state
            loadingElement.classList.add('hidden');
            getMotivationBtn.disabled = false;
        }
    });
});