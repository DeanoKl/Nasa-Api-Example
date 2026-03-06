const API_KEY = 'DEMO_KEY'; // Replace with your NASA API key (get one at https://api.nasa.gov/)
const BASE_URL = 'https://api.nasa.gov';
let currentTab = 'apod';

function sterneya() {
    const starsContainer = document.getElementById('stars');
    const numStars = 100;
    for (let i = 0; i < numStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }
}
function tabsswtich(name) {

    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.getElementById(name).classList.add('active');
    currentTab = name;
    if (name === 'apod' && !document.getElementById('apodContent').innerHTML) {
        loadAPOD();
    } else if (name === 'neo' && !document.getElementById('neoContent').innerHTML) {
        loadNEO();
    }
}

function loading() {
    document.getElementById('loading').style.display = 'block';
}

function notloading() {
    document.getElementById('loading').style.display = 'none';
}

function errorlableidk(message, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = `
        <div class="error">
            <h3>We have a problem!</h3>
            <p>${message}</p>
        </div>
    `;
}

async function loadAPOD(date = '') {
    loading();
    try {
        const url = date 
            ? `${BASE_URL}/planetary/apod?api_key=${API_KEY}&date=${date}`
            : `${BASE_URL}/planetary/apod?api_key=${API_KEY}`;
        
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch APOD data');
        
        const data = await response.json();
        displayAPOD(data);
    } catch (error) {
        errorlableidk(error.message, 'apodContent');
    } finally {
        notloading();
    }
}

function displayAPOD(data) {
    const content = document.getElementById('apodContent');
    const isVideo = data.media_type === 'video';
    
    const mediaHTML = isVideo 
        ? `<div class="video-container">
             <iframe src="${data.url}" allowfullscreen></iframe>
           </div>`
        : `<div class="image-container">
             <img src="${data.hdurl || data.url}" alt="${data.title}" class="card-image">
           </div>`;
    content.innerHTML = `
        <div class="card">
            ${mediaHTML}
            <div class="content-section">
                <h2 class="card-title">${data.title}</h2>
                <p class="card-meta">${date(data.date)}</p>
                <p class="card-description">${data.explanation}</p>
                ${data.copyright ? `<p class="card-meta">© ${data.copyright}</p>` : ''}
            </div>
        </div>
    `;
}

function randomAPOD() {
    const startDate = new Date('1995-06-16');
    const endDate = new Date();
    const randomDate = new Date(startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime()));
    const dateString = randomDate.toISOString().split('T')[0];
    loadAPOD(dateString);
}

function specificAPOD() {
    const dateInput = document.getElementById('apodDate');
    if (dateInput.value) {
        loadAPOD(dateInput.value);
    }
}

async function marsphoto() {
    const rover = document.getElementById('roverSelect').value;
    const sol = document.getElementById('solInput').value || Math.floor(Math.random() * 1000) + 1;
    
    loading();
    try {
        const response = await fetch(`${BASE_URL}/mars-photos/api/v1/rovers/${rover}/photos?sol=${sol}&api_key=${API_KEY}`);
        if (!response.ok) throw new Error('Failed to fetch Mars photos');
        
        const data = await response.json();
        marsphotodisplay(data.photos, rover, sol);
    } catch (error) {
        errorlableidk(error.message, 'marsContent');
    } finally {
        notloading();
    }
}

function marsphotodisplay(photos, rover, sol) {
    const content = document.getElementById('marsContent');
    
    if (photos.length === 0) {
        content.innerHTML = `
            <div class="error">
                <h3>No photos found</h3>
                <p>No photos available for ${rover} on Sol ${sol}. Try a different Sol number.</p>
            </div>
        `;
        return;
    }
    let html = `
        <div class="stat-card">
            <span class="stat-number">${photos.length}</span>
            <p class="stat-label">Photos from ${rover.toUpperCase()} on Sol ${sol}</p>
        </div>
        <div class="grid">
    `;
    photos.slice(0, 12).forEach(photo => {
        html += `
            <div class="grid-item">
                <img src="${photo.img_src}" alt="Mars photo" class="grid-image">
                <h4 class="card-title">${photo.camera.full_name}</h4>
                <p class="card-meta">Sol ${photo.sol} • ${photo.earth_date}</p>
                <p class="card-description">Camera: ${photo.camera.name}</p>
            </div>
        `;
    });
    html += '</div>';
    content.innerHTML = html;
}
function randommars() {
    document.getElementById('solInput').value = Math.floor(Math.random() * 1000) + 1;
    marsphoto();
}

async function loadNEO() {
    loading();
    try {
        const response = await fetch(`${BASE_URL}/neo/rest/v1/neo/browse?api_key=${API_KEY}`);
        if (!response.ok) throw new Error('Failed to fetch NEO data');
        
        const data = await response.json();
        displayNEO(data.near_earth_objects);
    } catch (error) {
        errorlableidk(error.message, 'neoContent');
    } finally {
        notloading();
    }
}
function displayNEO(objects) {
    const content = document.getElementById('neoContent');
    const dangerous = objects.filter(obj => obj.is_potentially_hazardous_asteroid);
    
    let html = `
        <div class="grid">
            <div class="stat-card">
                <span class="stat-number">${objects.length}</span>
                <p class="stat-label">Near Earth Objects</p>
            </div>
            <div class="stat-card">
                <span class="stat-number">${dangerous.length}</span>
                <p class="stat-label">Potentially Hazardous</p>
            </div>
        </div>
        <div class="grid">
    `;
    objects.slice(0, 8).forEach(obj => {
        const diameter = obj.estimated_diameter.meters;
        const avgDiameter = (diameter.estimated_diameter_min + diameter.estimated_diameter_max) / 2;
        
        html += `
            <div class="grid-item">
                <h4 class="card-title">${obj.name}</h4>
                <p class="card-meta">${obj.is_potentially_hazardous_asteroid ? 'Potentially Hazardous' : 'Safe'}</p>
                <p class="card-description">
                    <strong>Diameter:</strong> ~${Math.round(avgDiameter)}m<br>
                    <strong>Magnitude:</strong> ${obj.absolute_magnitude_h}<br>
                    <strong>First Observed:</strong> ${obj.orbital_data.first_observation_date}
                </p>
            </div>
        `;
    });
    html += '</div>';
    content.innerHTML = html;
}

async function NEOStats() {
    loading();
    try {
        const response = await fetch(`${BASE_URL}/neo/rest/v1/neo/browse?api_key=${API_KEY}&size=2000`);
        if (!response.ok) throw new Error('Failed to fetch NEO data');
        
        const data = await response.json();
        mathedispNEOStats(data);
    } catch (error) {
        try {
            const today = new Date().toISOString().split('T')[0];
            const feedResponse = await fetch(`${BASE_URL}/neo/rest/v1/feed?start_date=${today}&end_date=${today}&api_key=${API_KEY}`);
            if (feedResponse.ok) {
                const feedData = await feedResponse.json();
                FeedStats(feedData);
            } else {
                errorlableidk('Unable to load NEO statistics at this time', 'neoContent');
            }
        } catch (fallbackError) {
            errorlableidk('NEO statistics service temporarily unavailable', 'neoContent');
        }
    } finally {
        notloading();
    }
}

function mathedispNEOStats(data) {
    const content = document.getElementById('neoContent');
    const objects = data.near_earth_objects || [];
    const hazardous = objects.filter(obj => obj.is_potentially_hazardous_asteroid);
    
    const large = objects.filter(obj => {
        const diameter = obj.estimated_diameter?.meters;
        if (diameter) {
            const avgDiameter = (diameter.estimated_diameter_min + diameter.estimated_diameter_max) / 2;
            return avgDiameter > 1000;
        }
        return false;
    });
    const totalApproaches = objects.reduce((sum, obj) => {
        return sum + (obj.close_approach_data?.length || 0);
    }, 0);
    content.innerHTML = `
        <div class="grid">
            <div class="stat-card">
                <span class="stat-number">${objects.length.toLocaleString()}</span>
                <p class="stat-label">Near Earth Objects in Database</p>
            </div>
            <div class="stat-card">
                <span class="stat-number">${hazardous.length.toLocaleString()}</span>
                <p class="stat-label">Potentially Hazardous Asteroids</p>
            </div>
            <div class="stat-card">
                <span class="stat-number">${large.length.toLocaleString()}</span>
                <p class="stat-label">Large Objects (>1km)</p>
            </div>
            <div class="stat-card">
                <span class="stat-number">${totalApproaches.toLocaleString()}</span>
                <p class="stat-label">Recorded Close Approaches</p>
            </div>
        </div>
        <div class="card">
            <div class="content-section">
                <h3 class="card-title">About Near Earth Objects</h3>
                <p class="card-description">
                    Near Earth Objects (NEOs) are asteroids and comets with orbits that bring them within 
                    1.3 astronomical units of the Sun, meaning they can pass relatively close to Earth's orbit. 
                    NASA tracks these objects to assess any potential impact risks and for scientific study.
                </p>
            </div>
        </div>
    `;
}

function FeedStats(feedData) {
    const content = document.getElementById('neoContent');
    const today = new Date().toISOString().split('T')[0];
    const todayObjects = feedData.near_earth_objects?.[today] || [];
    const hazardousToday = todayObjects.filter(obj => obj.is_potentially_hazardous_asteroid);
    content.innerHTML = `
        <div class="grid">
            <div class="stat-card">
                <span class="stat-number">${feedData.element_count || 0}</span>
                <p class="stat-label">NEOs This Week</p>
            </div>
            <div class="stat-card">
                <span class="stat-number">${todayObjects.length}</span>
                <p class="stat-label">Close Approaches Today</p>
            </div>
            <div class="stat-card">
                <span class="stat-number">${hazardousToday.length}</span>
                <p class="stat-label">Hazardous Today</p>
            </div>
            <div class="stat-card">
                <span class="stat-number">${new Date().getFullYear()}</span>
                <p class="stat-label">Current Year</p>
            </div>
        </div>
        <div class="card">
            <div class="content-section">
                <h3 class="card-title">Today's Close Approaches</h3>
                <p class="card-description">
                    ${todayObjects.length > 0 
                        ? `${todayObjects.length} asteroids are making close approaches to Earth today. ${hazardousToday.length > 0 ? `⚠️ ${hazardousToday.length} are classified as potentially hazardous.` : 'None are considered hazardous.'}`
                        : 'No asteroids are making particularly close approaches to Earth today.'
                    }
                </p>
            </div>
        </div>
    `;
}

function date(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

sterneya();

const today = new Date().toISOString().split('T')[0];
document.getElementById('apodDate').max = today;
document.getElementById('apodDate').min = '1995-06-16';

loadAPOD();