const projects = [
  {
    title: "Job Tracker Application",
    description:
      "A web application built with Python, Flask, and MySQL to manage companies, jobs, contacts, and applications.",
    technologies: "Python, Flask, MySQL",
  },
  {
    title: "Java Programming Projects",
    description:
      "Programming assignments demonstrating object-oriented programming, inheritance, and file handling.",
    technologies: "Java, Object-Oriented Programming",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "A responsive website created to showcase my education, technical skills, and projects.",
    technologies: "HTML, CSS, JavaScript",
  },
];

function displayProjects(projectList) {
  const gallery = document.getElementById("project-gallery");

  for (let i = 0; i < projectList.length; i++) {
    const project = projectList[i];

    const projectCard = document.createElement("div");
    projectCard.classList.add("project-card");

    projectCard.innerHTML = `
            <h2>${project.title}</h2>
            <p>${project.description}</p>
            <p><strong>Technologies:</strong> ${project.technologies}</p>
        `;

    gallery.appendChild(projectCard);
  }
}

const projectJSON = JSON.stringify(projects);

localStorage.setItem("portfolioProjects", projectJSON);

const savedProjects = JSON.parse(localStorage.getItem("portfolioProjects"));

displayProjects(savedProjects);

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    themeButton.textContent = "Switch to Dark Mode";
  } else {
    themeButton.textContent = "Switch to Light Mode";
  }
});

const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (contactForm.checkValidity()) {
    feedback.textContent =
      "Thank you! Your message was submitted successfully.";
    feedback.className = "success";

    contactForm.reset();
  } else {
    feedback.textContent = "Please complete all required fields correctly.";
    feedback.className = "error";

    contactForm.reportValidity();
  }
});

const menuButton = document.getElementById("menu-toggle");
const navigationLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", function () {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";

  menuButton.setAttribute("aria-expanded", !isExpanded);
  navigationLinks.classList.toggle("open", !isExpanded);
});

navigationLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navigationLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    navigationLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.focus();
  }
});
