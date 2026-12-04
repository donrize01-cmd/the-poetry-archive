"use strict";

/* =========================================
   EFFECT 001 — WITHER FEATHER
========================================= */

function initWitherFeather() {
    const field = document.querySelector(
        ".wither-feather-page .feather-field"
    );

    if (!field || field.children.length > 0) {
        return;
    }

    if (
        window.matchMedia &&
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {
        return;
    }

    const featherCount = 8;

    for (let i = 0; i < featherCount; i++) {
        const feather = document.createElement("span");
        feather.className = "feather";

        const size = 42 + Math.random() * 52;
        const left = 4 + Math.random() * 88;
        const delay = -Math.random() * 30;
        const fallDuration = 28 + Math.random() * 18;
        const opacity = 0.30 + Math.random() * 0.20;

        feather.style.left = `${left}%`;

        feather.style.setProperty(
            "--feather-size",
            `${size}px`
        );

        feather.style.setProperty(
            "--delay",
            `${delay}s`
        );

        feather.style.setProperty(
            "--fall-duration",
            `${fallDuration}s`
        );

        feather.style.setProperty(
            "--feather-opacity",
            opacity
        );

        field.appendChild(feather);

    }
}

if (document.readyState === "loading") {
    
    document.addEventListener(
        "DOMContentLoaded",
        initWitherFeather,
        { once: true }
    );

} else {
    initWitherFeather();
}