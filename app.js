document.addEventListener("DOMContentLoaded", () => {
    const fanBlades = document.getElementById("fan-blades");
    const fanHead = document.querySelector(".fan-head-assembly");

    // GSAP's svgOrigin (162, 260) prevents off-center wobbly rotation of SVG elements across all responsive sizes
    const bladeSpin = gsap.to(fanBlades, {
        rotation: 360,
        svgOrigin: "162 260",
        duration: 0.4,
        repeat: -1,
        ease: "none"
    });

    // Horizontal head oscillation
    gsap.to(fanHead, {
        rotationY: 12,
        svgOrigin: "162 260",
        duration: 8.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // Vertical pitch tilt oscillation
    gsap.to(fanHead, {
        rotationX: -1.5,
        svgOrigin: "162 260",
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // Dashoffset animate by 400 (80px dash + 320px gap) guarantees a seamless infinite looping cable pulse
    gsap.to("#power-pulse", {
        strokeDashoffset: 400,
        duration: 3.0,
        repeat: -1,
        ease: "none"
    });
});
