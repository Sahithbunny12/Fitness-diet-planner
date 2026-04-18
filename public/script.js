document.addEventListener('DOMContentLoaded', () => {
    const infoPanel = document.getElementById('info-panel');
    
    // Select all elements with the 'muscle-group' class inside the SVG
    const muscles = document.querySelectorAll('.muscle-group');

    // Add a click listener to each muscle part
    muscles.forEach(muscle => {
        muscle.addEventListener('click', (event) => {
            // Check if a 'data-target' attribute exists, otherwise use the element's id
            const muscleName = event.target.getAttribute('data-target') || event.target.id;
            fetchPlan(muscleName);
        });
    });

    // Function to fetch plan data from the backend API
    async function fetchPlan(muscle) {
        infoPanel.innerHTML = '<h2>Loading...</h2>';
        try {
            const response = await fetch(`/api/plans/${muscle}`);
            if (!response.ok) {
                throw new Error(`Plan for ${muscle} not found. Check backend/data.js.`);
            }
            const data = await response.json();
            displayPlan(data);
        } catch (error) {
            infoPanel.innerHTML = `<p style="color: red;">${error.message}</p>`;
        }
    }

    // Function to display the fetched data (this function is identical to previous versions)
    function displayPlan(data) {
        const workoutHtml = data.workoutPlan.map(exercise => `
            <div class="exercise-card">
                <h4>${exercise.name}</h4>
                <p>${exercise.description}</p>
                <p><strong>Sets:</strong> ${exercise.sets} | <strong>Reps:</strong> ${exercise.reps}</p>
                <img src="${exercise.visualUrl}" alt="${exercise.name} animation">
            </div>
        `).join('');

        const dietHtml = `
            <ul>
                ${Object.entries(data.dietPlan.meals).map(([meal, description]) => `
                    <li><strong>${meal.charAt(0).toUpperCase() + meal.slice(1)}:</strong> ${description}</li>
                `).join('')}
            </ul>
        `;

        infoPanel.innerHTML = `
            <h2>Plan for ${data.muscleName}</h2>
            <h3>Workout Plan</h3>
            ${workoutHtml}
            <h3>Diet Plan (${data.dietPlan.goal})</h3>
            <p><em>${data.dietPlan.summary}</em></p>
            ${dietHtml}
            <p class="disclaimer"><strong>Disclaimer:</strong> This is a sample plan. Consult a nutritionist for personalized advice.</p>
        `;
    }
});