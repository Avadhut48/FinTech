import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabaseUrl = 'https://akrbndwwdfldvbqgvgsz.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFrcmJuZHd3ZGZsZHZicWd2Z3N6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIyNDIzMjYsImV4cCI6MjA4NzgxODMyNn0.98f9gkiwcs1ZLTa4NSGZ7WLsBZ1zFpWYLqTlm3cs42M'
const supabase = createClient(supabaseUrl, supabaseKey)

const grid = document.getElementById('project-grid');
const modal = document.getElementById('video-modal');
const modalPlayer = document.getElementById('modal-player');
const closeBtn = document.getElementById('close-modal');

// Force background video play on load
window.addEventListener('load', () => {
    const bgVid = document.getElementById('bgVideo');
    if (bgVid) bgVid.play().catch(() => console.log("Autoplay blocked"));
});

async function renderGallery() {
    const { data: projects, error } = await supabase.from('projects').select('*');
    if (error) return console.error(error);

    grid.innerHTML = '';
    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card cursor-pointer group';
        card.innerHTML = `
            <div class="aspect-video rounded-xl overflow-hidden mb-4 relative">
                <video src="${project.media_url}" muted loop playsinline class="w-full h-full object-cover"></video>
                <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/20 transition">
                    <div class="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black pl-1">▷</div>
                </div>
            </div>
            <h3 class="text-sm font-bold uppercase tracking-widest">${project.title}</h3>
        `;

        card.addEventListener('click', () => {
            modalPlayer.src = project.media_url;
            modal.classList.add('active');
            modalPlayer.play();
        });

        grid.appendChild(card);
    });
}

closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
    modalPlayer.pause();
});

renderGallery();