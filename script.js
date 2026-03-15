document.addEventListener("DOMContentLoaded", function () {
	var circles = document.querySelectorAll(".hero-img .circle");
	var phoneRingBtn = document.getElementById("phoneRingBtn");
	var revealSections = document.querySelectorAll(".reveal-on-scroll");
	var navHome = document.getElementById("navHome");
	var navServices = document.getElementById("navServices");
	var navAbout = document.getElementById("navAbout");
	var navFacilities = document.getElementById("navFacilities");
	var navContact = document.getElementById("navContact");
	var navFaq = document.getElementById("navFaq");
	var servicesAnchorSection = document.getElementById("our-services");
	var aboutAnchorSection = document.getElementById("about-us");
	var facilitiesAnchorSection = document.getElementById("facilities");
	var contactAnchorSection = document.getElementById("contact-us");
	var faqAnchorSection = document.getElementById("faqs");
	var facilityCards = document.querySelectorAll(".facility-card");
	var facilitiesTrack = document.querySelector(".facilities-track");
	var facilitiesDirLeftBtn = document.getElementById("facilitiesDirLeft");
	var facilitiesDirRightBtn = document.getElementById("facilitiesDirRight");
	var facilityModal = document.getElementById("facilityModal");
	var facilityModalImg = document.getElementById("facilityModalImg");
	var facilityModalTitle = document.getElementById("facilityModalTitle");
	var facilityModalDesc = document.getElementById("facilityModalDesc");
	var facilityModalCloseItems = document.querySelectorAll("[data-modal-close]");
	var ringIntervalId;
	var ringTimeoutId;

	circles.forEach(function (circle, index) {
		setTimeout(function () {
			circle.classList.add("is-animate");
		}, index * 120);
	});

	if (revealSections.length) {
		if ("IntersectionObserver" in window) {
			var revealObserver = new IntersectionObserver(
				function (entries) {
					entries.forEach(function (entry) {
						if (!entry.isIntersecting) {
							return;
						}

						entry.target.classList.add("is-visible");
						revealObserver.unobserve(entry.target);
					});
				},
				{ threshold: 0.22 }
			);

			revealSections.forEach(function (section) {
				revealObserver.observe(section);
			});
		} else {
			revealSections.forEach(function (section) {
				section.classList.add("is-visible");
			});
		}
	}

	function setActiveNav(target) {
		if (navHome) {
			navHome.classList.remove("active");
		}
		if (navServices) {
			navServices.classList.remove("active");
		}
		if (navAbout) {
			navAbout.classList.remove("active");
		}
		if (navFacilities) {
			navFacilities.classList.remove("active");
		}
		if (navContact) {
			navContact.classList.remove("active");
		}
		if (navFaq) {
			navFaq.classList.remove("active");
		}

		if (target) {
			target.classList.add("active");
		}
	}

	var navLockUntil = 0;
	var navScrollTicking = false;

	function updateHeaderActiveState() {
		if (!navHome || !navServices || !servicesAnchorSection) {
			return;
		}

		var stickyOffset = 170;
		var scrollProbe = window.scrollY + stickyOffset;
		var servicesStart =
			servicesAnchorSection.getBoundingClientRect().top + window.scrollY;
		var aboutStart = aboutAnchorSection
			? aboutAnchorSection.getBoundingClientRect().top + window.scrollY - 40
			: Number.POSITIVE_INFINITY;
		var facilitiesStart = facilitiesAnchorSection
			? facilitiesAnchorSection.getBoundingClientRect().top + window.scrollY - 60
			: Number.POSITIVE_INFINITY;
		var contactStart = contactAnchorSection
			? contactAnchorSection.getBoundingClientRect().top + window.scrollY - 80
			: Number.POSITIVE_INFINITY;
		var faqStart = faqAnchorSection
			? faqAnchorSection.getBoundingClientRect().top + window.scrollY - 80
			: Number.POSITIVE_INFINITY;

		if (scrollProbe >= faqStart && navFaq) {
			setActiveNav(navFaq);
		} else if (scrollProbe >= contactStart && navContact) {
			setActiveNav(navContact);
		} else if (scrollProbe >= facilitiesStart && navFacilities) {
			setActiveNav(navFacilities);
		} else if (scrollProbe >= aboutStart && navAbout) {
			setActiveNav(navAbout);
		} else if (scrollProbe >= servicesStart) {
			setActiveNav(navServices);
		} else {
			setActiveNav(navHome);
		}
	}

	function onNavScroll() {
		if (Date.now() < navLockUntil) {
			return;
		}

		if (navScrollTicking) {
			return;
		}

		navScrollTicking = true;
		window.requestAnimationFrame(function () {
			navScrollTicking = false;
			updateHeaderActiveState();
		});
	}

	function lockAndSetActive(target) {
		setActiveNav(target);
		navLockUntil = Date.now() + 900;
	}

	if (navHome) {
		navHome.addEventListener("click", function () {
			lockAndSetActive(navHome);
		});
	}

	if (navServices) {
		navServices.addEventListener("click", function () {
			lockAndSetActive(navServices);
		});
	}

	if (navAbout) {
		navAbout.addEventListener("click", function () {
			lockAndSetActive(navAbout);
		});
	}

	if (navFacilities) {
		navFacilities.addEventListener("click", function () {
			lockAndSetActive(navFacilities);
		});
	}

	if (navContact) {
		navContact.addEventListener("click", function () {
			lockAndSetActive(navContact);
		});
	}

	if (navFaq) {
		navFaq.addEventListener("click", function () {
			lockAndSetActive(navFaq);
		});
	}

	window.addEventListener("scroll", onNavScroll);
	window.addEventListener("resize", updateHeaderActiveState);
	updateHeaderActiveState();

	function setFacilitiesDirection(direction) {
		if (!facilitiesTrack) {
			return;
		}

		var isRight = direction === "right";
		facilitiesTrack.classList.toggle("is-reverse", isRight);

		if (facilitiesDirLeftBtn) {
			facilitiesDirLeftBtn.classList.toggle("is-active", !isRight);
			facilitiesDirLeftBtn.setAttribute("aria-pressed", (!isRight).toString());
		}

		if (facilitiesDirRightBtn) {
			facilitiesDirRightBtn.classList.toggle("is-active", isRight);
			facilitiesDirRightBtn.setAttribute("aria-pressed", isRight.toString());
		}
	}

	if (facilitiesDirLeftBtn) {
		facilitiesDirLeftBtn.addEventListener("click", function () {
			setFacilitiesDirection("left");
		});
	}

	if (facilitiesDirRightBtn) {
		facilitiesDirRightBtn.addEventListener("click", function () {
			setFacilitiesDirection("right");
		});
	}

	setFacilitiesDirection("left");

	function openFacilityModal(card) {
		if (!facilityModal || !facilityModalImg || !facilityModalTitle || !facilityModalDesc) {
			return;
		}

		var title = card.getAttribute("data-title") || "Facility";
		var image = card.getAttribute("data-image") || "";
		var description = card.getAttribute("data-description") || "";

		facilityModalImg.setAttribute("src", image);
		facilityModalImg.setAttribute("alt", title);
		facilityModalTitle.textContent = title;
		facilityModalDesc.textContent = description;

		facilityModal.classList.add("is-open");
		facilityModal.setAttribute("aria-hidden", "false");
		document.body.classList.add("modal-open");
	}

	function closeFacilityModal() {
		if (!facilityModal) {
			return;
		}

		facilityModal.classList.remove("is-open");
		facilityModal.setAttribute("aria-hidden", "true");
		document.body.classList.remove("modal-open");
	}

	facilityCards.forEach(function (card) {
		card.addEventListener("click", function () {
			openFacilityModal(card);
		});
	});

	facilityModalCloseItems.forEach(function (item) {
		item.addEventListener("click", closeFacilityModal);
	});

	document.addEventListener("keydown", function (event) {
		if (event.key === "Escape") {
			closeFacilityModal();
		}
	});

	if (!phoneRingBtn) {
		return;
	}

	// Back to top button
	var backToTopBtn = document.getElementById("backToTop");

	if (backToTopBtn) {
		window.addEventListener("scroll", function () {
			if (window.scrollY > 320) {
				backToTopBtn.classList.add("show");
			} else {
				backToTopBtn.classList.remove("show");
			}
		});

		backToTopBtn.addEventListener("click", function () {
			window.scrollTo({ top: 0, behavior: "smooth" });
		});
	}

	function triggerRing() {
		phoneRingBtn.classList.remove("ringing");
		void phoneRingBtn.offsetWidth;
		phoneRingBtn.classList.add("ringing");

		ringTimeoutId = setTimeout(function () {
			phoneRingBtn.classList.remove("ringing");
		}, 950);
	}

	triggerRing();
	ringIntervalId = setInterval(triggerRing, 4000);

	phoneRingBtn.addEventListener("click", function () {
		clearInterval(ringIntervalId);
		clearTimeout(ringTimeoutId);
		phoneRingBtn.classList.remove("ringing");
	});
});
