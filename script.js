const teamGrid = document.getElementById("teamGrid");
const profileModal = document.getElementById("profileModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalContent = profileModal.querySelector(".modal-content");

const modalImage = document.getElementById("modalImage");
const modalName = document.getElementById("modalName");
const modalRole = document.getElementById("modalRole");
const modalBio = document.getElementById("modalBio");
const modalSkills = document.getElementById("modalSkills");
const modalSocials = document.getElementById("modalSocials");
const contactBtn = document.getElementById("contactBtn");
const prevProfileBtn = document.getElementById("prevProfileBtn");
const nextProfileBtn = document.getElementById("nextProfileBtn");

let members = [];
let activeMember = null;
let lastFocusedElement = null;

const socialLabels = {
  linkedin: "LinkedIn",
  github: "GitHub",
  twitter: "Twitter"
};

async function loadMembers() {
  teamGrid.innerHTML = "<p>Loading team members...</p>";

  try {
    const response = await fetch("members.json");
    if (!response.ok) {
      throw new Error("Could not load team data");
    }

    members = await response.json();
    renderTeamCards(members);
  } catch (error) {
    teamGrid.innerHTML = `<p>${error.message}</p>`;
  }
}

function renderTeamCards(teamMembers) {
  teamGrid.innerHTML = "";

  teamMembers.forEach((member) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "team-card";
    button.dataset.memberId = String(member.id);
    button.setAttribute("aria-label", `View full profile of ${member.name}`);

    button.innerHTML = `
      <img src="${member.image}" alt="${member.name}">
      <div class="team-card-content">
        <h2>${member.name}</h2>
        <p>${member.role}</p>
        <span class="view-profile">View Profile</span>
      </div>
    `;

    button.addEventListener("click", () => openModal(member.id, button));
    teamGrid.appendChild(button);
  });
}

function openModal(memberId, triggerElement = null) {
  const selectedMember = members.find((member) => member.id === memberId);
  if (!selectedMember) {
    return;
  }

  if (triggerElement) {
    lastFocusedElement = triggerElement;
  }

  activeMember = selectedMember;

  modalImage.src = selectedMember.image;
  modalImage.alt = selectedMember.name;
  modalName.textContent = selectedMember.name;
  modalRole.textContent = selectedMember.role;
  modalBio.textContent = selectedMember.bio;

  const skills = Array.isArray(selectedMember.skills) ? selectedMember.skills : [];
  modalSkills.innerHTML = skills.length
    ? skills.map((skill) => `<li>${skill}</li>`).join("")
    : "<li>No skills listed yet.</li>";

  modalSocials.innerHTML = "";
  const socialEntries = Object.entries(selectedMember.socials || {});
  if (!socialEntries.length) {
    modalSocials.innerHTML = "<p>No social links available.</p>";
  }

  socialEntries.forEach(([platform, link]) => {
    const anchor = document.createElement("a");
    anchor.href = link;
    anchor.textContent = socialLabels[platform] || platform;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    modalSocials.appendChild(anchor);
  });

  profileModal.classList.remove("hidden");
  document.body.classList.add("modal-open");
  modalContent.focus();
}

function closeModal() {
  profileModal.classList.add("hidden");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
}

function showMemberByOffset(offset) {
  if (!activeMember || !members.length) {
    return;
  }

  const currentIndex = members.findIndex((member) => member.id === activeMember.id);
  if (currentIndex === -1) {
    return;
  }

  const nextIndex = (currentIndex + offset + members.length) % members.length;
  openModal(members[nextIndex].id);
}

function trapModalFocus(event) {
  if (profileModal.classList.contains("hidden") || event.key !== "Tab") {
    return;
  }

  const focusableElements = profileModal.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );

  if (!focusableElements.length) {
    return;
  }

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
}

profileModal.addEventListener("click", (event) => {
  if (event.target.dataset.closeModal === "true") {
    closeModal();
  }
});

closeModalBtn.addEventListener("click", closeModal);

document.addEventListener("keydown", (event) => {
  trapModalFocus(event);
  if (event.key === "Escape" && !profileModal.classList.contains("hidden")) {
    closeModal();
  }
});

contactBtn.addEventListener("click", () => {
  if (!activeMember) {
    return;
  }
  window.location.href = `mailto:hello@example.com?subject=Let%27s%20connect%20with%20${encodeURIComponent(activeMember.name)}`;
});

prevProfileBtn.addEventListener("click", () => {
  showMemberByOffset(-1);
});

nextProfileBtn.addEventListener("click", () => {
  showMemberByOffset(1);
});

loadMembers();
