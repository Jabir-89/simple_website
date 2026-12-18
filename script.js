    /* =========================================================
       ICONS
    ========================================================= */

    const icons = {
      moon: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20 15.3A8.5 8.5 0 0 1 8.7 4a8.5 8.5 0 1 0 11.3 11.3Z"
            stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
        </svg>
      `,

      sun: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/>
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
            stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      `,

      mountain: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m3 19 6-11 4 7 2-3 6 7H3Z"
            stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
          <path d="m7.6 10.7 1.5 1.1 1.4-1.2"
            stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      `,

      camera: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 8.5h3l1.4-2h7.2l1.4 2h3v10H4v-10Z"
            stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
          <circle cx="12" cy="13.5" r="3.2" stroke="currentColor" stroke-width="1.7"/>
        </svg>
      `,

      coffee: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 9h12v5.5A4.5 4.5 0 0 1 12.5 19h-3A4.5 4.5 0 0 1 5 14.5V9Z"
            stroke="currentColor" stroke-width="1.7"/>
          <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 5.5c0 1 1 1 1 2M12 5.5c0 1 1 1 1 2"
            stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
        </svg>
      `,

      book: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 5.5A3.5 3.5 0 0 1 7.5 9H12v10H7.5A3.5 3.5 0 0 0 4 22V5.5ZM20 5.5A3.5 3.5 0 0 0 16.5 9H12v10h4.5A3.5 3.5 0 0 1 20 22V5.5Z"
            stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
        </svg>
      `,

      brush: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m14 14 6-9a2.1 2.1 0 0 0-3-1l-7 7"
            stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
          <path d="M13 13a4 4 0 0 1-4 6c-2.2 0-4 1-5 2 .1-3.3 1-5.3 2.7-7A4 4 0 0 1 13 13Z"
            stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
        </svg>
      `,

      stars: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m12 3 1.3 4.2L17.5 9l-4.2 1.8L12 15l-1.3-4.2L6.5 9l4.2-1.8L12 3Z"
            stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="m19 14 .7 2.3L22 17l-2.3.7L19 20l-.7-2.3L16 17l2.3-.7L19 14ZM5 3l.6 1.8L7.5 5l-1.9.7L5 7.5l-.6-1.8L2.5 5l1.9-.2L5 3Z"
            fill="currentColor"/>
        </svg>
      `,

      food: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M7 3v7M4.5 3v5A2.5 2.5 0 0 0 7 10.5 2.5 2.5 0 0 0 9.5 8V3M7 10v11M15 21V5.5A2.5 2.5 0 0 1 17.5 3v10H15"
            stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `,

      bicycle: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="6" cy="17" r="3.5" stroke="currentColor" stroke-width="1.6"/>
          <circle cx="18" cy="17" r="3.5" stroke="currentColor" stroke-width="1.6"/>
          <path d="m6 17 4-7 4 7H6Zm4-7h5l3 7M9 7h3"
            stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      `,

      music: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9 18V6l10-2v12"
            stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
          <ellipse cx="6.5" cy="18" rx="2.5" ry="2" stroke="currentColor" stroke-width="1.7"/>
          <ellipse cx="16.5" cy="16" rx="2.5" ry="2" stroke="currentColor" stroke-width="1.7"/>
          <path d="M9 9.5 19 7.5" stroke="currentColor" stroke-width="1.7"/>
        </svg>
      `,

      map: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m4 6 5-2 6 2 5-2v14l-5 2-6-2-5 2V6Z"
            stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
          <path d="M9 4v14M15 6v14"
            stroke="currentColor" stroke-width="1.7"/>
        </svg>
      `,

      heart: `
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20.8 5.8a5.2 5.2 0 0 0-7.4 0L12 7.2l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 22l8.8-8.8a5.2 5.2 0 0 0 0-7.4Z"
            stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
        </svg>
      `,

      heartFilled: `
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.8 5.8a5.2 5.2 0 0 0-7.4 0L12 7.2l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 22l8.8-8.8a5.2 5.2 0 0 0 0-7.4Z"/>
        </svg>
      `
    };

    /* =========================================================
       DATA
    ========================================================= */

    const adventures = [
      {
        id: 1,
        title: "Midnight Viewpoint Walk",
        description: "Find a safe high point, bring a warm drink and watch the city lights for one quiet hour.",
        category: "night",
        categoryName: "After dark",
        group: "solo",
        groupName: "Solo",
        time: 60,
        timeText: "1 hour",
        budget: "free",
        budgetText: "Free",
        icon: "moon",
        background: "linear-gradient(145deg, #172554, #3b0764 60%, #090b18)"
      },
      {
        id: 2,
        title: "Golden Hour Photo Walk",
        description: "Choose one colour and photograph 15 things in that colour before the sun disappears.",
        category: "creative",
        categoryName: "Creative",
        group: "solo",
        groupName: "Solo",
        time: 60,
        timeText: "1 hour",
        budget: "free",
        budgetText: "Free",
        icon: "camera",
        background: "linear-gradient(145deg, #312e81, #7e22ce 58%, #171127)"
      },
      {
        id: 3,
        title: "Hidden Cafأ© Challenge",
        description: "Visit a cafأ© you have never entered and order something you would not normally choose.",
        category: "food",
        categoryName: "Food",
        group: "friends",
        groupName: "Friends",
        time: 90,
        timeText: "1.5 hours",
        budget: "low",
        budgetText: "Under $10",
        icon: "coffee",
        background: "linear-gradient(145deg, #422006, #4c1d95 58%, #111827)"
      },
      {
        id: 4,
        title: "Second-Hand Book Hunt",
        description: "Enter a used bookshop, choose a shelf at random and find one book worth taking home.",
        category: "solo",
        categoryName: "Solo",
        group: "solo",
        groupName: "Solo",
        time: 75,
        timeText: "75 min",
        budget: "low",
        budgetText: "Under $10",
        icon: "book",
        background: "linear-gradient(145deg, #172554, #4c1d95 55%, #1c1917)"
      },
      {
        id: 5,
        title: "Sketch the City",
        description: "Sit somewhere busy and draw the buildings or people around you. Artistic skill is optional.",
        category: "creative",
        categoryName: "Creative",
        group: "solo",
        groupName: "Solo",
        time: 45,
        timeText: "45 min",
        budget: "free",
        budgetText: "Free",
        icon: "brush",
        background: "linear-gradient(145deg, #1e1b4b, #6b21a8 55%, #0f172a)"
      },
      {
        id: 6,
        title: "Constellation Picnic",
        description: "Pack simple snacks, find a dark open space and identify three constellations together.",
        category: "night",
        categoryName: "After dark",
        group: "friends",
        groupName: "Friends",
        time: 120,
        timeText: "2 hours",
        budget: "low",
        budgetText: "Under $10",
        icon: "stars",
        background: "linear-gradient(145deg, #082f49, #312e81 55%, #020617)"
      },
      {
        id: 7,
        title: "One-Dish Food Tour",
        description: "Choose one food, visit three nearby places and decide which location makes it best.",
        category: "food",
        categoryName: "Food",
        group: "friends",
        groupName: "Friends",
        time: 180,
        timeText: "3 hours",
        budget: "medium",
        budgetText: "Under $25",
        icon: "food",
        background: "linear-gradient(145deg, #451a03, #581c87 58%, #111827)"
      },
      {
        id: 8,
        title: "No-Destination Bike Ride",
        description: "Cycle for 20 minutes without a route, stop somewhere unfamiliar and explore on foot.",
        category: "nature",
        categoryName: "Nature",
        group: "friends",
        groupName: "Friends",
        time: 120,
        timeText: "2 hours",
        budget: "free",
        budgetText: "Free",
        icon: "bicycle",
        background: "linear-gradient(145deg, #064e3b, #312e81 60%, #0f172a)"
      },
      {
        id: 9,
        title: "Park Bench Reset",
        description: "Find the quietest bench in a nearby park and spend 30 minutes there without your phone.",
        category: "nature",
        categoryName: "Nature",
        group: "solo",
        groupName: "Solo",
        time: 30,
        timeText: "30 min",
        budget: "free",
        budgetText: "Free",
        icon: "mountain",
        background: "linear-gradient(145deg, #064e3b, #3730a3 58%, #111827)"
      },
      {
        id: 10,
        title: "Three-Song Night Drive",
        description: "Create a three-song playlist, choose a scenic route and drive until the final song ends.",
        category: "night",
        categoryName: "After dark",
        group: "friends",
        groupName: "Friends",
        time: 45,
        timeText: "45 min",
        budget: "low",
        budgetText: "Under $10",
        icon: "music",
        background: "linear-gradient(145deg, #172554, #581c87 60%, #09090b)"
      },
      {
        id: 11,
        title: "Unknown Street Walk",
        description: "Choose a street you have never explored and follow it until you find something interesting.",
        category: "nature",
        categoryName: "Nature",
        group: "solo",
        groupName: "Solo",
        time: 90,
        timeText: "1.5 hours",
        budget: "free",
        budgetText: "Free",
        icon: "map",
        background: "linear-gradient(145deg, #0c4a6e, #4c1d95 58%, #111827)"
      },
      {
        id: 12,
        title: "Mystery Menu Evening",
        description: "Visit a small restaurant and ask the server to choose one dish for your table.",
        category: "food",
        categoryName: "Food",
        group: "friends",
        groupName: "Friends",
        time: 120,
        timeText: "2 hours",
        budget: "medium",
        budgetText: "Under $25",
        icon: "food",
        background: "linear-gradient(145deg, #713f12, #4c1d95 58%, #111827)"
      }
    ];

    /* =========================================================
       STATE
    ========================================================= */

    let selectedCategory = "all";
    let savedPlans = JSON.parse(localStorage.getItem("pocketPlansSaved") || "[]");

    const adventureGrid = document.getElementById("adventureGrid");
    const savedGrid = document.getElementById("savedGrid");
    const resultsCount = document.getElementById("resultsCount");
    const searchInput = document.getElementById("searchInput");
    const timeFilter = document.getElementById("timeFilter");
    const budgetFilter = document.getElementById("budgetFilter");
    const categoryRow = document.getElementById("categoryRow");
    const randomButton = document.getElementById("randomButton");
    const heroRandomButton = document.getElementById("heroRandomButton");
    const themeButton = document.getElementById("themeButton");
    const menuButton = document.getElementById("menuButton");
    const mobileMenu = document.getElementById("mobileMenu");
    const toast = document.getElementById("toast");

    /* =========================================================
       CARDS
    ========================================================= */

    function cardTemplate(adventure) {
      const isSaved = savedPlans.includes(adventure.id);

      return `
        <article class="adventure-card">
          <div class="card-visual" style="background:${adventure.background}">
            <div class="card-icon">
              ${icons[adventure.icon]}
            </div>

            <button
              class="save-button ${isSaved ? "saved" : ""}"
              type="button"
              data-save-id="${adventure.id}"
              aria-label="${isSaved ? "Remove" : "Save"} ${adventure.title}"
              title="${isSaved ? "Remove saved plan" : "Save this plan"}"
            >
              ${isSaved ? icons.heartFilled : icons.heart}
            </button>
          </div>

          <div class="card-body">
            <div class="card-labels">
              <span class="card-label">${adventure.categoryName}</span>
              <span class="card-label">${adventure.groupName}</span>
            </div>

            <h3>${adventure.title}</h3>
            <p>${adventure.description}</p>

            <div class="card-details">
              <span>â—· ${adventure.timeText}</span>
              <span>â—‡ ${adventure.budgetText}</span>
            </div>
          </div>
        </article>
      `;
    }

    function getFilteredAdventures() {
      const query = searchInput.value.trim().toLowerCase();
      const maximumTime = timeFilter.value;
      const selectedBudget = budgetFilter.value;

      return adventures.filter((adventure) => {
        const searchableText = `
          ${adventure.title}
          ${adventure.description}
          ${adventure.categoryName}
          ${adventure.groupName}
        `.toLowerCase();

        const matchesSearch =
          query === "" || searchableText.includes(query);

        const matchesCategory =
          selectedCategory === "all" ||
          adventure.category === selectedCategory ||
          adventure.group === selectedCategory;

        const matchesTime =
          maximumTime === "all" ||
          adventure.time <= Number(maximumTime);

        let matchesBudget = true;

        if (selectedBudget === "free") {
          matchesBudget = adventure.budget === "free";
        }

        if (selectedBudget === "low") {
          matchesBudget =
            adventure.budget === "free" ||
            adventure.budget === "low";
        }

        if (selectedBudget === "medium") {
          matchesBudget = true;
        }

        return (
          matchesSearch &&
          matchesCategory &&
          matchesTime &&
          matchesBudget
        );
      });
    }

    function renderAdventures() {
      const filtered = getFilteredAdventures();

      resultsCount.textContent =
        `${filtered.length} adventure${filtered.length === 1 ? "" : "s"}`;

      if (filtered.length === 0) {
        adventureGrid.innerHTML = `
          <div class="empty-message">
            <strong>No plans match those filters.</strong>
            Try another category, duration or search term.
          </div>
        `;
        return;
      }

      adventureGrid.innerHTML = filtered.map(cardTemplate).join("");
    }

    function renderSavedPlans() {
      const savedAdventures = adventures.filter((adventure) =>
        savedPlans.includes(adventure.id)
      );

      if (savedAdventures.length === 0) {
        savedGrid.innerHTML = `
          <div class="saved-empty" style="grid-column:1/-1">
            ${icons.heart}
            <strong>No plans saved yet</strong>
            Tap the heart on an adventure and it will appear here.
          </div>
        `;
        return;
      }

      savedGrid.innerHTML = savedAdventures.map(cardTemplate).join("");
    }

    function toggleSavedPlan(id) {
      const adventure = adventures.find((item) => item.id === id);

      if (savedPlans.includes(id)) {
        savedPlans = savedPlans.filter((savedId) => savedId !== id);
        showToast(`Removed â€œ${adventure.title}â€‌`);
      } else {
        savedPlans.push(id);
        showToast(`Saved â€œ${adventure.title}â€‌`);
      }

      localStorage.setItem("pocketPlansSaved", JSON.stringify(savedPlans));
      renderAdventures();
      renderSavedPlans();
    }

    document.addEventListener("click", (event) => {
      const saveButton = event.target.closest("[data-save-id]");

      if (!saveButton) return;

      toggleSavedPlan(Number(saveButton.dataset.saveId));
    });

    /* =========================================================
       FILTERS
    ========================================================= */

    function applyFilters() {
      renderAdventures();
    }

    searchInput.addEventListener("input", applyFilters);
    timeFilter.addEventListener("change", applyFilters);
    budgetFilter.addEventListener("change", applyFilters);

    document.getElementById("searchButton").addEventListener("click", () => {
      applyFilters();
      adventureGrid.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    categoryRow.addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]");

      if (!button) return;

      selectedCategory = button.dataset.category;

      document.querySelectorAll(".category-button").forEach((item) => {
        item.classList.toggle("active", item === button);
      });

      renderAdventures();
    });

    /* =========================================================
       RANDOM GENERATOR
    ========================================================= */

    function showRandomAdventure(scrollToSection = false) {
      const adventure =
        adventures[Math.floor(Math.random() * adventures.length)];

      const card = document.getElementById("randomCard");

      card.style.opacity = "0";
      card.style.transform = "translateY(8px) scale(0.985)";

      window.setTimeout(() => {
        document.getElementById("randomIcon").innerHTML =
          icons[adventure.icon];

        document.getElementById("randomTitle").textContent =
          adventure.title;

        document.getElementById("randomDescription").textContent =
          adventure.description;

        document.getElementById("randomMeta").innerHTML = `
          <span class="meta-pill">${adventure.timeText}</span>
          <span class="meta-pill">${adventure.budgetText}</span>
          <span class="meta-pill">${adventure.categoryName}</span>
        `;

        document.querySelector(".random-visual").style.background =
          adventure.background;

        card.style.opacity = "1";
        card.style.transform = "translateY(0) scale(1)";
      }, 170);

      if (scrollToSection) {
        document.getElementById("random").scrollIntoView({
          behavior: "smooth"
        });
      }
    }

    randomButton.addEventListener("click", () => {
      showRandomAdventure(false);
    });

    heroRandomButton.addEventListener("click", () => {
      showRandomAdventure(true);
    });

    /* =========================================================
       THEME
    ========================================================= */

    function updateThemeButton() {
      const isDark =
        document.documentElement.getAttribute("data-theme") === "dark";

      themeButton.innerHTML = isDark ? icons.sun : icons.moon;
      themeButton.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );
      themeButton.title =
        isDark ? "Switch to light theme" : "Switch to dark theme";
    }

    function setTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("pocketPlansTheme", theme);
      updateThemeButton();
    }

    const storedTheme = localStorage.getItem("pocketPlansTheme");

    if (storedTheme === "light" || storedTheme === "dark") {
      setTheme(storedTheme);
    } else {
      setTheme("dark");
    }

    themeButton.addEventListener("click", () => {
      const currentTheme =
        document.documentElement.getAttribute("data-theme");

      setTheme(currentTheme === "dark" ? "light" : "dark");
    });

    /* =========================================================
       MOBILE MENU
    ========================================================= */

    function closeMobileMenu() {
      mobileMenu.classList.remove("open");
      document.body.classList.remove("menu-open");
      menuButton.setAttribute("aria-expanded", "false");
    }

    menuButton.addEventListener("click", () => {
      const willOpen = !mobileMenu.classList.contains("open");

      mobileMenu.classList.toggle("open", willOpen);
      document.body.classList.toggle("menu-open", willOpen);
      menuButton.setAttribute("aria-expanded", String(willOpen));
    });

    mobileMenu.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        closeMobileMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 980) {
        closeMobileMenu();
      }
    });

    /* =========================================================
       TOAST AND INITIAL LOAD
    ========================================================= */

    let toastTimer;

    function showToast(message) {
      window.clearTimeout(toastTimer);
      toast.textContent = message;
      toast.classList.add("show");

      toastTimer = window.setTimeout(() => {
        toast.classList.remove("show");
      }, 2200);
    }

    document.getElementById("currentYear").textContent =
      new Date().getFullYear();

    renderAdventures();
    renderSavedPlans();
    showRandomAdventure(false);