        const messages = [
            "Happy Birthday dear BABU 😘! 🎂",
            "More joy to you! 🎈",
            "Always stay bless and shine ☀️",
            "Wishing you endless happiness! 💕",
            "You are Best 🌟"
        ];

        const secretMessages = [
            "yeah it's your birthday 🌍",
            "I miss you sooooooo much 😫",
            "currently i don't have better words to say 🤍",
            "work so hard and conquer your dreams 💪",
            "Yeah but remember, I will ALWAYS be there for you🤍"
        ];

        // Create falling flowers
        for (let i = 0; i < 20; i++) {
            let flower = document.createElement("div");
            flower.classList.add("flower");
            flower.innerHTML = ["🌸", "🍂", "🌷", "🌼", "🥳", "🤍"][Math.floor(Math.random() * 6)];
            flower.style.left = Math.random() * 90 + "%";
            flower.style.animationDuration = Math.random() * 5 + 5 + "s";

            flower.addEventListener("click", function () {
                let messageBox = document.getElementById("message-box");
                messageBox.innerHTML = flower.innerHTML === "🤍"
                    ? secretMessages[Math.floor(Math.random() * secretMessages.length)]
                    : messages[Math.floor(Math.random() * messages.length)];
                messageBox.style.display = "block";
                setTimeout(() => { messageBox.style.display = "none"; }, 3000);
            });

            document.body.appendChild(flower);
        }

        // Create floating balloons
        for (let i = 0; i < 10; i++) {
            let balloon = document.createElement("div");
            balloon.classList.add("balloon");
            balloon.innerHTML = "🎈";
            balloon.style.left = Math.random() * 90 + "%";
            balloon.style.animationDuration = Math.random() * 5 + 5 + "s";

            balloon.addEventListener("click", function () {
                const burstSound = document.getElementById("burst-sound");
                burstSound.currentTime = 0; // Reset the sound to the beginning
                burstSound.play(); // Play burst sound

                // Add burst animation
                balloon.style.animation = "burst 0.5s forwards";

                // Remove balloon after animation completes
                setTimeout(() => {
                    balloon.remove();
                }, 500); // Match the duration of the burst animation
            });

            document.body.appendChild(balloon);
        }

        // Create falling confetti
        for (let i = 0; i < 100; i++) {
            let confetti = document.createElement("div");
            confetti.classList.add("confetti");
            confetti.style.left = Math.random() * 100 + "%";
            confetti.style.animationDuration = Math.random() * 3 + 2 + "s";
            confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
            document.body.appendChild(confetti);
        }

        // Candle interaction
        const candle = document.getElementById("candle");
        candle.addEventListener("click", function () {
            const flame = candle.querySelector(".flame");
            flame.style.animation = "none";
            flame.style.opacity = 0;
            setTimeout(() => {
                flame.style.animation = "flicker 0.1s infinite alternate";
                flame.style.opacity = 1;
            }, 1000);
        });

        // Cake cutting interaction
        const cake = document.getElementById("cake");
        cake.addEventListener("click", function () {
            const messageBox = document.getElementById("message-box");
            messageBox.innerHTML = "Have the cake 😅 🎂🔪";
            messageBox.style.display = "block";
            setTimeout(() => { messageBox.style.display = "none"; }, 3000);

            // Simulate cake cutting by splitting the cake emoji
            cake.innerHTML = "🍰🔪"; // Change cake emoji to sliced cake
        });

        // Play music on user interaction
        document.body.addEventListener('click', function () {
            const bgMusic = document.getElementById("bg-music");
            if (bgMusic.paused) {
                bgMusic.play();
            }
        });