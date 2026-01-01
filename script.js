// Messages for interactive buttons
const messages = {
    smile: {
        icon: '😊',
        text: 'Kalau kamu sempat tersenyum sedikit, itu sudah lebih dari cukup buat aku. Aku tahu perasaanmu belum sepenuhnya pulih, dan aku tidak ingin memaksakan apa pun. Terima kasih sudah meluangkan waktu sampai di sini. Kamu memang spesial 💕'
    },
    angry: {
        icon: '😤',
        text: 'Aku paham kalau kamu masih marah dan menjaga jarak. Aku tidak ingin menyangkal perasaanmu atau mempercepat apa pun. Aku sedang belajar bertahan dengan cara yang lebih dewasa, lewat sikap dan kesabaran, bukan tuntutan.💭'
    },
    laugh: {
        icon: '😂',
        text: 'Melihatmu bisa tertawa, meski sebentar, tetap berarti buat aku. tertawamu adalah hal favorit aku, Aku tidak berharap lebih hari ini. Cukup tahu bahwa masih ada momen kecil yang terasa hangat, itu sudah aku syukuri 💖'
    }
};

// Get button elements
const smileBtn = document.getElementById('smileBtn');
const angryBtn = document.getElementById('angryBtn');
const laughBtn = document.getElementById('laughBtn');
const messageDisplay = document.getElementById('messageDisplay');

// Function to show message
function showMessage(type) {
    const message = messages[type];
    
    if (message) {
        // Clear previous message
        messageDisplay.classList.remove('show');
        
        // Wait a bit for fade out, then show new message
        setTimeout(() => {
            messageDisplay.innerHTML = `
                <span class="message-icon">${message.icon}</span>
                ${message.text}
            `;
            messageDisplay.classList.add('show');
        }, 300);
    }
}

// Add click event listeners
if (smileBtn) {
    smileBtn.addEventListener('click', () => {
        showMessage('smile');
        // Add a little bounce effect
        smileBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            smileBtn.style.transform = '';
        }, 150);
    });
}

if (angryBtn) {
    angryBtn.addEventListener('click', () => {
        showMessage('angry');
        // Add a little bounce effect
        angryBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            angryBtn.style.transform = '';
        }, 150);
    });
}

if (laughBtn) {
    laughBtn.addEventListener('click', () => {
        showMessage('laugh');
        // Add a little bounce effect
        laughBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            laughBtn.style.transform = '';
        }, 150);
    });
}

// Smooth scroll behavior (already handled by CSS, but adding for extra compatibility)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add fade-in animation on scroll for sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply fade-in to sections when page loads
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section:not(.opening)');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
    
    // Animate memory cards
    const memoryCards = document.querySelectorAll('.memory-card');
    memoryCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        
        const cardObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);
        
        cardObserver.observe(card);
    });
    
    // Animate important items
    const importantItems = document.querySelectorAll('.important-item');
    importantItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        item.style.transition = `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`;
        
        const itemObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }
            });
        }, observerOptions);
        
        itemObserver.observe(item);
    });
});

// Add a subtle parallax effect to floating hearts on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hearts = document.querySelectorAll('.heart');
    
    hearts.forEach((heart, index) => {
        const speed = (index + 1) * 0.5;
        heart.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
    });
});

// Prevent default scroll behavior for smooth experience
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    lastScrollTop = scrollTop;
}, { passive: true });

// Audio Player Functionality
document.addEventListener('DOMContentLoaded', () => {
    const audioPlayer = document.getElementById('backgroundMusic');
    const audioToggle = document.getElementById('audioToggle');
    const audioPlayerContainer = document.getElementById('audioPlayerContainer');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const playPauseIcon = document.getElementById('playPauseIcon');
    const audioProgress = document.getElementById('audioProgress');
    const audioTime = document.getElementById('audioTime');
    const volumeBtn = document.getElementById('volumeBtn');
    const volumeIcon = document.getElementById('volumeIcon');
    const volumeSlider = document.getElementById('volumeSlider');

    if (!audioPlayer || !audioToggle || !audioPlayerContainer) return;

    // Toggle audio player expand/collapse
    audioToggle.addEventListener('click', () => {
        audioPlayerContainer.querySelector('.audio-player').classList.toggle('expanded');
        audioToggle.classList.toggle('active');
    });

    // Format time function
    function formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    // Update time display
    function updateTime() {
        if (audioPlayer.duration) {
            audioTime.textContent = `${formatTime(audioPlayer.currentTime)} / ${formatTime(audioPlayer.duration)}`;
            audioProgress.value = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        } else {
            audioTime.textContent = '0:00 / 0:00';
        }
    }

    // Update progress bar
    audioPlayer.addEventListener('timeupdate', updateTime);
    audioPlayer.addEventListener('loadedmetadata', updateTime);

    // Play/Pause functionality
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', () => {
            if (audioPlayer.paused) {
                audioPlayer.play().catch(err => {
                    console.log('Auto-play prevented:', err);
                });
                playPauseIcon.textContent = '⏸';
            } else {
                audioPlayer.pause();
                playPauseIcon.textContent = '▶';
            }
        });
    }

    // Update play/pause icon when audio state changes
    audioPlayer.addEventListener('play', () => {
        if (playPauseIcon) playPauseIcon.textContent = '⏸';
    });

    audioPlayer.addEventListener('pause', () => {
        if (playPauseIcon) playPauseIcon.textContent = '▶';
    });

    // Progress bar control
    if (audioProgress) {
        audioProgress.addEventListener('input', () => {
            const time = (audioProgress.value / 100) * audioPlayer.duration;
            audioPlayer.currentTime = time;
        });
    }

    // Volume control
    if (volumeSlider) {
        // Set initial volume
        audioPlayer.volume = volumeSlider.value / 100;

        volumeSlider.addEventListener('input', () => {
            audioPlayer.volume = volumeSlider.value / 100;
            updateVolumeIcon();
        });
    }

    // Volume button toggle mute
    if (volumeBtn) {
        volumeBtn.addEventListener('click', () => {
            if (audioPlayer.volume > 0) {
                audioPlayer.volume = 0;
                volumeSlider.value = 0;
            } else {
                audioPlayer.volume = 0.5;
                volumeSlider.value = 50;
            }
            updateVolumeIcon();
        });
    }

    // Update volume icon based on volume level
    function updateVolumeIcon() {
        if (!volumeIcon) return;
        const volume = audioPlayer.volume;
        if (volume === 0) {
            volumeIcon.textContent = '🔇';
        } else if (volume < 0.5) {
            volumeIcon.textContent = '🔉';
        } else {
            volumeIcon.textContent = '🔊';
        }
    }

    // Update volume icon when slider changes
    if (volumeSlider) {
        volumeSlider.addEventListener('input', updateVolumeIcon);
    }

    // Handle audio end
    audioPlayer.addEventListener('ended', () => {
        if (playPauseIcon) playPauseIcon.textContent = '▶';
        audioProgress.value = 0;
        audioPlayer.currentTime = 0;
    });

    // Initialize volume icon
    updateVolumeIcon();
});

// Photo Lightbox Functionality
document.addEventListener('DOMContentLoaded', () => {
    // Create lightbox element
    const lightbox = document.createElement('div');
    lightbox.className = 'photo-lightbox';
    lightbox.innerHTML = '<img class="lightbox-image" src="" alt="Foto">';
    document.body.appendChild(lightbox);

    // Add click event to all photos
    const photoItems = document.querySelectorAll('.photo-item');
    photoItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('.gallery-photo');
            const lightboxImg = lightbox.querySelector('.lightbox-image');
            if (img && lightboxImg) {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent background scroll
            }
        });
    });

    // Close lightbox when clicking on it
    lightbox.addEventListener('click', function() {
        this.classList.remove('active');
        document.body.style.overflow = ''; // Restore scroll
    });

    // Close lightbox with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Animate photo items on scroll
    const photoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    photoItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px) scale(0.9)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        photoObserver.observe(item);
    });

    // Animate video items
    const videoItems = document.querySelectorAll('.video-item');
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 200);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    videoItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        videoObserver.observe(item);
    });
});

