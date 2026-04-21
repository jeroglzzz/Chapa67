const games = [
    {"id": "slope", "title": "Slope", "thumbnail": "https://picsum.photos/seed/slope/400/300", "url": "https://example.com/games/slope", "category": "Arcade"},
    {"id": "tunnel-rush", "title": "Tunnel Rush", "thumbnail": "https://picsum.photos/seed/tunnel/400/300", "url": "https://example.com/games/tunnel-rush", "category": "Action"},
    {"id": "minecraft-classic", "title": "Minecraft Classic", "thumbnail": "https://picsum.photos/seed/minecraft/400/300", "url": "https://classic.minecraft.net/", "category": "Sandbox"},
    {"id": "retro-bowl", "title": "Retro Bowl", "thumbnail": "https://picsum.photos/seed/retrobowl/400/300", "url": "https://example.com/games/retro-bowl", "category": "Sports"},
    {"id": "drift-hunters", "title": "Drift Hunters", "thumbnail": "https://picsum.photos/seed/drift/400/300", "url": "https://example.com/games/drift-hunters", "category": "Racing"},
    {"id": "eggy-car", "title": "Eggy Car", "thumbnail": "https://picsum.photos/seed/eggy/400/300", "url": "https://example.com/games/eggy-car", "category": "Arcade"}
];

let currentSearch = '';
let currentCategory = 'All';

function init() {
    renderCategories();
    renderGames();
    if (window.lucide) {
        lucide.createIcons();
    }
}

function renderCategories() {
    const container = document.getElementById('category-list');
    if (!container) return;
    
    const categories = ['All', ...new Set(games.map(g => g.category))];
    
    container.innerHTML = categories.map(cat => `
        <button 
            onclick="setCategory('${cat}')"
            class="text-left px-4 py-2 rounded-xl transition-all ${currentCategory === cat ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}"
        >${cat}</button>
    `).join('');
}

function setCategory(cat) {
    currentCategory = cat;
    renderCategories();
    renderGames();
    // Show/hide hero base on category
    const hero = document.getElementById('hero-section');
    if (hero) hero.classList.toggle('hidden', cat !== 'All' || currentSearch !== '');
}

function handleSearch(val) {
    currentSearch = val;
    renderGames();
    const hero = document.getElementById('hero-section');
    if (hero) hero.classList.toggle('hidden', val !== '' || currentCategory !== 'All');
}

function renderGames() {
    const grid = document.getElementById('game-grid');
    if (!grid) return;

    const filtered = games.filter(g => {
        const matchesSearch = g.title.toLowerCase().includes(currentSearch.toLowerCase());
        const matchesCat = currentCategory === 'All' || g.category === currentCategory;
        return matchesSearch && matchesCat;
    });

    document.getElementById('game-count').innerText = `${filtered.length} AVAILABLE_SLOTS`;
    document.getElementById('no-results').classList.toggle('hidden', filtered.length > 0);
    document.getElementById('current-category-label').innerHTML = `<span class="w-8 h-[2px] bg-indigo-500/30"></span> ${currentCategory === 'All' ? 'System Directory' : currentCategory + ' Module'}`;

    grid.innerHTML = filtered.map((game, i) => `
        <div 
            class="group flex flex-col gap-4 cursor-pointer"
            onclick="openGame('${game.id}')"
        >
            <div class="aspect-video bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 transition-all duration-500 group-hover:border-indigo-500/50 group-hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] relative">
                <img src="${game.thumbnail}" class="w-full h-full object-cover grayscale-[0.2] transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0" referrerPolicy="no-referrer">
                <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                     <div class="w-14 h-14 bg-white text-slate-950 rounded-full flex items-center justify-center shadow-2xl scale-75 group-hover:scale-100 transition-transform duration-500">
                        <i data-lucide="gamepad-2"></i>
                     </div>
                </div>
            </div>
            <div class="px-2">
                <h4 class="font-black text-base tracking-tight group-hover:text-indigo-400 transition-colors uppercase italic">${game.title}</h4>
                <div class="flex items-center gap-2 mt-1">
                    <span class="text-[10px] text-slate-500 uppercase tracking-widest font-bold">${game.category}</span>
                    <span class="w-1 h-1 bg-slate-700 rounded-full"></span>
                    <span class="text-[10px] text-emerald-500/60 font-mono tracking-tighter">STABLE</span>
                </div>
            </div>
        </div>
    `).join('');
    
    if (window.lucide) {
        lucide.createIcons();
    }
}

function openGame(id) {
    const game = games.find(g => g.id === id);
    if(!game) return;

    document.getElementById('gallery-view').classList.add('hidden');
    document.getElementById('sidebar').classList.add('hidden');
    document.getElementById('search-container').classList.add('hidden');
    
    document.getElementById('player-view').classList.remove('hidden');
    document.getElementById('player-game-title').innerText = game.title;
    document.getElementById('player-game-category').innerText = game.category;
    document.getElementById('iframe-container').innerHTML = `
        <iframe src="${game.url}" class="w-full h-full border-none" referrerPolicy="no-referrer"></iframe>
        <div class="absolute inset-0 pointer-events-none shadow-[inset_0_0_120px_rgba(0,0,0,0.8)]"></div>
    `;
    
    window.scrollTo(0,0);
}

function showGallery() {
    document.getElementById('player-view').classList.add('hidden');
    document.getElementById('iframe-container').innerHTML = ''; // Stop game audio
    
    document.getElementById('gallery-view').classList.remove('hidden');
    document.getElementById('sidebar').classList.remove('hidden');
    document.getElementById('search-container').classList.remove('hidden');
}

function launchFeatured() {
    openGame(games[0].id);
}

function resetFilters() {
    currentSearch = '';
    currentCategory = 'All';
    document.getElementById('search-input').value = '';
    setCategory('All');
}

function toggleFullscreen() {
    const container = document.getElementById('iframe-container');
    if (container.requestFullscreen) {
        container.requestFullscreen();
    } else if (container.webkitRequestFullscreen) {
        container.webkitRequestFullscreen();
    }
}

// Run init
window.addEventListener('DOMContentLoaded', init);
