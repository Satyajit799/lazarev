function navAnimation() {
    const header = document.querySelector('header');
    const navbar = document.querySelector('nav');
    const navbarBottom = document.querySelector('.nav-bottom');
    // const buttom = document.querySelectorAll('header buttom');

    window.addEventListener('scroll', () => {
        if (window.scrollY === 0) {
            // At top: reset nav
            navbarBottom.classList.remove('scrolled');
            header.classList.remove('scrolled');
        } else {
            // Scrolled down: show border and move up
            navbarBottom.classList.add('scrolled');
            header.classList.add('scrolled');
        }
    });

    navbar.addEventListener("mouseenter", function () {
        let tl = gsap.timeline()

        tl.to(".nav-bottom", {
            height: "20vh",
            duration: 0.5
        })
        tl.to(".nav-elem h5", {
            display: "block",
        })
        tl.to(".nav-elem h5 span", {
            y: 0,
            stagger: {
                amount: 0.6
            }
        })
    });
    navbar.addEventListener("mouseleave", function () {
        let tl = gsap.timeline()

        tl.to(".nav-elem h5 span", {
            y: 25,
            stagger: {
                amount: 0.2
            }
        })
        tl.to(".nav-elem h5", {
            display: "none",
            duration: 0.1
        })
        tl.to(".nav-bottom", {
            height: 0,
            duration: 0.2
        })
    });

};

function ImageMovingAnimation() {
    var rightElems = document.querySelectorAll(".right-elem");
    var image = document.querySelector(".image")
    rightElems.forEach(function (e) {
        e.addEventListener("mouseenter", function (dets) {
            gsap.to(e.childNodes[3], {
                opacity: 1,
                scale: 1,
            })

        });
        e.addEventListener("mouseleave", function () {
            gsap.to(e.childNodes[3], {
                opacity: 0,
                scale: 0,
            })
        });
        e.addEventListener("mousemove", function (dets) {
            gsap.to(e.childNodes[3], {
                x: dets.clientX - e.getBoundingClientRect().x - 50,
                y: dets.clientY - e.getBoundingClientRect().y,
            })
        })
    })

};

function section3Video() {
    var video = document.querySelector("#section3 video");
    var play = document.querySelector(".icon");
    play.addEventListener("click", function () {
        video.style.display = "block"; // or pointer-events: auto
        video.play();
        gsap.to(video, {
            transform: "scale(1)",
            opacity: 1,
            borderRadius: 0,
        });
    });

    video.addEventListener("click", function () {
        if (!video.paused) {
            video.pause(); // Ensure it's paused
            video.currentTime = 0; // Optional: reset to start
        }

        gsap.to(video, {
            transform: "scale(0.7)",
            opacity: 0,
            borderRadius: "30px",
            onComplete: () => {
                video.pause();
                video.currentTime = 0;
                video.style.display = "none"; // Or pointer-events: none
            }

        });
    });
};

function section6VideoAnimation(){
    var page6Right = document.querySelectorAll(".page6-right");
    page6Right.forEach(function(e){
        e.addEventListener("mousemove",function(dets){
            gsap.to(e.childNodes[1],{
                x : dets.clientX - e.getBoundingClientRect().x -60,
                y : dets.clientY - e.getBoundingClientRect().y +0,
            })
        })
        e.addEventListener("mouseenter", function(){
            e.childNodes[5].style.opacity = 1;
            e.childNodes[5].play();
        })
        e.addEventListener("mouseleave", function(){
            e.childNodes[1].style.opacity = 1;
            e.childNodes[5].style.opacity = 0;
            e.childNodes[5].load();
        })
    })
}

navAnimation();
ImageMovingAnimation();
section3Video();
section6VideoAnimation();