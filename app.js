const supabaseUrl = "https://rcrfpdgltwbljhutrpnr.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJjcmZwZGdsdHdibGpodXRycG5yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4ODk0NTMsImV4cCI6MjExMTQ2NTQ1M30.8Glm7C0-u_34mOp_XgqedTybtX5ygISmpLSH52EK8u0";
const supabaseClient = window.supabase
  ? window.supabase.createClient(supabaseUrl, supabaseKey)
  : null;

const authScreen = document.querySelector("#auth-screen");
const dashboardScreen = document.querySelector("#dashboard-screen");
const authForm = document.querySelector("#auth-form");
const authTitle = document.querySelector("#auth-title");
const authEyebrow = document.querySelector("#auth-eyebrow");
const authSubtitle = document.querySelector("#auth-subtitle");
const authMessage = document.querySelector("#auth-message");
const authSwitch = document.querySelector("#auth-switch");
const authSwitchLabel = document.querySelector("#auth-switch-label");
const authSwitchRow = document.querySelector("#auth-switch-row");
const authBackRow = document.querySelector("#auth-back-row");
const authBackButton = document.querySelector("#auth-back");
const emailField = document.querySelector("#email-field");
const passwordField = document.querySelector("#password-field");
const confirmPasswordField = document.querySelector("#confirm-password-field");
const confirmPasswordInput = document.querySelector("#confirm-password");
const forgotPasswordRow = document.querySelector("#forgot-password-row");
const forgotPasswordButton = document.querySelector("#forgot-password");
const phoneField = document.querySelector("#phone-field");
const phoneInput = document.querySelector("#phone");
const countryInput = document.querySelector("#country");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const submitAuth = document.querySelector("#submit-auth");
const fileGrid = document.querySelector("#file-grid");
const emptyState = document.querySelector("#empty-state");
const appNotification = document.querySelector("#app-notification");
const howToModal = document.querySelector("#how-to-modal");
const howToOpenButton = document.querySelector("#how-to-open");
const howToCloseButton = document.querySelector("#how-to-close");
const howToDoneButton = document.querySelector("#how-to-done");

let isSignup = false;
let isPasswordRecovery = false;
let authStage = "password";
let currentView = "dashboard";
let showAllFiles = false;
let notificationTimeout = 0;
let tutorialPlayback = {
  canvas: null,
  timerId: 0,
  elapsed: 0,
  playing: false,
  recorder: null,
  chunks: [],
  stream: null,
  cancelRecording: null
};

const files = [
  { title: "How projectsa.ink cloud works", type: "video", size: "24 sec", date: "Tutorial", tutorial: true },
  { title: "City at golden hour.jpg", type: "image", size: "3.4 MB", date: "Yesterday", preview: "city" },
  { title: "Wildflower study.png", type: "image", size: "5.1 MB", date: "Nov 25", preview: "flowers" },
  { title: "Project notes.pdf", type: "document", size: "1.2 MB", date: "Nov 24", extension: "PDF" },
  { title: "Workspace.jpg", type: "image", size: "2.7 MB", date: "Nov 21", preview: "desk" },
  { title: "Travel plans.docx", type: "document", size: "840 KB", date: "Nov 20", extension: "DOC" },
  { title: "Family picnic.jpg", type: "image", size: "4.6 MB", date: "Nov 19", preview: "flowers" },
  { title: "Recipe collection.pdf", type: "document", size: "1.8 MB", date: "Nov 18", extension: "PDF" },
  { title: "Notes from the week.txt", type: "document", size: "12 KB", date: "Nov 15", extension: "TXT" },
  { title: "Garden afternoon.jpg", type: "image", size: "3.1 MB", date: "Nov 14", preview: "forest" },
  { title: "Sunday market.jpg", type: "image", size: "2.9 MB", date: "Nov 12", preview: "city" },
  { title: "Reading list.docx", type: "document", size: "96 KB", date: "Nov 10", extension: "DOC" }
];

function populateCountries() {
  const countryCodes = "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");
  const displayName = typeof Intl.DisplayNames === "function"
    ? new Intl.DisplayNames(["en"], { type: "region" })
    : null;
  const countries = countryCodes
    .map((code) => ({ code, name: displayName ? displayName.of(code) : code }))
    .sort((first, second) => first.name.localeCompare(second.name));

  countries.forEach(({ code, name }) => {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = name;
    option.selected = code === "CA";
    countryInput.append(option);
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function setAuthMessage(message, isSuccess) {
  authMessage.textContent = message;
  authMessage.classList.toggle("is-success", Boolean(isSuccess));
}

function showNotification(message) {
  appNotification.textContent = message;
  appNotification.classList.remove("is-hidden");
  if (notificationTimeout) window.clearTimeout(notificationTimeout);
  notificationTimeout = window.setTimeout(() => {
    appNotification.classList.add("is-hidden");
    notificationTimeout = 0;
  }, 5000);
}

function getSubmitText() {
  if (authStage === "reset-password") return "Save new password";
  return isSignup ? "Create account" : "Sign in";
}

function setAuthStage(stage) {
  authStage = stage;
  const isPasswordStage = stage === "password";
  const isResetPasswordStage = stage === "reset-password";
  const showPasswordField = isPasswordStage || isResetPasswordStage;
  const showPhoneField = isPasswordStage && isSignup;

  emailField.classList.toggle("is-hidden", !isPasswordStage);
  passwordField.classList.toggle("is-hidden", !showPasswordField);
  confirmPasswordField.classList.toggle("is-hidden", !isResetPasswordStage);
  phoneField.classList.toggle("is-hidden", !showPhoneField);
  authSwitchRow.classList.toggle("is-hidden", !isPasswordStage);
  authBackRow.classList.toggle("is-hidden", isPasswordStage);
  forgotPasswordRow.classList.toggle("is-hidden", !isPasswordStage || isSignup);

  emailInput.disabled = !isPasswordStage;
  emailInput.required = isPasswordStage;
  passwordInput.disabled = !showPasswordField;
  passwordInput.required = showPasswordField;
  confirmPasswordInput.disabled = !isResetPasswordStage;
  confirmPasswordInput.required = isResetPasswordStage;
  phoneInput.disabled = !showPhoneField;
  phoneInput.required = false;
  countryInput.disabled = !showPhoneField;
  countryInput.required = false;

  if (isPasswordStage) {
    authTitle.textContent = isSignup ? "Create your account" : "Sign in to projectsa.ink cloud";
    authEyebrow.textContent = isSignup ? "GET STARTED FOR FREE" : "WELCOME BACK";
    authSubtitle.textContent = isSignup
      ? "Make a little room for what matters."
      : "Your files are right where you left them.";
  } else if (isResetPasswordStage) {
    authTitle.textContent = "Choose a new password";
    authEyebrow.textContent = "RESET PASSWORD";
    authSubtitle.textContent = "Create a new password for your account.";
  }
  submitAuth.querySelector("span").textContent = getSubmitText();
  passwordInput.autocomplete = isSignup || isResetPasswordStage ? "new-password" : "current-password";
  setAuthMessage("", false);
}

function setAuthMode(signup) {
  isPasswordRecovery = false;
  isSignup = signup;
  authSwitchLabel.textContent = signup ? "Already have an account?" : "New to projectsa.ink cloud?";
  authSwitch.textContent = signup ? "Sign in" : "Create an account";
  setAuthStage("password");
}

function fileCardMarkup(file) {
  const typeLabel = file.type === "video" ? "VIDEO" : file.type === "image" ? "IMAGE" : file.extension || "DOC";
  if (file.tutorial) {
    return `<article class="file-card tutorial-card">
      <div class="tutorial-screen">
        <canvas class="tutorial-canvas" width="1280" height="720" aria-label="Animated tutorial explaining how projectsa.ink cloud works"></canvas>
      </div>
      <div class="file-info tutorial-info">
        <div><p class="file-title">${escapeHtml(file.title)}</p><div class="file-meta"><span>24-second guide</span><span>4 quick steps</span></div></div>
        <button class="button button-primary tutorial-download" data-tutorial-download type="button">Download video</button>
      </div>
      <div class="tutorial-controls">
        <button class="tutorial-toggle" data-tutorial-toggle type="button" aria-label="Play tutorial">▶</button>
        <input class="tutorial-seek" data-tutorial-seek type="range" min="0" max="24" step="0.1" value="0" aria-label="Seek tutorial">
        <span class="tutorial-time" data-tutorial-time>0:00 / 0:24</span>
      </div>
      <p class="tutorial-status" data-tutorial-status role="status" aria-live="polite"></p>
    </article>`;
  }

  if (file.type === "document") {
    const extension = (file.extension || "DOC").toLowerCase();
    return `<article class="file-card">
      <div class="preview-document document-${extension}">
        <span class="file-type-badge">${escapeHtml(typeLabel)}</span>
        <div class="document-sheet" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
      </div>
      <div class="file-info"><p class="file-title" title="${escapeHtml(file.title)}">${escapeHtml(file.title)}</p>
        <div class="file-meta"><span>${escapeHtml(file.size)}</span><span>${escapeHtml(file.date)}</span></div></div>
    </article>`;
  }

  const imagePreview = file.type === "image" && file.objectUrl
    ? `<img class="preview-image" src="${escapeHtml(file.objectUrl)}" alt="">`
    : "";
  const videoPreview = file.type === "video" && file.objectUrl
    ? `<video class="preview-video" src="${escapeHtml(file.objectUrl)}" controls preload="metadata"></video>`
    : "";
  const previewClass = ["coast", "mountains", "city", "forest", "flowers", "desk"].includes(file.preview)
    ? `preview-${file.preview}`
    : "preview-coast";
  return `<article class="file-card">
    <div class="file-preview ${previewClass}">
      ${imagePreview}
      ${videoPreview}
      <span class="file-type-badge">${escapeHtml(typeLabel)}</span>
      ${file.type === "video" && !file.objectUrl ? '<span class="preview-play" aria-hidden="true">▶</span>' : ""}
    </div>
    <div class="file-info"><p class="file-title" title="${escapeHtml(file.title)}">${escapeHtml(file.title)}</p>
      <div class="file-meta"><span>${escapeHtml(file.size)}</span><span>${escapeHtml(file.date)}</span></div></div>
  </article>`;
}

const tutorialDuration = 24;
const tutorialScenes = [
  {
    label: "STEP 01 / 04",
    title: "Sign in to your space.",
    description: ["Use your account to open", "your personal cloud library."]
  },
  {
    label: "STEP 02 / 04",
    title: "Add files in one click.",
    description: ["Choose videos, images, and", "documents from your device."]
  },
  {
    label: "STEP 03 / 04",
    title: "Browse by file type.",
    description: ["Keep videos, images, and", "documents in their own views."]
  },
  {
    label: "STEP 04 / 04",
    title: "Find it when you need it.",
    description: ["Search your library and", "open a file in moments."]
  }
];

function roundedRect(context, x, y, width, height, radius, fill, stroke) {
  context.beginPath();
  context.moveTo(x + radius, y);
  context.arcTo(x + width, y, x + width, y + height, radius);
  context.arcTo(x + width, y + height, x, y + height, radius);
  context.arcTo(x, y + height, x, y, radius);
  context.arcTo(x, y, x + width, y, radius);
  if (fill) {
    context.fillStyle = fill;
    context.fill();
  }
  if (stroke) {
    context.strokeStyle = stroke;
    context.stroke();
  }
}

function drawTutorialVideo(canvas, elapsed) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const width = canvas.width;
  const height = canvas.height;
  const progress = Math.min(1, elapsed / tutorialDuration);
  const sceneIndex = Math.min(tutorialScenes.length - 1, Math.floor(elapsed / 6));
  const scene = tutorialScenes[sceneIndex];
  const accent = ["#6d5ce8", "#eb9275", "#5e9ecb", "#56a17c"][sceneIndex];

  context.clearRect(0, 0, width, height);
  const background = context.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, "#f7f6ff");
  background.addColorStop(1, "#eef2fa");
  context.fillStyle = background;
  context.fillRect(0, 0, width, height);

  context.fillStyle = "#282740";
  context.font = "700 29px Manrope, sans-serif";
  context.fillText("projectsa.ink cloud", 54, 75);
  roundedRect(context, 1000, 39, 224, 41, 20, "#ffffff", "#e7e5f1");
  context.fillStyle = "#77758c";
  context.font = "600 15px 'DM Sans', sans-serif";
  context.fillText("HOW IT WORKS", 1030, 65);

  context.fillStyle = accent;
  context.font = "700 17px 'DM Sans', sans-serif";
  context.fillText(scene.label, 66, 223);
  context.fillStyle = "#29283f";
  context.font = "700 49px Manrope, sans-serif";
  context.fillText(scene.title, 64, 298, 560);
  context.fillStyle = "#77778e";
  context.font = "400 24px 'DM Sans', sans-serif";
  context.fillText(scene.description[0], 66, 354);
  context.fillText(scene.description[1], 66, 390);

  for (let index = 0; index < tutorialScenes.length; index += 1) {
    roundedRect(context, 66 + index * 36, 438, 25, 7, 4, index <= sceneIndex ? accent : "#d9d8e5");
  }

  context.save();
  context.shadowColor = "rgba(45, 39, 93, .12)";
  context.shadowBlur = 34;
  context.shadowOffsetY = 14;
  roundedRect(context, 679, 127, 545, 475, 20, "#ffffff");
  context.restore();
  roundedRect(context, 679, 127, 545, 475, 20, null, "#e8e7f0");

  context.fillStyle = "#f8f8fb";
  context.fillRect(680, 185, 543, 416);
  context.fillStyle = "#aaa9b7";
  context.font = "500 15px 'DM Sans', sans-serif";
  context.fillText("Dashboard", 710, 224);
  context.fillText("Videos", 710, 264);
  context.fillText("Images", 710, 304);
  context.fillText("Documents", 710, 344);
  context.fillStyle = accent;
  context.beginPath();
  context.arc(695, 220 + sceneIndex * 40, 4, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#3c3b53";
  context.font = "700 18px Manrope, sans-serif";
  context.fillText("Your library", 850, 224);

  if (sceneIndex === 0) {
    roundedRect(context, 851, 252, 320, 275, 14, "#ffffff", "#e9e8f0");
    context.fillStyle = "#3d3b54";
    context.font = "700 23px Manrope, sans-serif";
    context.fillText("Welcome back", 886, 302);
    roundedRect(context, 884, 328, 250, 44, 8, "#fafaff", "#e6e5ef");
    roundedRect(context, 884, 387, 250, 44, 8, "#fafaff", "#e6e5ef");
    context.fillStyle = "#a09faf";
    context.font = "400 15px 'DM Sans', sans-serif";
    context.fillText("Email address", 900, 355);
    context.fillText("Password", 900, 414);
    roundedRect(context, 884, 455, 250, 43, 8, accent);
    context.fillStyle = "#ffffff";
    context.font = "700 15px 'DM Sans', sans-serif";
    context.fillText("Sign in", 985, 482);
  } else if (sceneIndex === 1) {
    roundedRect(context, 849, 250, 326, 77, 12, "#ffffff", "#e8e7f0");
    context.fillStyle = accent;
    context.font = "700 17px 'DM Sans', sans-serif";
    context.fillText("＋  Add files", 875, 296);
    ["VIDEO", "IMAGE", "DOC"].forEach((label, index) => {
      const cardX = 850 + index * 111;
      roundedRect(context, cardX, 353, 100, 145, 12, "#ffffff", "#e8e7f0");
      roundedRect(context, cardX + 13, 369, 74, 77, 8, ["#f3d9d1", "#d9e8f2", "#e4e0f7"][index]);
      context.fillStyle = "#66657c";
      context.font = "700 12px 'DM Sans', sans-serif";
      context.fillText(label, cardX + 24, 474);
    });
  } else if (sceneIndex === 2) {
    ["Videos", "Images", "Documents"].forEach((label, index) => {
      const cardX = 850 + index * 111;
      roundedRect(context, cardX, 280, 100, 184, 12, "#ffffff", "#e8e7f0");
      roundedRect(context, cardX + 13, 296, 74, 90, 8, ["#f3d9d1", "#d9e8f2", "#e4e0f7"][index]);
      context.fillStyle = "#55546b";
      context.font = "700 12px 'DM Sans', sans-serif";
      context.fillText(label, cardX + 18, 417);
      context.fillStyle = "#a4a3b2";
      context.font = "400 10px 'DM Sans', sans-serif";
      context.fillText("Browse files", cardX + 18, 438);
    });
  } else {
    roundedRect(context, 849, 254, 326, 47, 10, "#ffffff", "#dedce9");
    context.fillStyle = "#9c9baa";
    context.font = "400 15px 'DM Sans', sans-serif";
    context.fillText("⌕   Search your files...", 870, 283);
    ["Project notes.pdf", "City at golden hour.jpg", "Travel plans.docx"].forEach((name, index) => {
      const rowY = 321 + index * 59;
      roundedRect(context, 849, rowY, 326, 48, 9, "#ffffff", "#eeedf3");
      context.fillStyle = accent;
      context.beginPath();
      context.arc(873, rowY + 24, 8, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#55546b";
      context.font = "500 14px 'DM Sans', sans-serif";
      context.fillText(name, 892, rowY + 29);
    });
  }

  const floatingY = 557 + Math.sin(elapsed * 2) * 5;
  roundedRect(context, 68, floatingY, 195, 34, 17, "#ffffff", "#e8e6f0");
  context.fillStyle = accent;
  context.font = "600 13px 'DM Sans', sans-serif";
  context.fillText("Simple. Safe. Together.", 87, floatingY + 22);
  context.fillStyle = "#dedde8";
  context.fillRect(66, 663, 1158, 5);
  context.fillStyle = accent;
  context.fillRect(66, 663, 1158 * progress, 5);
  context.fillStyle = "#8b899e";
  context.font = "500 13px 'DM Sans', sans-serif";
  context.fillText("A quick tour of your personal cloud", 66, 696);
}

function updateTutorialControls() {
  if (!tutorialPlayback.canvas) return;
  const toggle = fileGrid.querySelector("[data-tutorial-toggle]");
  const seek = fileGrid.querySelector("[data-tutorial-seek]");
  const time = fileGrid.querySelector("[data-tutorial-time]");
  if (toggle) {
    toggle.textContent = tutorialPlayback.playing ? "Ⅱ" : tutorialPlayback.elapsed >= tutorialDuration ? "↻" : "▶";
    toggle.setAttribute("aria-label", tutorialPlayback.playing ? "Pause tutorial" : "Play tutorial");
  }
  if (seek && document.activeElement !== seek) seek.value = String(tutorialPlayback.elapsed);
  if (time) {
    const elapsed = Math.floor(tutorialPlayback.elapsed);
    time.textContent = `0:${String(elapsed).padStart(2, "0")} / 0:24`;
  }
}

function finishTutorialRecording() {
  const recorder = tutorialPlayback.recorder;
  if (recorder && recorder.state === "recording") recorder.stop();
}

function playTutorial(canvas) {
  if (tutorialPlayback.canvas !== canvas) {
    tutorialPlayback = { canvas, timerId: 0, elapsed: 0, playing: false, recorder: null, chunks: [], stream: null };
  }
  if (tutorialPlayback.elapsed >= tutorialDuration) tutorialPlayback.elapsed = 0;
  tutorialPlayback.playing = true;
  drawTutorialVideo(canvas, tutorialPlayback.elapsed);
  tutorialPlayback.timerId = window.setInterval(() => {
    if (!tutorialPlayback.playing || !tutorialPlayback.canvas) return;
    tutorialPlayback.elapsed = Math.min(tutorialDuration, tutorialPlayback.elapsed + 1 / 30);
    drawTutorialVideo(tutorialPlayback.canvas, tutorialPlayback.elapsed);
    updateTutorialControls();
    if (tutorialPlayback.elapsed >= tutorialDuration) {
      tutorialPlayback.playing = false;
      window.clearInterval(tutorialPlayback.timerId);
      tutorialPlayback.timerId = 0;
      updateTutorialControls();
      finishTutorialRecording();
    }
  }, 1000 / 30);
  updateTutorialControls();
}

function toggleTutorialPlayback(canvas) {
  if (tutorialPlayback.canvas !== canvas) {
    playTutorial(canvas);
    return;
  }
  if (tutorialPlayback.playing) {
    tutorialPlayback.playing = false;
    window.clearInterval(tutorialPlayback.timerId);
    tutorialPlayback.timerId = 0;
    updateTutorialControls();
    return;
  }
  playTutorial(canvas);
}

function seekTutorial(canvas, value) {
  if (tutorialPlayback.canvas !== canvas) {
    tutorialPlayback = { canvas, timerId: 0, elapsed: 0, playing: false, recorder: null, chunks: [], stream: null };
  }
  tutorialPlayback.elapsed = Math.max(0, Math.min(tutorialDuration, Number(value)));
  drawTutorialVideo(canvas, tutorialPlayback.elapsed);
  updateTutorialControls();
}

function stopTutorialPlayback() {
  if (tutorialPlayback.timerId) window.clearInterval(tutorialPlayback.timerId);
  if (tutorialPlayback.recorder && tutorialPlayback.recorder.state === "recording") {
    if (tutorialPlayback.cancelRecording) tutorialPlayback.cancelRecording();
    tutorialPlayback.recorder.stop();
  }
  if (tutorialPlayback.stream) tutorialPlayback.stream.getTracks().forEach((track) => track.stop());
  tutorialPlayback = { canvas: null, timerId: 0, elapsed: 0, playing: false, recorder: null, chunks: [], stream: null, cancelRecording: null };
}

function downloadTutorialVideo(canvas) {
  const status = fileGrid.querySelector("[data-tutorial-status]");
  const downloadButton = fileGrid.querySelector("[data-tutorial-download]");
  if (!canvas.captureStream || typeof MediaRecorder === "undefined") {
    status.textContent = "Video export is not supported in this browser. You can still play the tutorial here.";
    return;
  }

  stopTutorialPlayback();
  tutorialPlayback.canvas = canvas;
  drawTutorialVideo(canvas, 0);
  const stream = canvas.captureStream(30);
  const chunks = [];
  let cancelled = false;
  tutorialPlayback.stream = stream;
  tutorialPlayback.chunks = chunks;
  tutorialPlayback.cancelRecording = () => { cancelled = true; };

  let mimeType = "";
  if (typeof MediaRecorder.isTypeSupported === "function") {
    for (const candidate of ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"]) {
      if (MediaRecorder.isTypeSupported(candidate)) {
        mimeType = candidate;
        break;
      }
    }
  }

  try {
    tutorialPlayback.recorder = new MediaRecorder(
      stream,
      mimeType ? { mimeType } : undefined
    );
    const recorder = tutorialPlayback.recorder;
    recorder.addEventListener("dataavailable", (event) => {
      if (event.data.size > 0) chunks.push(event.data);
    });
    recorder.addEventListener("stop", () => {
      const blob = new Blob(chunks, { type: recorder.mimeType || "video/webm" });
      stream.getTracks().forEach((track) => track.stop());
      if (tutorialPlayback.recorder === recorder) {
        tutorialPlayback.stream = null;
        tutorialPlayback.recorder = null;
        tutorialPlayback.cancelRecording = null;
      }
      downloadButton.disabled = false;
      if (cancelled) return;
      if (blob.size === 0) {
        status.textContent = "The video could not be created. Please try again.";
        return;
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "projectsa-ink-cloud-how-it-works.webm";
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      status.textContent = "Your how-it-works video has been downloaded.";
    });
    recorder.addEventListener("error", () => {
      status.textContent = "Video export failed. You can still play the tutorial here.";
      downloadButton.disabled = false;
    });
    recorder.start();
    downloadButton.disabled = true;
    status.textContent = "Creating your video...";
    playTutorial(canvas);
  } catch (error) {
    stream.getTracks().forEach((track) => track.stop());
    tutorialPlayback.stream = null;
    tutorialPlayback.recorder = null;
    downloadButton.disabled = false;
    status.textContent = `Could not create the video: ${error.message}`;
  }
}

function updateCounts() {
  const countByType = (type) => files.filter((file) => file.type === type).length;
  document.querySelector("#total-files").textContent = String(files.length);
  document.querySelector("#total-videos").textContent = String(countByType("video"));
  document.querySelector("#total-images").textContent = String(countByType("image"));
  document.querySelector("#total-documents").textContent = String(countByType("document"));

  document.querySelectorAll(".nav-link").forEach((link) => {
    const view = link.dataset.view;
    const count = view === "videos" ? countByType("video")
      : view === "images" ? countByType("image")
        : view === "documents" ? countByType("document") : 0;
    const badge = link.querySelector(".nav-count");
    if (badge) badge.textContent = String(count).padStart(2, "0");
  });
}

function renderFiles() {
  stopTutorialPlayback();
  const query = document.querySelector("#search-input").value.trim().toLowerCase();
  const filtered = files.filter((file) => {
    const matchesView = currentView === "dashboard" || file.type === currentView.slice(0, -1);
    const matchesSearch = !query || file.title.toLowerCase().includes(query);
    return matchesView && matchesSearch;
  });
  const displayed = currentView === "dashboard" && !showAllFiles ? filtered.slice(0, 6) : filtered;
  fileGrid.innerHTML = displayed.map(fileCardMarkup).join("");
  const tutorialCanvas = fileGrid.querySelector(".tutorial-canvas");
  if (tutorialCanvas) drawTutorialVideo(tutorialCanvas, 0);
  emptyState.classList.toggle("is-hidden", displayed.length > 0);
  fileGrid.classList.toggle("is-hidden", displayed.length === 0);
}

function updateView(view) {
  currentView = view;
  showAllFiles = false;
  const isPricing = view === "pricing";
  const headings = {
    dashboard: ["Dashboard", getGreeting(), "Everything you love, all in one place.", "Recent files"],
    videos: ["Videos", "Your videos", "Little moments, ready to replay.", "All videos"],
    images: ["Images", "Your images", "The moments you want to keep close.", "All images"],
    documents: ["Documents", "Your documents", "Everything important, neatly together.", "All documents"],
    pricing: ["Pricing", "Plans and pricing", "Choose the storage plan that fits your cloud.", "Pricing"]
  };
  const [section, title, description, fileHeading] = headings[view];
  document.querySelector("#current-section").textContent = section;
  document.querySelector("#page-title").innerHTML = `${title}${view === "dashboard" ? '<span class="wave"> ✦</span>' : ""}`;
  document.querySelector("#page-description").textContent = description;
  document.querySelector("#files-heading").textContent = fileHeading;
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.view === view);
  });
  document.querySelector("#view-all").classList.toggle("is-hidden", view !== "dashboard");
  document.querySelector(".welcome-row").classList.toggle("is-hidden", isPricing);
  document.querySelector(".stats-grid").classList.toggle("is-hidden", isPricing);
  document.querySelector(".files-section").classList.toggle("is-hidden", isPricing);
  document.querySelector("#pricing-section").classList.toggle("is-hidden", !isPricing);
  document.querySelector(".search-box").classList.toggle("is-hidden", isPricing);
  if (isPricing) stopTutorialPlayback();
  else renderFiles();
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function setSignedIn(user, notificationMessage) {
  authScreen.classList.add("is-hidden");
  dashboardScreen.classList.remove("is-hidden");
  setAuthMode(false);
  const email = user && user.email ? user.email : "Your account";
  document.querySelector("#user-email").textContent = email;
  document.querySelector("#user-avatar").textContent = email.charAt(0).toUpperCase();
  updateCounts();
  updateView("dashboard");
  if (notificationMessage) showNotification(notificationMessage);
}

function setSignedOut() {
  dashboardScreen.classList.add("is-hidden");
  authScreen.classList.remove("is-hidden");
  setAuthMode(false);
}

authSwitch.addEventListener("click", () => setAuthMode(!isSignup));

forgotPasswordButton.addEventListener("click", async () => {
  setAuthMessage("", false);
  if (!emailInput.value.trim()) {
    emailInput.reportValidity();
    return;
  }
  if (!emailInput.checkValidity()) {
    emailInput.reportValidity();
    return;
  }
  if (!supabaseClient) {
    setAuthMessage("Password reset is unavailable. Please refresh and try again.");
    return;
  }

  forgotPasswordButton.disabled = true;
  try {
    const options = {};
    if (window.location.protocol !== "file:") {
      options.redirectTo = window.location.href.split(/[?#]/)[0];
    }
    const { error } = await supabaseClient.auth.resetPasswordForEmail(emailInput.value.trim(), options);
    if (error) throw error;
    setAuthMessage("If an account exists for that email, password reset instructions are on the way.", true);
  } catch (error) {
    setAuthMessage(error.message || "Unable to send password reset instructions. Please try again.");
  } finally {
    forgotPasswordButton.disabled = false;
  }
});

authBackButton.addEventListener("click", async () => {
  if (supabaseClient) {
    try {
      const { error } = await supabaseClient.auth.signOut();
      if (error) throw error;
    } catch (error) {
      setAuthMessage(error.message || "Unable to return to sign in. Please try again.");
      return;
    }
  }
  setSignedOut();
});

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setAuthMessage("", false);

  if (!authForm.reportValidity()) return;
  if (!supabaseClient) {
    setAuthMessage("Authentication is unavailable. Please refresh and try again.");
    return;
  }

  submitAuth.disabled = true;
  submitAuth.querySelector("span").textContent = authStage === "reset-password"
    ? "Saving password..." : isSignup ? "Creating account..." : "Signing in...";

  try {
    if (authStage === "reset-password") {
      if (passwordInput.value !== confirmPasswordInput.value) {
        setAuthMessage("The passwords don't match. Please try again.");
        return;
      }
      const { data, error } = await supabaseClient.auth.updateUser({ password: passwordInput.value });
      if (error) throw error;
      isPasswordRecovery = false;
      setSignedIn(data.user, "Your password has been updated.");
    } else if (isSignup) {
      const { data, error } = await supabaseClient.auth.signUp({
        email: emailInput.value.trim(),
        password: passwordInput.value,
        options: {
          data: {
            phone: phoneInput.value.trim(),
            phone_country: countryInput.value
          }
        }
      });
      if (error) throw error;
      if (data.session) {
        setSignedIn(data.user, "Your account is ready.");
      } else {
        setAuthMessage("Account created. Check your email to confirm your account, then sign in.", true);
      }
    } else {
      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: emailInput.value.trim(),
        password: passwordInput.value
      });
      if (error) throw error;
      setSignedIn(data.user, "You're signed in.");
    }
  } catch (error) {
    setAuthMessage(error.message || "We couldn't complete that request. Please try again.");
  } finally {
    submitAuth.disabled = false;
    submitAuth.querySelector("span").textContent = getSubmitText();
  }
});

function closeHowTo() {
  howToModal.classList.add("is-hidden");
  howToOpenButton.focus();
}

howToOpenButton.addEventListener("click", () => {
  howToModal.classList.remove("is-hidden");
  howToCloseButton.focus();
});
howToCloseButton.addEventListener("click", closeHowTo);
howToDoneButton.addEventListener("click", closeHowTo);
howToModal.addEventListener("click", (event) => {
  if (event.target === howToModal) closeHowTo();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !howToModal.classList.contains("is-hidden")) closeHowTo();
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => updateView(link.dataset.view));
});

document.querySelector("#search-input").addEventListener("input", renderFiles);

fileGrid.addEventListener("click", (event) => {
  const toggle = event.target.closest("[data-tutorial-toggle]");
  const download = event.target.closest("[data-tutorial-download]");
  const canvas = fileGrid.querySelector(".tutorial-canvas");
  if (!canvas) return;
  if (toggle) toggleTutorialPlayback(canvas);
  if (download) downloadTutorialVideo(canvas);
});

fileGrid.addEventListener("input", (event) => {
  if (!event.target.matches("[data-tutorial-seek]")) return;
  const canvas = fileGrid.querySelector(".tutorial-canvas");
  if (canvas) seekTutorial(canvas, event.target.value);
});

document.querySelector("#view-all").addEventListener("click", () => {
  showAllFiles = !showAllFiles;
  document.querySelector("#files-heading").textContent = showAllFiles ? "All files" : "Recent files";
  document.querySelector("#view-all").innerHTML = showAllFiles
    ? 'Show recent <span aria-hidden="true">→</span>'
    : 'View all <span aria-hidden="true">→</span>';
  renderFiles();
});

document.querySelector("#upload-button").addEventListener("click", () => {
  document.querySelector("#file-input").click();
});

document.querySelector("#file-input").addEventListener("change", (event) => {
  const selectedFiles = Array.from(event.target.files || []);
  selectedFiles.forEach((file) => {
    const type = file.type.startsWith("video/") ? "video"
      : file.type.startsWith("image/") ? "image" : "document";
    const rawExtension = file.name.split(".").pop().toUpperCase();
    const extension = ["PDF", "DOC", "DOCX", "TXT"].includes(rawExtension) ? rawExtension : "DOC";
    const size = file.size < 1024 * 1024
      ? `${Math.max(1, Math.round(file.size / 1024))} KB`
      : `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
    files.unshift({
      title: file.name,
      type,
      size,
      date: "Just now",
      extension,
      objectUrl: type === "image" || type === "video" ? URL.createObjectURL(file) : undefined,
      preview: "coast"
    });
  });
  updateCounts();
  renderFiles();
  event.target.value = "";
});

document.querySelector("#sign-out").addEventListener("click", async () => {
  if (!supabaseClient) {
    setAuthMessage("Authentication is unavailable. Please refresh and try again.");
    return;
  }
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    setSignedOut();
  } catch (error) {
    window.alert(`Unable to sign out: ${error.message || "Please try again."}`);
    return;
  }
});

document.querySelector(".welcome-row .eyebrow").textContent =
  new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" })
    .format(new Date()).toUpperCase();

populateCountries();

if (supabaseClient) {
  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_OUT") setSignedOut();
    if (event === "PASSWORD_RECOVERY") {
      isSignup = false;
      isPasswordRecovery = true;
      authSwitchLabel.textContent = "New to projectsa.ink cloud?";
      authSwitch.textContent = "Create an account";
      passwordInput.value = "";
      confirmPasswordInput.value = "";
      setAuthStage("reset-password");
      passwordInput.focus();
    }
    if (event === "SIGNED_IN" && session && session.user && !isPasswordRecovery && !isSignup) {
      setSignedIn(session.user);
    }
  });
  supabaseClient.auth.getSession().then(({ data, error }) => {
    if (error) throw error;
    if (!data.session || !data.session.user) {
      setSignedOut();
      return;
    }
    if (isPasswordRecovery) {
      setAuthStage("reset-password");
      return;
    }
    setSignedIn(data.session.user, "Welcome back.");
  }).catch((error) => {
    setAuthMessage(error.message || "Unable to restore your session. Please try again.");
  });
}
