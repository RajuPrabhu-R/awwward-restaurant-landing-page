gsap.registerPlugin(ScrollTrigger);

        // 1. Lenis Smooth Scroll
        const lenis = new Lenis({
            duration: 1.3,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            wheelMultiplier: 1.1,
            touchMultiplier: 1.5
        });

        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((time) => lenis.raf(time * 1000));
        gsap.ticker.lagSmoothing(0);

        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener("click", (e) => {
                const targetId = anchor.getAttribute("href");
                if (targetId.length > 1) {
                    e.preventDefault();
                    lenis.scrollTo(targetId);
                }
            });
        });

        document.getElementById("discoverBtn").addEventListener("click", () => lenis.scrollTo("#menu"));
        document.getElementById("backToTop").addEventListener("click", () => lenis.scrollTo(0));

        // Tilted Sticky-Note Menu Toggle
        const menuToggleBtn = document.getElementById("menuToggleBtn");
        const stickyNavCard = document.getElementById("stickyNavCard");
        let isStickyOpen = false;

        function toggleStickyMenu() {
            isStickyOpen = !isStickyOpen;
            menuToggleBtn.textContent = isStickyOpen ? "Close" : "Menu";
            gsap.to(stickyNavCard, {
                y: isStickyOpen ? "0%" : "-130%",
                rotation: isStickyOpen ? -6 : -12,
                duration: 0.55,
                ease: isStickyOpen ? "back.out(1.4)" : "power3.in"
            });
        }

        menuToggleBtn.addEventListener("click", toggleStickyMenu);
        document.querySelectorAll(".sticky-link").forEach((link) => {
            link.addEventListener("click", () => {
                if (isStickyOpen) toggleStickyMenu();
            });
        });

        // Live Kuala Lumpur Time
        function updateKLTime() {
            const now = new Date();
            const options = { timeZone: "Asia/Kuala_Lumpur", hour: "2-digit", minute: "2-digit", hour12: true };
            document.getElementById("klTime").textContent = now.toLocaleTimeString("en-MY", options);
        }
        updateKLTime();
        setInterval(updateKLTime, 15000);

        // 2. Dual-Layer Magnetic Cursor
        const dot = document.getElementById("cursorDot");
        const ring = document.getElementById("cursorRing");

        const dotX = gsap.quickTo(dot, "left", { duration: 0.08, ease: "power3" });
        const dotY = gsap.quickTo(dot, "top", { duration: 0.08, ease: "power3" });
        const ringX = gsap.quickTo(ring, "left", { duration: 0.35, ease: "power3" });
        const ringY = gsap.quickTo(ring, "top", { duration: 0.35, ease: "power3" });

        window.addEventListener("mousemove", (e) => {
            dotX(e.clientX);
            dotY(e.clientY);
            ringX(e.clientX);
            ringY(e.clientY);
        });

        document.querySelectorAll(".topas-card").forEach((card) => {
            card.addEventListener("mouseenter", () => {
                ring.classList.add("is-expanded");
                ring.textContent = card.dataset.cursor || "DETAILS";
                gsap.to(dot, { scale: 0, duration: 0.2 });
            });
            card.addEventListener("mouseleave", () => {
                ring.classList.remove("is-expanded");
                ring.textContent = "";
                gsap.to(dot, { scale: 1, duration: 0.2 });
            });
        });

        document.querySelectorAll("a, button").forEach((el) => {
            el.addEventListener("mouseenter", () => ring.classList.add("is-link"));
            el.addEventListener("mouseleave", () => ring.classList.remove("is-link"));
        });

        // 3. Preloader + Hero Split Entrance
        const counterEl = document.getElementById("counter");
        const countObj = { val: 0 };

        gsap.timeline()
            .to(countObj, {
                val: 100,
                duration: 1.2,
                ease: "power2.inOut",
                onUpdate: () => (counterEl.textContent = Math.floor(countObj.val) + "%")
            })
            .to(".preloader", { yPercent: -100, duration: 0.85, ease: "expo.inOut" })
            .from("#heroBadge", {
                scale: 0.4,
                rotation: -45,
                opacity: 0,
                duration: 1,
                ease: "back.out(1.6)"
            }, "-=0.5")
            .from(".hero-line", {
                yPercent: 110,
                duration: 0.9,
                stagger: 0.14,
                ease: "power4.out"
            }, "-=0.75")
            .from(".reveal-up", {
                y: 20,
                opacity: 0,
                duration: 0.7,
                ease: "power3.out"
            }, "-=0.55");

        // 4. Bar-Topas Pinned Horizontal Menu Scroll
        const track = document.getElementById("horizontalTrack");

        /* function getScrollAmount() {
            return -(track.scrollWidth - window.innerWidth + 110);
        } */

        gsap.to(track, {
            x: () => -(track.scrollWidth - window.innerWidth + 110),
            ease: "none",
            force3D: true,
            scrollTrigger: {
                trigger: ".topas-menu-section",
                start: "top top",
                end: () => `+=${track.scrollWidth - window.innerWidth}`,
                pin: true,
                scrub: 0.5,
                anticipatePin: 1,
                invalidateOnRefresh: true
            }
        });

        // 5. Corner Ingredients Parallax & Footer Reveal
        gsap.to(".corner-ing", {
            yPercent: -25,
            rotation: 18,
            ease: "none",
            scrollTrigger: {
                trigger: ".anatomy-section",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });

        gsap.from("#footerWordmark", {
            yPercent: 60,
            opacity: 0,
            duration: 1.1,
            ease: "power4.out",
            scrollTrigger: {
                trigger: ".awwwards-footer",
                start: "top 75%"
            }
        });

        // 6. Dish Details Modal
        const modalBackdrop = document.getElementById("dishModalBackdrop");
        const dishModal = document.getElementById("dishModal");

        const modalTl = gsap.timeline({ paused: true });
        modalTl
            .to(modalBackdrop, { opacity: 1, pointerEvents: "auto", duration: 0.3 })
            .to(dishModal, { y: 0, scale: 1, duration: 0.5, ease: "back.out(1.4)" }, "-=0.15");

        document.querySelectorAll(".topas-card").forEach((card) => {
            card.addEventListener("click", () => {
                document.getElementById("modalTitle").textContent = card.dataset.title;
                document.getElementById("modalOrigin").textContent = card.dataset.origin;
                document.getElementById("modalPrice").textContent = card.dataset.price;
                document.getElementById("modalImg").src = card.dataset.img;
                document.getElementById("modalDesc").textContent = card.dataset.desc;
                document.getElementById("modalIngredients").textContent = card.dataset.ingredients;
                document.getElementById("modalPairing").textContent = card.dataset.pairing;

                lenis.stop();
                modalTl.play();
            });
        });

        function closeDishModal() {
            modalTl.reverse();
            lenis.start();
        }

        document.getElementById("closeDishModal").addEventListener("click", closeDishModal);
        modalBackdrop.addEventListener("click", (e) => {
            if (e.target === modalBackdrop) closeDishModal();
        });

        document.getElementById("modalReserveBtn").addEventListener("click", () => {
            modalTl.reverse();
            drawerTl.play();
        });

        // 7. Reservation Drawer
        const backdrop = document.getElementById("drawerBackdrop");
        const panel = document.getElementById("drawerPanel");

        const drawerTl = gsap.timeline({ paused: true });
        drawerTl
            .to(backdrop, { opacity: 1, pointerEvents: "auto", duration: 0.35 })
            .to(panel, { x: "0%", duration: 0.65, ease: "expo.out" }, "-=0.2")
            .from(".drawer-item", {
                x: 35,
                opacity: 0,
                duration: 0.45,
                stagger: 0.07,
                ease: "power3.out"
            }, "-=0.35");

        document.querySelectorAll(".open-drawer").forEach((btn) => {
            btn.addEventListener("click", () => {
                lenis.stop();
                drawerTl.play();
            });
        });

        function closeReservationDrawer() {
            drawerTl.reverse();
            lenis.start();
        }

        document.getElementById("closeDrawer").addEventListener("click", closeReservationDrawer);
        backdrop.addEventListener("click", closeReservationDrawer);

        document.querySelectorAll(".guest-pill").forEach((pill) => {
            pill.addEventListener("click", () => {
                document.querySelectorAll(".guest-pill").forEach((p) => p.classList.remove("active"));
                pill.classList.add("active");
            });
        });

        document.getElementById("bookingForm").addEventListener("submit", (e) => {
            e.preventDefault();
            const toast = document.getElementById("bookingToast");
            toast.style.display = "block";
            gsap.fromTo(toast, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 });
        });