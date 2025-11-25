// Intro Screen Handler
document.addEventListener('DOMContentLoaded', function() {
    const introScreen = document.getElementById('introScreen');
    const mainContainer = document.getElementById('mainContainer');
    const music = document.getElementById('bgMusic');

    // Fungsi untuk memulai pengalaman
    introScreen.addEventListener('click', function() {
        // 1. Tambahkan efek fade out pada intro
        introScreen.style.opacity = '0';
        introScreen.style.transition = 'opacity 1s ease';

        // 2. Putar Musik
        // Kita set volume rendah dulu lalu naikkan perlahan (opsional) atau langsung play
        music.volume = 0.5; 
        music.play().catch(error => {
            console.log("Autoplay dicegah oleh browser, user harus interaksi dulu.");
        });

        // 3. Tampilkan konten utama setelah transisi intro selesai
        setTimeout(() => {
            introScreen.style.display = 'none';
            mainContainer.style.display = 'block';
            
            // Sedikit animasi masuk untuk container utama
            mainContainer.style.opacity = '0';
            setTimeout(() => {
                mainContainer.style.transition = 'opacity 2s ease';
                mainContainer.style.opacity = '1';
            }, 50);
            
        }, 1000); // Waktu ini sesuaikan dengan durasi transisi CSS intro
    });
});
document.addEventListener('DOMContentLoaded', function() {
    const introScreen = document.getElementById('introScreen');
    const mainContainer = document.getElementById('mainContainer');
    
    // Function to show main content
    function showMainContent() {
        introScreen.style.animation = 'fadeOutIntro 1s ease-out forwards';
        setTimeout(() => {
            introScreen.style.display = 'none';
            mainContainer.style.display = 'flex';
            mainContainer.style.animation = 'fadeInMain 1s ease-out';
        }, 1000);
    }
    
    // Click anywhere on intro screen to enter
    if (introScreen) {
        introScreen.addEventListener('click', showMainContent);
        introScreen.addEventListener('touchstart', showMainContent);
        
        // Add keyboard support
        document.addEventListener('keydown', function(e) {
            if (introScreen.style.display !== 'none' && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                showMainContent();
            }
        });
    }
    // --- LOGIKA SCROLL ANIMATION ---
function revealOnScroll() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100; // Jarak dari bawah layar sebelum muncul

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

// Jalankan fungsi saat pengguna men-scroll
window.addEventListener("scroll", revealOnScroll);

// Panggil sekali di awal untuk memunculkan elemen yang sudah ada di layar
revealOnScroll();
});

// Add interactive magic effects
document.addEventListener('DOMContentLoaded', function() {
    // Create additional sparkles on click (only on desktop)
    if (window.innerWidth > 768) {
        document.addEventListener('click', function(e) {
            createSparkle(e.clientX, e.clientY);
        });
    }
    
    // Create sparkles on mouse move (throttled) - only on desktop
    if (window.innerWidth > 768) {
        let lastSparkle = 0;
        document.addEventListener('mousemove', function(e) {
            const now = Date.now();
            if (now - lastSparkle > 200) {
                createSparkle(e.clientX, e.clientY);
                lastSparkle = now;
            }
        });
    }
    
    function createSparkle(x, y) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkle.style.fontSize = '20px';
        sparkle.style.color = '#d4af37';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.animation = 'sparkleFade 1s ease-out forwards';
        sparkle.style.textShadow = '0 0 10px rgba(212, 175, 55, 0.8)';
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
    
    // Add CSS for sparkle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes sparkleFade {
            0% {
                opacity: 1;
                transform: translate(0, 0) scale(1) rotate(0deg);
            }
            100% {
                opacity: 0;
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0) rotate(360deg);
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add parallax effect to envelope (only on desktop)
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', function(e) {
            const envelope = document.querySelector('.envelope');
            const x = (e.clientX / window.innerWidth - 0.5) * 10;
            const y = (e.clientY / window.innerHeight - 0.5) * 10;
            
            envelope.style.transform = `perspective(1000px) rotateY(${x}deg) rotateX(${-y}deg)`;
        });
        
        // Reset transform on mouse leave
        document.addEventListener('mouseleave', function() {
            const envelope = document.querySelector('.envelope');
            envelope.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
        });
    }
    
    // Add scroll reveal animation for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all sections
    const sections = document.querySelectorAll('.appreciation-section, .gratitude-section, .journey-section, .future-section, .closing-message, .quote-section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(section);
    });
    
    // Add heartbeat effect to name
    const nameElement = document.querySelector('.name');
    if (nameElement) {
        setInterval(() => {
            nameElement.style.transform = 'scale(1.02)';
            setTimeout(() => {
                nameElement.style.transform = 'scale(1)';
            }, 200);
        }, 3000);
    }
    
    // Add confetti effect on load (reduce on mobile)
    const confettiCount = window.innerWidth > 768 ? 20 : 10;
    setTimeout(() => {
        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.innerHTML = ['🎓', '✨', '🌟', '⭐', '🎉'][Math.floor(Math.random() * 5)];
                confetti.style.position = 'fixed';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.top = '-50px';
                confetti.style.fontSize = '30px';
                confetti.style.pointerEvents = 'none';
                confetti.style.zIndex = '9999';
                confetti.style.animation = `confettiFall ${2 + Math.random() * 2}s linear forwards`;
                document.body.appendChild(confetti);
                
                setTimeout(() => confetti.remove(), 4000);
            }, i * 100);
        }
    }, 500);
    
    // Add confetti animation
    const confettiStyle = document.createElement('style');
    confettiStyle.textContent = `
        @keyframes confettiFall {
            to {
                transform: translateY(100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(confettiStyle);
    
    // Harry Potter character interaction (desktop dan mobile)
    const harryCharacter = document.querySelector('.harry-potter-character');
    const harryImage = document.querySelector('.harry-image');
    const wandElement = document.querySelector('.magic-wand-element');
    
    if (harryCharacter) {
        // Make character clickable (desktop dan mobile)
        harryCharacter.style.pointerEvents = 'auto';
        harryCharacter.style.cursor = 'pointer';
        
        // Animasi sudah didefinisikan di CSS dengan harryFlyAround/harryFlyAroundMobile
        
        harryCharacter.addEventListener('click', function() {
            // Create magic burst effect
            for (let i = 0; i < 15; i++) {
                setTimeout(() => {
                    const magic = document.createElement('div');
                    magic.innerHTML = ['✨', '⭐', '🌟', '💫'][Math.floor(Math.random() * 4)];
                    magic.style.position = 'fixed';
                    const rect = harryCharacter.getBoundingClientRect();
                    magic.style.left = (rect.left + rect.width / 2) + 'px';
                    magic.style.top = (rect.top + rect.height / 2) + 'px';
                    magic.style.fontSize = '25px';
                    magic.style.color = '#d4af37';
                    magic.style.pointerEvents = 'none';
                    magic.style.zIndex = '9999';
                    magic.style.animation = `magicBurst 1.5s ease-out forwards`;
                    magic.style.textShadow = '0 0 15px rgba(212, 175, 55, 1)';
                    
                    const angle = (Math.PI * 2 * i) / 15;
                    const distance = 100 + Math.random() * 50;
                    const x = Math.cos(angle) * distance;
                    const y = Math.sin(angle) * distance;
                    
                    document.body.appendChild(magic);
                    
                    setTimeout(() => {
                        magic.style.transform = `translate(${x}px, ${y}px) scale(0) rotate(720deg)`;
                        magic.style.opacity = '0';
                    }, 10);
                    
                    setTimeout(() => magic.remove(), 1500);
                }, i * 30);
            }
            
            // Animate wand
            if (wandElement) {
                wandElement.style.animation = 'wandWave 0.3s ease-in-out 5';
            }
            
            // Animate character
            harryCharacter.style.animation = 'harryFloat 0.5s ease-in-out 3';
        });
        
        // Add hover effect
        if (harryImage) {
            harryCharacter.addEventListener('mouseenter', function() {
                harryImage.style.transform = 'scale(1.1)';
                harryImage.style.transition = 'transform 0.3s ease';
            });
            
            harryCharacter.addEventListener('mouseleave', function() {
                harryImage.style.transform = 'scale(1)';
            });
        }
        
        // Pastikan animasi tetap berjalan saat scroll - jangan ganggu animasi
        // Animasi CSS sudah diatur untuk berjalan terus dengan !important
    }
    
    // Add magic burst animation
    const magicBurstStyle = document.createElement('style');
    magicBurstStyle.textContent = `
        @keyframes magicBurst {
            0% {
                opacity: 1;
                transform: translate(0, 0) scale(1) rotate(0deg);
            }
            100% {
                opacity: 0;
                transform: translate(var(--x, 0), var(--y, 0)) scale(0) rotate(720deg);
            }
        }
    `;
    document.head.appendChild(magicBurstStyle);
});

