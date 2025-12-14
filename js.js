let tl = gsap.timeline();

// Nav Animation
tl.from("nav .leftnav img, .right a, .right button", {
    opacity: 0,
    y: 30,
    delay: 0.5,
    stagger: 0.1, // Faster stagger
});

// Hero Content Animation
tl.from(".center img", {
    opacity: 0,
    y: 50,
    duration: 1
}, "-=0.5");

tl.from(".part1 p", {
    opacity: 0,
    y: 20, // Changed from x to y for cleaner look
    duration: 1
}, "-=0.5");

tl.from(".part2 h1", {
    opacity: 0,
    x: -100,
    duration: 0.7,
}, "-=0.5");

tl.from(".part2 h2", {
    opacity: 0,
    x: 100,
    duration: 0.9,
}, "-=0.7");

tl.from(".part2 p", {
    opacity: 0,
    y: 20,
    duration: 0.6,
});

tl.from("#btn1", {
    x: -50,
    opacity: 0,
    duration: 0.8,
}, "-=0.5");

tl.from("#btn2", {
    x: 50,
    opacity: 0,
    duration: 0.8,
}, "-=0.8");

// --- Fixed String Interaction ---
let line = document.querySelector(".line");
let svgPath = document.querySelector(".line svg path"); 
let initialPath = "M 10 50 Q 500 50 990 50";

line.addEventListener("mousemove", function(dets) {
    // We must calculate Y relative to the container, not the screen
    let rect = line.getBoundingClientRect();
    let relativeY = dets.clientY - rect.top;
    let relativeX = dets.clientX - rect.left;

    let path = `M 10 50 Q ${relativeX} ${relativeY} 990 50`;
    
    gsap.to(svgPath, {
        attr: {d: path},
        duration: 0.3,
        ease: "power3.out",
    });
});

line.addEventListener("mouseleave", function() {
    gsap.to(svgPath, {
        attr: {d: initialPath},
        duration: 1.5,
        ease: "elastic.out(1, 0.2)"
    });
});

// --- Scroll Trigger ---
tl.from(".about h1, .about p", {
    opacity: 0,
    y: 50,
    duration: 1,
    stagger: 0.2,
    scrollTrigger: {
        trigger: '.about',
        scroller: 'body',
        start: 'top 70%', // Triggers when about section hits 70% of view
        end: 'top 30%',
        scrub: 2,
    }
});