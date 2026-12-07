document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.getElementById("navLinks");
  document.getElementById("menuToggle").addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // PAGE NAVIGATION SYSTEM (Shows only the selected page)
  function switchPage(pageName) {
    document.querySelectorAll(".page-view").forEach((view) => view.classList.remove("active"));
    const target = document.getElementById(`page-${pageName}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.page === pageName);
    });

    navLinks.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => switchPage(btn.dataset.page));
  });

  // 1. RENDER 7 TEAM MEMBERS (No stock photos, clean cards, no click-to-expand)
  const teamGrid = document.getElementById("teamGrid");
  SITE_DATA.team.forEach((m) => {
    teamGrid.innerHTML += `
      <div class="member-card">
        <div class="member-top">
          <div class="avatar-circle">${m.initials}</div>
          <div>
            <strong>${m.name}</strong>
            <span class="member-role">${m.role} • ${m.city}</span>
          </div>
        </div>
        <p>${m.bio}</p>
      </div>
    `;
  });

  // 2. RENDER PAST EXPERIENCES
  const pastExpGrid = document.getElementById("pastExperiencesGrid");
  SITE_DATA.pastExperiences.forEach((item) => {
    pastExpGrid.innerHTML += `
      <article class="card">
        <span class="tag tag-green">${item.date}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </article>
    `;
  });

  // 3. RENDER CONTACTS
  const contactsGrid = document.getElementById("contactsGrid");
  SITE_DATA.contacts.forEach((c) => {
    contactsGrid.innerHTML += `
      <div class="card">
        <span class="tag tag-pink">${c.topic}</span>
        <h3>${c.person}</h3>
        <p>${c.reason}</p>
        <p style="margin-top:10px; font-weight:700; color:#F44708; word-break:break-all;">${c.email}</p>
      </div>
    `;
  });

  // 4. PAST ACTIVITIES CAROUSEL
  const track = document.getElementById("carouselTrack");
  const dotsContainer = document.getElementById("carouselDots");
  let currentSlide = 0;

  SITE_DATA.pastActivitySlides.forEach((slide, idx) => {
    track.innerHTML += `
      <div class="carousel-slide">
        <span class="tag tag-orange">${slide.tag}</span>
        <h3>${slide.title}</h3>
        <p style="margin-top:8px;">${slide.caption}</p>
      </div>
    `;
    const dot = document.createElement("button");
    dot.className = `dot ${idx === 0 ? "active" : ""}`;
    dot.addEventListener("click", () => goToSlide(idx));
    dotsContainer.appendChild(dot);
  });

  function goToSlide(idx) {
    const total = SITE_DATA.pastActivitySlides.length;
    currentSlide = (idx + total) % total;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    document.querySelectorAll(".dot").forEach((d, i) => d.classList.toggle("active", i === currentSlide));
  }

  document.getElementById("prevSlide").addEventListener("click", () => goToSlide(currentSlide - 1));
  document.getElementById("nextSlide").addEventListener("click", () => goToSlide(currentSlide + 1));

  // 5. CURRENT ACTIVITIES -> OPENS DEDICATED INDIVIDUAL PAGE
  const activitiesGrid = document.getElementById("currentActivitiesGrid");
  SITE_DATA.currentActivities.forEach((act) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <span class="tag tag-orange">${act.status}</span>
      <h3>${act.title}</h3>
      <p><strong>Location:</strong> ${act.location}</p>
      <p><strong>Time:</strong> ${act.time}</p>
      <p style="margin-top:8px;">${act.description}</p>
      <div class="card-bottom">
        <button class="btn btn-green" style="width:100%;">Open ${act.title} Page →</button>
      </div>
    `;
    card.querySelector("button").addEventListener("click", () => openActivityPage(act));
    activitiesGrid.appendChild(card);
  });

  function openActivityPage(act) {
    const container = document.getElementById("activityDetailContainer");
    const preparedItems = act.prepared.map((p) => `<li>${p}</li>`).join("");

    container.innerHTML = `
      <button class="btn btn-outline btn-sm" id="backToActivities">← Back to All Activities</button>

      <div class="detail-header">
        <span class="tag tag-orange">${act.status}</span>
        <h1 style="font-size:2.2rem; margin:6px 0 10px;">${act.title}</h1>
        <p style="font-size:1.05rem;">${act.description}</p>
      </div>

      <div class="meta-strip">
        <div class="meta-item"><strong>📍 Location</strong><p>${act.location}</p></div>
        <div class="meta-item"><strong>🕒 Time</strong><p>${act.time}</p></div>
        <div class="meta-item"><strong>⏳ Duration</strong><p>${act.duration}</p></div>
        <div class="meta-item"><strong>💰 Activity Budget</strong><p>${act.budget}</p></div>
      </div>

      <div class="split-2">
        <div class="flat-box">
          <h2>🎯 Goal of the Activity</h2>
          <p style="margin-top:10px;">${act.goal}</p>
        </div>
        <div class="flat-box box-green-tint">
          <h2>🧰 What Is Prepared</h2>
          <ul class="simple-list">${preparedItems}</ul>
        </div>
      </div>

      <div class="flat-box" style="margin-top:24px;">
        <div class="sheet-header">
          <h2>📝 Sign Up as Volunteer or Participant</h2>
          <a href="${act.formDirectUrl}" target="_blank" class="btn btn-yellow btn-sm">Open Form in New Tab ↗</a>
        </div>
        <div class="iframe-wrap">
          <iframe src="${act.formEmbedUrl}" title="${act.title} Google Form"></iframe>
        </div>
      </div>
    `;

    document.getElementById("backToActivities").addEventListener("click", () => switchPage("activities"));
    switchPage("activity-detail");
  }

  // 6. BEYOND MINERVA JOURNAL
  const journalGrid = document.getElementById("journalGrid");
  function renderJournal(category = "All") {
    journalGrid.innerHTML = "";
    const list = category === "All"
      ? SITE_DATA.journalArticles
      : SITE_DATA.journalArticles.filter((a) => a.category === category);

    list.forEach((art) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <span class="tag tag-pink">${art.category}</span>
        <h3>${art.title}</h3>
        <p>${art.summary}</p>
        <div class="card-bottom">
          <button class="btn btn-outline btn-sm">Read Article →</button>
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

  // 7. FINANCE PAGE
  const fin = SITE_DATA.finance;
  document.getElementById("financeSummaryCards").innerHTML = `
    <div class="flat-box box-green-tint">
      <span class="tag tag-green">Academic Year (${fin.academicYear})</span>
      <h2 style="font-size:2rem;">${fin.yearTotalBudget}</h2>
      <p>Total approved annual funding.</p>
    </div>
    <div class="flat-box box-yellow-tint">
      <span class="tag tag-orange">Semester (${fin.currentSemester})</span>
      <h2 style="font-size:2rem;">${fin.semesterBudget}</h2>
      <p>Allocated for this semester.</p>
    </div>
    <div class="flat-box">
      <span class="tag tag-pink">Spent to Date</span>
      <h2 style="font-size:2rem;">${fin.spentToDate}</h2>
      <p>Logged in our Google Sheet.</p>
    </div>
  `;

  const allocBars = document.getElementById("allocationBars");
  fin.allocations.forEach((item) => {
    allocBars.innerHTML += `
      <div class="alloc-row">
        <div class="alloc-top">
          <span>${item.category}</span>
          <span>${item.amount} (${item.percentage}%)</span>
        </div>
        <div class="bar-bg">
          <div class="bar-fill" style="width:${item.percentage}%; background-color:${item.color};"></div>
        </div>
      </div>
    `;
  });

  document.getElementById("financeIframe").src = SITE_DATA.googleLinks.financeSheetEmbedUrl;
  document.getElementById("directSheetLink").href = SITE_DATA.googleLinks.financeSheetDirectUrl;
});

// INLINE FORMS & ARTICLE MODAL
function toggleInlineForm(type) {
  const box = document.getElementById("inlineFormContainer");
  const title = document.getElementById("inlineFormTitle");
  const iframe = document.getElementById("inlineFormIframe");

  if (type === "join") {
    title.textContent = "Member & Volunteer Sign-Up Form";
    iframe.src = SITE_DATA.googleLinks.generalJoinFormUrl;
  } else {
    title.textContent = "Suggestions, Comments & Ideation Form";
    iframe.src = SITE_DATA.googleLinks.suggestionFormUrl;
  }
  box.style.display = "block";
}

const articleModal = document.getElementById("articleModal");
document.getElementById("closeArticleModal").addEventListener("click", () => articleModal.classList.remove("open"));
articleModal.addEventListener("click", (e) => { if (e.target === articleModal) articleModal.classList.remove("open"); });

function openArticleModal(art) {
  document.getElementById("articleModalBody").innerHTML = `
    <span class="tag tag-pink">${art.category}</span>
    <h2 style="margin:6px 0 14px;">${art.title}</h2>
    <div class="article-body">${art.content}</div>
  `;
  articleModal.classList.add("open");
}
