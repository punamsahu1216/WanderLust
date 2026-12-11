mapboxgl.accessToken = mapToken;

const rawCoords = listing?.geometry?.coordinates;
const hasValidCoords =
  Array.isArray(rawCoords) &&
  rawCoords.length === 2 &&
  typeof rawCoords[0] === "number" &&
  typeof rawCoords[1] === "number" &&
  !(rawCoords[0] === 0 && rawCoords[1] === 0);

const mapCoordinates = hasValidCoords
  ? rawCoords
  : [85.8245, 20.2961]; // Bhubaneswar fallback when coords are missing

const map = new mapboxgl.Map({
  container: "map",
  style: "mapbox://styles/mapbox/streets-v12",
  center: mapCoordinates,
  zoom: 11,
});

// Side mein + aur - zoom controls
map.addControl(
  new mapboxgl.NavigationControl({
    showCompass: false,
  }),
  "bottom-right"
);

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const popupTitle = escapeHtml(listing?.title || listing?.location || "Location");
const popupSubtitle = escapeHtml(
  [listing?.location, listing?.country].filter(Boolean).join(", ") ||
    "Exact Location will be provided after booking"
);

const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(
  `<h6><b>${popupTitle}</b></h6><p class="mb-0">${popupSubtitle}</p>`
);

new mapboxgl.Marker({ color: "#e11d48" })
  .setLngLat(mapCoordinates)
  .setPopup(popup)
  .addTo(map);