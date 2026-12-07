// GLOBAL NAVIGATION FUNCTIONS (Called directly from top bar buttons)
function goPage(pageName) {
  document.querySelectorAll(".page-view").forEach((view) => {
    view.classList.remove("active");
  });

  const target = document.getElementById(`page-${pageName}`);
  if (target) {
    target.classList.add("active");
  }

  document.querySelectorAll(".nav-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.target === pageName);
  });

  const navLinks = document.getElementById("navLinks");
  if (navLinks) navLinks.classList.remove("open");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleMobileNav() {
  const navLinks = document.getElementById("navLinks");
  if (navLinks) navLinks.classList.toggle("open");
}

let currentSlideIndex = 0;

function moveSlide(step) {
  if (typeof SITE_DATA === "undefined") return;
  const total = SITE_DATA.pastActivitySlides.length;
  currentSlideIndex = (currentSlideIndex + step + total) % total;
  updateCarousel();
}

function setSlide(index) {
  currentSlideIndex = index;
  updateCarousel();
}

function updateCarousel() {
  const track = document.getElementById("carouselTrack");
  if (track) {
    track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
  }
  document.querySelectorAll(".dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlideIndex);
  });
}

function filterJournal(category, clickedBtn) {
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  if (clickedBtn) clickedBtn.classList.add("active");
  renderJournal(category);
}

function renderJournal(category = "All") {
  const journalGrid = document.getElementById("journalGrid");
  if (!journalGrid || typeof SITE_DATA === "undefined") return;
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
      <p class="body-lg">${art.summary}</p>
      <div class="card-bottom">
        <button type="button" class="btn btn-outline btn-sm">Read Full Article →</button>
      </div>
    `;
    card.querySelector("button").addEventListener("click", () => openArticleModal(art));
    journalGrid.appendChild(card);
  });
}

function openActivityPage(act) {
  const container = document.getElementById("activityDetailContainer");
  const preparedItems = act.prepared.map((p) => `<li>${p}</li>`).join("");

  container.innerHTML = `
    <button type="button" class="btn btn-outline btn-sm" onclick="goPage('activities')">← Back to All Activities</button>

    <div class="detail-header">
      <span class="tag tag-orange">${act.status}</span>
      <h1 style="font-size:2.4rem; margin:8px 0 12px;">${act.title}</h1>
      <p class="body-lg">${act.description}</p>
    </div>

    <div class="meta-strip">
      <div class="meta-item"><strong>📍 Location</strong><p style="margin-top:6px;">${act.location}</p></div>
      <div class="meta-item"><strong>🕒 Time</strong><p style="margin-top:6px;">${act.time}</p></div>
      <div class="meta-item"><strong>⏳ Duration</strong><p style="margin-top:6px;">${act.duration}</p></div>
      <div class="meta-item"><strong>💰 Activity Budget</strong><p style="margin-top:6px;">${act.budget}</p></div>
    </div>

    <div class="split-2 block-gap">
      <div class="flat-box">
        <h2>🎯 Goal of the Activity</h2>
        <p class="body-lg" style="margin-top:12px;">${act.goal}</p>
      </div>
      <div class="flat-box box-green-tint">
        <h2>🧰 What Is Prepared</h2>
        <ul class="spacious-list">${preparedItems}</ul>
      </div>
    </div>

    <div class="flat-box">
      <div class="sheet-header">
        <div>
          <h2>📝 Sign Up as Volunteer or Participant</h2>
          <p class="section-sub" style="margin-bottom:0;">Fill out the form below to join this activity.</p>
        </div>
        <a href="${act.formDirectUrl}" target="_blank" class="btn btn-yellow btn-sm">Open Form in New Tab ↗</a>
      </div>
      <div class="iframe-wrap">
        <iframe src="${act.formEmbedUrl}" title="${act.title} Google Form"></iframe>
      </div>
    </div>
  `;

  goPage("activity-detail");
}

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

function openArticleModal(art) {
  document.getElementById("articleModalBody").innerHTML = `
    <span class="tag tag-pink">${art.category}</span>
    <h2 style="margin:8px 0 18px; font-size:1.8rem;">${art.title}</h2>
    <div class="article-body body-lg">${art.content}</div>
  `;
  document.getElementById("articleModal").classList.add("open");
}

function closeArticleModal() {
  document.getElementById("articleModal").classList.remove("open");
}

// INITIALIZE DATA ON PAGE LOAD
document.addEventListener("DOMContentLoaded", () => {
  if (typeof SITE_DATA === "undefined") return;

  // Render 7 Team Members
  const teamGrid = document.getElementById("teamGrid");
  SITE_DATA.team.forEach((m) => {
    teamGrid.innerHTML += `
      <div class="member-card">
        <div class="member-top">
          <div class="avatar-circle">${m.initials}</div>
          <div>
            <strong style="font-size:1.05rem;">${m.name}</strong>
            <span class="member-role">${m.role} • ${m.city}</span>
          </div>
        </div>
        <p>${m.bio}</p>
      </div>
    `;
  });

  // Render Past Experiences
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

  // Render Contacts
  const contactsGrid = document.getElementById("contactsGrid");
  SITE_DATA.contacts.forEach((c) => {
    contactsGrid.innerHTML += `
      <div class="card">
        <span class="tag tag-pink">${c.topic}</span>
        <h3>${c.person}</h3>
        <p>${c.reason}</p>
        <p style="margin-top:14px; font-weight:700; color:#F44708; word-break:break-all;">${c.email}</p>
      </div>
    `;
  });

  // Render Past Activities Carousel
  const track = document.getElementById("carouselTrack");
  const dotsContainer = document.getElementById("carouselDots");
  SITE_DATA.pastActivitySlides.forEach((slide, idx) => {
    track.innerHTML += `
      <div class="carousel-slide">
        <span class="tag tag-orange">${slide.tag}</span>
        <h3>${slide.title}</h3>
        <p class="body-lg" style="margin-top:10px;">${slide.caption}</p>
      </div>
    `;
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `dot ${idx === 0 ? "active" : ""}`;
    dot.onclick = () => setSlide(idx);
    dotsContainer.appendChild(dot);
  });

  // Render Current Activities
  const activitiesGrid = document.getElementById("currentActivitiesGrid");
  SITE_DATA.currentActivities.forEach((act) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <span class="tag tag-orange">${act.status}</span>
      <h3>${act.title}</h3>
      <p><strong>Location:</strong> ${act.location}</p>
      <p style="margin-top:4px;"><strong>Time:</strong> ${act.time}</p>
      <p style="margin-top:12px;">${act.description}</p>
      <div class="card-bottom">
        <button type="button" class="btn btn-green" style="width:100%;">Open ${act.title} Page →</button>
      </div>
    `;
    card.querySelector("button").addEventListener("click", () => openActivityPage(act));
    activitiesGrid.appendChild(card);
  });

  // Render Journal
  renderJournal("All");

  // Render Finance
  const fin = SITE_DATA.finance;
  document.getElementById("financeSummaryCards").innerHTML = `
    <div class="flat-box box-green-tint">
      <span class="tag tag-green">Academic Year (${fin.academicYear})</span>
      <h2 style="font-size:2.2rem; margin:6px 0;">${fin.yearTotalBudget}</h2>
      <p>Total approved annual funding for student initiatives.</p>
    </div>
    <div class="flat-box box-yellow-tint">
      <span class="tag tag-orange">Semester (${fin.currentSemester})</span>
      <h2 style="font-size:2.2rem; margin:6px 0;">${fin.semesterBudget}</h2>
      <p>Allocated across active rotation city projects.</p>
    </div>
    <div class="flat-box">
      <span class="tag tag-pink">Spent to Date</span>
      <h2 style="font-size:2.2rem; margin:6px 0;">${fin.spentToDate}</h2>
      <p>Verified receipts logged in our Google Spreadsheet.</p>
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
