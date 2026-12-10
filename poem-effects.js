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

/* =========================================
   EFFECT 003 - ENCHANTINGS
========================================= */

function setupEnchantingsEffect() {
    const page = document.querySelector('.enchanted-page');
    if (!page) return;
    const layer = page.querySelector('.poem-effects-layer');
    if(!layer) return;
    if (page.dataset.enchantingsReady === 'true') return;

    page.dataset.enchantingsReady = 'true';

    const aura = document.createElement('div');
    aura.className = 'enchanting-aura';
    aura.setAttribute('aria-hidden', 'true');

    const field = document.createElement('div');
    field.className = 'enchanting-field';
    field.setAttribute('aria-hidden', 'true');

    layer.append(aura, field);

    const particleCount = window.innerWidth < 768 ? 16 : 28;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('span');
        particle.className = 'enchant-particle';
        seedEnchantParticle(particle, true);
        field.appendChild(particle);
    }

    const sparkleInterval = setInterval(() => {
        if (document.documentElement.classList.contains('archive-effects-paused')) return;

        const particles = field.querySelectorAll('.enchant-particle');
        if (!particles.length) return;

        const particle = particles[Math.floor(Math.random() * particles.length)];
        particle.classList.remove('sparkle');
        void particle.offsetWidth;
        particle.classList.add('sparkle');

        setTimeout(() => {
            particle.classList.remove('sparkle');
        }, 1200);
    }, 1600);

    page._enchantingsSparkleInterval = sparkleInterval;
    initEnchantingsTear(page, layer);
}

function seedEnchantParticle(particle, initial = false) {
    const rand = (min, max) => 
        Math.random() * (max - min) + min;

    const floatDuration = rand(26, 42)

    particle.style.setProperty(
        '--left', 
        `${rand(2, 98).toFixed(2)}vw`
    );

    particle.style.setProperty(
        '--top', 
        `${rand(6, 96).toFixed(2)}vh`
    );

    particle.style.setProperty(
        '--size', 
        `${rand(4, 10).toFixed(2)}px`
    );
    
    particle.style.setProperty(
        '--opacity', 
        `${rand(0.25, 0.85).toFixed(2)}`
    );
    
    particle.style.setProperty(
        '--drift-x', 
        `${rand(-40, 40).toFixed(2)}px`
    );

    particle.style.setProperty(
        '--float-duration', 
        `${floatDuration.toFixed(2)}s`
    );

    particle.style.setProperty(
        '--twinkle-duration', 
        `${rand(2.4, 4.8).toFixed(2)}s`
    );

    particle.style.setProperty(
        '--float-delay', 
        initial
            ? `${rand(-floatDuration, 0).toFixed(2)}s`
            : '0s'
    );

    particle.style.setProperty(
        '--twinkle-delay', 
        initial
            ? `${rand(-4.8, 0).toFixed(2)}s`
            : '0s'
    );
}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        setupEnchantingsEffect,
        { once: true }
    );

} else {
    setupEnchantingsEffect();
}

function initEnchantingsTear(page, layer) {

    const trigger = page.querySelector(
        ".enchant-tear-trigger"
    );

    if (!trigger) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    const tearEffect = document.createElement("div");

    tearEffect.className = "enchant-tear-effect";
    tearEffect.setAttribute("data-poem-effect", "tear");
    tearEffect.setAttribute("aria-hidden", "true");

    const drop = document.createElement("span");

    drop.className = "enchant-tear-drop";

    drop.innerHTML = `
        <svg
            class="enchant-tear-art"
            viewBox="0 0 36 56"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <defs>
                <linearGradient
                    id="enchant-tear-fill"
                    x1="0%" y1="0%"
                    x2="80%" y2="100%"
                >
                    <stop
                        offset="0%"
                        stop-color="#ffffff"
                        stop-opacity="0.95"
                    />
                    <stop
                        offset="45%"
                        stop-color="#dfcaff"
                        stop-opacity="0.75"
                    />
                    <stop
                        offset="100%"
                        stop-color="#8079ce"
                        stop-opacity="0.4"
                    />
                </linearGradient>
            </defs>

            <path
                d="
                    M 18 2
                    C 15 12, 7 24, 5 34
                    C 2 46, 9 54, 18 54
                    C 27 54, 34 46, 31 34
                    C 29 24, 21 12, 18 2
                    Z
                "
                fill="url(#enchant-tear-fill)"
                stroke="#f9eaff"
                stroke-opacity="0.75"
                stroke-width="1.1"
            />

            <path
                d="M 12 31 C 9 36, 9 43, 13 47"
                fill="none"
                stroke="#ffffff"
                stroke-opacity="0.7"
                stroke-width="2"
                stroke-linecap="round"
            />

            <ellipse
                cx="23"
                cy="45"
                rx="6"
                ry="4"
                fill="#ffffff"
                opacity="0.12"
            />
        </svg>
    `;

    tearEffect.appendChild(drop);

    const fragments = [
        [-38, -18],
        [-18, -34],
        [14, -30],
        [34, -12],
        [-30, 14],
        [22, 18]
    ];

    fragments.forEach(([x, y]) => {

        const spark = document.createElement("span");

        spark.className = "enchant-tear-spark";

        spark.style.setProperty("--spark-x", `${x}px`);
        spark.style.setProperty("--spark-y", `${y}px`);

        tearEffect.appendChild(spark);
    });

    page.appendChild(tearEffect);

    let played = false;
    let inView = false;

    function canPlay() {
        return (
            !reducedMotion.matches &&
            !document.documentElement.classList.contains(
                "archive-effects-paused"
            )
        );
    }

    function playTear() {

        if (played || !canPlay()) return;

        played = true;

        tearEffect.classList.add("is-active");

        observer.disconnect();
    }

    const observer = new IntersectionObserver(
        (entries) => {

            for (const entry of entries) {

                inView = entry.isIntersecting;

                if (inView) {
                    playTear();
                }
            }

        },
        {
            rootMargin: "-35% 0px -35% 0px",
            threshold: 0
        }
    );

    observer.observe(trigger);

    document.addEventListener(
        "archive:effects-change",
        () => {

            if (!played && inView) {
                playTear();
            }

        }
    );

    drop.addEventListener("animationend", (event) => {

        if (event.animationName === "enchant-tear-fall") {
            tearEffect.classList.remove("is-active");
        }

    });
}

/* =========================================
   EFFECT 004 - CANARY LOVING
========================================= */

function initCanaryLoveMotes() {
    const page = document.querySelector(
        ".canary-heartbeat-page"
    );

    if (!page) return;

    const layer = page.querySelector(
        ".poem-effects-layer"
    );

    if (!layer) return;

    if (layer.querySelector(".canary-love-motes")) {
        return;
    }

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {
        return;
    }

    const field = document.createElement("div");

    field.className = "canary-love-motes";
    field.setAttribute("aria-hidden", "true");

    layer.appendChild(field);

    const count = window.innerWidth < 768 ? 7 : 14;

    const rand = (min, max) =>
        Math.random() * (max - min) + min;

    for (let i = 0; i < count; i++) {
        const mote = document.createElement("span");

        mote.className = "canary-love-mote";

        const driftDuration = rand(18, 32);
        const glowDuration = rand(3, 6);

        mote.style.setProperty(
            "--mote-x",
            `${rand(4, 96).toFixed(2)}%`
        );

        mote.style.setProperty(
            "--mote-y",
            `${rand(5, 95).toFixed(2)}%`
        );

        mote.style.setProperty(
            "--mote-size",
            `${rand(5, 12).toFixed(2)}px`
        );

        mote.style.setProperty(
            "--mote-drift-x",
            `${rand(-24, 24).toFixed(2)}px`
        );

        mote.style.setProperty(
            "--mote-drift-y",
            `${rand(-35, -10).toFixed(2)}px`
        );

        mote.style.setProperty(
            "--mote-drift-duration",
            `${driftDuration.toFixed(2)}s`
        );

        mote.style.setProperty(
            "--mote-glow-duration",
            `${glowDuration.toFixed(2)}s`
        );

        mote.style.setProperty(
            "--mote-drift-delay",
            `${rand(-driftDuration, 0).toFixed(2)}s`
        );

        mote.style.setProperty(
            "--mote-glow-delay",
            `${rand(-glowDuration, 0).toFixed(2)}s`
        );

        field.appendChild(mote);
    }
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initCanaryLoveMotes,
        { once: true }
    );
} else {
    initCanaryLoveMotes();
}

function initCanaryLoveEmotions() {
    const page = document.querySelector(
        "body.canary-heartbeat-page"
    );

    if (!page) return;

    const markers = Array.from(
        page.querySelectorAll(
            ".poem-body [data-canary-phase]"
        )
    );

    if (!markers.length) return;

    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {
        return;
    }

    let updateScheduled = false;

    function updateEmotionalState() {
        updateScheduled = false;

        if (document.documentElement.classList.contains(
            "archife-effects-paused"
        )) {
            return;
        }

        const readingPoint = window.innerHeight * 0.55;

        let currentPhase = "tender";

        for (const marker of markers) {
            const rect = marker.getBoundingClientRect();

            const triggerPoint = 
                marker.dataset.canaryPhase === "final"
                ? window.innerHeight * 0.90
                : readingPoint;

            if (rect.top <= readingPoint) {
                currentPhase = marker.dataset.canaryPhase;
            } else {
                break;
            }
        }

        if (page.dataset.canaryPhase !== currentPhase) {
            page.dataset.canaryPhase = currentPhase;
        }
    }

    function scheduleUpdate() {
        if (updateScheduled) return;

        updateScheduled = true;

        requestAnimationFrame(updateEmotionalState);
    }

    window.addEventListener(
        "scroll",
        scheduleUpdate,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        scheduleUpdate
    );

    window.addEventListener(
        "pageshow",
        scheduleUpdate
    );

    document.addEventListener(
        "archive:effects-change",
        scheduleUpdate
    );

    scheduleUpdate();
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initCanaryLoveEmotions,
        { once: true }
    );
} else {
    initCanaryLoveEmotions
}