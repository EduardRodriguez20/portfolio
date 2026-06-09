document.addEventListener('DOMContentLoaded', () => {
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            renderProfile(data.profile);
            renderAchievements(data.achievements);
            renderEvents(data.events);
            renderEducation(data.education);
        })
        .catch(error => console.error('Error cargando los datos:', error));
});

function renderProfile(profile) {
    document.getElementById('profile-name').textContent = profile.name;
    document.getElementById('profile-role').textContent = profile.role;
    document.getElementById('profile-about').textContent = profile.about;

    const linksContainer = document.getElementById('profile-links');
    linksContainer.innerHTML = `
        <a href="mailto:${profile.email}" class="px-6 py-3 bg-vuegreen text-vuedark font-bold rounded hover:bg-vuegreen_hover transition-colors">Contáctame</a>
        <a href="${profile.github}" target="_blank" class="px-6 py-3 border border-gray-700 text-gray-300 font-medium rounded hover:border-gray-500 transition-colors">GitHub</a>
        <a href="${profile.linkedin}" target="_blank" class="px-6 py-3 border border-gray-700 text-gray-300 font-medium rounded hover:border-gray-500 transition-colors">LinkedIn</a>
    `;

    document.getElementById('footer-email').textContent = `Email: ${profile.email}`;
    document.getElementById('footer-phone').textContent = `Tel: ${profile.phone}`;
}

function renderAchievements(achievements) {
    const container = document.getElementById('achievements-container');
    let html = '';
    
    achievements.forEach(item => {
        const techTags = item.tech.map(t => `<span class="px-2 py-1 bg-gray-800 text-vuegreen text-xs rounded border border-gray-700">${t}</span>`).join('');
        
        html += `
            <div class="bg-vuecard p-6 rounded-xl border border-gray-800 flex flex-col h-full hover:-translate-y-1 transition-transform duration-300">
                <h4 class="text-xl font-bold text-white mb-3">${item.title}</h4>
                <p class="text-gray-400 mb-4 flex-grow">${item.description}</p>
                <div class="mb-4">
                    <strong class="text-white text-sm">Impacto:</strong> 
                    <span class="text-gray-300 text-sm">${item.impact}</span>
                </div>
                <div class="flex flex-wrap gap-2 mt-auto pt-4 border-t border-gray-800">
                    ${techTags}
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

function renderEvents(events) {
    const container = document.getElementById('events-container');
    let html = '';
    
    events.forEach(item => {
        html += `
            <div>
                <h4 class="text-2xl font-bold text-white mb-2">${item.title}</h4>
                <span class="inline-block px-3 py-1 bg-vuegreen/10 text-vuegreen text-sm font-medium rounded-full mb-4">${item.role}</span>
                <p class="text-gray-400 mb-4">${item.description}</p>
                <p class="text-gray-300 bg-gray-800/50 p-4 rounded-lg border-l-2 border-vuegreen">${item.impact}</p>
            </div>
        `;
    });
    container.innerHTML = html;
}

function renderEducation(education) {
    const container = document.getElementById('education-container');
    let html = '';
    
    education.forEach(item => {
        html += `
            <div class="bg-vuecard p-6 rounded-xl border border-gray-800">
                <h4 class="text-lg font-bold text-white">${item.title}</h4>
                <p class="text-vuegreen font-medium text-sm mt-1 mb-3">${item.institution} • ${item.date}</p>
                <p class="text-gray-400 text-sm">${item.details}</p>
            </div>
        `;
    });
    container.innerHTML = html;
}