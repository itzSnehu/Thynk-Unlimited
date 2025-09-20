// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// NAVBAR
gsap.from(".navbar-brand", {
  duration: 1,
  y: -30,
  opacity: 0,
  ease: "power3.out"
});

gsap.from(".nav-link, .button", {
  duration: 1,
  opacity: 0,
  y: -20,
  stagger: 0.2,
  delay: 0.3,
  ease: "power2.out"
});

// HOME PAGE
gsap.from(".homeImage img", {
  duration: 1.2,
  opacity: 0,
  scale: 0.9,
  y: 50,
  ease: "power3.out"
});

gsap.from(".brief h2, .brief p, .brief .btn", {
  duration: 1,
  opacity: 0,
  y: 40,
  stagger: 0.3,
  delay: 0.5
});

gsap.from(".images img", {
  duration: 1,
  opacity: 0,
  y: 60,
  stagger: 0.2,
  delay: 1
});

// SERVICE PAGE 
gsap.from("#service h2, #service p", {
  scrollTrigger: "#service",
  duration: 1,
  opacity: 0,
  y: 50,
  stagger: 0.3
});

gsap.from(".threeCardImage .card", {
  scrollTrigger: ".threeCardImage",
  duration: 1,
  opacity: 0,
  y: 100,
  stagger: 0.3,
  ease: "back.out(1.7)"
});

// PRICING PAGE 
gsap.from("#pricing h2, #pricing p", {
  scrollTrigger: "#pricing",
  duration: 1,
  opacity: 0,
  y: 50,
  stagger: 0.3
});

gsap.from(".threePrice > div", {
  scrollTrigger: ".threePrice",
  duration: 1,
  opacity: 0,
  scale: 0.8,
  stagger: 0.3,
  ease: "elastic.out(1, 0.5)"
});

// FOOTER 
gsap.from("footer", {
  scrollTrigger: "footer",
  duration: 1.2,
  opacity: 0,
  y: 40
});


// BACKGROUND ANIMATION 
gsap.to("body", {
  backgroundColor: "#e8f5e9", 
  duration: 3,
  yoyo: true,
  repeat: -1,
  ease: "power1.inOut"
});


// BUTTON ENTRANCE ANIMATION 
gsap.from("button, .btn", {
  scrollTrigger: {
    trigger: "button, .btn",
    start: "top 90%"
  },
  duration: 1,
  opacity: 0,
  scale: 0.8,
  stagger: 0.2,
  ease: "back.out(1.7)"
});


// BUTTON HOVER EFFECT 

document.querySelectorAll("button, .btn").forEach((btn) => {
  btn.addEventListener("mouseenter", () => {
    gsap.to(btn, {
      scale: 1.1,
      boxShadow: "0px 4px 15px rgba(0,0,0,0.3)",
      duration: 0.3
    });
  });

  btn.addEventListener("mouseleave", () => {
    gsap.to(btn, {
      scale: 1,
      boxShadow: "none",
      duration: 0.3
    });
  });
});
