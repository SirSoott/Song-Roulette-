const songs = [
  {
    title: "Midnight Bloom",
    artist: "Nova Lane",
    album: "City Lights",
    genre: "Pop",
  },
  {
    title: "Golden Hour",
    artist: "Vera Stone",
    album: "Sunset Radio",
    genre: "Indie",
  },
  {
    title: "Neon Drive",
    artist: "Pulse Pilot",
    album: "Electric Avenue",
    genre: "Electronic",
  },
  {
    title: "Riverbed",
    artist: "Marin Woods",
    album: "Drift",
    genre: "Folk",
  },
  {
    title: "Velvet Sky",
    artist: "Harbor Moon",
    album: "Nightfall",
    genre: "R&B",
  },
  {
    title: "Echoes of June",
    artist: "Vera Stone",
    album: "Sunset Radio",
    genre: "Indie",
  },
  {
    title: "Looped",
    artist: "Pulse Pilot",
    album: "Circuit Dreams",
    genre: "Electronic",
  },
  {
    title: "Bloomfield",
    artist: "Nova Lane",
    album: "City Lights",
    genre: "Pop",
  },
  {
    title: "Forest Hymn",
    artist: "Marin Woods",
    album: "Drift",
    genre: "Folk",
  },
  {
    title: "Moonlit Tea",
    artist: "Harbor Moon",
    album: "Nightfall",
    genre: "R&B",
  },
];

const settingsToggle = document.getElementById("settingsToggle");
const settingsPanel = document.getElementById("settingsPanel");
const genreSelect = document.getElementById("genreSelect");
const artistSelect = document.getElementById("artistSelect");
const albumSelect = document.getElementById("albumSelect");
const spinButton = document.getElementById("spinButton");
const songCard = document.getElementById("songCard");
const statusMessage = document.getElementById("statusMessage");

const uniqueValues = (items, key) => [
  "All",
  ...new Set(items.map((item) => item[key])),
];

const populateSelect = (select, values) => {
  select.innerHTML = "";
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
};

const updateFilters = () => {
  populateSelect(genreSelect, uniqueValues(songs, "genre"));
  populateSelect(artistSelect, uniqueValues(songs, "artist"));
  populateSelect(albumSelect, uniqueValues(songs, "album"));
};

const getFilteredSongs = () => {
  return songs.filter((song) => {
    const matchesGenre =
      genreSelect.value === "All" || song.genre === genreSelect.value;
    const matchesArtist =
      artistSelect.value === "All" || song.artist === artistSelect.value;
    const matchesAlbum =
      albumSelect.value === "All" || song.album === albumSelect.value;

    return matchesGenre && matchesArtist && matchesAlbum;
  });
};

const renderSong = (song) => {
  songCard.innerHTML = `
    <h2 class="song-card__title">${song.title}</h2>
    <p class="song-card__meta">${song.artist} • ${song.album} • ${song.genre}</p>
  `;
};

const spinSong = () => {
  const availableSongs = getFilteredSongs();

  if (availableSongs.length === 0) {
    statusMessage.textContent =
      "No songs match those filters. Try adjusting settings.";
    songCard.innerHTML = `
      <h2 class="song-card__title">No matches</h2>
      <p class="song-card__meta">Update your filters and spin again.</p>
    `;
    return;
  }

  const randomSong =
    availableSongs[Math.floor(Math.random() * availableSongs.length)];
  renderSong(randomSong);
  statusMessage.textContent = "Spinning... enjoy your new song!";
};

settingsToggle.addEventListener("click", () => {
  const isOpen = !settingsPanel.hasAttribute("hidden");
  if (isOpen) {
    settingsPanel.setAttribute("hidden", "");
  } else {
    settingsPanel.removeAttribute("hidden");
  }
  settingsToggle.setAttribute("aria-expanded", String(!isOpen));
});

spinButton.addEventListener("click", spinSong);

updateFilters();
