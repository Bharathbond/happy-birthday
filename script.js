document.addEventListener("DOMContentLoaded", () => {
    const btnNext = document.getElementById("btn-next");
    const scene1 = document.getElementById("scene1");
    const scene2 = document.getElementById("scene2");
    
    const forest = document.getElementById("forest");
    
    const girlBubble = document.getElementById("girl-bubble");
    const boyBubble = document.getElementById("boy-bubble");
    const topMessage = document.getElementById("top-message");
    
    const girlContainer = document.getElementById("girl-container");
    const boyContainer = document.getElementById("boy-container");
    const hitEffect = document.getElementById("hit-effect");
    
    const girlHitArm = document.getElementById("girl-hit-arm");
    const boyEyes = document.getElementById("boy-eyes");
    const boyMouth = document.getElementById("boy-mouth");
    const boyRightArm = document.getElementById("boy-right-arm");
    
    const decisionBox = document.getElementById("decision-box");
    const btnYes = document.getElementById("btn-yes");
    const btnNo = document.getElementById("btn-no");
    const finalQuotesBox = document.getElementById("final-quotes-box");
    
    let state = 0;
    let beatCount = 0;
    const beatQuotes = ["kk wait!", "next!", "waittttt!", "ouch!", "stop!"];

    btnNext.addEventListener("click", () => {
        scene1.classList.remove("active");
        scene1.classList.add("hidden");
        
        setTimeout(() => {
            scene2.classList.remove("hidden");
            scene2.classList.add("active");
            
            // Bring up the forest background
            forest.classList.remove("hidden-forest");
            
            // Show top message immediately
            topMessage.classList.remove("hidden");
            
            boyBubble.textContent = "Sorry... 🥺";
            boyBubble.classList.remove("hidden");
            
            document.addEventListener("click", handleScene2Tap);
        }, 800); // Wait for transition
    });
    
    let isAnimating = false;
    let interactionDone = false;
    
    function handleScene2Tap(e) {
        if (e.target === btnNext || isAnimating || interactionDone) return;
        
        state++;
        
        if (state === 1) {
            boyBubble.classList.add("hidden");
            girlBubble.textContent = "Sorry for what? 🤨";
            girlBubble.classList.remove("hidden");
        } 
        else if (state === 2) {
            girlBubble.classList.add("hidden");
            boyBubble.textContent = "Sorry again... 😔";
            boyBubble.classList.remove("hidden");
        }
        else if (state > 2 && state <= 7) { // Beats start on tap 3
            beatCount++;
            
            isAnimating = true;
            
            // Girl lunges forward
            girlContainer.classList.remove("slap-move");
            void girlContainer.offsetWidth; 
            girlContainer.classList.add("slap-move");
            
            // Girl's arm swings
            girlHitArm.classList.remove("slap-arm");
            void girlHitArm.offsetWidth;
            girlHitArm.classList.add("slap-arm");
            
            // Hit effect
            hitEffect.classList.remove("hidden");
            hitEffect.style.animation = 'none';
            void hitEffect.offsetWidth;
            hitEffect.style.animation = 'hitAnim 0.35s forwards';
            
            // Boy shakes
            boyContainer.classList.remove("shake");
            void boyContainer.offsetWidth;
            boyContainer.classList.add("shake");
            
            // Boy's facial expression changes to hit
            boyEyes.className = "eyes hit";
            boyMouth.className = "mouth hit";
            
            boyBubble.textContent = beatQuotes[beatCount - 1] || "ahhh!";
            boyBubble.classList.remove("hidden");
            
            setTimeout(() => {
                isAnimating = false;
                
                // Reset face to sad after hit
                boyEyes.className = "eyes sad";
                boyMouth.className = "mouth sad";
                
                if (beatCount === 5) {
                    triggerGiveUp();
                }
            }, 400); 
        }
    }

    function triggerGiveUp() {
        interactionDone = true;
        document.removeEventListener("click", handleScene2Tap);
        
        setTimeout(() => {
            topMessage.classList.add("hidden"); // Hide instruction
            girlContainer.classList.remove("slap-move");
            boyContainer.classList.remove("shake");
            hitEffect.classList.add("hidden");
            
            boyEyes.className = "eyes normal";
            boyMouth.className = "mouth neutral";
            
            boyBubble.textContent = "kk wait i give up! 🏳️";
            boyBubble.classList.remove("hidden");
            
            setTimeout(() => {
                boyBubble.textContent = "kk i tell you...";
                setTimeout(gatherFlowers, 1200);
            }, 1500);
        }, 500);
    }

    function gatherFlowers() {
        boyBubble.classList.add("hidden");
        const numFlowers = 25;
        const flowerEmojis = ["🌸", "🌺", "🌹", "🌷"];
        
        const boyRect = boyContainer.getBoundingClientRect();
        const targetX = boyRect.left + (boyRect.width / 2) - 10;
        const targetY = boyRect.top + (boyRect.height / 2);
        
        // Find all bushes in the forest
        const bushes = document.querySelectorAll(".forest .bush");
        
        for (let i = 0; i < numFlowers; i++) {
            const flower = document.createElement("div");
            flower.className = "flying-flower";
            flower.textContent = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
            
            // Pick a random bush to start from
            const randomBush = bushes[Math.floor(Math.random() * bushes.length)];
            const bushRect = randomBush.getBoundingClientRect();
            
            const startX = bushRect.left + (bushRect.width / 2);
            const startY = bushRect.top + (bushRect.height / 2);
            
            flower.style.left = `${startX}px`;
            flower.style.top = `${startY}px`;
            document.body.appendChild(flower);
            
            setTimeout(() => {
                flower.style.opacity = 1;
                flower.style.transform = `translate(${targetX - startX}px, ${targetY - startY}px) rotate(${Math.random() * 720}deg) scale(0.3)`;
            }, 50 + (i * 30)); // Stagger the flowers
            
            setTimeout(() => {
                flower.remove();
            }, 2000);
        }
        
        setTimeout(() => {
            boyEyes.className = "eyes happy";
            boyMouth.className = "mouth happy";
            
            // Boy raises arm to hold flowers
            boyRightArm.classList.add("give-flowers-arm");
            
            // Create the emoji bouquet
            const bouquet = document.createElement("div");
            bouquet.className = "bouquet";
            bouquet.id = "emoji-bouquet";
            bouquet.textContent = "💐";
            boyContainer.appendChild(bouquet);
            
            showFinalMessage();
            addBackgroundFlowers();
            
            setTimeout(() => {
                decisionBox.classList.remove("hidden");
            }, 1000);
            
        }, 2200);
    }
    
    function showFinalMessage() {
        topMessage.innerHTML = "Sorry for delayed Happy Birthday! 🥳🎂🎉";
        topMessage.style.color = "#fff";
        topMessage.style.background = "rgba(216, 75, 107, 0.75)";
        topMessage.style.width = "auto";
        topMessage.style.maxWidth = "90%";
        topMessage.style.backdropFilter = "blur(15px)";
        topMessage.className = "top-message glass final-style"; // re-trigger animation with new class
        topMessage.classList.remove("hidden"); // Show it again in center
        
        const quote = document.createElement("div");
        quote.className = "final-quotes glass";
        quote.innerHTML = `"A late birthday wish means I get to celebrate you even longer!" ✨`;
        finalQuotesBox.appendChild(quote);
        finalQuotesBox.classList.remove("hidden");
    }
    
    function addBackgroundFlowers() {
        // Removed the butterfly (🦋) from the array to prevent it covering the bouquet
        const flowerEmojis = ["🌸", "✨", "💖", "🌷"];
        for(let i=0; i<20; i++) {
            const bgF = document.createElement("div");
            bgF.className = "bg-flower";
            bgF.textContent = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
            bgF.style.left = `${Math.random() * 100}vw`;
            bgF.style.top = `${Math.random() * 100}vh`;
            bgF.style.animationDelay = `${Math.random() * 3}s`;
            bgF.style.animationDuration = `${6 + Math.random() * 6}s`;
            document.body.appendChild(bgF);
        }
    }
    
    // --- DECISION BUTTON LOGIC ---
    
    btnNo.addEventListener("mouseover", () => {
        if (btnNo.parentElement === decisionBox) {
            const rect = btnNo.getBoundingClientRect();
            btnNo.classList.add("runaway-btn");
            document.body.appendChild(btnNo);
            btnNo.style.left = `${rect.left}px`;
            btnNo.style.top = `${rect.top}px`;
        }
        
        const padding = 20;
        const maxX = window.innerWidth - btnNo.offsetWidth - padding;
        const maxY = window.innerHeight - btnNo.offsetHeight - padding;
        
        const randomX = Math.max(padding, Math.floor(Math.random() * maxX));
        const randomY = Math.max(padding, Math.floor(Math.random() * maxY));
        
        btnNo.style.left = `${randomX}px`;
        btnNo.style.top = `${randomY}px`;
    });
    
    btnYes.addEventListener("click", () => {
        decisionBox.classList.add("hidden"); 
        btnNo.classList.add("hidden"); 
        
        // Give the bouquet to the girl visually by triggering the 'given' CSS class
        const bouquet = document.getElementById("emoji-bouquet");
        if (bouquet) {
            bouquet.classList.add("given");
        }
        
        boyBubble.textContent = "now you're a gud girl 😎";
        boyBubble.classList.remove("hidden");
        
        girlBubble.textContent = "Aww, thank you! ❤️";
        girlBubble.classList.remove("hidden");
    });
});
