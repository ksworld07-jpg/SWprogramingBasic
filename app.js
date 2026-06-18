/* ==========================================================================
   HO RANG I   M A T J I P   -   A P P L I C A T I O N   L O G I C
   ========================================================================== */

// Curated Korea University (Anam) Restaurant Dataset
const RESTAURANT_DATA = [
  {
    id: 1,
    name: "고른햇살",
    category: "korean",
    rating: 4.8,
    reviewCount: 345,
    menu: [
      { name: "참치김밥", price: "4,500원" },
      { name: "라볶이", price: "5,500원" },
      { name: "토종순대", price: "5,000원" },
      { name: "제육김밥", price: "4,500원" }
    ],
    location: "humanities", // Humanities campus / Chamsari street
    locationDesc: "안암역 2번 출구 도보 2분 (참살이길 초입)",
    tags: ["가성비", "혼밥"],
    hours: "매일 06:30 - 23:30",
    coords: [37.5855, 127.0292],
    tip: "참치김밥이 성인 팔뚝만 한 크기로 유명합니다. 고대생들에게는 라볶이 국물에 참치김밥을 찍어 먹는 조합이 '공식 국룰'이자 안암 최고의 소울푸드입니다."
  },
  {
    id: 2,
    name: "영철버거",
    category: "western",
    rating: 4.5,
    reviewCount: 180,
    menu: [
      { name: "스트리트버거", price: "4,500원" },
      { name: "치즈스트리트버거", price: "5,500원" },
      { name: "자이언트불고기버거", price: "6,500원" }
    ],
    location: "humanities",
    locationDesc: "정대후문 옆 골목 도보 1분",
    tags: ["가성비", "혼밥"],
    hours: "매일 10:00 - 21:00",
    coords: [37.5841, 127.0297],
    tip: "고려대 역사와 함께 숨 쉬어온 유서 깊은 버거집입니다. 잘게 볶은 고기와 청양고추의 한국식 조합이 훌륭하며, 과거 IMF 시절 고대생들에게 무료로 버거를 나누어주셨던 사장님의 정을 느낄 수 있습니다."
  },
  {
    id: 3,
    name: "용초수",
    category: "asian",
    rating: 4.7,
    reviewCount: 210,
    menu: [
      { name: "꿔바로우 (대)", price: "19,000원" },
      { name: "호남볶음밥", price: "8,000원" },
      { name: "사천우육면", price: "8,500원" },
      { name: "토마토계란면", price: "8,500원" }
    ],
    location: "humanities",
    locationDesc: "안암역 3번 출구 스타벅스 뒷골목 2층",
    tags: ["단체", "데이트"],
    hours: "매일 11:00 - 21:30 (Break 15:00-16:30)",
    coords: [37.5857, 127.0285],
    tip: "안암 최고의 꿔바로우 성지입니다. 아주 바삭하고 신맛이 강한 정통 소스가 코를 찌릅니다. 기름진 꿔바로우와 꿀조합인 매콤한 호남볶음밥은 꼭 세트로 주문하세요!"
  },
  {
    id: 4,
    name: "특별식당",
    category: "asian",
    rating: 4.6,
    reviewCount: 140,
    menu: [
      { name: "오야꼬동 (닭고기)", price: "8,500원" },
      { name: "규동 (소고기)", price: "9,500원" },
      { name: "에비동 (새우)", price: "9,500원" },
      { name: "사케동 (연어)", price: "12,500원" }
    ],
    location: "humanities",
    locationDesc: "정대후문 옆 일방통행길 골목",
    tags: ["혼밥", "데이트"],
    hours: "월-토 11:30 - 20:30 (Break 15:00-17:00, 일 휴무)",
    coords: [37.5852, 127.0298],
    tip: "아늑하고 정갈한 일본식 덮밥 맛집입니다. 밥과 소스가 부족하면 사장님께서 따뜻하게 무한 리필해 주십니다. 바 자리가 있어 혼밥 난이도가 매우 낮습니다."
  },
  {
    id: 5,
    name: "무르무르 드 구스토",
    category: "western",
    rating: 4.7,
    reviewCount: 195,
    menu: [
      { name: "통삼겹 콩피 스테이크", price: "23,000원" },
      { name: "트러플 버섯 크림 파스타", price: "17,500원" },
      { name: "마르게리따 피자", price: "16,500원" }
    ],
    location: "humanities",
    locationDesc: "안암역 3번 출구 올리브영 빌딩 4층",
    tags: ["데이트"],
    hours: "매일 11:30 - 21:00 (Break 15:00-17:00)",
    coords: [37.5836, 127.0294],
    tip: "안암동에서 분위기 있는 소개팅이나 데이트를 원할 때 가장 먼저 예약해야 하는 이탈리안 레스토랑입니다. 메인 메뉴 주문 시 웰컴 샐러드가 아주 넉넉하게 제공됩니다."
  },
  {
    id: 6,
    name: "비야 (BIYA)",
    category: "korean",
    rating: 4.4,
    reviewCount: 165,
    menu: [
      { name: "부대찌개 (1인분)", price: "8,000원" },
      { name: "라면사리", price: "1,000원" }
    ],
    location: "humanities",
    locationDesc: "안암역 3번 출구 맥도날드 뒷골목",
    tags: ["가성비", "해장"],
    hours: "매일 10:00 - 21:30",
    coords: [37.5849, 127.0290],
    tip: "해시브라운 맛집으로 소문난 부대찌개 집입니다! 인원수대로 주문하면 밥과 라면사리가 리필되며, 부대찌개가 끓기 전에 갓 튀겨 나오는 해시브라운을 케첩에 찍어 먹는 재미가 쏠쏠합니다."
  },
  {
    id: 7,
    name: "백두산",
    category: "asian",
    rating: 4.6,
    reviewCount: 110,
    menu: [
      { name: "양꼬치 (10개)", price: "14,000원" },
      { name: "지삼선 (가지 요리)", price: "15,000원" },
      { name: "꿔바로우", price: "16,000원" },
      { name: "마파두부", price: "12,000원" }
    ],
    location: "science",
    locationDesc: "안암오거리 자연계 캠퍼스 방향 골목",
    tags: ["단체"],
    hours: "매일 16:00 - 02:00",
    coords: [37.5842, 127.0321],
    tip: "이공대생들의 단골 회식 장소입니다. 촉촉하고 겉은 바삭하게 튀긴 지삼선(가지튀김)이 숨겨진 킬러 메뉴이며, 여러 명에서 안주를 시키다 보면 사장님께서 볶음면이나 만두 서비스를 챙겨주십니다."
  },
  {
    id: 8,
    name: "동우설렁탕",
    category: "korean",
    rating: 4.8,
    reviewCount: 280,
    menu: [
      { name: "설렁탕", price: "10,000원" },
      { name: "설렁탕 (특)", price: "12,000원" },
      { name: "수육 (중)", price: "30,000원" }
    ],
    location: "humanities",
    locationDesc: "고려대 메인 게이트 건너편 골목 안쪽",
    tags: ["해장", "혼밥"],
    hours: "월-토 10:00 - 21:00 (일요일 휴무)",
    coords: [37.5878, 127.0315],
    tip: "안암에서 가장 오래된 설렁탕 노포 중 하나입니다. 국물이 뿌옇지 않고 맑고 깊은 맛을 냅니다. 단골들은 설렁탕이 나오자마자 깍두기 국물을 요청해 뚝배기에 부어 먹습니다. 밥과 소면 사리 리필이 가능합니다."
  },
  {
    id: 9,
    name: "소담하게",
    category: "korean",
    rating: 4.5,
    reviewCount: 95,
    menu: [
      { name: "생연어덮밥", price: "12,000원" },
      { name: "매콤 대창덮밥", price: "12,500원" },
      { name: "큐브 스테이크덮밥", price: "11,500원" }
    ],
    location: "science",
    locationDesc: "안암오거리 이공대 후문 가는 골목길",
    tags: ["혼밥", "데이트"],
    hours: "월-토 11:00 - 21:00 (Break 15:00-17:00, 일 휴무)",
    coords: [37.5838, 127.0318],
    tip: "이공대 오거리 근처에서 가장 정갈하게 1인 가정식을 먹을 수 있는 곳입니다. 두툼하게 썰어 올린 연어덮밥과 불향 가득한 매콤 대창덮밥이 가장 인기가 좋습니다."
  },
  {
    id: 10,
    name: "와플앨리 (미뇽)",
    category: "cafe",
    rating: 4.7,
    reviewCount: 150,
    menu: [
      { name: "벨기에 와플 (2pcs)", price: "4,000원" },
      { name: "젤라토 싱글컵", price: "3,800원" },
      { name: "아메리카노", price: "3,500원" },
      { name: "와플 젤라토 세트", price: "9,500원" }
    ],
    location: "humanities",
    locationDesc: "참살이길 정대후문 근처 골목",
    tags: ["데이트"],
    hours: "매일 11:00 - 22:30",
    coords: [37.5854, 127.0289],
    tip: "겉바속촉 수제 와플과 쫀득한 수제 젤라토의 조합이 예술입니다. 가게 내부가 나무 질감의 따스하고 아늑한 분위기라 공강 시간에 수다를 떨거나 조용히 과제하기 좋습니다."
  },
  {
    id: 11,
    name: "춘자",
    category: "pub",
    rating: 4.3,
    reviewCount: 250,
    menu: [
      { name: "과일 막걸리 (딸기/바나나)", price: "6,000원" },
      { name: "치즈김치전", price: "12,000원" },
      { name: "모듬 소시지 & 감자튀김", price: "13,000원" }
    ],
    location: "humanities",
    locationDesc: "참살이길 지하 1층 노란색 간판",
    tags: ["단체", "가성비"],
    hours: "매일 17:00 - 03:00",
    coords: [37.5851, 127.0286],
    tip: "안암동 대학가의 술집 문화를 대표하는 상징적인 곳입니다. 안주 가격이 매우 착하고 맛도 보장되며, 특히 새콤달콤한 생과일 딸기 막걸리는 술 맛이 안 나 음료수처럼 넘어가니 과음을 주의하세요!"
  },
  {
    id: 12,
    name: "형제집",
    category: "korean",
    rating: 4.5,
    reviewCount: 135,
    menu: [
      { name: "연탄 돼지불고기 (1인분)", price: "8,500원" },
      { name: "연탄 고추장불고기", price: "9,000원" },
      { name: "셀프 볶음밥", price: "2,000원" }
    ],
    location: "humanities",
    locationDesc: "정대후문 앞 먹자골목 초입",
    tags: ["가성비", "단체"],
    hours: "매일 11:00 - 22:30",
    coords: [37.5850, 127.0305],
    tip: "연탄불에 직접 구워 불향이 입혀진 돼지불고기가 단연 압권입니다. 파채와 고기를 쌈무에 싸 먹고 나면 남은 양념에 밥, 김가루, 참기름을 듬뿍 넣어 볶아먹는 볶음밥은 배가 불러도 꼭 드셔야 합니다."
  },
  {
    id: 13,
    name: "피카커피 (FIKA COFFEE)",
    category: "cafe",
    rating: 4.6,
    reviewCount: 98,
    menu: [
      { name: "스웨디시 아인슈페너", price: "5,500원" },
      { name: "플랫 화이트", price: "4,500원" },
      { name: "수제 당근케이크", price: "6,000원" }
    ],
    location: "science",
    locationDesc: "안암오거리 자연캠 골목 주택가 사이",
    tags: ["데이트", "혼밥"],
    hours: "매일 12:00 - 22:00",
    coords: [37.5829, 127.0323],
    tip: "북유럽 감성이 물씬 풍기는 분위기 깡패 카페입니다. 쫀쫀하고 묵직한 크림이 올라간 아인슈페너와 촉촉한 시나몬 향의 당근케이크의 조화가 훌륭하며, 이공대생들의 조용한 힐링 아지트입니다."
  }
];

// App State Management
const state = {
  theme: "dark",
  searchTerm: "",
  activeCategory: "all",
  activeLocation: "all",
  activeTags: new Set(),
  sortBy: "default",
  filteredData: [...RESTAURANT_DATA],
  map: null,
  markers: {},
  activeMarkerId: null
};

// DOM Elements
const elements = {
  restaurantList: document.getElementById("restaurant-list"),
  restaurantCount: document.getElementById("restaurant-count"),
  searchInput: document.getElementById("search-input"),
  btnClearSearch: document.getElementById("btn-clear-search"),
  sortSelect: document.getElementById("sort-select"),
  categoryTabs: document.querySelectorAll(".category-tab"),
  locationPills: document.getElementById("location-pills"),
  tagPills: document.getElementById("tag-pills"),
  btnResetFilters: document.getElementById("btn-reset-filters"),
  themeToggle: document.getElementById("theme-toggle"),
  
  // Modals
  detailModal: document.getElementById("detail-modal"),
  btnCloseDetail: document.getElementById("btn-close-detail"),
  modalDetailBody: document.getElementById("modal-detail-body"),
  
  // Roulette
  btnRoulette: document.getElementById("btn-roulette"),
  rouletteModal: document.getElementById("roulette-modal"),
  btnCloseRoulette: document.getElementById("btn-close-roulette"),
  btnSpinStart: document.getElementById("btn-spin-start"),
  slotReel: document.getElementById("slot-reel"),
  rouletteResultCard: document.getElementById("roulette-result-card")
};

// ==========================================================================
// 1. INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initMap();
  bindEvents();
  applyFilters();
});

// Theme Initialization
function initTheme() {
  const savedTheme = localStorage.getItem("ku-food-theme") || "dark";
  state.theme = savedTheme;
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon();
}

function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  localStorage.setItem("ku-food-theme", state.theme);
  updateThemeIcon();
}

function updateThemeIcon() {
  const icon = elements.themeToggle.querySelector("i");
  if (state.theme === "light") {
    icon.className = "fa-solid fa-sun";
    elements.themeToggle.style.color = "var(--gold)";
  } else {
    icon.className = "fa-solid fa-moon";
    elements.themeToggle.style.color = "var(--text-main)";
  }
}

// ==========================================================================
// 2. LEAFLET MAP INTEGRATION
// ==========================================================================
function initMap() {
  // Center map around Korea University / Anam Station area
  const centerCoords = [37.5854, 127.0304];
  state.map = L.map("map", {
    center: centerCoords,
    zoom: 16,
    zoomControl: true,
    minZoom: 15,
    maxZoom: 18
  });

  // OpenStreetMap Tile Layer
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(state.map);

  // Add Campus Reference Markers (Visual Anchors)
  // 1. Humanities Campus (인문계 캠퍼스)
  L.circle([37.5885, 127.0336], {
    color: '#8B0029',
    fillColor: '#8B0029',
    fillOpacity: 0.1,
    radius: 100
  }).addTo(state.map).bindTooltip("고려대 인문계 캠퍼스", { permanent: true, direction: "center", className: "label-campus-humanities" });

  // 2. Science Campus (자연계 캠퍼스)
  L.circle([37.5832, 127.0300], {
    color: '#3b82f6',
    fillColor: '#3b82f6',
    fillOpacity: 0.1,
    radius: 100
  }).addTo(state.map).bindTooltip("고려대 자연계 캠퍼스", { permanent: true, direction: "center", className: "label-campus-science" });
}

// Update Map Markers based on filtered data
function updateMapMarkers() {
  // Clear existing markers
  for (const id in state.markers) {
    state.map.removeLayer(state.markers[id]);
  }
  state.markers = {};

  // Define Custom Icons
  const createCustomIcon = (category, isActive) => {
    let iconHtml = '<i class="fa-solid fa-location-pin"></i>';
    let className = 'custom-marker';
    
    if (category === 'korean') iconHtml = '<i class="fa-solid fa-bowl-rice"></i>';
    else if (category === 'asian') iconHtml = '<i class="fa-solid fa-noodles"></i>';
    else if (category === 'western') iconHtml = '<i class="fa-solid fa-pizza-slice"></i>';
    else if (category === 'cafe') iconHtml = '<i class="fa-solid fa-mug-saucer"></i>';
    else if (category === 'pub') iconHtml = '<i class="fa-solid fa-beer-mug-empty"></i>';

    if (isActive) {
      className += ' active-marker';
    }

    return L.divIcon({
      html: `<div class="marker-pin-inner">${iconHtml}</div>`,
      className: `${className} marker-cat-${category}`,
      iconSize: isActive ? [38, 38] : [32, 32],
      iconAnchor: isActive ? [19, 38] : [16, 32]
    });
  };

  // Add markers for current filtered restaurants
  state.filteredData.forEach(rest => {
    const isActive = state.activeMarkerId === rest.id;
    const markerIcon = createCustomIcon(rest.category, isActive);
    
    const marker = L.marker(rest.coords, { icon: markerIcon }).addTo(state.map);
    
    // Popup template
    const popupContent = `
      <div class="map-popup-card">
        <h4>${rest.name}</h4>
        <p><i class="fa-solid fa-star" style="color: var(--gold);"></i> <strong>${rest.rating}</strong> (${rest.reviewCount})</p>
        <p style="font-size: 0.75rem; margin-bottom: 0.4rem;">${rest.menu[0].name} (${rest.menu[0].price})</p>
        <button class="btn-popup-detail" onclick="openRestaurantDetail(${rest.id})">상세 정보</button>
      </div>
    `;
    
    marker.bindPopup(popupContent, { closeButton: false });
    
    // Bind click events
    marker.on("click", () => {
      highlightActiveCard(rest.id);
    });

    state.markers[rest.id] = marker;
  });

  // Fit bounds if there are markers, otherwise keep default view
  if (state.filteredData.length > 0) {
    const group = new L.featureGroup(Object.values(state.markers));
    state.map.fitBounds(group.getBounds().pad(0.15));
  }
}

// Highlight the active card in the list
function highlightActiveCard(id) {
  state.activeMarkerId = id;
  
  // Remove active highlight from all cards
  const cards = document.querySelectorAll(".restaurant-card");
  cards.forEach(card => card.classList.remove("active-marker"));
  
  // Highlight targeted card
  const targetCard = document.getElementById(`rest-card-${id}`);
  if (targetCard) {
    targetCard.classList.add("active-marker");
    targetCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // Set leaflet active icon
  updateMapMarkers();
}

// Focus restaurant from card click
function focusRestaurant(id, coords) {
  state.activeMarkerId = id;
  state.map.setView(coords, 17, { animate: true, duration: 0.5 });
  
  if (state.markers[id]) {
    state.markers[id].openPopup();
  }
  
  highlightActiveCard(id);
}

// ==========================================================================
// 3. SEARCH & FILTER LOGIC
// ==========================================================================
function bindEvents() {
  // Search Bar
  elements.searchInput.addEventListener("input", (e) => {
    state.searchTerm = e.target.value.trim().toLowerCase();
    elements.btnClearSearch.style.display = state.searchTerm.length > 0 ? "block" : "none";
    applyFilters();
  });

  elements.btnClearSearch.addEventListener("click", () => {
    elements.searchInput.value = "";
    state.searchTerm = "";
    elements.btnClearSearch.style.display = "none";
    applyFilters();
  });

  // Sorting
  elements.sortSelect.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    applyFilters();
  });

  // Category Tabs
  elements.categoryTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      elements.categoryTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      state.activeCategory = tab.dataset.category;
      applyFilters();
    });
  });

  // Location Pills
  elements.locationPills.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill-btn");
    if (!pill) return;
    
    const pills = elements.locationPills.querySelectorAll(".pill-btn");
    pills.forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
    state.activeLocation = pill.dataset.location;
    applyFilters();
  });

  // Tag Pills
  elements.tagPills.addEventListener("click", (e) => {
    const pill = e.target.closest(".pill-btn");
    if (!pill) return;
    
    const tag = pill.dataset.tag;
    
    if (state.activeTags.has(tag)) {
      state.activeTags.delete(tag);
      pill.classList.remove("active");
    } else {
      state.activeTags.add(tag);
      pill.classList.add("active");
    }
    applyFilters();
  });

  // Reset Filters
  elements.btnResetFilters.addEventListener("click", resetAllFilters);

  // Theme Toggle
  elements.themeToggle.addEventListener("click", toggleTheme);

  // Modals close
  elements.btnCloseDetail.addEventListener("click", () => closeModal(elements.detailModal));
  elements.btnCloseRoulette.addEventListener("click", () => closeModal(elements.rouletteModal));
  
  // Close modal when clicking backdrop
  [elements.detailModal, elements.rouletteModal].forEach(modal => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });

  // Roulette Events
  elements.btnRoulette.addEventListener("click", openRoulette);
  elements.btnSpinStart.addEventListener("click", startRouletteSpin);
}

function resetAllFilters() {
  // Clear search
  elements.searchInput.value = "";
  state.searchTerm = "";
  elements.btnClearSearch.style.display = "none";

  // Reset category tab
  elements.categoryTabs.forEach(t => t.classList.remove("active"));
  elements.categoryTabs[0].classList.add("active");
  state.activeCategory = "all";

  // Reset locations
  const locPills = elements.locationPills.querySelectorAll(".pill-btn");
  locPills.forEach(p => p.classList.remove("active"));
  locPills[0].classList.add("active");
  state.activeLocation = "all";

  // Reset tags
  const tagPills = elements.tagPills.querySelectorAll(".pill-btn");
  tagPills.forEach(p => p.classList.remove("active"));
  state.activeTags.clear();

  // Reset sort
  elements.sortSelect.value = "default";
  state.sortBy = "default";

  applyFilters();
}

function applyFilters() {
  let result = [...RESTAURANT_DATA];

  // 1. Search Query
  if (state.searchTerm) {
    result = result.filter(rest => {
      const matchName = rest.name.toLowerCase().includes(state.searchTerm);
      const matchMenu = rest.menu.some(m => m.name.toLowerCase().includes(state.searchTerm));
      const matchTag = rest.tags.some(t => t.toLowerCase().includes(state.searchTerm));
      return matchName || matchMenu || matchTag;
    });
  }

  // 2. Category Filter
  if (state.activeCategory !== "all") {
    result = result.filter(rest => rest.category === state.activeCategory);
  }

  // 3. Location Filter
  if (state.activeLocation !== "all") {
    result = result.filter(rest => rest.location === state.activeLocation);
  }

  // 4. Tag Filter (Matches if restaurant has ALL active tags)
  if (state.activeTags.size > 0) {
    result = result.filter(rest => {
      return Array.from(state.activeTags).every(tag => rest.tags.includes(tag));
    });
  }

  // 5. Sorting
  if (state.sortBy === "rating-desc") {
    result.sort((a, b) => b.rating - a.rating);
  } else if (state.sortBy === "reviews-desc") {
    result.sort((a, b) => b.reviewCount - a.reviewCount);
  } else if (state.sortBy === "name-asc") {
    result.sort((a, b) => a.name.localeCompare(b.name, "ko"));
  }

  state.filteredData = result;
  renderRestaurantList();
  updateMapMarkers();
}

// ==========================================================================
// 4. LIST RENDERING
// ==========================================================================
function renderRestaurantList() {
  elements.restaurantCount.textContent = state.filteredData.length;
  elements.restaurantList.innerHTML = "";

  if (state.filteredData.length === 0) {
    elements.restaurantList.innerHTML = `
      <div class="list-placeholder">
        <i class="fa-solid fa-triangle-exclamation"></i>
        <p>선택하신 조건에 맞는 맛집이 없습니다.<br>다른 필터를 사용해보세요!</p>
      </div>
    `;
    return;
  }

  state.filteredData.forEach(rest => {
    const card = document.createElement("div");
    card.className = "restaurant-card card";
    card.id = `rest-card-${rest.id}`;
    if (state.activeMarkerId === rest.id) {
      card.classList.add("active-marker");
    }

    // Category display translation
    let catKor = "한식";
    if (rest.category === "asian") catKor = "일식/중식";
    else if (rest.category === "western") catKor = "양식";
    else if (rest.category === "cafe") catKor = "카페/디저트";
    else if (rest.category === "pub") catKor = "술집/포차";

    const tagHtml = rest.tags.map(tag => `<span class="tag-badge">#${tag}</span>`).join("");
    const distanceText = rest.location === "humanities" ? "인문캠 인근" : "자연캠 인근";

    card.innerHTML = `
      <div class="card-header">
        <div class="card-title-group">
          <h3>${rest.name} <span class="card-category">${catKor}</span></h3>
        </div>
        <div class="card-rating">
          <i class="fa-solid fa-star"></i>
          <span>${rest.rating.toFixed(1)}</span>
          <span class="review-count">(${rest.reviewCount})</span>
        </div>
      </div>
      <div class="card-menu">
        <strong>대표메뉴:</strong> ${rest.menu[0].name} (${rest.menu[0].price})
      </div>
      <div class="card-footer">
        <div class="card-tags">${tagHtml}</div>
        <span class="card-distance"><i class="fa-solid fa-compass"></i> ${distanceText}</span>
      </div>
    `;

    // Click handler to focus restaurant on map
    card.addEventListener("click", () => {
      focusRestaurant(rest.id, rest.coords);
    });

    elements.restaurantList.appendChild(card);
  });
}

// ==========================================================================
// 5. DETAIL MODAL
// ==========================================================================
function openRestaurantDetail(id) {
  const rest = RESTAURANT_DATA.find(r => r.id === id);
  if (!rest) return;

  // Category display translation
  let catKor = "한식";
  if (rest.category === "asian") catKor = "일식/중식";
  else if (rest.category === "western") catKor = "양식";
  else if (rest.category === "cafe") catKor = "카페/디저트";
  else if (rest.category === "pub") catKor = "술집/포차";

  const menuRowsHtml = rest.menu.map(m => `
    <tr>
      <td class="menu-name">${m.name}</td>
      <td class="menu-price">${m.price}</td>
    </tr>
  `).join("");

  const content = `
    <div class="detail-header">
      <div class="detail-title">
        <h2 id="modal-title">${rest.name}</h2>
        <div class="detail-meta">
          <span class="card-category" style="font-size: 0.9rem;">${catKor}</span>
          <span class="detail-rating">
            <i class="fa-solid fa-star"></i> ${rest.rating.toFixed(1)}
            <span class="review-count" style="font-size: 0.9rem; margin-left: 2px;">(${rest.reviewCount}개 평가)</span>
          </span>
        </div>
      </div>
    </div>

    <div class="detail-section">
      <h4><i class="fa-solid fa-circle-info"></i> 기본 정보</h4>
      <div class="detail-info-grid">
        <div class="info-item">
          <span class="info-label">영업시간</span>
          <span class="info-value">${rest.hours}</span>
        </div>
        <div class="info-item">
          <span class="info-label">상세위치</span>
          <span class="info-value">${rest.locationDesc}</span>
        </div>
      </div>
    </div>

    <div class="detail-section">
      <h4><i class="fa-solid fa-bars"></i> 추천 메뉴</h4>
      <table class="menu-table">
        <tbody>
          ${menuRowsHtml}
        </tbody>
      </table>
    </div>

    <div class="student-tip-box">
      <div class="tip-header">
        <i class="fa-solid fa-tiger"></i> 고대생 실전 꿀팁
      </div>
      <div class="tip-content">
        "${rest.tip}"
      </div>
    </div>
  `;

  elements.modalDetailBody.innerHTML = content;
  openModal(elements.detailModal);
}

// Global helper to open detail from onclick marker code
window.openRestaurantDetail = openRestaurantDetail;

// Modal Helpers
function openModal(modal) {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // Prevent background scroll
}

function closeModal(modal) {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = ""; // Restore scroll
}

// ==========================================================================
// 6. RANDOM RECOMMENDATION ROULETTE ("오늘 뭐 먹지?")
// ==========================================================================
let isRouletteSpinning = false;

function openRoulette() {
  if (state.filteredData.length === 0) {
    alert("현재 선택한 필터 조건에 맞는 맛집이 없어 룰렛을 돌릴 수 없습니다. 필터를 다르게 조절해주세요!");
    return;
  }
  
  // Reset roulette display
  elements.slotReel.innerHTML = '<div class="reel-item">어떤 걸 먹을까?</div>';
  elements.rouletteResultCard.style.display = "none";
  elements.btnSpinStart.disabled = false;
  elements.btnSpinStart.innerHTML = '<i class="fa-solid fa-circle-play"></i> 룰렛 돌리기';
  
  openModal(elements.rouletteModal);
}

function startRouletteSpin() {
  if (isRouletteSpinning) return;
  isRouletteSpinning = true;
  elements.btnSpinStart.disabled = true;
  elements.btnSpinStart.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> 고르는 중...';
  elements.rouletteResultCard.style.display = "none";

  const candidates = [...state.filteredData];
  const spinDuration = 3000; // Total spin duration in milliseconds
  const tickInterval = 60; // Tick time in ms (speed of change)
  const startTime = Date.now();
  
  // Set up animation ticker
  const ticker = setInterval(() => {
    const randomIdx = Math.floor(Math.random() * candidates.length);
    const selected = candidates[randomIdx];
    elements.slotReel.innerHTML = `<div class="reel-item animate-zoom-in">${selected.name}</div>`;
  }, tickInterval);

  // Stop ticker and settle on result
  setTimeout(() => {
    clearInterval(ticker);
    
    // Choose actual winner
    const winnerIdx = Math.floor(Math.random() * candidates.length);
    const winner = candidates[winnerIdx];
    
    // Display winner in reel
    elements.slotReel.innerHTML = `
      <div class="reel-item" style="color: var(--crimson-light); font-size: 1.5rem; text-shadow: 0 0 10px rgba(139,0,41,0.3);">
        🎉 ${winner.name} 🎉
      </div>
    `;

    // Populate result card
    let catKor = "한식";
    if (winner.category === "asian") catKor = "일식/중식";
    else if (winner.category === "western") catKor = "양식";
    else if (winner.category === "cafe") catKor = "카페/디저트";
    else if (winner.category === "pub") catKor = "술집/포차";

    elements.rouletteResultCard.innerHTML = `
      <h3>${winner.name}</h3>
      <p style="margin-bottom: 0.5rem;"><span class="card-category">${catKor}</span> | <i class="fa-solid fa-star" style="color: var(--gold);"></i> <strong>${winner.rating.toFixed(1)}</strong></p>
      <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.4; margin-bottom: 1rem;">"${winner.tip.substring(0, 70)}..."</p>
      <div style="display: flex; gap: 0.5rem; justify-content: center;">
        <button class="btn btn-primary" onclick="goToWinnerFromRoulette(${winner.id}, [${winner.coords.join(',')}])">지도에서 보기</button>
        <button class="btn btn-text" onclick="openRestaurantDetail(${winner.id})">상세 꿀팁 보기</button>
      </div>
    `;
    
    elements.rouletteResultCard.style.display = "block";
    isRouletteSpinning = false;
    elements.btnSpinStart.disabled = false;
    elements.btnSpinStart.innerHTML = '<i class="fa-solid fa-rotate-right"></i> 다시 돌리기';
  }, spinDuration);
}

// Handler for roulette action
function goToWinnerFromRoulette(id, coords) {
  closeModal(elements.rouletteModal);
  focusRestaurant(id, coords);
}
window.goToWinnerFromRoulette = goToWinnerFromRoulette;
