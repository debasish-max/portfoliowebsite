// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Animate each section on scroll
gsap.utils.toArray("section").forEach((sec) => {
  gsap.from(sec, {
    duration: 1,
    y: 100,
    opacity: 0,
    ease: "power3.out",
    scrollTrigger: {
      trigger: sec,
      start: "top 80%",   // animation starts when section is 80% visible
      toggleActions: "play none none reverse"
    }
  });
});

// Animate header (only once at load)
gsap.from("header", {
  duration: 1,
  y: -70,
  opacity: 0,
  ease: "power3.out"
});

// Animate paragraphs and links
gsap.utils.toArray("p, a").forEach((el) => {
  gsap.from(el, {
    duration: 0.8,
    y: 40,
    opacity: 0,
    ease: "power3.out",
    scrollTrigger: {
      trigger: el,
      start: "top 90%",
      toggleActions: "play none none reverse"
    }
  });
});

// Animate text elements (span, h1, h2, h3)
gsap.utils.toArray("span, h1, h2, h3").forEach((el) => {
  gsap.from(el, {
    duration: 0.8,
    x: 50,
    opacity: 0,
    ease: "power3.out",
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
      toggleActions: "play none none reverse"
    }
  });
});

// Animate images
gsap.utils.toArray("img").forEach((img) => {
  gsap.from(img, {
    duration: 1,
    y: 60,
    opacity: 0,
    ease: "power3.out",
    scrollTrigger: {
      trigger: img,
      start: "top 85%",
      toggleActions: "play none none reverse"
    }
  });
});

// Animate any specific element (like #first)
gsap.from("#first", {
  duration: 1,
  y: 50,
  opacity: 0,
  ease: "power3.out",
  scrollTrigger: {
    trigger: "#first",
    start: "top 90%",
    toggleActions: "play none none reverse"
  }
});
