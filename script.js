document.addEventListener("DOMContentLoaded", () => {
    const lenis = new Lenis({
        duration: 1.5,
        smooth: true,
        touchMultiplier: 1.5
    });

    lenis.on('scroll', (e) => {
        console.log(e);
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

const tl = gsap.timeline();
const counter = document.querySelector("#loader-counter");

let count = { value: 0 };

tl.to(count, {
  value: 100,
  duration: 2.3,
  ease: "sine.out",
  onUpdate: () => {
    counter.innerText = `${Math.floor(count.value)}`;
  }
}, "start");

tl.to(counter, {
  autoAlpha: 0,
  duration: 0.8,
  ease: "power2.out"
}, "start+=2.4");

tl.to("#loader-upper", {
  y: "-200%",
  duration: 2,
  ease: "expo.inOut"
}, "start+=2.6");

tl.to("#loader-bottom", {
  y: "200%",
  duration: 2,
  ease: "expo.inOut"
}, "start+=2.6");

tl.to("#loader", {
  autoAlpha: 0,
  duration: 1,
  ease: "power2.out"
}, "start+=3.7");

const split = new SplitText("#heading1", { type: "chars" });

tl.from(split.chars, {
  y: 150,
  autoAlpha: 0,
  duration: 1,
  ease: "power2.out",
  stagger: {
    amount: 0.5,
    from: "start"
  }
}, "start+=3.6");

tl.from("#page1-img-1", {
  autoAlpha: 0,
  y: 60,
  scale: 0.8,
  duration: 1.2,
  ease: "back.out"
}, "start+=3.75");

tl.from("#page1-img-2", {
  autoAlpha: 0,
  duration: 1.2,
  scale: 0.8,
  y: 60,
  ease: "back.out"
}, "start+=3.75");

tl.from("#page1-img-3", {
  autoAlpha: 0,
  duration: 1.2,
  scale: 0.8,
  y: 60,
  ease: "back.out"
}, "start+=3.75");

const open = document.querySelector("#right-nav");
const close = document.querySelector("#overlay-close");

let firstOpen = true;

const tlClip = gsap.timeline({ paused: true });
tlClip.to("#overlay", {
    clipPath: "inset(0% 0% 0% 0%)",
    webkitClipPath: "inset(0% 0% 0% 0%)",
    duration: 1.5,
    autoAlpha: 1,
    ease: "power3.inOut"
}, "anim");

const split4 = new SplitText("#overlay-heading-1", { type: "chars" });
const split5 = new SplitText("#overlay-heading-2", { type: "chars" });

const tlExtra = gsap.timeline({ paused: true });
tlExtra
.from(split4.chars, {
    y: 60,
    autoAlpha: 0,
    duration: 0.8,
    stagger: { amount: 0.3, from: "start" },
    ease: "power2.out"
}, "anim+=0.8")
.from(split5.chars, {
    y: 80,
    autoAlpha: 0,
    duration: 0.8,
    stagger: { amount: 0.3, from: "start" },
    ease: "power2.out"
}, "anim+=1")
.to("#overlay-video", {
    clipPath: "circle(75% at center)",
    webkitClipPath: "circle(75% at center)",
    duration: 1.2,
    ease: "expoScale.out"
}, "anim+=1.2")
.from("#overlay-nav a", {
    y: -60,
    autoAlpha: 0,
    duration: 1,
    stagger: 0.15,
    ease: "back.out"
}, "anim+=.85")
.from("#left-link, #right-link", {
    x: -80,
    autoAlpha: 0,
    duration: 1.2,
    stagger: 0.3,
    ease: "power2.out"
}, "anim+=1")
.from("#overlay-emoji", {
    y: -80,
    autoAlpha: 0,
    scale: 0.5,
    rotate: 360,
    transformOrigin: "center center",
    ease: "sine.out"
}, "anim+=2");

const tl3 = gsap.timeline({ paused: true });
tl3.to("#overlay", {
    clipPath: "inset(0% 100% 0% 0%)",
    webkitClipPath: "inset(0% 100% 0% 0%)",
    duration: 1.5,
    autoAlpha: 1,
    ease: "power3.inOut"
}, "close");

open.addEventListener("click", () => {
    tlClip.restart();

    if (firstOpen) {
        tlExtra.restart();
        firstOpen = false;
    }
});

close.addEventListener("click", () => {
    tl3.restart();
});


    const cursor = document.querySelector("#cursor");
    let cursorVisible = false;

    document.addEventListener("mousemove", (e) => {
        if (!cursorVisible) {
            gsap.set(cursor, {
                x: e.clientX,
                y: e.clientY,
                autoAlpha: 1
            });
            cursorVisible = true;
        }
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 1,
            ease: "sine.out"
        });
    });
    gsap.to("#page2-container", {
        clipPath: "circle(75% at 50% 50%)",
        webkitClipPath: "circle(75% at 50% 50%)",
        duration: 1.3,
        ease: "power4.out",
        scrollTrigger: {
            trigger: "#page2-container",
            scroller: "body",
            start: "top 70%",
            end: "top -60%",
            scrub: 7,
            once: true
        }
    });
    gsap.to("#page2-heading-1", {
        clipPath: "inset(0% 0% 0% 0%)",
        webkitClipPath: "inset(0% 0% 0% 0%)",
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#page2-heading-1",
            scroller: "body",
            start: "top 70%",
            end: "top 40%",
            scrub: 2,
            once: true
        }
    });
    gsap.to("#page2-heading-2", {
        clipPath: "inset(0% 0% 0% 0%)",
        webkitClipPath: "inset(0% 0% 0% 0%)",
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#page2-heading-2",
            scroller: "body",
            start: "top 70%",
            end: "top 40%",
            scrub: 2,
            once: true
        }
    });
    gsap.to("#page2-heading-3", {
        clipPath: "inset(0% 0% 0% 0%)",
        webkitClipPath: "inset(0% 0% 0% 0%)",
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#page2-heading-3",
            scroller: "body",
            start: "top 70%",
            end: "top 40%",
            scrub: 2,
            once: true
        }
    });
    gsap.to("#page2-heading-4", {
        clipPath: "inset(0% 0% 0% 0%)",
        webkitClipPath: "inset(0% 0% 0% 0%)",
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#page2-heading-4",
            scroller: "body",
            start: "top 70%",
            end: "top 40%",
            scrub: 2,
            once: true
        }
    });
    gsap.to("#page2", {
        backgroundColor: "#FFF6DA",
        duration: 1,
        ease: "power4.inOut",
        scrollTrigger: {
            trigger: "#page2",
            scroller: "body",
            start: "top 10%",
            end: "bottom 70%",
            scrub: 3
        }
    });
    document.getElementById("heading-container-1").addEventListener("mouseenter", (e) => {
        gsap.to(cursor, {
            width: "300px",
            height: "300px",
            duration: 1,
            borderRadius: "0%",
            ease: "expo.out",
            mixBlendMode: "normal",
        })
        cursor.innerHTML = "<img src='Hover_img-1.jpg'/>"
    });
    document.getElementById("heading-container-1").addEventListener("mouseleave", (e) => {
        gsap.to(cursor, {
            width: "20px",
            height: "20px",
            duration: 1,
            borderRadius: "50%",
            ease: "expo.out",
            mixBlendMode: "difference"
        })
        cursor.innerHTML = ""
    });
    document.getElementById("heading-container-2").addEventListener("mouseenter", (e) => {
        gsap.to(cursor, {
            width: "300px",
            height: "300px",
            duration: 1,
            borderRadius: "0%",
            ease: "expo.out",
            mixBlendMode: "normal",
        })
        cursor.innerHTML = "<img src='Hover_img-3.png'/>"
    });
    document.getElementById("heading-container-2").addEventListener("mouseleave", (e) => {
        gsap.to(cursor, {
            width: "20px",
            height: "20px",
            duration: 1,
            borderRadius: "50%",
            ease: "expo.out",
            mixBlendMode: "difference"
        })
        cursor.innerHTML = ""
    });
    document.getElementById("heading-container-3").addEventListener("mouseenter", (e) => {
        gsap.to(cursor, {
            width: "300px",
            height: "300px",
            duration: 1,
            borderRadius: "0%",
            ease: "expo.out",
            mixBlendMode: "normal",
        })
        cursor.innerHTML = "<img src='Hover_img-4.png'/>"
    });
    document.getElementById("heading-container-3").addEventListener("mouseleave", (e) => {
        gsap.to(cursor, {
            width: "20px",
            height: "20px",
            duration: 1,
            borderRadius: "50%",
            ease: "expo.out",
            mixBlendMode: "difference"
        })
        cursor.innerHTML = ""
    });
    document.getElementById("heading-container-4").addEventListener("mouseenter", (e) => {
        gsap.to(cursor, {
            width: "300px",
            height: "300px",
            duration: 1,
            borderRadius: "0%",
            ease: "expo.out",
            mixBlendMode: "normal",
        })
        cursor.innerHTML = "<img src='Hover_img-2.png'/>"
    });
    document.getElementById("heading-container-4").addEventListener("mouseleave", (e) => {
        gsap.to(cursor, {
            width: "20px",
            height: "20px",
            duration: 1,
            borderRadius: "50%",
            ease: "expo.out",
            mixBlendMode: "difference"
        })
        cursor.innerHTML = ""
    });
    gsap.from("#page2-img-1", {
        autoAlpha: 0,
        y: 30,
        duration: 1.2,
        scale: 0.5,
        ease: "sine.inOut",
        scrollTrigger: {
            trigger: "#page2-img-1",
            scroller: "body",
            start: "top 80%",
            end: "top 70%",
            scrub: 2,
            once: true
        }
    });
    gsap.from("#page2-img-2", {
        autoAlpha: 0,
        y: -30,
        duration: 1.2,
        scale: 0.5,
        ease: "sine.inOut",
        scrollTrigger: {
            trigger: "#page2-img-2",
            scroller: "body",
            start: "top 90%",
            end: "top 80%",
            scrub: 2,
            once: true
        }
    });
    const path = document.querySelector("#page1-stroke path");      //SVG Stroke Animation
    const length = path.getTotalLength();

    path.style.strokeDasharray = length;
    path.style.strokeDashoffset = length;

    tl.to(path, {
        strokeDashoffset: 0,
        duration: 1.2,
        ease: "sine.out"
    }, "start+=3.6");

    const path2 = document.querySelector("#page1-stroke-2 path");
    const length2 = path2.getTotalLength();

    path2.style.strokeDasharray = length2;
    path2.style.strokeDashoffset = length2;

    tl.to(path2, {
        strokeDashoffset: 0,
        duration: 1.2,
        ease: "sine.out"
    }, "start+=3.8");

    gsap.to("#page1", {
        y: "20%",
        scale: 0.9,
        rotate: "4deg",
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
            trigger: "#page1",
            scroller: "body",
            start: "top top",
            end: "bottom 10%",
            scrub: true,
        }
    });

    let zoomTl = gsap.timeline({
        scrollTrigger: {
            trigger: "#page4",
            start: "top top",
            end: "bottom 20%",
            pin: true,
            ease: "power4.inOut",
            scrub: true
        }
    });
    zoomTl.to("#page4-heading-1", {
        scale: 35,
        ease: "power4.inOut"
    }, 0)

        .to("#page4-heading-1", {
            autoAlpha: 0,
            ease: "power2.out",
        }, 0.2);
    zoomTl.to("#page4-video", {
        top: "15%",
        borderRadius: "0vw",
        width: "97vw",
        height: "100vh"
    }, 0.1);
    gsap.to("#page5-heading", {
        left: "-100vw",
        duration: 1.5,
        ease: "none",
        scrollTrigger: {
            trigger: "#page5",
            scroller: "body",
            start: "top top",
            end: "bottom top",
            pin: true,
            scrub: 1.5
        }
    });
    const split2 = new SplitText("#page3-heading-1", { type: "chars" });

    gsap.from(split2.chars, {
        y: 150,
        autoAlpha: 0,
        ease: "expo.out",
        stagger: {
            amount: 0.8,
            from: "start"
        },
        duration: 1.4,
        scrollTrigger: {
            trigger: "#page3-heading-1",
            scroller: "body",
            start: "top 90%",
            end: "bottom 50%",
            scrub: 3,
            once: true
        }
    });

    document.getElementById("img-container-1").addEventListener("mouseenter", () => {
        gsap.to("#vid-container-1",{
            clipPath: "inset(0% 0% 0% 0%)",
            webkitClipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "power3.inOut"
        });
        gsap.to(cursor,{
            width: "12vw",
            height: "5.5vh",
            borderRadius: "5vw",
            duration: 0.7,
            backgroundColor: "black",
            mixBlendMode: "normal",
            color: "white",
            ease: "power4.out"
        });
        cursor.innerHTML = 'View More<i class="ri-arrow-right-up-line"></i>'
    });
    document.getElementById("img-container-1").addEventListener("mouseleave", () => {
        gsap.to("#vid-container-1",{
            clipPath: "inset(0% 100% 0% 0%)",
            webkitClipPath: "inset(0% 100% 0% 0%)",
            duration: 1,
            ease: "power3.inOut"
        });
        gsap.to(cursor,{
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            duration: 0.85,
            backgroundColor: "",
            mixBlendMode: "difference",
            color: "",
            ease: "power4.out"
        });
        cursor.innerHTML = ''
    });
    document.getElementById("img-container-2").addEventListener("mouseenter", () => {
        gsap.to("#vid-container-2",{
            clipPath: "circle(75% at center)",
            webkitClipPath: "circle(75% at center)",
            duration: 1.5,
            ease: "power3.inOut"
        });
        gsap.to(cursor,{
            width: "12vw",
            height: "5.5vh",
            borderRadius: "5vw",
            duration: 0.7,
            backgroundColor: "black",
            mixBlendMode: "normal",
            color: "white",
            ease: "power4.out",
            pointerEvents: "none"
        });
        cursor.innerHTML = 'View More<i class="ri-arrow-right-up-line"></i>'
    });
    document.getElementById("img-container-2").addEventListener("mouseleave", () => {
        gsap.to("#vid-container-2",{
            clipPath: "circle(0% at center)",
            webkitClipPath: "circle(0% at center)",
            duration: 1.3,
            ease: "power3.inOut"
        });
        gsap.to(cursor,{
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            duration: 0.7,
            backgroundColor: "",
            mixBlendMode: "difference",
            color: "",
            ease: "power4.out"
        });
        cursor.innerHTML = ""
    });
    document.getElementById("img-container-3").addEventListener("mouseenter", () => {
        gsap.to("#vid-container-3",{
            clipPath: "inset(0% 0% 0% 0%)",
            webkitClipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "power3.inOut"
        });
        gsap.to(cursor,{
            width: "12vw",
            height: "5.5vh",
            borderRadius: "5vw",
            duration: 0.7,
            backgroundColor: "black",
            mixBlendMode: "normal",
            color: "white",
            ease: "power4.out"
        });
        cursor.innerHTML = 'View More<i class="ri-arrow-right-up-line"></i>'
    });
    document.getElementById("img-container-3").addEventListener("mouseleave", () => {
        gsap.to("#vid-container-3",{
            clipPath: "inset(0% 0% 0% 100%)",
            webkitClipPath: "inset(0% 0% 0% 100%)",
            duration: 1,
            ease: "power3.inOut"
        });
        gsap.to(cursor,{
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            duration: 0.7,
            backgroundColor: "",
            mixBlendMode: "difference",
            color: "",
            ease: "power4.out"
        });
        cursor.innerHTML = ""
    });
    document.getElementById("img-container-4").addEventListener("mouseenter", () => {
        gsap.to("#vid-container-4",{
            clipPath: "inset(0% 0% 0% 0%)",
            webkitClipPath: "inset(0% 0% 0% 0%)",
            duration: 1.3,
            ease: "power3.inOut"
        });
        gsap.to(cursor,{
            width: "12vw",
            height: "5.5vh",
            borderRadius: "5vw",
            duration: 0.7,
            backgroundColor: "black",
            mixBlendMode: "normal",
            color: "white",
            ease: "power4.out"
        });
        cursor.innerHTML = 'View More<i class="ri-arrow-right-up-line"></i>'
    });
    document.getElementById("img-container-4").addEventListener("mouseleave", () => {
        gsap.to("#vid-container-4",{
            clipPath: "inset(0% 100% 0% 0%)",
            webkitClipPath: "inset(0% 100% 0% 0%)",
            duration: 1,
            ease: "power3.inOut"
        });
        gsap.to(cursor,{
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            duration: 0.7,
            backgroundColor: "",
            mixBlendMode: "difference",
            color: "",
            ease: "power4.out"
        });
        cursor.innerHTML = ""
    });
    document.getElementById("img-container-5").addEventListener("mouseenter", () => {
        gsap.to("#vid-container-5",{
            clipPath: "circle(75% at center)",
            webkitClipPath: "circle(75% at center)",
            duration: 1.5,
            ease: "power3.inOut"
        });
        gsap.to(cursor,{
            width: "12vw",
            height: "5.5vh",
            borderRadius: "5vw",
            duration: 0.7,
            backgroundColor: "black",
            mixBlendMode: "normal",
            color: "white",
            ease: "power4.out"
        });
        cursor.innerHTML = 'View More<i class="ri-arrow-right-up-line"></i>'
    });
    document.getElementById("img-container-5").addEventListener("mouseleave", () => {
        gsap.to("#vid-container-5",{
            clipPath: "circle(0% at center)",
            webkitClipPath: "circle(0% at center)",
            duration: 1.3,
            ease: "power3.inOut"
        });
        gsap.to(cursor,{
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            duration: 0.7,
            backgroundColor: "",
            mixBlendMode: "difference",
            color: "",
            ease: "power4.out"
        });
        cursor.innerHTML = ""
    });
    document.getElementById("img-container-6").addEventListener("mouseenter", () => {
        gsap.to("#vid-container-6",{
            clipPath: "inset(0% 0% 0% 0%)",
            webkitClipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "power3.inOut"
        });
        gsap.to(cursor,{
            width: "12vw",
            height: "5.5vh",
            borderRadius: "5vw",
            duration: 0.7,
            backgroundColor: "black",
            mixBlendMode: "normal",
            color: "white",
            ease: "power4.out"
        });
        cursor.innerHTML = 'View More<i class="ri-arrow-right-up-line"></i>'
    });
    document.getElementById("img-container-6").addEventListener("mouseleave", () => {
        gsap.to("#vid-container-6",{
            clipPath: "inset(0% 0% 0% 100%)",
            webkitClipPath: "inset(0% 0% 0% 100%)",
            duration: 1,
            ease: "power3.inOut"
        });
        gsap.to(cursor,{
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            duration: 0.7,
            backgroundColor: "",
            mixBlendMode: "difference",
            color: "",
            ease: "power4.out"
        });
        cursor.innerHTML = ""
    });
    gsap.to("#page6-img", {
        clipPath: "circle(75% at center)",
        webkitClipPath: "inset(75% at center)",
        duration: 1.2,
        ease: "sine.out",
        scrollTrigger: {
            trigger: "#page6-img",
            scroller: "body",
            start: "top 90%",
            end: "top -50%",
            scrub: 2,
            once: true
        }
    });
    const split6 = new SplitText("#page6-bottom-heading", { type: "chars" });
    gsap.from(split6.chars, {
        y: 120,
        autoAlpha: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "#page6-bottom-heading",
            scroller: "body",
            start: "top 70%",
            end: "bottom 270%",
            scrub: 7,
            once: true
        }
    });
    gsap.to("#page6-heading-2", {
        clipPath: "inset(0% 0% 0% 0%)",
        webkitClipPath: "inset(0% 0% 0% 0%)",
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
            trigger: "#page6-heading-1",
            scroller: "body",
            start: "top 70%",
            end: "top 60%",
            scrub: 3.5,
            once: true
        }
    });
    gsap.from("#page6-emoji", {
        y: -60,
        scale: 0.5,
        autoAlpha: 0,
        duration: 1.3,
        ease: "power2.out",
        scrollTrigger: {
            trigger: "#page6-emoji",
            scroller: "body",
            start: "top 90%",
            end: "top 60%",
            scrub: 5,
            once: true
        }
    });
    showTl = gsap.timeline({
        scrollTrigger: {
            trigger: "#page6-nav",
            scroller: "body",
            start: "top 90%",
            end: "bottom 60%",
            scrub: 1.5,
            once: true
        }
    });
    showTl.from("#page6-nav", {
        y: 40,
        scale: 0.5,
        autoAlpha: 0,
        stagger: 0.2,
        ease: "power4.out",
    }, "show");
    showTl.from("#page6-nav-2", {
        y: 40,
        scale: 0.5,
        autoAlpha: 0,
        stagger: 0.2,
        ease: "power4.out",
    }, "show+=0.2");
    showTl.from("#page6-nav-3", {
        y: 40,
        scale: 0.5,
        autoAlpha: 0,
        stagger: 0.2,
        ease: "power4.out",
    }, "show+=0.4");

  const navLinks = document.querySelectorAll("#overlay-nav a");

  navLinks.forEach((link) => {
    const originalText = link.textContent;

    link.addEventListener("mouseenter", () => {
    
      gsap.to(link, {
        backgroundColor: "yellow",
        color: "#003092",
        duration: 0.6,
        ease: "power3.out"
      });

      gsap.to(link, {
        scrambleText: {
          text: originalText,
          chars: "upperCase",
          speed: 0.6
        },
        duration: 1
      });
    });

    link.addEventListener("mouseleave", () => {
      gsap.to(link, {
        backgroundColor: "transparent",
        color: "#003092",
        duration: 0.6,
        ease: "power3.inOut"
      });

      gsap.to(link, {
        scrambleText: {
          text: originalText,
          chars: "symbols",
          speed: 0.6
        },
        duration: 0.8
      });
    });
  });
});