document.addEventListener('DOMContentLoaded', () => {
    const introScreen = document.getElementById('intro-screen');
    const birthdayScreen = document.getElementById('birthday-screen');
    const mainContent = document.getElementById('main-content');
    const clickMeBtn = document.getElementById('click-me-btn');
    const birthdaySong = document.getElementById('birthday-song');

    clickMeBtn.addEventListener('click', () => {
        // Play music
        birthdaySong.play();

        // 1. Hide Intro Screen
        introScreen.classList.remove('active');
        
        // Wait for fade out
        setTimeout(() => {
            introScreen.style.display = 'none';
            
            // 2. Show Birthday Screen and Confetti
            birthdayScreen.style.display = 'flex';
            
            // slight delay to allow display:flex to apply before adding opacity
            setTimeout(() => {
                birthdayScreen.classList.add('active');
                triggerConfetti();
            }, 50);

            // 3. Wait 3 seconds, then transition to Main Content
            setTimeout(() => {
                birthdayScreen.classList.remove('active');
                
                setTimeout(() => {
                    birthdayScreen.style.display = 'none';
                    
                    // Show Main Content
                    mainContent.style.display = 'flex';
                    setTimeout(() => {
                        mainContent.classList.add('active');
                    }, 50);

                }, 1500); // Wait for birthday screen to completely fade out
            }, 3000); // 3 seconds display of happy birthday text

        }, 1000); // Wait for intro screen to completely fade out
    });

    function triggerConfetti() {
        var duration = 3 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function() {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            // since particles fall down, start a bit higher than random
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    }
});
