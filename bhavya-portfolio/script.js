const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }));
}

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a[href^='#']");
const activeObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => activeObserver.observe(section));

document.getElementById("year").textContent = new Date().getFullYear();


// Expand the projects list after the first three featured projects.
const showMoreButton = document.getElementById("show-more-projects");
if (showMoreButton) {
  showMoreButton.addEventListener("click", () => {
    const hiddenProjects = document.querySelectorAll(".project-hidden");
    hiddenProjects.forEach(project => {
      project.classList.remove("project-hidden");
      // Trigger the existing reveal treatment for newly displayed cards.
      requestAnimationFrame(() => project.classList.add("visible"));
    });
    showMoreButton.setAttribute("aria-expanded", "true");
    showMoreButton.innerHTML = 'All Projects Shown <span aria-hidden="true">✓</span>';
    showMoreButton.disabled = true;
  });
}


// Expand the certificates list after the first six certificates.
const showMoreCertificatesButton = document.getElementById("show-more-certificates");
if (showMoreCertificatesButton) {
    showMoreCertificatesButton.addEventListener("click", () => {
        const hiddenCertificates = document.querySelectorAll(".cert-hidden");
        hiddenCertificates.forEach(certificate => {
            certificate.classList.remove("cert-hidden");
            // Show newly revealed certificates with the existing reveal animation.
            requestAnimationFrame(() => {
                certificate.classList.add("visible");
            });
        });
        showMoreCertificatesButton.setAttribute("aria-expanded", "true");
        showMoreCertificatesButton.innerHTML =
            'All Certificates Shown <span aria-hidden="true">✓</span>';
        showMoreCertificatesButton.disabled = true;
    });
}

// ==========================================
// LINKEDIN RECOMMENDATIONS - SHOW MORE
// ==========================================

const showMoreRecommendations = document.getElementById(
    "show-more-recommendations"
);

if (showMoreRecommendations) {

    showMoreRecommendations.addEventListener("click", function () {

        // Find all hidden recommendation cards
        const hiddenRecommendations = document.querySelectorAll(
            ".recommendation-hidden"
        );

        // Display each hidden card
        hiddenRecommendations.forEach(function (card) {

            card.classList.remove("recommendation-hidden");

            // Activate the existing reveal animation
            card.classList.add("visible");

        });

        // Update button accessibility information
        showMoreRecommendations.setAttribute(
            "aria-expanded",
            "true"
        );

        // Update button text
        showMoreRecommendations.innerHTML =
            'All Recommendations Shown <span>✓</span>';

        // Disable button after all cards are displayed
        showMoreRecommendations.disabled = true;

    });

}