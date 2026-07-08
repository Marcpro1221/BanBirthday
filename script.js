import balconyPortrait from "./asset/Screenshot_2026-07-08-19-22-54-438_com.miui.gallery[1].jpg";
import wideMemory from "./asset/Screenshot_2026-07-08-19-23-00-296_com.miui.gallery[1].jpg";
import cloudCloseup from "./asset/Screenshot_2026-07-08-19-23-19-486_com.miui.gallery[1].jpg";
import favoriteFrame from "./asset/Screenshot_2026-07-08-19-24-37-226_com.miui.gallery.jpg";
import throwbackFavorite from "./asset/WhatsApp Image 2026-06-26 at 21.12.57.jpeg";
import birthdayPets from "./asset/WhatsApp Image 2026-07-01 at 05.56.46.jpeg";
import softCloseup from "./asset/WhatsApp Image 2026-07-03 at 19.56.11.jpeg";
import birthdayPose from "./asset/WhatsApp Image 2026-07-04 at 18.17.24.jpeg";
import morningLook from "./asset/WhatsApp Image 2026-07-05 at 08.22.24.jpeg";

const album = [
  {
    src: balconyPortrait,
    alt: "Ban sitting on a balcony chair",
    label: "Ban",
    caption: "Balcony birthday portrait",
    storyCaption: "A calm birthday look from Ban's favorite balcony spot."
  },
  {
    src: birthdayPets,
    alt: "Ban leaning into a hand indoors",
    label: "Cozy",
    caption: "Birthday pets",
    storyCaption: "Warm attention for Baby Ban on a soft birthday moment."
  },
  {
    src: softCloseup,
    alt: "Ban resting indoors",
    label: "Fluffy",
    caption: "Soft closeup",
    storyCaption: "All fluff, all calm, and completely birthday ready."
  },
  {
    src: birthdayPose,
    alt: "Ban in a relaxed portrait",
    label: "Pose",
    caption: "Birthday pose",
    storyCaption: "Ban giving the camera a quiet celebration pose."
  },
  {
    src: morningLook,
    alt: "Ban looking calm in a portrait photo",
    label: "Morning",
    caption: "Morning birthday look",
    storyCaption: "A fresh birthday morning for the softest white cat."
  },
  {
    src: favoriteFrame,
    alt: "Ban in a relaxed birthday photo",
    label: "Faves",
    caption: "Favorite birthday frame",
    storyCaption: "One of the birthday album favorites for Baby Ban."
  },
  {
    src: cloudCloseup,
    alt: "Ban posing in a portrait screenshot",
    label: "Cloud",
    caption: "Cloud-soft closeup",
    storyCaption: "A close look at Ban's soft birthday glow."
  },
  {
    src: wideMemory,
    alt: "Ban in a wide birthday photo",
    label: "Wide",
    caption: "Wide angle memory",
    storyCaption: "A wider little memory from Ban's birthday collection."
  },
  {
    src: throwbackFavorite,
    alt: "Ban in a tall portrait photo",
    label: "Throwback",
    caption: "Pre-birthday favorite",
    storyCaption: "A sweet favorite saved for the birthday feed."
  }
];

const STORY_DURATION = 5200;

const storyStrip = document.querySelector("#storyStrip");
const postMedia = document.querySelector("#postMedia");
const mainPostImage = document.querySelector("#mainPostImage");
const previousButton = document.querySelector(".media-nav.previous");
const nextButton = document.querySelector(".media-nav.next");
const carouselDots = document.querySelector("#carouselDots");
const miniGrid = document.querySelector("#miniGrid");
const albumModal = document.querySelector("#albumModal");
const albumGrid = document.querySelector("#albumGrid");
const albumFeatureImage = document.querySelector("#albumFeatureImage");
const albumFeatureCaption = document.querySelector("#albumFeatureCaption");
const closeAlbumButtons = document.querySelectorAll("[data-close-album]");
const openAlbumButtons = document.querySelectorAll(".js-open-album");
const storyModal = document.querySelector("#storyModal");
const storyProgress = document.querySelector("#storyProgress");
const storyImage = document.querySelector("#storyImage");
const storyTitle = document.querySelector("#storyTitle");
const storyCaption = document.querySelector("#storyCaption");
const storyViewerMeta = document.querySelector("#storyViewerMeta");
const storyFrame = document.querySelector("#storyFrame");
const previousStoryZone = document.querySelector(".story-zone-prev");
const nextStoryZone = document.querySelector(".story-zone-next");
const closeStoryButtons = document.querySelectorAll("[data-close-story]");
const likeButton = document.querySelector(".like-button");
const saveButton = document.querySelector(".save-button");
const likeCount = document.querySelector("#likeCount");
const commentCount = document.querySelector("#commentCount");
const wishForm = document.querySelector("#wishForm");
const wishInput = document.querySelector("#wishInput");
const wishList = document.querySelector("#wishList");
const focusCommentButton = document.querySelector(".focus-comment");
const celebrationLayer = document.querySelector(".celebration-layer");
const celebrateButtons = document.querySelectorAll(".js-celebrate");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const catReaction = String.fromCodePoint(0x1f63b);
let currentPhotoIndex = 0;
let activeAlbumIndex = 0;
let activeStoryIndex = 0;
let liked = false;
let saved = false;
let likes = 1284;
let comments = 4;
let lastTap = 0;
let lastFocusedElement = null;
let imageSwapTimer = null;
let storyImageSwapTimer = null;
let storyTimer = null;
let storyProgressTimer = null;
let storyStartedAt = 0;

function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

function normalizeIndex(index) {
  return (index + album.length) % album.length;
}

function setPostImage(index) {
  currentPhotoIndex = normalizeIndex(index);
  const photo = album[currentPhotoIndex];

  window.clearTimeout(imageSwapTimer);
  mainPostImage.classList.add("is-switching");

  imageSwapTimer = window.setTimeout(() => {
    mainPostImage.src = photo.src;
    mainPostImage.alt = photo.alt;
    window.setTimeout(() => mainPostImage.classList.remove("is-switching"), 90);
  }, 90);

  updateDots();
}

function updateDots() {
  const dots = carouselDots.querySelectorAll(".carousel-dot");

  dots.forEach((dot, index) => {
    const isActive = index === currentPhotoIndex;
    dot.classList.toggle("is-active", isActive);
    dot.setAttribute("aria-pressed", String(isActive));
  });
}

function renderDots() {
  const fragment = document.createDocumentFragment();

  album.forEach((photo, index) => {
    const dot = document.createElement("button");
    dot.className = "carousel-dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Show ${photo.caption}`);
    dot.setAttribute("aria-pressed", String(index === currentPhotoIndex));
    dot.addEventListener("click", () => setPostImage(index));
    fragment.appendChild(dot);
  });

  carouselDots.replaceChildren(fragment);
  updateDots();
}

function renderStoryStrip() {
  const fragment = document.createDocumentFragment();

  album.forEach((photo, index) => {
    const button = document.createElement("button");
    const avatar = document.createElement("span");
    const image = document.createElement("img");
    const label = document.createElement("span");

    button.className = "story-tile";
    button.type = "button";
    button.dataset.index = String(index);
    button.setAttribute("aria-label", `Open ${photo.label} birthday story`);
    button.addEventListener("click", () => openStory(index));

    avatar.className = "story-avatar";
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = "lazy";
    label.textContent = photo.label;

    avatar.appendChild(image);
    button.append(avatar, label);
    fragment.appendChild(button);
  });

  storyStrip.replaceChildren(fragment);
}

function renderMiniGrid() {
  const fragment = document.createDocumentFragment();

  album.slice(0, 6).forEach((photo, index) => {
    const button = document.createElement("button");
    const image = document.createElement("img");

    button.type = "button";
    button.setAttribute("aria-label", `Open album at ${photo.caption}`);
    button.addEventListener("click", () => openAlbum(index));

    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = "lazy";

    button.appendChild(image);
    fragment.appendChild(button);
  });

  miniGrid.replaceChildren(fragment);
}

function renderAlbumGrid() {
  const fragment = document.createDocumentFragment();

  album.forEach((photo, index) => {
    const button = document.createElement("button");
    const image = document.createElement("img");

    button.className = "album-thumb";
    button.type = "button";
    button.setAttribute("aria-label", `View ${photo.caption}`);
    button.addEventListener("click", () => selectAlbumPhoto(index));

    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = "lazy";

    button.appendChild(image);
    fragment.appendChild(button);
  });

  albumGrid.replaceChildren(fragment);
}

function renderStoryProgress() {
  const fragment = document.createDocumentFragment();

  album.forEach(() => {
    const segment = document.createElement("span");
    const fill = document.createElement("span");

    segment.className = "story-progress-segment";
    fill.className = "story-progress-fill";
    segment.appendChild(fill);
    fragment.appendChild(segment);
  });

  storyProgress.replaceChildren(fragment);
}

function updateStoryProgress(progress = 0) {
  const segments = storyProgress.querySelectorAll(".story-progress-segment");

  segments.forEach((segment, index) => {
    const fill = segment.querySelector(".story-progress-fill");
    const isComplete = index < activeStoryIndex;
    const isActive = index === activeStoryIndex;

    segment.classList.toggle("is-complete", isComplete);
    segment.classList.toggle("is-active", isActive);

    if (isComplete) {
      fill.style.width = "100%";
    } else if (isActive) {
      fill.style.width = `${Math.round(progress * 100)}%`;
    } else {
      fill.style.width = "0%";
    }
  });
}

function clearStoryTimers() {
  window.clearTimeout(storyTimer);
  window.clearInterval(storyProgressTimer);
  storyTimer = null;
  storyProgressTimer = null;
}

function startStoryTimers() {
  clearStoryTimers();
  updateStoryProgress(0);

  if (reducedMotion) {
    return;
  }

  storyStartedAt = Date.now();
  storyProgressTimer = window.setInterval(() => {
    const elapsed = Date.now() - storyStartedAt;
    updateStoryProgress(Math.min(1, elapsed / STORY_DURATION));
  }, 100);

  storyTimer = window.setTimeout(() => {
    showNextStory();
  }, STORY_DURATION);
}

function setStory(index) {
  activeStoryIndex = normalizeIndex(index);
  const photo = album[activeStoryIndex];

  window.clearTimeout(storyImageSwapTimer);
  storyImage.classList.add("is-switching");
  storyImage.src = photo.src;
  storyImage.alt = photo.alt;
  storyTitle.textContent = photo.caption;
  storyCaption.textContent = photo.storyCaption;
  storyViewerMeta.textContent = `${activeStoryIndex + 1} of ${album.length} - Birthday story`;
  storyImageSwapTimer = window.setTimeout(() => storyImage.classList.remove("is-switching"), 120);

  storyStrip.querySelectorAll(".story-tile").forEach((button, tileIndex) => {
    button.classList.toggle("is-active", tileIndex === activeStoryIndex);
  });

  startStoryTimers();
}

function openStory(index) {
  lastFocusedElement = document.activeElement;
  setStory(index);
  storyModal.classList.add("is-open");
  storyModal.setAttribute("aria-hidden", "false");
  storyModal.inert = false;
  document.body.classList.add("modal-open");

  window.setTimeout(() => {
    storyModal.querySelector("[data-close-story]").focus();
  }, 40);
}

function closeStory() {
  clearStoryTimers();
  storyModal.classList.remove("is-open");
  storyModal.setAttribute("aria-hidden", "true");
  storyModal.inert = true;
  document.body.classList.remove("modal-open");
  updateStoryProgress(0);

  storyStrip.querySelectorAll(".story-tile").forEach((button) => {
    button.classList.remove("is-active");
  });

  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function showNextStory() {
  if (activeStoryIndex >= album.length - 1) {
    closeStory();
    return;
  }

  setStory(activeStoryIndex + 1);
}

function showPreviousStory() {
  if (activeStoryIndex <= 0) {
    setStory(0);
    return;
  }

  setStory(activeStoryIndex - 1);
}

function selectAlbumPhoto(index) {
  activeAlbumIndex = normalizeIndex(index);
  const photo = album[activeAlbumIndex];

  albumFeatureImage.src = photo.src;
  albumFeatureImage.alt = photo.alt;
  albumFeatureCaption.textContent = photo.caption;

  albumGrid.querySelectorAll(".album-thumb").forEach((button, thumbIndex) => {
    const isSelected = thumbIndex === activeAlbumIndex;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-current", isSelected ? "true" : "false");
  });
}

function openAlbum(index = currentPhotoIndex) {
  lastFocusedElement = document.activeElement;
  selectAlbumPhoto(Number.isFinite(index) ? index : currentPhotoIndex);
  albumModal.classList.add("is-open");
  albumModal.setAttribute("aria-hidden", "false");
  albumModal.inert = false;
  document.body.classList.add("modal-open");

  const closeButton = albumModal.querySelector("[data-close-album]");
  window.setTimeout(() => closeButton.focus(), 40);
}

function closeAlbum() {
  albumModal.classList.remove("is-open");
  albumModal.setAttribute("aria-hidden", "true");
  albumModal.inert = true;
  document.body.classList.remove("modal-open");

  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function setLiked(nextLiked) {
  if (liked === nextLiked) {
    return;
  }

  liked = nextLiked;
  likes += liked ? 1 : -1;
  likeCount.textContent = formatNumber(likes);
  likeButton.classList.toggle("is-liked", liked);
  likeButton.setAttribute("aria-pressed", String(liked));
  likeButton.textContent = liked ? "♥" : "♡";
}

function createCatReaction(clientX, clientY) {
  const rect = postMedia.getBoundingClientRect();
  const reaction = document.createElement("span");
  const x = clientX ? clientX - rect.left : rect.width / 2;
  const y = clientY ? clientY - rect.top : rect.height / 2;

  reaction.className = "cat-reaction";
  reaction.textContent = catReaction;
  reaction.style.setProperty("--reaction-x", `${Math.max(42, Math.min(rect.width - 42, x))}px`);
  reaction.style.setProperty("--reaction-y", `${Math.max(42, Math.min(rect.height - 42, y))}px`);

  postMedia.appendChild(reaction);
  window.setTimeout(() => reaction.remove(), reducedMotion ? 80 : 900);
}

function handleMediaTap(event) {
  const now = Date.now();

  if (now - lastTap < 340) {
    setLiked(true);
    createCatReaction(event.clientX, event.clientY);
    lastTap = 0;
    return;
  }

  lastTap = now;
}

function launchConfetti(amount = 24) {
  if (reducedMotion) {
    return;
  }

  const colors = ["#1677d2", "#58aaf2", "#bde4ff", "#ffd166", "#ff8c9f", "#0b3a78"];

  for (let index = 0; index < amount; index += 1) {
    const piece = document.createElement("span");
    const duration = 900 + Math.random() * 850;
    const drift = `${Math.round((Math.random() - 0.5) * 220)}px`;

    piece.className = "confetti";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.setProperty("--fall-duration", `${duration}ms`);
    piece.style.setProperty("--drift", drift);
    piece.style.setProperty("--confetti-color", colors[index % colors.length]);
    piece.style.animationDelay = `${Math.random() * 140}ms`;

    celebrationLayer.appendChild(piece);
    window.setTimeout(() => piece.remove(), duration + 260);
  }
}

function addWish(text) {
  const wish = document.createElement("p");
  const name = document.createElement("strong");

  name.textContent = "you";
  wish.append(name, ` ${text}`);
  wish.className = "is-new";
  wishList.appendChild(wish);
  wishList.scrollTop = wishList.scrollHeight;

  comments += 1;
  commentCount.textContent = String(comments);
}

previousButton.addEventListener("click", () => setPostImage(currentPhotoIndex - 1));
nextButton.addEventListener("click", () => setPostImage(currentPhotoIndex + 1));

postMedia.addEventListener("click", handleMediaTap);
postMedia.addEventListener("dblclick", (event) => event.preventDefault());

openAlbumButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const index = Number.parseInt(button.dataset.index, 10);
    openAlbum(Number.isNaN(index) ? currentPhotoIndex : index);
  });
});

closeAlbumButtons.forEach((button) => {
  button.addEventListener("click", closeAlbum);
});

previousStoryZone.addEventListener("click", showPreviousStory);
nextStoryZone.addEventListener("click", showNextStory);
storyFrame.addEventListener("dblclick", (event) => event.preventDefault());

closeStoryButtons.forEach((button) => {
  button.addEventListener("click", closeStory);
});

document.addEventListener("keydown", (event) => {
  if (storyModal.classList.contains("is-open")) {
    if (event.key === "Escape") {
      closeStory();
    }

    if (event.key === "ArrowRight") {
      showNextStory();
    }

    if (event.key === "ArrowLeft") {
      showPreviousStory();
    }

    return;
  }

  if (event.key === "Escape" && albumModal.classList.contains("is-open")) {
    closeAlbum();
  }

  if (!albumModal.classList.contains("is-open")) {
    return;
  }

  if (event.key === "ArrowRight") {
    selectAlbumPhoto(activeAlbumIndex + 1);
  }

  if (event.key === "ArrowLeft") {
    selectAlbumPhoto(activeAlbumIndex - 1);
  }
});

likeButton.addEventListener("click", () => setLiked(!liked));
likeButton.setAttribute("aria-pressed", "false");

saveButton.addEventListener("click", () => {
  saved = !saved;
  saveButton.classList.toggle("is-saved", saved);
  saveButton.setAttribute("aria-pressed", String(saved));
  saveButton.textContent = saved ? "★" : "☆";
});
saveButton.setAttribute("aria-pressed", "false");

focusCommentButton.addEventListener("click", () => wishInput.focus());
document.querySelector(".comment-count").addEventListener("click", () => wishInput.focus());

celebrateButtons.forEach((button) => {
  button.addEventListener("click", () => {
    launchConfetti(28);
  });
});

wishForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = wishInput.value.trim();

  if (!text) {
    wishInput.focus();
    return;
  }

  addWish(text);
  wishInput.value = "";
  launchConfetti(18);
});

albumModal.inert = true;
storyModal.inert = true;
renderDots();
renderStoryStrip();
renderMiniGrid();
renderAlbumGrid();
renderStoryProgress();
selectAlbumPhoto(0);

const storyParam = new URLSearchParams(window.location.search).get("story");

if (storyParam !== null) {
  const storyIndex = Number.parseInt(storyParam, 10);
  openStory(Number.isNaN(storyIndex) ? 0 : storyIndex);
}
