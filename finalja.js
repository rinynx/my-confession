// Elements
const slide1 = document.getElementById('slide1');
const slide2 = document.getElementById('slide2');
const slide3 = document.getElementById('slide3');
const slide4 = document.getElementById('slide4');
const slide5 = document.getElementById('slide5');
const slide6 = document.getElementById('slide6');
const slide7 = document.getElementById('slide7');

const typingText = document.getElementById('typingText');
const nextText = document.getElementById('nextText');
const nextButton1 = document.getElementById('nextButton1');
const typingText2 = document.getElementById('typingText2');
const nextButton2 = document.getElementById('nextButton2');
const slide3Text = document.getElementById('slide3Text');
const nextButton3 = document.getElementById('nextButton3');
const slide4Text = document.getElementById('slide4Text');
const nextButton4 = document.getElementById('nextButton4');
const slide5Text = document.getElementById('slide5Text');
const nextButton5 = document.getElementById('nextButton5');
const slide6Text = document.getElementById('slide6Text');
const nextButton6 = document.getElementById('nextButton6');
const slide7Text = document.getElementById('slide7Text');

const yesButton = document.getElementById('yesButton');
const noButton = document.getElementById('noButton');

const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const bgMusic = document.getElementById('bgMusic');
const progressBar = document.getElementById('progressBar');
const volumeControl = document.getElementById('volumeControl');
const playerBar = document.getElementById('playerBar');

// Messages
const firstMessage = "Hey Luci, could you play the song? I want you to hear somethng special^^";
const secondMessage = "Hope you like the song... Now click next to see something I made for you<3";
const slide2Message = "Heyyyy again Luci, how's your day going? I hope it's going well<3";
const slide3Message1 = "Happy birthday again,Luci. Here's a little gift from me.. I hope it makes you smile.";
const slide3Message2 = "I've never done something like this before,so I hope you like it𐔌՞. .՞𐦯";
const slide4Message = "Do you remember when we first talked? I was so nervous, but I still asked if you wanted to be friends. And you said yes... since then, every moment with you has been special.";
const slide5Message = "These are some of my favorite moments with you<3 Even the little things, like you saying 'nice' in game, make me so happy.";
const slide6Messages = [
    "Dear Luci,",
    "There's a song I asked you to open, because everytime I hear it, I can't help but think of you.The melody feels like my own heart speaking, something words can't fully say. The more time I spend with you, the more I realize how special you are to me. It's not one single thing, it's everything. The way you are, the way you talk, the way you turn ordinary moments into  memories I hold close. Somehow, even through a screen, you've become someone who matters to me so much. I never expected this, but it's true. I've fallen for you. Deeply. Even without seeing your face or hearing your voice, I love you. I love the way you've become part of my days, the way just knowing you're there makes everything feel brighter. You're not just a friend to me, Luci. You've become my heart.",
];
const slide7Message = "So...Luci, my love...Will you be mine?";

// Typing function
function typeWriter(element, text, speed = 50, callback) {
    let i = 0;
    element.innerHTML = "";
    function type() {
        if(i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else if(callback) callback();
    }
    type();
}

// Slide 1 typing
typeWriter(typingText, firstMessage);

playBtn.addEventListener('click', () => {
    bgMusic.play();
    playBtn.style.display = "none";
    pauseBtn.style.display = "inline";
    nextButton1.style.display = "block";
    typeWriter(nextText, secondMessage);
});
pauseBtn.addEventListener('click', () => {
    bgMusic.pause();
    pauseBtn.style.display = "inline";
    playBtn.style.display = "inline";
});
bgMusic.addEventListener('timeupdate', () => {
    const progress = (bgMusic.currentTime / bgMusic.duration) * 100;
    progressBar.style.width = progress + "%";
});
volumeControl.addEventListener('input', () => {
    bgMusic.volume = volumeControl.value;
});

// Slide navigation
nextButton1.addEventListener('click', () => {
    slide1.classList.remove('active');
    playerBar.style.display = "none";
    slide2.classList.add('active');
    typeWriter(typingText2, slide2Message, 80, () => {
        nextButton2.style.display = "block";
    });
});

nextButton2.addEventListener('click', () => {
    slide2.classList.remove('active');
    slide3.classList.add('active');
    typeWriter(slide3Text, slide3Message1, 70, () => {
        setTimeout(() => {
            slide3Text.innerHTML = "";
            typeWriter(slide3Text, slide3Message2, 70, () => {
                nextButton3.style.display = "block";
            });
        }, 2000);
    });
});

nextButton3.addEventListener('click', () => {
    slide3.classList.remove('active');
    slide4.classList.add('active');
    typeWriter(slide4Text, slide4Message, 40, () => {
        nextButton4.style.display = "block";
    });
});

nextButton4.addEventListener('click', () => {
    slide4.classList.remove('active');
    slide5.classList.add('active');
    typeWriter(slide5Text, slide5Message, 50, () => {
        nextButton5.style.display = "block";
    });
});

nextButton5.addEventListener('click', () => {
    slide5.classList.remove('active');
    slide6.classList.add('active');
    slide6Text.innerHTML = "";

    let currentParagraph = 0;

    function typeNextParagraph() {
        if (currentParagraph < slide6Messages.length) {
            let p = document.createElement("p");
            slide6Text.appendChild(p);

            typeWriter(p, slide6Messages[currentParagraph], 35, () => {
                currentParagraph++;
                setTimeout(typeNextParagraph, 600);
            });
        } else {
            nextButton6.style.display = "block";
        }
    }

    typeNextParagraph();
});

// Slide 6 next -> Slide 7
nextButton6.addEventListener('click', () => {
    slide6.classList.remove('active');
    slide7.classList.add('active');
    typeWriter(slide7Text, slide7Message, 50);
});

// Slide 7 button actions
yesButton.addEventListener('click', () => {
    alert("Yay! You said YES! I love you sooo much");
});
noButton.addEventListener('click', () => {
    alert("Ohh... I won't bother you anymore, my love");
});
