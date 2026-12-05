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

/* =========================================
   PAUSE BUTTON - STOP ANIMATIONS
========================================= */

(function () {
    function initEffectsToggle() {
        const hasEffects = document.querySelector(
            ".poem-effects-layer, [data-poem-effect]"
        );

        if (!hasEffects) {
            return;
        }

        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {
            return;
        }

        if (
            document.querySelector(
                ".archive-effects-toggle"
            )
        ) {
            return;
        }

        let paused = false;

        try {
            paused = localStorage.getItem(
                "archive-effects-paused"
            ) === "true";
        } catch (error) {

        }

        const button = document.createElement("button");

        button.type = "button";
        button.className = "archive-effects-toggle";

        function updateEffects() {
            document.documentElement.classList.toggle(
                "archive-effects-paused",
                paused
            );

            button.textContent = paused
                ? "▶ Resume Animations"
                : "⏸ Pause Animations";

                button.setAttribute(
                    "aria-label",
                    paused
                        ? "Resume poem animations"
                        : "Pause poem animations"
                );

                document.dispatchEvent(
                    new CustomEvent(
                        "archive:effects-change",
                        {
                            detail: { paused: paused }
                        }
                    )
                );
        }

        button.addEventListener("click", function () {

            paused = !paused;

            try {
                localStorage.setItem(
                    "archive-effects-paused",
                    String(paused)
                );
            } catch (error) {

            }

            updateEffects();
        });

        document.body.appendChild(button);

        updateEffects();
    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initEffectsToggle,
            { once: true }
        );
    } else {

        initEffectsToggle();

    }
})();

/* =========================================
   EFFECT 002 - THE THUNDERSTORM
========================================= */

(function () {

    function initStormPoem() {

        const page = document.querySelector(
            "body.storm-page"
        );

        if (!page) return;

        const rain = page.querySelector(".storm-rain");

        const ambient = page.querySelector(
            ".storm-ambient-flash"
        );

        const distantBolt = page.querySelector(
            ".storm-distant-bolt"
        );

        const impact = page.querySelector(
            ".storm-impact"
        );

        const bang = page.querySelector(
            '.poem-effect[data-effect="lightning"]'
        );

        if (!rain || !ambient || !distantBolt || !impact || !bang) {
            return;
        }

        if (rain.dataset.initialized === "true") {
            return;
        }

        rain.dataset.initialized = "true";

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const canAnimate = () =>
            !reducedMotion.matches &&
            !document.documentElement.classList.contains(
                "archive-effects-paused"
            );

        const count = window.innerWidth < 650 ? 32 : 62;

        for (let i = 0; i < count; i++) {
            const drop = document.createElement("span")

            drop.className = "storm-drop";

            drop.style.setProperty(
                "--x",
                `${Math.random() * 100}%`
            );

            drop.style.setProperty(
                "--length",
                `${12 + Math.random() * 28}px`
            );

            drop.style.setProperty(
                "--duration",
                `${1.2 + Math.random() * 1.2}s`
            );

            drop.style.setProperty(
                "--delay",
                `${-Math.random() * 3}s`
            );

            drop.style.setProperty(
                "--opacity",
                `${0.13 + Math.random() * 0.22}`
            );

            rain.appendChild(drop);
        }

        let ambientTimer = null;
        let impactTimer = null;

        let bangPlayed = false;
        let bangWaiting = false;
        let bangInRange = false;

        function clearImpact() {
            impact.classList.remove("is-active");

            page.classList.remove("storm-jolting");

            bang.classList.remove("is-struck");
        }

        function scheduleDistantLightning() {
            clearTimeout(ambientTimer);

            if (!canAnimate()) {
                return;
            }

            ambientTimer = setTimeout(() => {
                if(!canAnimate()) {
                    return;
                }

                const position = Math.random() > 0.5
                    ? 8 + Math.random() * 20
                    : 72 + Math.random() * 20;

                distantBolt.style.left = `${position}%`;

                const flip = Math.random() > 0.5 ? 1 : -1;

                distantBolt.style.transform =
                    `translateX(-50%) scaleX(${flip})`;

                ambient.classList.remove("is-active");
                distantBolt.classList.remove("is-active")

                void distantBolt.offsetWidth;

                ambient.classList.add("is-active");
                distantBolt.classList.add("is-active");

                setTimeout(() => {
                    ambient.classList.remove("is-active");
                    distantBolt.classList.remove("is-active");
                }, 850);

                scheduleDistantLightning();

            }, 9000 + Math.random() * 7500);

        }

        function playBang() {
            if (bangPlayed || !canAnimate()) {
                return;
            }

            bangPlayed = true;
            bangWaiting = false;

            impact.classList.add("is-active");

            page.classList.add("storm-jolting");

            bang.classList.add("is-struck");

            impactTimer = setTimeout(
                clearImpact,
                1900
            );

        }

        const bangObserver = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    bangInRange = entry.isIntersecting;

                    if (!bangInRange || bangPlayed) {
                        continue;
                    }

                    if (reducedMotion.matches) {
                        bangPlayed = true;

                        bangObserver.disconnect();

                    } else if (!canAnimate()) {
                        bangWaiting = true;

                    } else {
                        playBang();
                        
                        bangObserver.disconnect();

                    }

                }

            },

            {
                rootMargin: "-42% 0px -42% 0px",
                threshold: 0
            }

        );

        bangObserver.observe(bang);

        window.addEventListener("scroll", function() {
            if (bangPlayed || !canAnimate()) {
                return;
            }

            const rect = bang.getBoundingClientRect();

            const triggerTop = window.innerHeight * 0.30;
            const triggerBottom = window.innerHeight * 0.70;

            if (
                rect.top >= triggerTop &&
                rect.top <= triggerBottom
            ) {
                playBang();
                bangObserver.disconnect();
            }

        }, { passive: true }); 

        function onEffectsChange() {
            clearTimeout(ambientTimer);

            if (!canAnimate()) {
                ambient.classList.remove("is-active");
                distantBolt.classList.remove("is-active");

                clearTimeout(impactTimer);
                
                clearImpact();

                return;
            }

            scheduleDistantLightning();

            if (bangWaiting && bangInRange) {

                playBang();

                bangObserver.disconnect();

            }

        }

        document.addEventListener(
            "archive:effects-change",
            onEffectsChange
        );

        if(reducedMotion.addEventListener) {

            reducedMotion.addEventListener(
                "change",
                onEffectsChange
            );

        }

        scheduleDistantLightning();

    }

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initStormPoem,
            { once: true }
        );
    } else {

        initStormPoem();

    }

})();