document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));

  // 1. Render Team Cards (Click to Expand)
  const teamGrid = document.getElementById("teamGrid");
  SITE_DATA.team.forEach((member) => {
    const card = document.createElement("div");
    card.className = "team-card";
    card.innerHTML = `
      <img src="${member.photo}" alt="${member.name}" class="team-photo" />
      <div class="team-body">
        <span class="team-role">${member.role} • ${member.city}</span>
        <h4>${member.name}</h4>
        <p>${member.shortBio}</p>
        <div class="team-full-bio">${member.fullBio}</div>
        <span class="expand-indicator">+ Click to read full intro</span>
      </div>
    `;
    card.addEventListener("click", () => {
      card.classList.toggle("expanded");
      const indicator = card.querySelector(".expand-indicator");
      indicator.textContent = card.classList.contains("expanded")
        ? "− Click to collapse"
        : "+ Click to read full intro";
    });
    teamGrid.appendChild(card);
  });

  // 2. Render Past Experiences
  const pastExpGrid = document.getElementById("pastExperiencesGrid");
  SITE_DATA.pastExperiences.forEach((item) => {
    pastExpGrid.innerHTML += `
      <article class="card">
        <img src="${item.image}" alt="${item.title}" class="card-img" />
        <div class="card-body">
          <span class="badge badge-avocado">${item.date}</span>
          <h4>${item.title}</h4>
          <p>${item.description}</p>
        </div>
      </article>
    `;
  });

  // 3. Render Contacts
  const contactsGrid = document.getElementById("contactsGrid");
  SITE_DATA.contacts.forEach((c) => {
    contactsGrid.innerHTML += `
      <div class="contact-card">
        <h4>${c.department}</h4>
        <p><strong>Contact:</strong> ${c.person}</p>
        <p>${c.reason}</p>
        <span class="contact-email">${c.email}</span>
      </div>
    `;
  });

  // 4. Render Sliding Carousel for Past Activities
  const track = document.getElementById("carouselTrack");
  const dotsContainer = document.getElementById("carouselDots");
  let currentSlide = 0;

  SITE_DATA.pastActivitySlides.forEach((slide, idx) => {
    track.innerHTML += `
      <div class="carousel-slide">
        <img src="${slide.image}" alt="${slide.title}" />
        <div class="carousel-caption">
          <h3>${slide.title}</h3>
          <p>${slide.caption}</p>
        </div>
      </div>
    `;
    const dot = document.createElement("button");
    dot.className = `dot ${idx === 0 ? "active" : ""}`;
    dot.addEventListener("click", () => goToSlide(idx));
    dotsContainer.appendChild(dot);
  });

  function goToSlide(index) {
    const total = SITE_DATA.pastActivitySlides.length;
    currentSlide = (index + total) % total;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    document.querySelectorAll(".dot").forEach((d, i) => {
      d.classList.toggle("active", i === currentSlide);
    });
  }

  document.getElementById("prevSlide").addEventListener("click", () => goToSlide(currentSlide - 1));
  document.getElementById("nextSlide").addEventListener("click", () => goToSlide(currentSlide + 1));

  // 5. Render Current Activities + Individual Activity Page Modal
  const activitiesGrid = document.getElementById("currentActivitiesGrid");
  SITE_DATA.currentActivities.forEach((act) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-body">
        <span class="badge badge-orange">${act.status}</span>
        <h4>${act.title}</h4>
        <p><strong>Location:</strong> ${act.location}</p>
        <p><strong>When:</strong> ${act.time}</p>
        <p style="margin-top:8px;">${act.description}</p>
        <div class="card-footer">
          <button class="btn btn-primary" style="width:100%;">View Activity Details & Sign Up</button>
        </div>
      </div>
    `;
    card.querySelector("button").addEventListener("click", () => openActivityModal(act));
    activitiesGrid.appendChild(card);
  });

  // 6. Render Beyond Minerva Journal + Category Filters
  const journalGrid = document.getElementById("journalGrid");
  function renderJournal(category = "All") {
    journalGrid.innerHTML = "";
    const filtered = category === "All"
      ? SITE_DATA.journalArticles
      : SITE_DATA.journalArticles.filter((a) => a.category === category);

    filtered.forEach((art) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div class="card-body">
          <span class="badge badge-pink">${art.category} • ${art.date}</span>
          <h4>${art.title}</h4>
          <p>${art.summary}</p>
          <div class="card-footer">
            <button class="btn btn-outline btn-sm">Read Full Article →</button>
          </div>
        </div>
      `;
      card.querySelector("button").addEventListener("click", () => openArticleModal(art));
      journalGrid.appendChild(card);
    });
  }
  renderJournal();

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderJournal(btn.dataset.category);
    });
  });

  // 7. Render Finance Summary, Bars & Google Sheet Embed
  const fin = SITE_DATA.finance;
  document.getElementById("financeSummaryCards").innerHTML = `
    <div class="card"><div class="card-body">
      <span class="badge badge-avocado">Academic Year (${fin.academicYear})</span>
      <h4>${fin.yearTotalBudget}</h4>
      <p>Total approved annual collective funding.</p>
    </div></div>
    <div class="card"><div class="card-body">
      <span class="badge badge-orange">Current Semester (${fin.currentSemester})</span>
      <h4>${fin.semesterBudget}</h4>
      <p>Allocated across active student initiatives.</p>
    </div></div>
    <div class="card"><div class="card-body">
      <span class="badge badge-pink">Spent to Date</span>
      <h4>${fin.spentToDate}</h4>
      <p>Verified receipts logged in our Google Sheet.</p>
    </div></div>
  `;

  const allocBars = document.getElementById("allocationBars");
  fin.allocations.forEach((item) => {
    allocBars.innerHTML += `
      <div class="alloc-row">
        <div class="alloc-label">
          <span>${item.category}</span>
          <span>${item.amount} (${item.percentage}%)</span>
        </div>
        <div class="progress-bg">
          <div class="progress-fill" style="width:${item.percentage}%; background:${item.color};"></div>
        </div>
      </div>
    `;
  });

  document.getElementById("financeIframe").src = SITE_DATA.googleLinks.financeSheetEmbedUrl;
  document.getElementById("directSheetLink").href = SITE_DATA.googleLinks.financeSheetDirectUrl;
  document.getElementById("sharedDriveBtn").href = SITE_DATA.googleLinks.sharedDriveUrl;
});

// MODAL HELPERS
const modal = document.getElementById("detailModal");
const modalBody = document.getElementById("modalBody");
document.getElementById("closeModal").addEventListener("click", () => modal.classList.remove("open"));
modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });

function openActivityModal(act) {
  const preparedList = act.prepared.map((p) => `<li>${p}</li>`).join("");
  modalBody.innerHTML = `
    <span class="badge badge-orange">${act.status}</span>
    <h2>${act.title}</h2>
    <p style="margin-top:8px;">${act.description}</p>
    <div class="activity-meta-grid">
      <div><strong>📍 Location:</strong><br>${act.location}</div>
      <div><strong>🕒 Time:</strong><br>${act.time}</div>
      <div><strong>⏳ Duration:</strong><br>${act.duration}</div>
      <div><strong>💰 Activity Budget:</strong><br>${act.budget}</div>
    </div>
    <div class="modal-content-html">
      <h4>🎯 Goal of the Activity</h4>
      <p>${act.goal}</p>
      <h4>🧰 What Is Prepared (Food, Plants, Equipment)</h4>
      <ul>${preparedList}</ul>
      <h4>📝 Sign Up (Volunteer or Participant)</h4>
      <p class="small-note">Complete the form below or <a href="${act.formDirectUrl}" target="_blank">open Google Form in a new tab ↗</a></p>
      <div class="iframe-container" style="height:420px;">
        <iframe src="${act.formEmbedUrl}" title="${act.title} Sign-Up Form"></iframe>
      </div>
    </div>
  `;
  modal.classList.add("open");
}

function openArticleModal(art) {
  modalBody.innerHTML = `
    <span class="badge badge-pink">${art.category} • ${art.date}</span>
    <h2>${art.title}</h2>
    <div class="modal-content-html" style="margin-top:16px;">${art.content}</div>
  `;
  modal.classList.add("open");
}

function openFormModal(title, url) {
  modalBody.innerHTML = `
    <span class="badge badge-avocado">Google Form</span>
    <h2>${title}</h2>
    <div class="iframe-container" style="height:480px;">
      <iframe src="${url}" title="${title}"></iframe>
    </div>
  `;
  modal.classList.add("open");
}
