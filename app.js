(() => {
  "use strict";

  const routeOrder = ["home", "about", "music", "acting", "words", "archive"];
  const routeTitles = {
    home: "IU 档案 · 非官方编辑致敬",
    about: "档案 · IU",
    music: "音乐 · IU 档案",
    acting: "表演 · IU 档案",
    words: "表达 · IU 档案",
    archive: "关于 · IU 档案",
  };

  const albumLinks = [
    "https://y.qq.com/n/ryqq/search?w=IU%20Palette&t=album",
    "https://y.qq.com/n/ryqq/search?w=IU%20Love%20Poem&t=album",
    "https://y.qq.com/n/ryqq/search?w=IU%20LILAC&t=album",
    "https://y.qq.com/n/ryqq/search?w=IU%20The%20Winning&t=album",
  ];

  const albumThemes = ["self", "comfort", "farewell", "love"];

  const musicThemes = {
    self: {
      album: 0,
      note: "从《Palette》的年龄自述开始，她借二十五岁的坐标确认正在成为怎样的人。",
    },
    comfort: {
      album: 1,
      note: "安慰并不回避疼痛；它从承认孤独开始，再把一束声音递到另一个人手中。",
    },
    farewell: {
      album: 2,
      note: "告别不是抹去旧日，而是带着感谢为一个阶段落款，然后走进新的季节。",
    },
    love: {
      album: 3,
      note: "爱不只是一种情绪，也是一种被觉察、被选择，并继续传递给他人的行动。",
    },
  };

  const timelineEvents = [
    {
      image: "./assets/source/albums/album-lost-and-found.jpg",
      alt: "IU 2008 年出道 EP《Lost and Found》封面",
      title: "Lost and Found",
      year: "2008",
      frame: "01 / 07",
      type: "artwork",
      positions: ["center", "72% 68%", "68% 92%"],
    },
    {
      image: "./assets/source/albums/album-chat-shire.jpg",
      alt: "IU 2015 年迷你专辑《CHAT-SHIRE》封面",
      title: "CHAT-SHIRE",
      year: "2015",
      frame: "02 / 07",
      type: "artwork",
      positions: ["center", "center 18%", "center 82%"],
    },
    {
      image: "./assets/source/acting/still-my-mister.png",
      alt: "IU 在 2018 年电视剧《我的大叔》中饰演李至安",
      title: "My Mister",
      year: "2018",
      frame: "03 / 07",
      type: "still",
      positions: ["center", "68% center", "32% 70%"],
    },
    {
      image: "./assets/source/albums/album-lilac.jpg",
      alt: "IU 2021 年专辑《LILAC》封面",
      title: "LILAC",
      year: "2021",
      frame: "04 / 07",
      type: "artwork",
      positions: ["center", "center 18%", "center 82%"],
    },
    {
      image: "./assets/source/acting/still-broker.jpg",
      alt: "IU 在 2022 年电影《掮客》中饰演素英",
      title: "Broker",
      year: "2022",
      frame: "05 / 07",
      type: "still",
      positions: ["center", "68% center", "32% 70%"],
    },
    {
      image: "./assets/source/acting/still-tangerines.jpg",
      alt: "IU 在 2025 年《苦尽柑来遇见你》中饰演青年吴爱纯与梁金明",
      title: "When Life Gives You Tangerines",
      year: "2025",
      frame: "06 / 07",
      type: "still",
      positions: ["center", "70% center", "30% 72%"],
    },
    {
      image: "./assets/source/acting/still-perfect-crown-timeline.jpg",
      alt: "IU 与边佑锡在《Perfect Crown》中饰演成熙珠与大君李安",
      title: "Perfect Crown",
      year: "2026",
      frame: "07 / 07",
      type: "still",
      positions: ["62% center", "73% center", "48% 42%"],
    },
  ];

  const actingWorks = [
    {
      image: "./assets/source/acting/still-my-mister.png",
      alt: "IU 在电视剧《我的大叔》中饰演李至安",
      role: "李至安 · My Mister",
      summary: "在沉默、困境与被理解之间变化，这个角色成为她表演事业的重要转折点。",
      source: "https://tvn.cjenm.com/ko/mymister/",
      frame: "画面 018",
    },
    {
      image: "./assets/source/acting/still-hotel-del-luna.png",
      alt: "IU 在电视剧《德鲁纳酒店》中饰演张满月",
      role: "张满月 · Hotel Del Luna",
      summary: "华丽、孤独且被过去束缚的酒店主人，把戏剧性与漫长告别放在同一人物中。",
      source: "https://tvn.cjenm.com/ko/hoteldelluna/",
      frame: "画面 019",
    },
    {
      image: "./assets/source/acting/still-broker-acting.jpg",
      alt: "IU 在电影《掮客》中饰演素英，倚在蓝色面包车窗边",
      role: "素英 · Broker",
      summary: "进入是枝裕和关于家庭、选择与被重新定义的关系的公路叙事。",
      source: "https://www.festival-cannes.com/en/f/broker/",
      frame: "画面 022",
    },
    {
      image: "./assets/source/acting/still-tangerines-acting.jpg",
      alt: "IU 在《苦尽柑来遇见你》中饰演青年吴爱纯，参与村庄选举",
      role: "吴爱纯 / 梁金明 · Tangerines",
      summary: "一人分饰母女两种人生阶段，在跨越数十年的故事中讨论愿望、劳动与继续生活。",
      source: "https://www.netflix.com/tudum/articles/when-life-gives-you-tangerines-release-date-news",
      frame: "画面 025",
    },
    {
      image: "./assets/source/acting/still-perfect-crown-acting.jpg",
      alt: "IU 在《Perfect Crown》中饰演财阀继承人成熙珠",
      role: "成熙珠 · Perfect Crown",
      summary: "身处财阀顶层却受身份规则束缚的继承人，在契约婚姻与王室秩序中争取属于自己的选择。",
      source: "https://content.mbc.co.kr/program/drama/3900427_64285.html",
      frame: "画面 026",
      position: "58% center",
    },
  ];

  const interviewWords = [
    {
      quote: "作品先于证明自己。",
      original: "아이유 앨범이라고 해서 무조건 아이유의 자작곡이 들어갈 필요는 없겠더라.",
      originalLang: "ko",
      image: "./assets/source/interviews/01-wkorea-creative-2021.jpg",
      imageAlt: "IU 为 W Korea 2021 年采访拍摄的粉色背景竖幅写真",
      imageCaption: "W Korea / 2021",
      imagePosition: "50% 28%",
      source: "W Korea · 2021",
      url: "https://www.wkorea.com/2021/03/23/hello-goodbye-%EC%95%84%EC%9D%B4%EC%9C%A0/",
    },
    {
      quote: "告别不是消失，而是带着感谢进入下一段。",
      original: "저는 이제 다음으로 갑니다.",
      originalLang: "ko",
      image: "./assets/source/interviews/02-wkorea-growth-2021.jpg",
      imageAlt: "IU 为 W Korea 2021 年采访拍摄的全身写真",
      imageCaption: "W Korea / 2021",
      imagePosition: "52% 28%",
      source: "W Korea · 2021",
      url: "https://www.wkorea.com/2021/03/23/hello-goodbye-%EC%95%84%EC%9D%B4%EC%9C%A0/",
    },
    {
      quote: "爱也许是一次次觉察自己，并选择把温暖继续传下去。",
      original: "이런 식으로 내 안에서 사랑의 평수가 좀 커졌어요.",
      originalLang: "ko",
      image: "./assets/source/interviews/03-marieclaire-love-2024.jpg",
      imageAlt: "IU 为 Marie Claire Korea 2024 年采访拍摄的金发肖像",
      imageCaption: "Marie Claire Korea / 2024",
      imagePosition: "50% 34%",
      source: "Marie Claire Korea · 2024",
      url: "https://www.marieclairekorea.com/fashion/2024/02/beyond-genre-2/",
    },
    {
      quote: "从被守护到彼此守护，关系也会和人一起长大。",
      original: "유애나와 저는 서로에게 줄 수 있는 좋은 것들을 꾸준히 주고받으며 차분하고 안정적으로 응원하는 관계라고 생각해요.",
      originalLang: "ko",
      image: "./assets/source/interviews/04-billboard-listeners-2024.png",
      imageAlt: "IU 为 Billboard Korea 2024 年专访拍摄的近景肖像",
      imageCaption: "Billboard Korea / 2024",
      imagePosition: "51% 38%",
      source: "Billboard Korea · 2024",
      url: "https://www.billboard.co.kr/editorial/interview/article/ius-success-is-unprecedented-for-a-female-k-pop-soloist-iu-korea-cover/",
    },
    {
      quote: "分清什么可以调整，什么必须坚持。",
      original: "하지만 제 인생에 있어 중요한 가치관들을 타협하진 않아요.",
      originalLang: "ko",
      image: "./assets/source/interviews/05-billboard-principles-2024.png",
      imageAlt: "IU 为 Billboard Korea 2024 年专访拍摄的白色造型写真",
      imageCaption: "Billboard Korea / 2024",
      imagePosition: "48% 44%",
      source: "Billboard Korea · 2024",
      url: "https://www.billboard.co.kr/editorial/interview/article/ius-success-is-unprecedented-for-a-female-k-pop-soloist-iu-korea-cover/",
    },
    {
      quote: "内在满足让创作发生，听众的回声让创作者重新看见自己。",
      original: "사람들의 피드백은 나를 좀 더 겸손하고 객관적으로 만든다.",
      originalLang: "ko",
      image: "./assets/source/interviews/06-elle-feedback-2021.jpg",
      imageAlt: "IU 为 ELLE Korea 2021 年采访拍摄的蓝色造型封面",
      imageCaption: "ELLE Korea / 2021",
      imagePosition: "51% 28%",
      source: "ELLE Korea · 2021",
      url: "https://www.elle.co.kr/article/59293",
    },
    {
      quote: "最深的角色连接，来自人物与自己在某个位置真实地相遇。",
      original: "When it comes to acting, it's an ensemble, right?",
      originalLang: "en",
      image: "./assets/source/interviews/07-time-acting-2025.webp",
      imageAlt: "IU 在《苦尽柑来遇见你》中饰演吴爱纯",
      imageCaption: "TIME / Netflix / 2025",
      imagePosition: "48% 50%",
      source: "TIME · 2025",
      url: "https://time.com/7265810/iu-interview-when-life-gives-you-tangerines/",
    },
    {
      quote: "生活的力量，不是没有失去，而是在失去之后仍继续书写。",
      original: "Life goes on as long as you live.",
      originalLang: "en",
      image: "./assets/source/interviews/08-koreatimes-continue-2025.jpg",
      imageAlt: "IU 为 The Korea Times 2025 年采访拍摄的白色造型写真",
      imageCaption: "The Korea Times / 2025",
      imagePosition: "44% 42%",
      source: "The Korea Times · 2025",
      url: "https://www.koreatimes.co.kr/amp/entertainment/shows-dramas/20250402/interview-iu-learns-life-goes-on-from-when-life-gives-you-tangerines",
    },
  ];

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.querySelector("#site-header");
  const menuToggle = document.querySelector("#menu-toggle");
  const main = document.querySelector("#app-main");
  const pages = [...document.querySelectorAll("[data-page]")];
  const routeLinks = [...document.querySelectorAll("[data-route-link]")];
  const headerIndex = document.querySelector("#header-index");
  let timelineChangeToken = 0;
  let roleChangeToken = 0;

  function normalizeRoute() {
    const route = window.location.hash.replace(/^#\/?/, "").split(/[/?]/)[0].toLowerCase();
    return routeOrder.includes(route) ? route : "home";
  }

  function closeMenu({ returnFocus = false } = {}) {
    if (!header || !menuToggle) return;
    const wasOpen = header.classList.contains("is-menu-open");
    header.classList.remove("is-menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "打开导航");
    menuToggle.title = "打开导航";
    if (returnFocus && wasOpen) menuToggle.focus();
  }

  function renderRoute({ focus = false } = {}) {
    const route = normalizeRoute();
    const pageIndex = routeOrder.indexOf(route);
    const currentPage = pages.find((page) => page.dataset.page === route);

    if (!window.location.hash || !routeOrder.includes(window.location.hash.replace(/^#\/?/, "").split(/[/?]/)[0].toLowerCase())) {
      window.history.replaceState(null, "", `#/${route}`);
    }

    document.body.dataset.route = route;
    document.title = routeTitles[route];
    headerIndex.textContent = String(pageIndex + 1).padStart(2, "0");

    pages.forEach((page) => {
      const isCurrent = page.dataset.page === route;
      page.hidden = !isCurrent;
      page.classList.remove("is-entering");
      if (isCurrent && !reducedMotion.matches) {
        requestAnimationFrame(() => page.classList.add("is-entering"));
        window.setTimeout(() => page.classList.remove("is-entering"), 520);
      }
    });

    routeLinks.forEach((link) => {
      const isCurrent = link.dataset.routeLink === route;
      if (isCurrent) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    closeMenu();
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    if (focus) {
      const heading = currentPage?.querySelector("h1");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      } else {
        main.focus({ preventScroll: true });
      }
    }
  }

  function selectAlbum(index) {
    const albumIndex = Number(index);
    document.querySelectorAll("[data-album]").forEach((row) => {
      const selected = Number(row.dataset.album) === albumIndex;
      row.classList.toggle("is-active", selected);
      row.setAttribute("aria-pressed", String(selected));
    });
    document.querySelectorAll("[data-album-cover]").forEach((cover) => {
      cover.classList.toggle("is-selected", Number(cover.dataset.albumCover) === albumIndex);
    });
    document.querySelector("#album-listen").href = albumLinks[albumIndex];
  }

  function selectMusicTheme(button) {
    const theme = musicThemes[button.dataset.theme];
    document.querySelectorAll("[data-theme]").forEach((tab) => {
      const selected = tab === button;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    document.querySelector("#theme-note").textContent = theme.note;
    selectAlbum(theme.album);
  }

  function applyTimelineVisual(entry, token) {
    if (token !== timelineChangeToken) return;
    const visual = document.querySelector("#timeline-visual");
    const images = [
      document.querySelector("#timeline-image-main"),
      document.querySelector("#timeline-image-detail"),
      document.querySelector("#timeline-image-context"),
    ];

    document.querySelector("#timeline-visual-year").textContent = `${entry.year} · ${entry.frame}`;
    document.querySelector("#timeline-visual-title").textContent = entry.title;
    visual.classList.toggle("contact-sheet--artwork", entry.type === "artwork");
    images.forEach((image, imageIndex) => {
      image.src = entry.image;
      image.alt = imageIndex === 0 ? entry.alt : "";
      image.style.objectPosition = entry.positions[imageIndex];
    });
    requestAnimationFrame(() => visual.classList.remove("is-changing"));
  }

  function selectTimeline(index) {
    const timelineIndex = Number(index);
    const entry = timelineEvents[timelineIndex];
    const visual = document.querySelector("#timeline-visual");
    const image = document.querySelector("#timeline-image-main");
    const token = ++timelineChangeToken;

    document.querySelectorAll("[data-timeline]").forEach((row) => {
      const selected = Number(row.dataset.timeline) === timelineIndex;
      row.classList.toggle("is-active", selected);
      row.setAttribute("aria-pressed", String(selected));
      row.tabIndex = selected ? 0 : -1;
    });

    if (image.getAttribute("src") === entry.image || reducedMotion.matches) {
      applyTimelineVisual(entry, token);
      return;
    }

    visual.classList.add("is-changing");
    const preloader = new Image();
    preloader.src = entry.image;
    const commit = () => window.setTimeout(() => applyTimelineVisual(entry, token), 120);
    if (preloader.complete) commit();
    else {
      preloader.addEventListener("load", commit, { once: true });
      preloader.addEventListener("error", commit, { once: true });
    }
  }

  function applyRoleImage(work, token) {
    if (token !== roleChangeToken) return;
    const image = document.querySelector("#acting-image");
    image.src = work.image;
    image.alt = work.alt;
    image.style.objectPosition = work.position || "center";
    requestAnimationFrame(() => image.classList.remove("is-changing"));
  }

  function selectRole(index) {
    const roleIndex = Number(index);
    const work = actingWorks[roleIndex];
    const image = document.querySelector("#acting-image");
    const token = ++roleChangeToken;

    document.querySelectorAll("[data-role]").forEach((row) => {
      const selected = Number(row.dataset.role) === roleIndex;
      row.classList.toggle("is-active", selected);
      row.setAttribute("aria-pressed", String(selected));
    });

    document.querySelector("#acting-role").textContent = work.role;
    document.querySelector("#acting-summary").textContent = work.summary;
    document.querySelector("#acting-source").href = work.source;
    document.querySelector("#frame-code").textContent = work.frame;

    if (image.getAttribute("src") === work.image || reducedMotion.matches) {
      applyRoleImage(work, token);
      return;
    }

    image.classList.add("is-changing");
    const preloader = new Image();
    preloader.src = work.image;
    const commit = () => window.setTimeout(() => applyRoleImage(work, token), 140);
    if (preloader.complete) commit();
    else {
      preloader.addEventListener("load", commit, { once: true });
      preloader.addEventListener("error", commit, { once: true });
    }
  }

  function selectWord(index) {
    const wordIndex = Number(index);
    const entry = interviewWords[wordIndex];
    document.querySelectorAll("[data-word]").forEach((row) => {
      const selected = Number(row.dataset.word) === wordIndex;
      row.classList.toggle("is-active", selected);
      row.setAttribute("aria-pressed", String(selected));
    });
    const quote = document.querySelector("#words-quote");
    const portrait = document.querySelector("#words-portrait");
    const image = document.querySelector("#words-image");
    const imageCaption = document.querySelector("#words-image-caption");
    const original = document.querySelector("#words-original");
    const quoteLength = [...entry.quote.replace(/[\s，。、“”！；：]/g, "")].length;

    quote.textContent = entry.quote;
    quote.dataset.fit = quoteLength > 22 ? "compact" : quoteLength > 12 ? "balanced" : "relaxed";
    original.textContent = entry.original;
    original.lang = entry.originalLang;
    document.querySelector("#words-source-name").textContent = entry.source;
    document.querySelector("#words-source-link").href = entry.url;

    if (image.getAttribute("src") !== entry.image) {
      portrait.classList.add("is-loading");
      const preloader = new Image();
      preloader.src = entry.image;
      const applyImage = () => {
        image.src = entry.image;
        image.alt = entry.imageAlt;
        image.style.objectPosition = entry.imagePosition;
        imageCaption.textContent = entry.imageCaption;
        portrait.classList.remove("is-loading");
      };
      if (preloader.complete) applyImage();
      else {
        preloader.addEventListener("load", applyImage, { once: true });
        preloader.addEventListener("error", applyImage, { once: true });
      }
    } else {
      image.alt = entry.imageAlt;
      image.style.objectPosition = entry.imagePosition;
      imageCaption.textContent = entry.imageCaption;
    }
  }

  function bindDirectionalList(containerSelector, itemSelector, direction = "vertical") {
    const container = document.querySelector(containerSelector);
    if (!container) return;
    const items = [...container.querySelectorAll(itemSelector)];
    const previousKeys = direction === "horizontal" ? ["ArrowLeft"] : ["ArrowUp"];
    const nextKeys = direction === "horizontal" ? ["ArrowRight"] : ["ArrowDown"];

    container.addEventListener("keydown", (event) => {
      const currentIndex = items.indexOf(document.activeElement);
      if (currentIndex === -1) return;
      let nextIndex = currentIndex;
      if (previousKeys.includes(event.key)) nextIndex = (currentIndex - 1 + items.length) % items.length;
      if (nextKeys.includes(event.key)) nextIndex = (currentIndex + 1) % items.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = items.length - 1;
      if (nextIndex === currentIndex && !["Home", "End"].includes(event.key)) return;
      event.preventDefault();
      items[nextIndex].focus();
      items[nextIndex].click();
    });
  }

  menuToggle.addEventListener("click", () => {
    const open = !header.classList.contains("is-menu-open");
    header.classList.toggle("is-menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "关闭导航" : "打开导航");
    menuToggle.title = open ? "关闭导航" : "打开导航";
  });

  routeLinks.forEach((link) => link.addEventListener("click", () => closeMenu()));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu({ returnFocus: true });
  });

  document.querySelectorAll("[data-theme]").forEach((button) => {
    button.addEventListener("click", () => selectMusicTheme(button));
  });
  document.querySelectorAll("[data-album]").forEach((button) => {
    button.addEventListener("click", () => {
      const theme = albumThemes[Number(button.dataset.album)];
      selectMusicTheme(document.querySelector(`[data-theme="${theme}"]`));
    });
  });
  document.querySelectorAll("[data-timeline]").forEach((button) => {
    button.addEventListener("click", () => selectTimeline(button.dataset.timeline));
  });
  document.querySelectorAll("[data-role]").forEach((button) => {
    button.addEventListener("click", () => selectRole(button.dataset.role));
  });
  document.querySelectorAll("[data-word]").forEach((button) => {
    button.addEventListener("click", () => selectWord(button.dataset.word));
  });

  bindDirectionalList(".theme-tabs", "[data-theme]", "horizontal");
  bindDirectionalList(".album-index", "[data-album]");
  bindDirectionalList(".timeline", "[data-timeline]");
  bindDirectionalList(".role-index", "[data-role]");
  bindDirectionalList(".words-index", "[data-word]");

  window.addEventListener("hashchange", () => renderRoute({ focus: true }));
  renderRoute();
  selectMusicTheme(document.querySelector('[data-theme][aria-selected="true"]'));
  selectTimeline(6);
  selectRole(0);
  selectWord(0);
})();
