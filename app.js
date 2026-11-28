const supabaseUrl = "https://rcrfpdgltwbljhutrpnr.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJjcmZwZGdsdHdibGpodXRycG5yIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4ODk0NTMsImV4cCI6MjExMTQ2NTQ1M30.8Glm7C0-u_34mOp_XgqedTybtX5ygISmpLSH52EK8u0";
const supabaseClient = window.supabase
  ? window.supabase.createClient(supabaseUrl, supabaseKey)
  : null;
const storageBucket = "projectsa-user-files";
const megabyteBytes = 1024 * 1024;
const photoMaxBytes = 20 * megabyteBytes;
const defaultAccountQuotaBytes = 20 * megabyteBytes;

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
const createFileButton = document.querySelector("#create-file-button");
const createFileModal = document.querySelector("#create-file-modal");
const createFileForm = document.querySelector("#create-file-form");
const createFileNameInput = document.querySelector("#create-file-name");
const createFileTypeInput = document.querySelector("#create-file-type");
const createFileMessage = document.querySelector("#create-file-message");
const textEditorModal = document.querySelector("#text-editor-modal");
const textEditorContent = document.querySelector("#text-editor-content");
const textEditorMessage = document.querySelector("#text-editor-message");
const pdfEditorModal = document.querySelector("#pdf-editor-modal");
const pdfEditorContent = document.querySelector("#pdf-document-content");
const pdfEditorMessage = document.querySelector("#pdf-editor-message");
const uploadButton = document.querySelector("#upload-button");
const fileInput = document.querySelector("#file-input");
const storageUsage = document.querySelector("#storage-usage");
const storageProgress = document.querySelector("#storage-progress");
const storageStatus = document.querySelector("#storage-status");
const mediaViewer = document.querySelector("#media-viewer");
const mediaViewerTitle = document.querySelector("#media-viewer-title");
const mediaViewerContent = document.querySelector("#media-viewer-content");
const mediaViewerDownload = document.querySelector("#media-viewer-download");
const mediaViewerClose = document.querySelector("#media-viewer-close");
const photoEditor = document.querySelector("#photo-editor");
const editorCanvas = document.querySelector("#editor-canvas");
const editorBrushButton = document.querySelector("#editor-brush");
const editorBrushSizeInput = document.querySelector("#editor-brush-size");
const editorBrushSizeValue = document.querySelector("#editor-brush-size-value");
const editorHint = document.querySelector("#editor-hint");
const collectionModal = document.querySelector("#collection-modal");
const collectionForm = document.querySelector("#collection-form");
const howToModal = document.querySelector("#how-to-modal");
const howToOpenButton = document.querySelector("#how-to-open");
const howToCloseButton = document.querySelector("#how-to-close");
const howToDoneButton = document.querySelector("#how-to-done");

let isSignup = false;
let isPasswordRecovery = false;
let authStage = "password";
let currentView = "dashboard";
let showAllFiles = false;
let signedInUserId = "";
let fileLoadVersion = 0;
let storageUsedBytes = 0;
let accountQuotaBytes = defaultAccountQuotaBytes;
let uploadInProgress = false;
let storageReady = false;
let pinnedPaths = new Set();
let collections = [];
let activeViewerFile = null;
let activeCollection = null;
let activeCollectionIndex = 0;
let textEditorFile = null;
let textEditorName = "";
let pdfEditorFile = null;
let pdfEditorName = "";
let pdfEditorBytes = null;
let pdfPendingImages = [];
let collectionTimerId = 0;
let collectionPlaying = false;
let editorFile = null;
let editorBrushEnabled = false;
let editorDrawing = false;
let editorBrushLastPoint = null;
let editorTextLayers = [];
let selectedEditorTextLayer = null;
let editorDraggingText = null;
let editorTextDragOffset = { x: 0, y: 0 };
let cropStart = null;
let cropSelection = null;
let pendingCollectionFile = null;
let collectionModalMode = "create";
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
  { title: "How projectsa.ink cloud works", type: "video", size: "24 sec", date: "Tutorial", tutorial: true }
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

function getFileExtension(fileName) {
  const match = fileName.match(/\.([^.]+)$/);
  return match ? match[1].toUpperCase() : "FILE";
}

function getMimeType(fileName, metadata) {
  if (metadata && (metadata.mimetype || metadata.mimeType)) {
    return metadata.mimetype || metadata.mimeType;
  }
  const mimeTypes = {
    mp3: "audio/mpeg",
    m4a: "audio/mp4",
    wav: "audio/wav",
    ogg: "audio/ogg",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    jpeg: "image/jpeg",
    jpg: "image/jpeg",
    mp4: "video/mp4",
    pdf: "application/pdf",
    png: "image/png",
    txt: "text/plain",
    webm: "video/webm"
  };
  const extension = fileName.split(".").pop().toLowerCase();
  return mimeTypes[extension] || "application/octet-stream";
}

function formatFileSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getStorageFileName(objectName) {
  const separator = objectName.indexOf("--");
  const encodedName = separator === -1 ? objectName : objectName.slice(separator + 2);
  try {
    return decodeURIComponent(encodedName);
  } catch (error) {
    return encodedName;
  }
}

async function loadStorageFiles(userId) {
  const requestVersion = ++fileLoadVersion;
  const bucket = supabaseClient.storage.from(storageBucket);
  const objects = [];
  const pageSize = 100;
  let offset = 0;

  while (true) {
    const { data, error } = await bucket.list(userId, {
      limit: pageSize,
      offset,
      sortBy: { column: "created_at", order: "desc" }
    });
    if (error) throw error;
    const page = (data || []).filter((item) => item.id);
    objects.push(...page);
    if (!data || data.length < pageSize) break;
    offset += pageSize;
  }

  const storedFiles = [];
  for (let start = 0; start < objects.length; start += pageSize) {
    const page = objects.slice(start, start + pageSize);
    const previews = page.filter((item) => {
      const fileName = getStorageFileName(item.name);
      const mimeType = getMimeType(fileName, item.metadata);
      return mimeType.startsWith("image/") || mimeType.startsWith("video/") || mimeType.startsWith("audio/")
        || mimeType === "application/pdf" || getFileExtension(fileName) === "PDF";
    });
    const previewUrls = new Map();

    if (previews.length) {
      const paths = previews.map((item) => `${userId}/${item.name}`);
      const { data: signedUrls, error } = await bucket.createSignedUrls(paths, 3600);
      if (error) throw error;
      signedUrls.forEach((result, index) => {
        if (!result.signedUrl) {
          throw new Error(result.error || "Could not create a private preview link.");
        }
        previewUrls.set(previews[index].name, result.signedUrl);
      });
    }

    page.forEach((item) => {
      const title = getStorageFileName(item.name);
      const mimeType = getMimeType(title, item.metadata);
      const type = mimeType.startsWith("image/") ? "image"
        : mimeType.startsWith("video/") ? "video"
          : mimeType.startsWith("audio/") ? "audio" : "document";
      const sizeBytes = Number(item.metadata && item.metadata.size) || 0;
      const timestamp = item.created_at || item.updated_at;
      storedFiles.push({
        title,
        type,
        mimeType,
        sizeBytes,
        size: formatFileSize(sizeBytes),
        date: timestamp ? new Date(timestamp).toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "",
        extension: getFileExtension(title),
        objectUrl: previewUrls.get(item.name),
        storagePath: `${userId}/${item.name}`,
        isPinned: pinnedPaths.has(`${userId}/${item.name}`)
      });
    });
  }

  if (signedInUserId !== userId || requestVersion !== fileLoadVersion) return;
  const tutorial = files.find((file) => file.tutorial);
  files.splice(0, files.length, ...(tutorial ? [tutorial] : []), ...storedFiles);
  storageUsedBytes = storedFiles.reduce((total, file) => total + file.sizeBytes, 0);
  storageReady = true;
  updateStorageUsage();
  updateCounts();
  renderFiles();
}

function formatStorageUsage(bytes) {
  if (bytes === 0) return "0 MB";
  if (bytes < megabyteBytes) return `${Math.ceil(bytes / 1024)} KB`;
  const megabytes = bytes / megabyteBytes;
  return `${megabytes < 10 ? megabytes.toFixed(1) : Math.floor(megabytes)} MB`;
}

function formatAccountQuota(bytes) {
  return `${Math.round(bytes / megabyteBytes)} MB`;
}

function updateStorageUsage() {
  const percent = accountQuotaBytes > 0
    ? Math.min(100, storageUsedBytes / accountQuotaBytes * 100)
    : 100;
  const isFull = storageUsedBytes >= accountQuotaBytes;
  storageUsage.textContent = `${formatStorageUsage(storageUsedBytes)} / ${formatAccountQuota(accountQuotaBytes)}`;
  storageProgress.style.width = `${percent}%`;
  storageProgress.classList.toggle("is-full", isFull);
  storageStatus.textContent = !storageReady ? "Checking cloud storage…"
    : isFull
    ? "Storage full. Delete or download files to free space."
    : `${formatStorageUsage(accountQuotaBytes - storageUsedBytes)} available · 20 MB max per photo`;
  uploadButton.disabled = uploadInProgress || !storageReady || isFull;
}

async function loadAccountStorageLimit(userId) {
  const { data, error } = await supabaseClient
    .from("projectsa_storage_limits")
    .select("storage_limit_mb")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  if (!data) throw new Error("No storage limit row was found for this account.");

  const limitMb = Number(data.storage_limit_mb);
  if (!Number.isSafeInteger(limitMb) || limitMb < 0) {
    throw new Error("The account storage limit must be a non-negative whole number of megabytes.");
  }
  if (signedInUserId !== userId) return;
  accountQuotaBytes = limitMb * megabyteBytes;
  updateStorageUsage();
}

async function initializeAccountStorage(userId) {
  try {
    await loadAccountStorageLimit(userId);
  } catch (error) {
    if (signedInUserId === userId) {
      storageStatus.textContent = "Storage settings unavailable. Check setup.";
      showNotification(`Could not load your account storage limit: ${error.message || "Database request failed."} Run the updated Supabase setup SQL.`);
    }
    return;
  }

  try {
    await loadStorageFiles(userId);
  } catch (error) {
    if (signedInUserId === userId) {
      storageStatus.textContent = "Storage unavailable. Check setup.";
      showNotification(`Could not load cloud files: ${error.message || "Storage request failed."} Check the private bucket and access policies.`);
    }
  }
}

async function loadAccountMetadata(userId) {
  const [pinsResponse, collectionsResponse] = await Promise.all([
    supabaseClient.from("projectsa_file_pins").select("storage_path").eq("user_id", userId),
    supabaseClient.from("projectsa_collections")
      .select("id, kind, title, song_path, created_at, projectsa_collection_items(storage_path, position)")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })
  ]);
  if (pinsResponse.error) throw pinsResponse.error;
  if (collectionsResponse.error) throw collectionsResponse.error;
  if (signedInUserId !== userId) return;

  pinnedPaths = new Set((pinsResponse.data || []).map((pin) => pin.storage_path));
  collections = (collectionsResponse.data || []).map((collection) => ({
    ...collection,
    items: (collection.projectsa_collection_items || [])
      .sort((first, second) => first.position - second.position)
  }));
  files.forEach((file) => {
    file.isPinned = Boolean(file.storagePath && pinnedPaths.has(file.storagePath));
  });
  renderFiles();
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

function fileActionsMarkup(file) {
  const index = files.indexOf(file);
  const isPdf = file.type === "document" && (file.mimeType === "application/pdf" || file.extension === "PDF");
  const isTextFile = file.type === "document" && file.extension === "TXT";
  const media = file.tutorial || ["image", "video", "audio"].includes(file.type) || isPdf;
  const canEditImage = file.type === "image" && ["image/jpeg", "image/png"].includes(file.mimeType);
  const menuItems = [
    media ? `<button type="button" data-file-action="open" data-file-index="${index}">Open</button>` : "",
    isPdf && file.storagePath
      ? `<button type="button" data-file-action="edit-pdf" data-file-index="${index}">Edit PDF</button>` : "",
    isTextFile && file.storagePath
      ? `<button type="button" data-file-action="edit-text" data-file-index="${index}">Edit text</button>` : "",
    file.storagePath && canEditImage
      ? `<button type="button" data-file-action="edit" data-file-index="${index}">Edit photo</button>` : "",
    file.storagePath
      ? `<button type="button" data-file-action="pin" data-file-index="${index}">${file.isPinned ? "Unpin" : "Pin"}</button>` : "",
    file.storagePath && file.type === "image"
      ? `<button type="button" data-file-action="slideshow" data-file-index="${index}">Add to slideshow</button>
         <button type="button" data-file-action="memory" data-file-index="${index}">Add to memory</button>` : "",
    file.storagePath
      ? `<button type="button" data-file-action="download" data-file-index="${index}">Download</button>
         <button type="button" data-file-action="delete" data-file-index="${index}">Delete</button>` : ""
  ].join("");
  return `<details class="file-actions">
    <summary aria-label="More actions for ${escapeHtml(file.title)}">•••</summary>
    <div class="file-actions-menu">${menuItems}</div>
  </details>`;
}

function fileCardMarkup(file) {
  const index = files.indexOf(file);
  const typeLabel = file.type === "video" ? "VIDEO"
    : file.type === "audio" ? "AUDIO"
      : file.type === "image" ? "IMAGE" : file.extension || "DOC";
  if (file.tutorial) {
    return `<article class="file-card tutorial-card">
      ${fileActionsMarkup(file)}
      <div class="tutorial-screen">
        <button class="tutorial-thumb" data-open-file="${index}" type="button" aria-label="Open the how-to tutorial">
          <canvas class="tutorial-canvas" width="1280" height="720" aria-hidden="true"></canvas>
        </button>
      </div>
      <div class="file-info tutorial-info">
        <div><p class="file-title">${escapeHtml(file.title)}</p><div class="file-meta"><span>24-second guide</span><span>4 quick steps</span></div></div>
      </div>
    </article>`;
  }

  if (file.type === "document") {
    const rawExtension = (file.extension || "FILE").toLowerCase();
    const extension = ["pdf", "doc", "docx", "txt"].includes(rawExtension) ? rawExtension : "file";
    const preview = `<span class="file-type-badge">${escapeHtml(typeLabel)}</span>
      <span class="document-sheet" aria-hidden="true"><span></span><span></span><span></span><span></span></span>`;
    const previewMarkup = extension === "pdf"
      ? `<button class="file-open-button preview-document document-${extension}" data-open-file="${index}" type="button" aria-label="Open ${escapeHtml(file.title)}">${preview}</button>`
      : `<div class="preview-document document-${extension}">${preview}</div>`;
    return `<article class="file-card">
      ${fileActionsMarkup(file)}
      ${previewMarkup}
      <div class="file-info">
        <p class="file-title" title="${escapeHtml(file.title)}">${escapeHtml(file.title)}</p>
        <div class="file-meta"><span>${escapeHtml(file.size)}</span><span>${escapeHtml(file.date)}</span></div>
      </div>
    </article>`;
  }

  const mediaPreview = file.type === "image" && file.objectUrl
    ? `<img class="preview-image" src="${escapeHtml(file.objectUrl)}" alt="">`
    : file.type === "video" && file.objectUrl
      ? `<video class="preview-video" src="${escapeHtml(file.objectUrl)}" preload="metadata" muted playsinline></video>`
      : file.type === "audio"
        ? `<span class="audio-tile" aria-hidden="true">♫</span>` : "";
  return `<article class="file-card">
    ${fileActionsMarkup(file)}
    <button class="file-open-button" data-open-file="${index}" type="button" aria-label="Open ${escapeHtml(file.title)}">
      ${mediaPreview}
      <span class="file-type-badge">${escapeHtml(typeLabel)}</span>
      ${file.isPinned ? '<span class="is-pinned-badge">PINNED</span>' : ""}
      ${file.type === "video" ? '<span class="preview-play" aria-hidden="true">▶</span>' : ""}
    </button>
    <div class="file-info">
      <p class="file-title" title="${escapeHtml(file.title)}">${escapeHtml(file.title)}</p>
      <div class="file-meta"><span>${escapeHtml(file.size)}</span><span>${escapeHtml(file.date)}</span></div>
    </div>
  </article>`;
}

function collectionCardMarkup(collection) {
  const index = collections.indexOf(collection);
  const count = collection.items.length;
  return `<article class="file-card collection-card">
    <div><span class="eyebrow">${collection.kind === "memory" ? "MEMORY" : "SLIDESHOW"}</span>
      <h3>${escapeHtml(collection.title)}</h3>
      <p>${count} photo${count === 1 ? "" : "s"}${collection.song_path ? " · song attached" : ""}</p>
    </div>
    <div class="collection-card-actions">
      <button type="button" data-open-collection="${index}">Open</button>
      <button type="button" data-delete-collection="${index}">Delete</button>
    </div>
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
    description: ["Choose photos, videos, songs,", "and documents from your device."]
  },
  {
    label: "STEP 03 / 04",
    title: "Browse and preview.",
    description: ["Open photos, videos, and songs", "in your private file viewer."]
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
  const toggle = mediaViewerContent.querySelector("[data-tutorial-toggle]");
  const seek = mediaViewerContent.querySelector("[data-tutorial-seek]");
  const time = mediaViewerContent.querySelector("[data-tutorial-time]");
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
  const status = mediaViewerContent.querySelector("[data-tutorial-status]");
  const downloadButton = mediaViewerContent.querySelector("[data-tutorial-download]");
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
        : view === "documents" ? countByType("document")
          : view === "audio" ? countByType("audio") : 0;
    const badge = link.querySelector(".nav-count");
    if (badge) badge.textContent = String(count).padStart(2, "0");
  });
}

function renderFiles() {
  stopTutorialPlayback();
  const query = document.querySelector("#search-input").value.trim().toLowerCase();
  if (currentView === "slideshows" || currentView === "memories") {
    const filteredCollections = collections.filter((collection) =>
      collection.kind === (currentView === "memories" ? "memory" : "slideshow")
      && (!query || collection.title.toLowerCase().includes(query)));
    fileGrid.innerHTML = filteredCollections.map(collectionCardMarkup).join("");
    emptyState.classList.toggle("is-hidden", filteredCollections.length > 0);
    fileGrid.classList.toggle("is-hidden", filteredCollections.length === 0);
    return;
  }
  const viewTypes = { videos: "video", images: "image", documents: "document", audio: "audio" };
  const filtered = files.filter((file) => {
    const matchesView = currentView === "dashboard" || file.type === viewTypes[currentView];
    const matchesSearch = !query || file.title.toLowerCase().includes(query);
    return matchesView && matchesSearch;
  });
  const displayed = currentView === "dashboard" && !showAllFiles ? filtered.slice(0, 6) : filtered;
  fileGrid.innerHTML = displayed.map(fileCardMarkup).join("");
  const tutorialCanvas = fileGrid.querySelector(".tutorial-thumb .tutorial-canvas");
  if (tutorialCanvas) drawTutorialVideo(tutorialCanvas, 0);
  emptyState.classList.toggle("is-hidden", displayed.length > 0);
  fileGrid.classList.toggle("is-hidden", displayed.length === 0);
}

function showMediaViewer() {
  mediaViewer.classList.add("media-modal");
  mediaViewer.classList.remove("is-hidden");
  mediaViewerClose.focus();
}

function openFileViewer(file) {
  stopTutorialPlayback();
  stopCollectionPlayback();
  activeViewerFile = file;
  activeCollection = null;
  mediaViewerTitle.textContent = file.title;
  mediaViewerDownload.classList.toggle("is-hidden", Boolean(file.tutorial));

  if (file.tutorial) {
    mediaViewerContent.innerHTML = `<canvas class="tutorial-canvas" width="1280" height="720" aria-label="How projectsa.ink cloud works"></canvas>
      <div class="tutorial-controls">
        <button class="tutorial-toggle" data-tutorial-toggle type="button" aria-label="Play tutorial">▶</button>
        <input class="tutorial-seek" data-tutorial-seek type="range" min="0" max="24" step="0.1" value="0" aria-label="Seek tutorial">
        <span class="tutorial-time" data-tutorial-time>0:00 / 0:24</span>
        <button class="button button-secondary tutorial-download" data-tutorial-download type="button">Download video</button>
      </div>
      <p class="tutorial-status" data-tutorial-status role="status" aria-live="polite"></p>`;
    drawTutorialVideo(mediaViewerContent.querySelector(".tutorial-canvas"), 0);
  } else if (file.type === "image" && file.objectUrl) {
    mediaViewerContent.innerHTML = `<img src="${escapeHtml(file.objectUrl)}" alt="${escapeHtml(file.title)}">`;
  } else if (file.type === "video" && file.objectUrl) {
    mediaViewerContent.innerHTML = `<video src="${escapeHtml(file.objectUrl)}" controls autoplay playsinline></video>`;
  } else if (file.type === "audio" && file.objectUrl) {
    mediaViewerContent.innerHTML = `<audio src="${escapeHtml(file.objectUrl)}" controls autoplay></audio>`;
  } else if (file.type === "document"
    && (file.mimeType === "application/pdf" || file.extension === "PDF")
    && file.objectUrl) {
    const signedUrl = escapeHtml(file.objectUrl);
    mediaViewerContent.innerHTML = `<iframe class="pdf-viewer" src="${signedUrl}" title="PDF preview: ${escapeHtml(file.title)}"></iframe>
      <a class="pdf-viewer-open" href="${signedUrl}" target="_blank" rel="noopener">Open PDF in a new tab</a>`;
  } else {
    mediaViewerContent.innerHTML = '<p class="media-viewer-message">A private preview is not available for this file.</p>';
  }
  showMediaViewer();
}

function stopCollectionPlayback() {
  if (collectionTimerId) window.clearInterval(collectionTimerId);
  collectionTimerId = 0;
  collectionPlaying = false;
  const audio = mediaViewerContent.querySelector("audio");
  if (audio) audio.pause();
}

function closeMediaViewer() {
  stopTutorialPlayback();
  stopCollectionPlayback();
  activeViewerFile = null;
  activeCollection = null;
  mediaViewerContent.innerHTML = "";
  mediaViewer.classList.add("is-hidden");
}

function downloadFile(file) {
  if (!file || !file.storagePath || !supabaseClient) return;
  return supabaseClient.storage.from(storageBucket)
    .createSignedUrl(file.storagePath, 3600, { download: file.title })
    .then(({ data, error }) => {
      if (error) throw error;
      const link = document.createElement("a");
      link.href = data.signedUrl;
      link.download = file.title;
      link.rel = "noopener";
      document.body.append(link);
      link.click();
      link.remove();
      showNotification(`Downloading "${file.title}".`);
    })
    .catch((error) => {
      showNotification(`Could not download "${file.title}": ${error.message || "Storage request failed."}`);
    });
}

function makeFileName(name, extension) {
  const base = name.trim()
    .replace(/\.(pdf|png|jpe?g|txt)$/i, "")
    .replace(/[<>:"/\\|?*\u0000-\u001f]/g, "_")
    .replace(/[. ]+$/, "");
  if (!base) throw new Error("Enter a file name.");
  return `${base}.${extension}`;
}

async function saveCloudFile(blob, fileName, existingFile, contentType) {
  if (!signedInUserId || !supabaseClient) throw new Error("Sign in before saving files.");
  const previousSize = existingFile ? existingFile.sizeBytes : 0;
  if (storageUsedBytes - previousSize + blob.size > accountQuotaBytes) {
    throw new Error(`This file would exceed your ${formatAccountQuota(accountQuotaBytes)} account storage limit.`);
  }

  const path = existingFile
    ? existingFile.storagePath
    : `${signedInUserId}/${window.crypto.randomUUID()}--${encodeURIComponent(fileName)}`;
  const { error } = await supabaseClient.storage.from(storageBucket).upload(path, blob, {
    contentType,
    upsert: Boolean(existingFile)
  });
  if (error) throw error;

  try {
    await loadStorageFiles(signedInUserId);
  } catch (error) {
    throw new Error(`"${fileName}" was saved, but the library could not refresh: ${error.message || "Storage request failed."}`);
  }
  const savedFile = files.find((file) => file.storagePath === path);
  if (!savedFile) throw new Error(`"${fileName}" was saved, but it could not be found in the refreshed library.`);
  return savedFile;
}

function openTextEditor(fileName, content, existingFile) {
  textEditorFile = existingFile || null;
  textEditorName = fileName;
  document.querySelector("#text-editor-title").textContent = `Text editor · ${fileName}`;
  textEditorContent.value = content;
  textEditorMessage.textContent = "";
  textEditorModal.classList.add("media-modal");
  textEditorModal.classList.remove("is-hidden");
  textEditorContent.focus();
}

async function openExistingTextFile(file) {
  try {
    const { data, error } = await supabaseClient.storage.from(storageBucket).download(file.storagePath);
    if (error) throw error;
    if (!data) throw new Error("The text file download returned no content.");
    openTextEditor(file.title, await data.text(), file);
  } catch (error) {
    showNotification(`Could not open "${file.title}": ${error.message || "Storage request failed."}`);
  }
}

function closeTextEditor() {
  textEditorModal.classList.add("is-hidden");
  textEditorFile = null;
  textEditorName = "";
}

async function saveTextEditor() {
  const saveButton = document.querySelector("#text-editor-save");
  saveButton.disabled = true;
  textEditorMessage.textContent = "Saving text file…";
  try {
    const blob = new Blob([textEditorContent.value], { type: "text/plain;charset=utf-8" });
    const savedFile = await saveCloudFile(blob, textEditorName, textEditorFile, "text/plain");
    closeTextEditor();
    showNotification(`Saved "${savedFile.title}".`);
  } catch (error) {
    textEditorMessage.textContent = error.message || "Could not save this text file.";
  } finally {
    saveButton.disabled = false;
  }
}

function setPdfEditorMessage(message) {
  pdfEditorMessage.textContent = message;
}

function refreshPdfLibraryImages() {
  const select = document.querySelector("#pdf-library-image");
  select.innerHTML = '<option value="">Choose an image</option>' + files
    .filter((file) => file.type === "image" && file.storagePath)
    .map((file) => `<option value="${escapeHtml(file.storagePath)}">${escapeHtml(file.title)}</option>`)
    .join("");
}

function renderPdfImageQueue() {
  const queue = document.querySelector("#pdf-image-queue");
  queue.innerHTML = pdfPendingImages.length
    ? pdfPendingImages.map((item, index) => `<span class="pdf-image-queue-item">
        ${escapeHtml(item.name)} · page ${item.placement.page}
        <button type="button" data-remove-pdf-image="${index}" aria-label="Remove ${escapeHtml(item.name)}">×</button>
      </span>`).join("")
    : '<span class="pdf-editor-hint">No images added yet.</span>';
}

function resetPdfEditor(fileName, existingFile) {
  pdfEditorFile = existingFile || null;
  pdfEditorName = fileName;
  pdfEditorBytes = null;
  pdfPendingImages = [];
  pdfEditorContent.innerHTML = "";
  document.querySelector("#pdf-image-page").value = "1";
  document.querySelector("#pdf-image-page").removeAttribute("max");
  if (existingFile) document.querySelector("#pdf-image-page").max = "1";
  document.querySelector("#pdf-image-x").value = "10";
  document.querySelector("#pdf-image-y").value = "10";
  document.querySelector("#pdf-image-width").value = "35";
  document.querySelector("#pdf-local-image").value = "";
  refreshPdfLibraryImages();
  renderPdfImageQueue();
  setPdfEditorMessage("");
  document.querySelector("#pdf-editor-title").textContent = existingFile
    ? `Edit PDF · ${fileName}` : `Document editor · ${fileName}`;
}

function openNewPdfEditor(fileName) {
  if (!window.PDFLib) {
    showNotification("The PDF editor could not load. Check your internet connection and refresh the page.");
    return;
  }
  resetPdfEditor(fileName, null);
  document.querySelector("#pdf-existing-preview").classList.add("is-hidden");
  document.querySelector("#pdf-existing-preview-frame").removeAttribute("src");
  document.querySelector("#pdf-rich-editor").classList.remove("is-hidden");
  pdfEditorModal.classList.add("media-modal");
  pdfEditorModal.classList.remove("is-hidden");
  pdfEditorContent.focus();
}

async function openExistingPdfEditor(file) {
  if (!window.PDFLib) {
    showNotification("The PDF editor could not load. Check your internet connection and refresh the page.");
    return;
  }
  try {
    const { data, error } = await supabaseClient.storage.from(storageBucket).download(file.storagePath);
    if (error) throw error;
    if (!data) throw new Error("The PDF download returned no content.");
    resetPdfEditor(file.title, file);
    pdfEditorBytes = new Uint8Array(await data.arrayBuffer());
    const pdfDocument = await window.PDFLib.PDFDocument.load(pdfEditorBytes);
    document.querySelector("#pdf-image-page").max = String(Math.max(1, pdfDocument.getPageCount()));
    document.querySelector("#pdf-existing-preview-frame").src = file.objectUrl || "";
    document.querySelector("#pdf-existing-preview").classList.remove("is-hidden");
    document.querySelector("#pdf-rich-editor").classList.add("is-hidden");
    pdfEditorModal.classList.add("media-modal");
    pdfEditorModal.classList.remove("is-hidden");
  } catch (error) {
    showNotification(`Could not open "${file.title}" in the PDF editor: ${error.message || "PDF request failed."}`);
  }
}

function closePdfEditor() {
  pdfEditorModal.classList.add("is-hidden");
  document.querySelector("#pdf-existing-preview-frame").removeAttribute("src");
  pdfEditorFile = null;
  pdfEditorName = "";
  pdfEditorBytes = null;
  pdfPendingImages = [];
}

function getPdfPlacementFromInputs() {
  const placement = {
    page: Number(document.querySelector("#pdf-image-page").value),
    xPercent: Number(document.querySelector("#pdf-image-x").value),
    topPercent: Number(document.querySelector("#pdf-image-y").value),
    widthPercent: Number(document.querySelector("#pdf-image-width").value)
  };
  if (!Number.isInteger(placement.page) || placement.page < 1
    || !Number.isFinite(placement.xPercent) || placement.xPercent < 0 || placement.xPercent > 100
    || !Number.isFinite(placement.topPercent) || placement.topPercent < 0 || placement.topPercent > 100
    || !Number.isFinite(placement.widthPercent) || placement.widthPercent <= 0 || placement.widthPercent > 100) {
    throw new Error("Enter a valid page and image position. Percent values must be between 0 and 100.");
  }
  return placement;
}

function addPdfImageToQueue() {
  try {
    const localInput = document.querySelector("#pdf-local-image");
    const librarySelect = document.querySelector("#pdf-library-image");
    const placement = getPdfPlacementFromInputs();
    const localFile = localInput.files && localInput.files[0];
    if (localFile) {
      if (!localFile.type.startsWith("image/")) throw new Error("Choose a supported image file.");
      pdfPendingImages.push({ kind: "local", file: localFile, name: localFile.name, placement });
      localInput.value = "";
    } else if (librarySelect.value) {
      const file = files.find((item) => item.storagePath === librarySelect.value);
      if (!file) throw new Error("That library image is no longer available.");
      pdfPendingImages.push({ kind: "library", file, name: file.title, placement });
      librarySelect.value = "";
    } else {
      throw new Error("Choose an image from your computer or library first.");
    }
    renderPdfImageQueue();
    setPdfEditorMessage("");
  } catch (error) {
    setPdfEditorMessage(error.message || "Could not add that image.");
  }
}

function collectDocumentTextRuns(root) {
  const runs = [];
  const blockTags = new Set(["DIV", "P", "LI", "H1", "H2", "H3"]);
  const lastRun = () => runs.length ? runs[runs.length - 1] : null;
  const appendNewline = (style) => {
    if (!lastRun() || !lastRun().text.endsWith("\n")) runs.push({ text: "\n", ...style });
  };

  function visit(node, style) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (node.nodeValue) runs.push({ text: node.nodeValue.replace(/\r/g, ""), ...style });
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const tag = node.tagName;
    if (tag === "BR") {
      appendNewline(style);
      return;
    }
    const isBlock = blockTags.has(tag);
    if (isBlock && runs.length) appendNewline(style);
    const childStyle = {
      bold: style.bold || tag === "B" || tag === "STRONG",
      italic: style.italic || tag === "I" || tag === "EM",
      underline: style.underline || tag === "U"
    };
    if (tag === "LI") runs.push({ text: "- ", ...childStyle });
    Array.from(node.childNodes).forEach((child) => visit(child, childStyle));
    if (isBlock) appendNewline(childStyle);
  }

  Array.from(root.childNodes).forEach((node) => visit(node, { bold: false, italic: false, underline: false }));
  return runs;
}

async function addDocumentTextToPdf(pdfDocument) {
  const { StandardFonts } = window.PDFLib;
  const fonts = {
    regular: await pdfDocument.embedFont(StandardFonts.Helvetica),
    bold: await pdfDocument.embedFont(StandardFonts.HelveticaBold),
    italic: await pdfDocument.embedFont(StandardFonts.HelveticaOblique),
    boldItalic: await pdfDocument.embedFont(StandardFonts.HelveticaBoldOblique)
  };
  const pageSize = [595.28, 841.89];
  const margin = 54;
  const fontSize = 12;
  const lineHeight = 18;
  let page = pdfDocument.addPage(pageSize);
  let x = margin;
  let y = page.getHeight() - margin - fontSize;
  let lineHasText = false;
  const fontForStyle = (style) => style.bold
    ? style.italic ? fonts.boldItalic : fonts.bold
    : style.italic ? fonts.italic : fonts.regular;
  const nextLine = () => {
    x = margin;
    y -= lineHeight;
    lineHasText = false;
    if (y < margin) {
      page = pdfDocument.addPage(pageSize);
      y = page.getHeight() - margin - fontSize;
    }
  };
  const runs = collectDocumentTextRuns(pdfEditorContent);

  for (const run of runs) {
    const font = fontForStyle(run);
    const pieces = run.text.match(/\n|[^\S\n]+|[^\s]+/g) || [];
    for (const piece of pieces) {
      if (piece === "\n") {
        nextLine();
        continue;
      }
      if (/^\s+$/.test(piece) && !lineHasText) continue;
      const pieceWidth = font.widthOfTextAtSize(piece, fontSize);
      const maxX = page.getWidth() - margin;
      if (lineHasText && x + pieceWidth > maxX) nextLine();
      const drawable = piece.trim() ? piece : " ";
      const drawableWidth = font.widthOfTextAtSize(drawable, fontSize);
      page.drawText(drawable, { x, y, size: fontSize, font });
      if (run.underline && drawable.trim()) {
        page.drawLine({
          start: { x, y: y - 2 },
          end: { x: x + drawableWidth, y: y - 2 },
          thickness: 0.6
        });
      }
      x += drawableWidth;
      if (piece.trim()) lineHasText = true;
    }
  }
}

async function getPdfImageBlob(item) {
  if (item.kind === "local") return item.file;
  const { data, error } = await supabaseClient.storage.from(storageBucket).download(item.file.storagePath);
  if (error) throw error;
  if (!data) throw new Error(`Could not download "${item.name}" from the library.`);
  return data;
}

async function embedPdfImage(pdfDocument, item) {
  let blob = await getPdfImageBlob(item);
  let mimeType = (blob.type || "").toLowerCase();
  if (mimeType !== "image/png" && mimeType !== "image/jpeg") {
    const bitmap = await createImageBitmap(blob);
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    canvas.getContext("2d").drawImage(bitmap, 0, 0);
    bitmap.close();
    blob = await new Promise((resolve, reject) => {
      canvas.toBlob((result) => result ? resolve(result) : reject(new Error(`Could not convert "${item.name}" to a PDF-compatible image.`)), "image/png");
    });
    mimeType = "image/png";
  }
  const bytes = new Uint8Array(await blob.arrayBuffer());
  return mimeType === "image/png"
    ? pdfDocument.embedPng(bytes)
    : pdfDocument.embedJpg(bytes);
}

async function savePdfEditor() {
  const saveButton = document.querySelector("#pdf-editor-save");
  saveButton.disabled = true;
  setPdfEditorMessage("Preparing PDF…");
  try {
    if (!window.PDFLib) throw new Error("The PDF library is unavailable. Refresh the page and try again.");
    const { PDFDocument } = window.PDFLib;
    const pdfDocument = pdfEditorFile
      ? await PDFDocument.load(pdfEditorBytes)
      : await PDFDocument.create();
    if (!pdfEditorFile) await addDocumentTextToPdf(pdfDocument);
    if (!pdfDocument.getPageCount()) pdfDocument.addPage([595.28, 841.89]);

    for (const item of pdfPendingImages) {
      const { page: pageNumber, xPercent, topPercent, widthPercent } = item.placement;
      if (pageNumber > pdfDocument.getPageCount()) {
        throw new Error(`Page ${pageNumber} does not exist in this PDF.`);
      }
      const page = pdfDocument.getPage(pageNumber - 1);
      const image = await embedPdfImage(pdfDocument, item);
      const width = page.getWidth() * widthPercent / 100;
      const height = width * image.height / image.width;
      const x = page.getWidth() * xPercent / 100;
      const y = page.getHeight() - page.getHeight() * topPercent / 100 - height;
      if (x + width > page.getWidth() || y < 0) {
        throw new Error(`"${item.name}" does not fit on page ${pageNumber} at the selected position.`);
      }
      page.drawImage(image, { x, y, width, height });
    }

    const bytes = await pdfDocument.save();
    const blob = new Blob([bytes], { type: "application/pdf" });
    const savedFile = await saveCloudFile(blob, pdfEditorName, pdfEditorFile, "application/pdf");
    closePdfEditor();
    showNotification(`Saved "${savedFile.title}".`);
    openFileViewer(savedFile);
  } catch (error) {
    setPdfEditorMessage(error.message || "Could not save this PDF.");
  } finally {
    saveButton.disabled = false;
  }
}

async function createBlankImageFile(fileName, format) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 900;
  const context = canvas.getContext("2d");
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  const mimeType = format === "png" ? "image/png" : "image/jpeg";
  const blob = await new Promise((resolve, reject) => {
    canvas.toBlob((result) => result ? resolve(result) : reject(new Error("Could not create the image file.")), mimeType, 0.92);
  });
  return saveCloudFile(blob, fileName, null, mimeType);
}

async function setFilePinned(file) {
  try {
    const query = supabaseClient.from("projectsa_file_pins");
    const result = file.isPinned
      ? await query.delete().eq("user_id", signedInUserId).eq("storage_path", file.storagePath)
      : await query.upsert({ user_id: signedInUserId, storage_path: file.storagePath }, { onConflict: "user_id,storage_path" });
    if (result.error) throw result.error;
    file.isPinned = !file.isPinned;
    if (file.isPinned) pinnedPaths.add(file.storagePath);
    else pinnedPaths.delete(file.storagePath);
    renderFiles();
    showNotification(file.isPinned ? `"${file.title}" was pinned.` : `"${file.title}" was unpinned.`);
  } catch (error) {
    showNotification(`Could not update the pin: ${error.message || "Database request failed."}`);
  }
}

function collectionSongOptions(selectedPath) {
  const songs = files.filter((file) => file.type === "audio" && file.storagePath);
  return `<option value="">No song</option>${songs.map((file) =>
    `<option value="${escapeHtml(file.storagePath)}" ${file.storagePath === selectedPath ? "selected" : ""}>${escapeHtml(file.title)}</option>`
  ).join("")}`;
}

function openCollectionForm(kind, file) {
  pendingCollectionFile = file || null;
  collectionModalMode = file ? "add" : "create";
  const collectionKind = document.querySelector("#collection-kind");
  const existingWrap = document.querySelector("#collection-existing-wrap");
  const existingSelect = document.querySelector("#collection-existing");
  const titleInput = document.querySelector("#collection-name");
  const titleField = titleInput.closest("label");
  const submitButton = document.querySelector("#collection-submit");
  const titleHeading = document.querySelector("#collection-title-heading");
  const songField = document.querySelector("#collection-song").closest("label");
  const matchingCollections = collections.filter((collection) => collection.kind === kind);

  collectionKind.value = kind;
  collectionKind.disabled = Boolean(file);
  titleHeading.textContent = file
    ? `Add to ${kind === "memory" ? "memory" : "slideshow"}`
    : `Create ${kind === "memory" ? "memory" : "slideshow"}`;
  titleInput.value = file ? file.title.replace(/\.[^.]+$/, "") : "";
  titleInput.required = !file || matchingCollections.length === 0;
  titleField.classList.toggle("is-hidden", Boolean(file) && matchingCollections.length > 0);
  existingWrap.classList.toggle("is-hidden", !file || matchingCollections.length === 0);
  songField.classList.toggle("is-hidden", Boolean(file) && matchingCollections.length > 0);
  existingSelect.innerHTML = matchingCollections.map((collection) =>
    `<option value="${escapeHtml(collection.id)}">${escapeHtml(collection.title)}</option>`
  ).join("");
  document.querySelector("#collection-song").innerHTML = collectionSongOptions("");
  submitButton.textContent = file ? "Add photo" : "Create collection";
  document.querySelector("#collection-message").textContent = "";
  collectionModal.classList.remove("is-hidden");
  titleInput.focus();
}

async function saveCollection(event) {
  event.preventDefault();
  const kind = document.querySelector("#collection-kind").value;
  const titleInput = document.querySelector("#collection-name");
  const existingSelect = document.querySelector("#collection-existing");
  const selectedExisting = collectionModalMode === "add" && existingSelect.value;
  const message = document.querySelector("#collection-message");
  const submitButton = document.querySelector("#collection-submit");
  const songPath = document.querySelector("#collection-song").value || null;
  if (selectedExisting) {
    const collection = collections.find((item) => item.id === selectedExisting);
    if (!collection || !pendingCollectionFile) return;
    submitButton.disabled = true;
    try {
      const { error } = await supabaseClient.from("projectsa_collection_items").insert({
        collection_id: collection.id,
        storage_path: pendingCollectionFile.storagePath,
        position: collection.items.length
      });
      if (error) throw error;
      collectionModal.classList.add("is-hidden");
      try {
        await loadAccountMetadata(signedInUserId);
      } catch (error) {
        showNotification(`Photo added, but the collection list could not refresh: ${error.message || "Database request failed."}`);
        return;
      }
      showNotification(`Added "${pendingCollectionFile.title}" to "${collection.title}".`);
    } catch (error) {
      message.textContent = error.message || "Could not add this photo.";
    } finally {
      submitButton.disabled = false;
    }
    return;
  }

  if (!titleInput.value.trim()) {
    titleInput.reportValidity();
    return;
  }
  submitButton.disabled = true;
  let createdCollectionId = null;
  try {
    const { data, error } = await supabaseClient.from("projectsa_collections").insert({
      user_id: signedInUserId,
      kind,
      title: titleInput.value.trim(),
      song_path: songPath
    }).select("id").single();
    if (error) throw error;
    createdCollectionId = data.id;
    if (pendingCollectionFile) {
      const { error: itemError } = await supabaseClient.from("projectsa_collection_items").insert({
        collection_id: data.id,
        storage_path: pendingCollectionFile.storagePath,
        position: 0
      });
      if (itemError) throw itemError;
    }
    const title = titleInput.value.trim();
    createdCollectionId = null;
    collectionModal.classList.add("is-hidden");
    try {
      await loadAccountMetadata(signedInUserId);
    } catch (error) {
      showNotification(`Collection created, but the list could not refresh: ${error.message || "Database request failed."}`);
      return;
    }
    showNotification(`Created "${title}".`);
  } catch (error) {
    let cleanupMessage = "";
    if (createdCollectionId) {
      try {
        const { error: cleanupError } = await supabaseClient.from("projectsa_collections")
          .delete().eq("id", createdCollectionId).eq("user_id", signedInUserId);
        if (cleanupError) cleanupMessage = ` The incomplete collection could not be removed: ${cleanupError.message}`;
      } catch (cleanupError) {
        cleanupMessage = ` The incomplete collection could not be removed: ${cleanupError.message || "Database request failed."}`;
      }
    }
    message.textContent = `${error.message || "Could not save this collection."}${cleanupMessage}`;
  } finally {
    submitButton.disabled = false;
  }
}

function openCollectionViewer(collection) {
  const slides = collection.items
    .map((item) => files.find((file) => file.storagePath === item.storage_path))
    .filter((file) => file && file.type === "image" && file.objectUrl);
  if (!slides.length) {
    showNotification("Add at least one available photo to open this collection.");
    return;
  }
  stopTutorialPlayback();
  stopCollectionPlayback();
  activeCollection = { ...collection, slides };
  activeCollectionIndex = 0;
  activeViewerFile = slides[0];
  mediaViewerTitle.textContent = collection.title;
  mediaViewerDownload.classList.remove("is-hidden");
  const song = files.find((file) => file.storagePath === collection.song_path && file.type === "audio");
  mediaViewerContent.innerHTML = `<img class="collection-slide-image" alt="">
    <div class="collection-player-controls">
      <button class="button button-secondary" data-collection-previous type="button">Previous</button>
      <span data-collection-counter></span>
      <button class="button button-secondary" data-collection-next type="button">Next</button>
      <button class="button button-secondary" data-collection-play type="button">Play slideshow</button>
    </div>
    ${song && song.objectUrl ? `<audio src="${escapeHtml(song.objectUrl)}" controls></audio>` : ""}`;
  showCollectionSlide();
  showMediaViewer();
}

function showCollectionSlide() {
  if (!activeCollection) return;
  const file = activeCollection.slides[activeCollectionIndex];
  const image = mediaViewerContent.querySelector(".collection-slide-image");
  const counter = mediaViewerContent.querySelector("[data-collection-counter]");
  const previous = mediaViewerContent.querySelector("[data-collection-previous]");
  const next = mediaViewerContent.querySelector("[data-collection-next]");
  if (!file || !image) return;
  activeViewerFile = file;
  image.src = file.objectUrl;
  image.alt = file.title;
  counter.textContent = `${activeCollectionIndex + 1} / ${activeCollection.slides.length}`;
  previous.disabled = activeCollectionIndex === 0;
  next.disabled = activeCollectionIndex === activeCollection.slides.length - 1;
}

async function deleteCollection(collection) {
  if (!window.confirm(`Delete "${collection.title}"? Your photos and song will remain in your files.`)) return;
  const { error } = await supabaseClient.from("projectsa_collections").delete()
    .eq("id", collection.id).eq("user_id", signedInUserId);
  if (error) {
    showNotification(`Could not delete the collection: ${error.message}`);
    return;
  }
  try {
    await loadAccountMetadata(signedInUserId);
  } catch (error) {
    showNotification(`Collection deleted, but the list could not refresh: ${error.message || "Database request failed."}`);
    return;
  }
  showNotification(`"${collection.title}" was deleted.`);
}

let editorBaseCanvas = null;

function setEditorBase() {
  editorBaseCanvas = document.createElement("canvas");
  editorBaseCanvas.width = editorCanvas.width;
  editorBaseCanvas.height = editorCanvas.height;
  editorBaseCanvas.getContext("2d").drawImage(editorCanvas, 0, 0);
  editorTextLayers = [];
  selectedEditorTextLayer = null;
  editorDraggingText = null;
  editorCanvas.classList.remove("is-text-movable");
  cropSelection = null;
  document.querySelector("#editor-width").value = String(editorCanvas.width);
  document.querySelector("#editor-height").value = String(editorCanvas.height);
}

function drawEditorTextLayer(context, layer, showSelection) {
  context.save();
  context.fillStyle = layer.color;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = `bold ${layer.fontSize}px sans-serif`;
  context.shadowColor = "rgba(0,0,0,.65)";
  context.shadowBlur = 5;
  context.fillText(layer.text, layer.x, layer.y, editorCanvas.width * 0.9);
  if (showSelection) {
    const textWidth = Math.min(editorCanvas.width * 0.9, context.measureText(layer.text).width);
    const textHeight = layer.fontSize * 1.4;
    context.shadowBlur = 0;
    context.strokeStyle = "#fff";
    context.lineWidth = Math.max(1, editorCanvas.width / 1000);
    context.setLineDash([6, 4]);
    context.strokeRect(layer.x - textWidth / 2 - 5, layer.y - textHeight / 2 - 4, textWidth + 10, textHeight + 8);
  }
  context.restore();
}

function drawEditorSelection() {
  if (!editorBaseCanvas) return;
  const context = editorCanvas.getContext("2d");
  context.clearRect(0, 0, editorCanvas.width, editorCanvas.height);
  context.drawImage(editorBaseCanvas, 0, 0);
  editorTextLayers.forEach((layer) => {
    drawEditorTextLayer(context, layer, layer === selectedEditorTextLayer);
  });
  if (cropSelection) {
    context.save();
    context.strokeStyle = "#fff";
    context.lineWidth = Math.max(2, editorCanvas.width / 500);
    context.setLineDash([12, 8]);
    context.strokeRect(cropSelection.x, cropSelection.y, cropSelection.width, cropSelection.height);
    context.restore();
  }
  editorCanvas.classList.toggle("is-text-movable", Boolean(selectedEditorTextLayer) && !editorBrushEnabled);
}

function commitEditorTextLayers() {
  if (!editorBaseCanvas || !editorTextLayers.length) return;
  const context = editorBaseCanvas.getContext("2d");
  editorTextLayers.forEach((layer) => drawEditorTextLayer(context, layer, false));
  editorTextLayers = [];
  selectedEditorTextLayer = null;
  editorDraggingText = null;
  drawEditorSelection();
}

function findEditorTextLayer(point) {
  const context = editorCanvas.getContext("2d");
  for (let index = editorTextLayers.length - 1; index >= 0; index -= 1) {
    const layer = editorTextLayers[index];
    context.font = `bold ${layer.fontSize}px sans-serif`;
    const textWidth = Math.min(editorCanvas.width * 0.9, context.measureText(layer.text).width);
    const textHeight = layer.fontSize * 1.4;
    if (point.x >= layer.x - textWidth / 2 - 5 && point.x <= layer.x + textWidth / 2 + 5
      && point.y >= layer.y - textHeight / 2 - 4 && point.y <= layer.y + textHeight / 2 + 4) {
      return layer;
    }
  }
  return null;
}

function setEditorBrushMode(enabled) {
  if (enabled) commitEditorTextLayers();
  editorBrushEnabled = enabled;
  editorBrushButton.classList.toggle("is-active", enabled);
  editorBrushButton.setAttribute("aria-pressed", String(enabled));
  editorCanvas.classList.toggle("is-brush-active", enabled);
  editorHint.textContent = enabled
    ? "Brush is on. Drag to paint; turn it off to move text or select a crop area."
    : "Drag text to reposition it. Drag elsewhere to crop; turn on Brush to paint.";
  editorDrawing = false;
  editorBrushLastPoint = null;
  cropStart = null;
  if (enabled && editorBaseCanvas) {
    cropSelection = null;
    drawEditorSelection();
  }
}

function getEditorPointerPosition(event) {
  const bounds = editorCanvas.getBoundingClientRect();
  return {
    x: (event.clientX - bounds.left) * editorCanvas.width / bounds.width,
    y: (event.clientY - bounds.top) * editorCanvas.height / bounds.height
  };
}

function drawEditorBrush(point) {
  const context = editorCanvas.getContext("2d");
  const brushSize = Math.max(1, Number(editorBrushSizeInput.value) || 1);
  context.strokeStyle = document.querySelector("#editor-color").value;
  context.fillStyle = context.strokeStyle;
  context.lineWidth = brushSize;
  context.lineCap = "round";
  context.lineJoin = "round";

  if (!editorBrushLastPoint) {
    context.beginPath();
    context.arc(point.x, point.y, brushSize / 2, 0, Math.PI * 2);
    context.fill();
  } else {
    context.beginPath();
    context.moveTo(editorBrushLastPoint.x, editorBrushLastPoint.y);
    context.lineTo(point.x, point.y);
    context.stroke();
  }
  editorBrushLastPoint = point;
}

function finishEditorPointer() {
  if (editorDrawing) {
    editorDrawing = false;
    editorBrushLastPoint = null;
    setEditorBase();
  }
  editorDraggingText = null;
  cropStart = null;
}

async function openPhotoEditor(file) {
  if (!file || !file.objectUrl) {
    showNotification("A private photo preview is not available for editing.");
    return;
  }
  editorFile = file;
  editorTextLayers = [];
  selectedEditorTextLayer = null;
  cropSelection = null;
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.onload = () => {
    editorCanvas.width = image.naturalWidth;
    editorCanvas.height = image.naturalHeight;
    editorCanvas.getContext("2d").drawImage(image, 0, 0);
    setEditorBase();
    setEditorBrushMode(false);
    photoEditor.classList.add("media-modal");
    photoEditor.classList.remove("is-hidden");
    document.querySelector("#editor-text").value = "";
    document.querySelector("#editor-text").focus();
  };
  image.onerror = () => showNotification("Could not load this photo into the editor.");
  image.src = file.objectUrl;
}

function closePhotoEditor() {
  photoEditor.classList.add("is-hidden");
  editorFile = null;
  editorBaseCanvas = null;
  editorTextLayers = [];
  selectedEditorTextLayer = null;
  editorDraggingText = null;
  cropSelection = null;
  setEditorBrushMode(false);
}

function cropEditorCanvas() {
  if (!cropSelection || !editorBaseCanvas) {
    showNotification("Drag across the photo to choose a crop area first.");
    return;
  }
  commitEditorTextLayers();
  const x = Math.max(0, Math.floor(cropSelection.x));
  const y = Math.max(0, Math.floor(cropSelection.y));
  const width = Math.min(editorBaseCanvas.width - x, Math.floor(cropSelection.width));
  const height = Math.min(editorBaseCanvas.height - y, Math.floor(cropSelection.height));
  if (width < 1 || height < 1) return;
  editorCanvas.width = width;
  editorCanvas.height = height;
  editorCanvas.getContext("2d").drawImage(editorBaseCanvas, x, y, width, height, 0, 0, width, height);
  setEditorBase();
}

function resizeEditorCanvas() {
  const width = Number(document.querySelector("#editor-width").value);
  const height = Number(document.querySelector("#editor-height").value);
  if (!editorBaseCanvas || !width || !height || width > editorBaseCanvas.width || height > editorBaseCanvas.height) {
    showNotification("Enter a smaller width and height than the current photo.");
    return;
  }
  commitEditorTextLayers();
  const resized = document.createElement("canvas");
  resized.width = width;
  resized.height = height;
  resized.getContext("2d").drawImage(editorBaseCanvas, 0, 0, width, height);
  editorCanvas.width = width;
  editorCanvas.height = height;
  editorCanvas.getContext("2d").drawImage(resized, 0, 0);
  setEditorBase();
}

function addEditorText() {
  const text = document.querySelector("#editor-text").value.trim();
  if (!text || !editorBaseCanvas) return;
  const fontSize = Math.max(20, Math.round(editorCanvas.width / 22));
  const layer = {
    text,
    color: document.querySelector("#editor-color").value,
    fontSize,
    x: editorCanvas.width / 2,
    y: editorCanvas.height - Math.max(24, editorCanvas.height / 18)
  };
  editorTextLayers.push(layer);
  selectedEditorTextLayer = layer;
  cropSelection = null;
  drawEditorSelection();
}

async function savePhotoEdits() {
  if (!editorFile || !editorBaseCanvas) return;
  commitEditorTextLayers();
  const mimeType = editorFile.mimeType === "image/png" ? "image/png" : "image/jpeg";
  const saveButton = document.querySelector("#editor-save");
  saveButton.disabled = true;
  try {
    const blob = await new Promise((resolve, reject) => {
      editorBaseCanvas.toBlob((result) => result ? resolve(result) : reject(new Error("Could not export the edited photo.")), mimeType, 0.9);
    });
    if (blob.size > photoMaxBytes) {
      showNotification("The edited photo is over the 20 MB photo limit. Resize or crop it and try again.");
      return;
    }
    if (storageUsedBytes - editorFile.sizeBytes + blob.size > accountQuotaBytes) {
      showNotification(`The edited photo would exceed your ${formatAccountQuota(accountQuotaBytes)} cloud limit. Delete or download files to free space first.`);
      return;
    }
    const path = editorFile.storagePath;
    const { error } = await supabaseClient.storage.from(storageBucket).upload(path, blob, {
      contentType: mimeType,
      upsert: true
    });
    if (error) throw error;
    closePhotoEditor();
    try {
      await loadStorageFiles(signedInUserId);
    } catch (error) {
      showNotification(`Photo saved, but the library could not refresh: ${error.message || "Storage request failed."}`);
      return;
    }
    const updatedFile = files.find((file) => file.storagePath === path);
    if (updatedFile) openFileViewer(updatedFile);
    showNotification("Photo changes saved over the original.");
  } catch (error) {
    showNotification(`Could not save photo changes: ${error.message || "Storage request failed."}`);
  } finally {
    saveButton.disabled = false;
  }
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
    audio: ["Audio", "Your music", "Songs ready to accompany your memories.", "All audio"],
    slideshows: ["Slideshows", "Your slideshows", "Turn selected photos into a story.", "Your slideshows"],
    memories: ["Memories", "Your memories", "Keep favorite photos and songs together.", "Your memories"],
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
  uploadButton.classList.toggle("is-hidden", view === "slideshows" || view === "memories");
  const createCollectionButton = document.querySelector("#collection-create-button");
  createCollectionButton.classList.toggle("is-hidden", view !== "slideshows" && view !== "memories");
  createCollectionButton.textContent = view === "memories" ? "New memory" : "New slideshow";
  createFileButton.classList.toggle("is-hidden", isPricing || view === "slideshows" || view === "memories");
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
  const isNewUser = user && user.id && user.id !== signedInUserId;
  if (isNewUser) {
    signedInUserId = user.id;
    storageReady = false;
    storageUsedBytes = 0;
    accountQuotaBytes = defaultAccountQuotaBytes;
    pinnedPaths = new Set();
    collections = [];
    const tutorial = files.find((file) => file.tutorial);
    files.splice(0, files.length, ...(tutorial ? [tutorial] : []));
    updateStorageUsage();
    initializeAccountStorage(user.id);
    loadAccountMetadata(user.id).catch((error) => {
      if (signedInUserId === user.id) {
        showNotification(`Could not load pins and collections: ${error.message || "Database request failed."} Run the Supabase setup SQL.`);
      }
    });
  }
  updateCounts();
  updateView("dashboard");
  if (notificationMessage) showNotification(notificationMessage);
}

function setSignedOut() {
  closeMediaViewer();
  closePhotoEditor();
  collectionModal.classList.add("is-hidden");
  signedInUserId = "";
  fileLoadVersion += 1;
  storageUsedBytes = 0;
  accountQuotaBytes = defaultAccountQuotaBytes;
  storageReady = false;
  uploadInProgress = false;
  pinnedPaths = new Set();
  collections = [];
  updateStorageUsage();
  const tutorial = files.find((file) => file.tutorial);
  files.splice(0, files.length, ...(tutorial ? [tutorial] : []));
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
  if (event.key !== "Escape") return;
  if (!photoEditor.classList.contains("is-hidden")) closePhotoEditor();
  else if (!mediaViewer.classList.contains("is-hidden")) closeMediaViewer();
  else if (!pdfEditorModal.classList.contains("is-hidden")) closePdfEditor();
  else if (!textEditorModal.classList.contains("is-hidden")) closeTextEditor();
  else if (!createFileModal.classList.contains("is-hidden")) createFileModal.classList.add("is-hidden");
  else if (!collectionModal.classList.contains("is-hidden")) collectionModal.classList.add("is-hidden");
  else if (!howToModal.classList.contains("is-hidden")) closeHowTo();
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => updateView(link.dataset.view));
});

document.querySelector("#search-input").addEventListener("input", renderFiles);

async function removeStoredFile(file) {
  if (!file || !file.storagePath || !window.confirm(`Delete "${file.title}" from your cloud? This cannot be undone.`)) return;
  try {
    const { error } = await supabaseClient.storage.from(storageBucket).remove([file.storagePath]);
    if (error) throw error;
  } catch (error) {
    showNotification(`Could not delete "${file.title}" from cloud storage: ${error.message || "Storage request failed."}`);
    return;
  }

  const fileIndex = files.indexOf(file);
  if (fileIndex !== -1) files.splice(fileIndex, 1);
  storageUsedBytes = Math.max(0, storageUsedBytes - file.sizeBytes);
  updateStorageUsage();
  updateCounts();
  renderFiles();
  showNotification(`"${file.title}" was deleted from cloud storage.`);

  try {
    const cleanupResults = await Promise.all([
      supabaseClient.from("projectsa_file_pins").delete().eq("user_id", signedInUserId).eq("storage_path", file.storagePath),
      supabaseClient.from("projectsa_collection_items").delete().eq("storage_path", file.storagePath),
      file.type === "audio"
        ? supabaseClient.from("projectsa_collections").update({ song_path: null }).eq("user_id", signedInUserId).eq("song_path", file.storagePath)
        : Promise.resolve({ error: null })
    ]);
    const cleanupError = cleanupResults.find((result) => result.error);
    if (cleanupError) {
      showNotification(`The file was deleted, but related collection metadata could not be cleaned up: ${cleanupError.error.message}`);
    } else {
      pinnedPaths.delete(file.storagePath);
      await loadAccountMetadata(signedInUserId);
    }
  } catch (error) {
    showNotification(`The file was deleted, but related collection metadata could not be cleaned up: ${error.message || "Database request failed."}`);
  }
}

fileGrid.addEventListener("click", async (event) => {
  const actionButton = event.target.closest("[data-file-action]");
  if (actionButton) {
    const file = files[Number(actionButton.dataset.fileIndex)];
    const action = actionButton.dataset.fileAction;
    actionButton.closest("details").open = false;
    if (action === "open") openFileViewer(file);
    else if (action === "edit-pdf") await openExistingPdfEditor(file);
    else if (action === "edit-text") await openExistingTextFile(file);
    else if (action === "edit") openPhotoEditor(file);
    else if (action === "pin") await setFilePinned(file);
    else if (action === "slideshow") openCollectionForm("slideshow", file);
    else if (action === "memory") openCollectionForm("memory", file);
    else if (action === "download") await downloadFile(file);
    else if (action === "delete") await removeStoredFile(file);
    return;
  }

  const openButton = event.target.closest("[data-open-file]");
  if (openButton) {
    openFileViewer(files[Number(openButton.dataset.openFile)]);
    return;
  }

  const collectionButton = event.target.closest("[data-open-collection]");
  if (collectionButton) {
    openCollectionViewer(collections[Number(collectionButton.dataset.openCollection)]);
    return;
  }

  const deleteCollectionButton = event.target.closest("[data-delete-collection]");
  if (deleteCollectionButton) {
    try {
      await deleteCollection(collections[Number(deleteCollectionButton.dataset.deleteCollection)]);
    } catch (error) {
      showNotification(`Could not delete this collection: ${error.message || "Database request failed."}`);
    }
  }
});

mediaViewerContent.addEventListener("click", (event) => {
  const toggle = event.target.closest("[data-tutorial-toggle]");
  const download = event.target.closest("[data-tutorial-download]");
  const canvas = mediaViewerContent.querySelector(".tutorial-canvas");
  if (canvas && toggle) toggleTutorialPlayback(canvas);
  if (canvas && download) downloadTutorialVideo(canvas);

  if (event.target.closest("[data-collection-previous]") && activeCollectionIndex > 0) {
    activeCollectionIndex -= 1;
    showCollectionSlide();
  }
  if (event.target.closest("[data-collection-next]") && activeCollection
    && activeCollectionIndex < activeCollection.slides.length - 1) {
    activeCollectionIndex += 1;
    showCollectionSlide();
  }
  const playButton = event.target.closest("[data-collection-play]");
  if (playButton && activeCollection) {
    if (collectionTimerId) {
      stopCollectionPlayback();
      playButton.textContent = "Play slideshow";
    } else {
      collectionPlaying = true;
      const audio = mediaViewerContent.querySelector("audio");
      if (audio) {
        audio.play().catch((error) => {
          showNotification(`Could not play the song: ${error.message || "Playback was blocked by the browser."}`);
        });
      }
      playButton.textContent = "Pause slideshow";
      collectionTimerId = window.setInterval(() => {
        if (activeCollectionIndex >= activeCollection.slides.length - 1) {
          stopCollectionPlayback();
          playButton.textContent = "Play slideshow";
          return;
        }
        activeCollectionIndex += 1;
        showCollectionSlide();
      }, 3000);
    }
  }
});

mediaViewerContent.addEventListener("input", (event) => {
  if (!event.target.matches("[data-tutorial-seek]")) return;
  const canvas = mediaViewerContent.querySelector(".tutorial-canvas");
  if (canvas) seekTutorial(canvas, event.target.value);
});

mediaViewerClose.addEventListener("click", closeMediaViewer);
mediaViewer.addEventListener("click", (event) => {
  if (event.target === mediaViewer) closeMediaViewer();
});
mediaViewerDownload.addEventListener("click", () => {
  if (activeViewerFile) downloadFile(activeViewerFile);
});
document.querySelector("#collection-create-button").addEventListener("click", () => {
  openCollectionForm(currentView === "memories" ? "memory" : "slideshow");
});
document.querySelector("#collection-close").addEventListener("click", () => {
  collectionModal.classList.add("is-hidden");
});
collectionModal.addEventListener("click", (event) => {
  if (event.target === collectionModal) collectionModal.classList.add("is-hidden");
});
collectionForm.addEventListener("submit", saveCollection);

document.querySelector("#photo-editor-close").addEventListener("click", closePhotoEditor);
photoEditor.addEventListener("click", (event) => {
  if (event.target === photoEditor) closePhotoEditor();
});
document.querySelector("#editor-crop").addEventListener("click", cropEditorCanvas);
document.querySelector("#editor-resize").addEventListener("click", resizeEditorCanvas);
document.querySelector("#editor-add-text").addEventListener("click", addEditorText);
document.querySelector("#editor-save").addEventListener("click", savePhotoEdits);
editorBrushButton.addEventListener("click", () => setEditorBrushMode(!editorBrushEnabled));
editorBrushSizeInput.addEventListener("input", () => {
  editorBrushSizeValue.textContent = `${editorBrushSizeInput.value} px`;
});
editorCanvas.addEventListener("pointerdown", (event) => {
  if (editorBrushEnabled) {
    editorBrushLastPoint = null;
    editorDrawing = true;
    editorCanvas.setPointerCapture(event.pointerId);
    drawEditorBrush(getEditorPointerPosition(event));
    event.preventDefault();
    return;
  }
  const point = getEditorPointerPosition(event);
  const textLayer = findEditorTextLayer(point);
  if (textLayer) {
    selectedEditorTextLayer = textLayer;
    editorDraggingText = textLayer;
    editorTextDragOffset = { x: point.x - textLayer.x, y: point.y - textLayer.y };
    cropSelection = null;
    editorCanvas.setPointerCapture(event.pointerId);
    drawEditorSelection();
    return;
  }
  selectedEditorTextLayer = null;
  cropStart = point;
  cropSelection = { x: cropStart.x, y: cropStart.y, width: 0, height: 0 };
  editorCanvas.setPointerCapture(event.pointerId);
});
editorCanvas.addEventListener("pointermove", (event) => {
  if (editorDrawing) {
    drawEditorBrush(getEditorPointerPosition(event));
    return;
  }
  if (editorDraggingText) {
    const point = getEditorPointerPosition(event);
    const context = editorCanvas.getContext("2d");
    context.font = `bold ${editorDraggingText.fontSize}px sans-serif`;
    const textWidth = Math.min(editorCanvas.width * 0.9, context.measureText(editorDraggingText.text).width);
    const halfWidth = Math.min(editorCanvas.width / 2, textWidth / 2);
    editorDraggingText.x = Math.max(halfWidth, Math.min(editorCanvas.width - halfWidth, point.x - editorTextDragOffset.x));
    editorDraggingText.y = Math.max(editorDraggingText.fontSize / 2,
      Math.min(editorCanvas.height - editorDraggingText.fontSize / 2, point.y - editorTextDragOffset.y));
    drawEditorSelection();
    return;
  }
  if (!cropStart) return;
  const bounds = editorCanvas.getBoundingClientRect();
  const x = (event.clientX - bounds.left) * editorCanvas.width / bounds.width;
  const y = (event.clientY - bounds.top) * editorCanvas.height / bounds.height;
  cropSelection = {
    x: Math.min(cropStart.x, x),
    y: Math.min(cropStart.y, y),
    width: Math.abs(x - cropStart.x),
    height: Math.abs(y - cropStart.y)
  };
  drawEditorSelection();
});
editorCanvas.addEventListener("pointerup", finishEditorPointer);
editorCanvas.addEventListener("pointercancel", finishEditorPointer);

createFileButton.addEventListener("click", () => {
  createFileMessage.textContent = "";
  createFileNameInput.value = "";
  createFileTypeInput.value = "pdf";
  createFileModal.classList.add("media-modal");
  createFileModal.classList.remove("is-hidden");
  createFileNameInput.focus();
});
document.querySelector("#create-file-close").addEventListener("click", () => {
  createFileModal.classList.add("is-hidden");
});
createFileModal.addEventListener("click", (event) => {
  if (event.target === createFileModal) createFileModal.classList.add("is-hidden");
});
createFileForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitButton = createFileForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  createFileMessage.textContent = "";
  try {
    const format = createFileTypeInput.value;
    const extension = format === "text" ? "txt" : format;
    const fileName = makeFileName(createFileNameInput.value, extension);
    if (format === "pdf") {
      if (!window.PDFLib) throw new Error("The PDF editor could not load. Check your internet connection and refresh the page.");
      createFileModal.classList.add("is-hidden");
      openNewPdfEditor(fileName);
    } else if (format === "text") {
      createFileModal.classList.add("is-hidden");
      openTextEditor(fileName, "", null);
    } else {
      createFileMessage.textContent = "Creating a blank image…";
      const savedFile = await createBlankImageFile(fileName, format);
      createFileModal.classList.add("is-hidden");
      showNotification(`Created "${savedFile.title}". Edit it to paint, add text, or crop.`);
      openPhotoEditor(savedFile);
    }
  } catch (error) {
    createFileMessage.textContent = error.message || "Could not create this file.";
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelector("#text-editor-close").addEventListener("click", closeTextEditor);
textEditorModal.addEventListener("click", (event) => {
  if (event.target === textEditorModal) closeTextEditor();
});
document.querySelector("#text-editor-save").addEventListener("click", saveTextEditor);

document.querySelector("#pdf-editor-close").addEventListener("click", closePdfEditor);
pdfEditorModal.addEventListener("click", (event) => {
  if (event.target === pdfEditorModal) closePdfEditor();
});
document.querySelector("#pdf-editor-save").addEventListener("click", savePdfEditor);
document.querySelector("#pdf-add-image").addEventListener("click", addPdfImageToQueue);
document.querySelector("#pdf-image-queue").addEventListener("click", (event) => {
  const removeButton = event.target.closest("[data-remove-pdf-image]");
  if (!removeButton) return;
  pdfPendingImages.splice(Number(removeButton.dataset.removePdfImage), 1);
  renderPdfImageQueue();
});
document.querySelectorAll("[data-document-command]").forEach((button) => {
  button.addEventListener("mousedown", (event) => event.preventDefault());
  button.addEventListener("click", () => {
    document.execCommand(button.dataset.documentCommand, false, null);
    pdfEditorContent.focus();
  });
});

document.querySelector("#view-all").addEventListener("click", () => {
  showAllFiles = !showAllFiles;
  document.querySelector("#files-heading").textContent = showAllFiles ? "All files" : "Recent files";
  document.querySelector("#view-all").innerHTML = showAllFiles
    ? 'Show recent <span aria-hidden="true">→</span>'
    : 'View all <span aria-hidden="true">→</span>';
  renderFiles();
});

uploadButton.addEventListener("click", () => {
  if (storageUsedBytes >= accountQuotaBytes) {
    showNotification(`Storage is full at ${formatAccountQuota(accountQuotaBytes)}. Download or delete files before adding more.`);
    return;
  }
  fileInput.click();
});

fileInput.addEventListener("change", async (event) => {
  const selectedFiles = Array.from(event.target.files || []);
  const userId = signedInUserId;
  if (!selectedFiles.length) return;
  if (!userId || !supabaseClient) {
    showNotification("Sign in before uploading files.");
    fileInput.value = "";
    return;
  }

  uploadInProgress = true;
  updateStorageUsage();
  let uploadedCount = 0;
  const failedFiles = [];
  try {
    const bucket = supabaseClient.storage.from(storageBucket);
    for (const file of selectedFiles) {
      const objectName = `${window.crypto.randomUUID()}--${encodeURIComponent(file.name)}`;
      const mimeType = file.type || getMimeType(file.name);
      if (mimeType.startsWith("image/") && file.size > photoMaxBytes) {
        failedFiles.push(`${file.name}: photos must be 20 MB or smaller`);
        continue;
      }
      if (file.size > accountQuotaBytes - storageUsedBytes) {
        failedFiles.push(`${file.name}: not enough of the ${formatAccountQuota(accountQuotaBytes)} account limit remains`);
        continue;
      }
      try {
        const { error } = await bucket.upload(`${userId}/${objectName}`, file, {
          contentType: mimeType,
          upsert: false
        });
        if (error) throw error;
        uploadedCount += 1;
        storageUsedBytes += file.size;
        updateStorageUsage();
      } catch (error) {
        failedFiles.push(`${file.name}: ${error.message || "Storage request failed."}`);
      }
    }
    if (uploadedCount) {
      try {
        await loadStorageFiles(userId);
      } catch (error) {
        showNotification(`Uploaded ${uploadedCount} file(s), but the library could not refresh: ${error.message || "Storage request failed."}`);
        return;
      }
    }
    if (failedFiles.length) {
      showNotification(uploadedCount
        ? `Uploaded ${uploadedCount} file(s). Some uploads failed: ${failedFiles.join("; ")}`
        : `No files uploaded: ${failedFiles.join("; ")}`);
    } else {
      showNotification(`${uploadedCount} file(s) uploaded to cloud storage.`);
    }
  } catch (error) {
    showNotification(`Could not upload files: ${error.message || "Storage request failed."}`);
  } finally {
    uploadInProgress = false;
    updateStorageUsage();
    fileInput.value = "";
  }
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
