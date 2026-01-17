// Radio Swiss Multi-Channel Widget
// Channel Configuration
const CHANNELS = {
    classic: {
        name: 'RADIO SWISS CLASSIC',
        streamUrl: 'https://stream.srg-ssr.ch/m/rsc_de/mp3_128',
        apiUrl: 'https://api.radioswissclassic.ch/api/v1/rsc/en/current',
        coverCdn: 'https://cdne-satr-prd-rsc-covers.azureedge.net/50/',
        website: 'https://www.radioswissclassic.ch/en',
        icon: 'music-2',
        accent: '#c9a227'
    },
    jazz: {
        name: 'RADIO SWISS JAZZ',
        streamUrl: 'https://stream.srg-ssr.ch/m/rsj/mp3_128',
        apiUrl: 'https://api.radioswissjazz.ch/api/v1/rsj/en/current',
        coverCdn: 'https://cdne-satr-prd-rsj-covers.azureedge.net/50/',
        website: 'https://www.radioswissjazz.ch/en',
        icon: 'guitar',
        accent: '#fa243c'
    },
    pop: {
        name: 'RADIO SWISS POP',
        streamUrl: 'https://stream.srg-ssr.ch/m/rsp/mp3_128',
        apiUrl: 'https://api.radioswisspop.ch/api/v1/rsp/en/current',
        coverCdn: 'https://cdne-satr-prd-rsp-covers.azureedge.net/50/',
        website: 'https://www.radioswisspop.ch/en',
        icon: 'mic-2',
        accent: '#ff6b35'
    }
};

let currentChannel = 'classic';

const audio = document.getElementById('audio-stream');
const clickOverlay = document.getElementById('click-overlay');
const centralPlayBtn = document.getElementById('central-play-btn');
const themeBtn = document.getElementById('theme-btn');
const channelBtn = document.getElementById('channel-btn');
const shareBtn = document.getElementById('share-btn');
const stationName = document.getElementById('station-name');
const stationLink = document.getElementById('station-link');

const trackTitle = document.getElementById('track-title');
const trackArtist = document.getElementById('track-artist');
const volumeSlider = document.getElementById('volume-slider');
const canvas = document.getElementById('visualizer-canvas');
const canvasCtx = canvas.getContext('2d');

let isPlaying = false;
let audioContext, analyser, source;

// Themes & Visualizer Modes - Classic music themed
const themes = [
    'classic', 'baroque', 'romantic', 'contemporary', 'vienna',
    'gh-dark', 'gh-light', 'gh-dark-dimmed',
    'concert-hall', 'midnight',
    'mono-dark', 'mono-light'
];
let themeIndex = 0;

const vizModes = ['step', 'solid', 'needle', 'double', 'peak'];
let vizModeIndex = 0;

const vizToggle = document.getElementById('viz-toggle');

// Initialize with current channel
audio.src = CHANNELS[currentChannel].streamUrl;

// Interaction
if (centralPlayBtn) centralPlayBtn.addEventListener('click', togglePlay);
if (clickOverlay) clickOverlay.addEventListener('click', togglePlay);
if (vizToggle) {
    vizToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        vizModeIndex = (vizModeIndex + 1) % vizModes.length;
        console.log('Visualizer Mode:', vizModes[vizModeIndex]);
    });
}

function togglePlay() {
    if (isPlaying) pauseRadio();
    else playRadio();
}

async function playRadio() {
    initAudio();
    if (audioContext && audioContext.state === 'suspended') await audioContext.resume();

    try {
        await audio.play();
        isPlaying = true;
        document.body.classList.remove('paused');
        draw();
    } catch (e) {
        console.error("Playback failed:", e);
        if (trackTitle) trackTitle.innerText = "Click to Start";
    }
}

function pauseRadio() {
    audio.pause();
    isPlaying = false;
    document.body.classList.add('paused');
}

// Audio Engine
function initAudio() {
    if (!audioContext) {
        try {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            analyser = audioContext.createAnalyser();
            analyser.fftSize = 128;
            source = audioContext.createMediaElementSource(audio);
            source.connect(analyser);
            analyser.connect(audioContext.destination);
        } catch (e) { console.warn("Web Audio API not supported"); }
    }
}

// Visualizer: Segmented Sharp Bar Rendering
function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    canvasCtx.scale(ratio, ratio);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function draw() {
    if (!isPlaying) return;
    requestAnimationFrame(draw);

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const rect = canvas.getBoundingClientRect();
    canvasCtx.clearRect(0, 0, rect.width, rect.height);

    const width = rect.width;
    const height = rect.height;
    const mode = vizModes[vizModeIndex];
    const accent = getComputedStyle(document.body).getPropertyValue('--accent-color').trim();

    canvasCtx.strokeStyle = accent;
    canvasCtx.fillStyle = accent;
    canvasCtx.lineWidth = 2;
    canvasCtx.globalAlpha = 0.6;

    if (mode === 'wave') {
        analyser.getByteTimeDomainData(dataArray);
        canvasCtx.beginPath();
        const sliceWidth = width / bufferLength;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
            const v = dataArray[i] / 128.0;
            const y = v * height / 2;

            if (i === 0) canvasCtx.moveTo(x, y);
            else canvasCtx.lineTo(x, y);
            x += sliceWidth;
        }
        canvasCtx.lineTo(width, height / 2);
        canvasCtx.stroke();
        return;
    }

    // Frequency Modes
    analyser.getByteFrequencyData(dataArray);
    let barWidth, x = 0;

    for (let i = 0; i < bufferLength; i++) {
        const value = dataArray[i] / 255;
        const barHeight = value * height;

        if (mode === 'step') {
            barWidth = (width / bufferLength) * 1.8;
            const segmentHeight = 2.5;
            const segmentGap = 1;
            for (let y = 0; y < barHeight; y += (segmentHeight + segmentGap)) {
                canvasCtx.fillRect(x, height - y - segmentHeight, barWidth, segmentHeight);
            }
            x += barWidth + 1.5;
        }
        else if (mode === 'solid') {
            barWidth = (width / bufferLength) * 1.8;
            canvasCtx.fillRect(x, height - barHeight, barWidth, barHeight);
            x += barWidth + 1.5;
        }
        else if (mode === 'needle') {
            barWidth = 1.5;
            canvasCtx.fillRect(x + (width / bufferLength) / 2, height - barHeight, barWidth, barHeight);
            x += (width / bufferLength) * 1.2;
        }
        else if (mode === 'double') {
            barWidth = (width / bufferLength) * 1.6;
            const h = barHeight / 2;
            canvasCtx.fillRect(x, (height / 2) - h, barWidth, h * 2);
            x += barWidth + 2;
        }
        else if (mode === 'peak') {
            barWidth = (width / bufferLength) * 1.5;
            canvasCtx.fillRect(x, height - barHeight - 2, barWidth, 3);
            x += barWidth + 2;
        }
    }
}

// Theme Cycling
if (themeBtn) themeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    themeIndex = (themeIndex + 1) % themes.length;
    document.body.setAttribute('data-theme', themes[themeIndex]);
});

// Metadata & State
let metaInt;
let currentTrackId = null;

async function fetchMeta() {
    // Dynamic API endpoint based on current channel
    const channel = CHANNELS[currentChannel];
    const targetUrl = `${channel.apiUrl}?t=${Date.now()}`;
    const proxyUrl = 'https://corsproxy.io/?' + encodeURIComponent(targetUrl);

    try {
        const res = await fetch(proxyUrl);
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        const meta = data.channel?.playingnow?.current?.metadata;

        if (meta) {
            const trackId = `${currentChannel}-${meta.artist || meta.composer}-${meta.title}`;
            if (trackId !== currentTrackId) {
                currentTrackId = trackId;
                // For classical music, composer is more relevant; for others, use artist
                const displayArtist = currentChannel === 'classic'
                    ? (meta.composer || meta.artist || 'Unknown Artist')
                    : (meta.artist || meta.composer || 'Unknown Artist');
                updateTrackInfo(meta.title, displayArtist, meta.coverId);
            }
        }
    } catch (e) {
        console.error("Meta fetch failed, trying fallback proxy:", e);
        // Fallback to allorigins if corsproxy fails
        try {
            const fallbackUrl = 'https://api.allorigins.win/get?url=' + encodeURIComponent(targetUrl);
            const res = await fetch(fallbackUrl);
            const json = await res.json();
            const data = JSON.parse(json.contents);
            const meta = data.channel?.playingnow?.current?.metadata;
            if (meta) {
                const displayArtist = currentChannel === 'classic'
                    ? (meta.composer || meta.artist || 'Unknown Artist')
                    : (meta.artist || meta.composer || 'Unknown Artist');
                updateTrackInfo(meta.title, displayArtist, meta.coverId);
            }
        } catch (e2) {
            console.error("All proxies failed:", e2);
        }
    }
}

function startMetadataPolling() {
    fetchMeta();
    if (metaInt) clearInterval(metaInt);
    metaInt = setInterval(fetchMeta, 10000);
}

// Start polling immediately on load
startMetadataPolling();

async function updateTrackInfo(title, artist, coverId) {
    if (trackTitle) trackTitle.innerText = title;
    if (trackArtist) trackArtist.innerText = artist;

    const cleanTitle = title.replace(/\s*\(.*?\)\s*/g, '').trim();
    const term = artist + ' ' + cleanTitle;
    const searchUrl = `https://music.apple.com/us/search?term=${encodeURIComponent(term)}`;
    const itunesApi = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&media=music&limit=1`;
    const channel = CHANNELS[currentChannel];

    try {
        const res = await fetch(itunesApi);
        const data = await res.json();
        if (data.resultCount > 0) {
            const s = data.results[0];
            const cover = s.artworkUrl100.replace('100x100bb', '600x600bb');
            const link = s.trackViewUrl.replace('https://', 'music://');
            setCover(cover, link, coverId);
        } else {
            // No direct link, use channel CDN
            const fallbackCover = coverId ? `${channel.coverCdn}${coverId}.jpg` : null;
            setCover(fallbackCover, searchUrl, coverId);
        }
    } catch (e) {
        const fallbackCover = coverId ? `${channel.coverCdn}${coverId}.jpg` : null;
        setCover(fallbackCover, searchUrl, coverId);
    }
}

function setCover(url, link, coverId) {
    const art = document.getElementById('album-art-display');
    const badge = document.getElementById('apple-music-badge');
    const placeholder = document.querySelector('.album-art-placeholder');
    const channel = CHANNELS[currentChannel];

    let img = document.getElementById('dynamic-album-art');
    if (!img) {
        img = document.createElement('img');
        img.id = 'dynamic-album-art';
        img.style.cssText = "width:100%; height:100%; object-fit:cover; animation:fadeIn 0.5s;";
        img.referrerPolicy = "no-referrer";

        if (placeholder) placeholder.style.display = 'none';
        art.appendChild(img);
    }

    // Robust Fallback Logic - dynamic channel CDN
    img.onerror = function () {
        // Check if it's already a Radio Swiss CDN URL
        if (this.src.includes('azureedge.net')) {
            // CDN failed, show placeholder
            this.style.display = 'none';
            if (placeholder) placeholder.style.display = 'flex';
        } else {
            // Initial load (likely iTunes) failed, try channel CDN fallback
            if (coverId) {
                this.src = `${channel.coverCdn}${coverId}.jpg`;
            } else {
                this.style.display = 'none';
                if (placeholder) placeholder.style.display = 'flex';
            }
        }
    };

    img.style.display = 'block';
    if (placeholder) placeholder.style.display = 'none';
    img.src = url;

    // Always show badge if we have a link (even a search fallback)
    if (link && badge) {
        badge.href = link;
        badge.style.display = 'inline-flex';
        badge.classList.remove('hidden');
    }
}

// Volume & Mute
const muteBtn = document.getElementById('mute-btn');
const volumeIcon = muteBtn?.querySelector('.volume-icon');

if (volumeSlider) {
    volumeSlider.addEventListener('input', (e) => {
        audio.volume = e.target.value;
        if (audio.volume > 0) audio.muted = false;
        updateVolumeIcon();
    });
}

if (muteBtn) {
    muteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        audio.muted = !audio.muted;
        updateVolumeIcon();
    });
}

function updateVolumeIcon() {
    const icon = muteBtn?.querySelector('.volume-icon') || muteBtn?.querySelector('svg');
    if (!icon) return;

    if (audio.muted || audio.volume === 0) {
        icon.setAttribute('data-lucide', 'volume-x');
    } else if (audio.volume < 0.5) {
        icon.setAttribute('data-lucide', 'volume-1');
    } else {
        icon.setAttribute('data-lucide', 'volume-2');
    }
    if (window.lucide) window.lucide.createIcons();
}

audio.volume = 0.8;

// Prevent Apple Music badge from triggering togglePlay
const badge = document.getElementById('apple-music-badge');
if (badge) {
    badge.addEventListener('click', (e) => e.stopPropagation());
}

// Modal Logic
const infoBtn = document.getElementById('info-btn');
const infoModal = document.getElementById('info-modal');
const closeModal = document.getElementById('close-modal');

if (infoBtn && infoModal && closeModal) {
    infoBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        infoModal.classList.remove('hidden');
        if (window.lucide) window.lucide.createIcons();
    });

    closeModal.addEventListener('click', () => {
        infoModal.classList.add('hidden');
    });

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target === infoModal) {
            infoModal.classList.add('hidden');
        }
    });

    // Prevent clicks inside modal from closing it
    infoModal.querySelector('.modal-content').addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

// ===== CHANNEL SWITCHING =====
let channelMenuOpen = false;

function createChannelMenu() {
    const existingMenu = document.querySelector('.channel-menu');
    if (existingMenu) {
        existingMenu.remove();
        channelMenuOpen = false;
        return;
    }

    const menu = document.createElement('div');
    menu.className = 'channel-menu';

    Object.entries(CHANNELS).forEach(([key, channel]) => {
        const btn = document.createElement('button');
        btn.innerHTML = `<i data-lucide="${channel.icon}"></i> ${channel.name.replace('RADIO SWISS ', '')}`;
        if (key === currentChannel) btn.classList.add('active');
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            switchChannel(key);
            menu.remove();
            channelMenuOpen = false;
        });
        menu.appendChild(btn);
    });

    document.querySelector('.top-right-controls').appendChild(menu);
    channelMenuOpen = true;
    if (window.lucide) window.lucide.createIcons();
}

function switchChannel(channelKey) {
    if (channelKey === currentChannel) return;

    const wasPlaying = isPlaying;
    if (isPlaying) pauseRadio();

    currentChannel = channelKey;
    const channel = CHANNELS[channelKey];

    // Update audio source
    audio.src = channel.streamUrl;

    // Update UI
    if (stationName) stationName.textContent = channel.name;
    if (stationLink) stationLink.href = channel.website;

    // Reset track info
    if (trackTitle) trackTitle.innerText = channel.name;
    if (trackArtist) trackArtist.innerText = 'Loading...';
    currentTrackId = null;

    // Clear album art
    const img = document.getElementById('dynamic-album-art');
    const placeholder = document.querySelector('.album-art-placeholder');
    if (img) {
        img.style.display = 'none';
    }
    if (placeholder) placeholder.style.display = 'flex';

    // Fetch new metadata immediately
    fetchMeta();

    // Resume playback if was playing
    if (wasPlaying) {
        setTimeout(() => playRadio(), 100);
    }

    console.log('Switched to channel:', channel.name);
}

if (channelBtn) {
    channelBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        createChannelMenu();
    });
}

// Close channel menu when clicking outside
document.addEventListener('click', (e) => {
    if (channelMenuOpen && !e.target.closest('.channel-menu') && !e.target.closest('#channel-btn')) {
        const menu = document.querySelector('.channel-menu');
        if (menu) menu.remove();
        channelMenuOpen = false;
    }
});

// ===== SHARE FUNCTIONALITY =====
function shareCurrentTrack() {
    const title = trackTitle?.innerText || 'Unknown Track';
    const artist = trackArtist?.innerText || 'Unknown Artist';
    const channel = CHANNELS[currentChannel];

    const shareText = `🎵 Now listening to "${title}" by ${artist} on ${channel.name}\n${channel.website}`;

    // Try native share API first (mobile)
    if (navigator.share) {
        navigator.share({
            title: `${title} - ${artist}`,
            text: shareText,
            url: channel.website
        }).catch(console.error);
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            showShareToast('Copied to clipboard! 📋');
        }).catch(() => {
            showShareToast('Failed to copy');
        });
    }
}

function showShareToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector('.share-toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'share-toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    // Remove after animation
    setTimeout(() => toast.remove(), 3000);
}

if (shareBtn) {
    shareBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        shareCurrentTrack();
    });
}
