let songs = JSON.parse(localStorage.getItem("songs")) || [];

function saveSongs() {
    localStorage.setItem("songs", JSON.stringify(songs));
}

function addSong() {
    const name = document.getElementById("songName").value.trim();
    const artist = document.getElementById("artist").value.trim();
    const genre = document.getElementById("genre").value;

    if (!name || !artist || !genre) {
        alert("Please fill all the details!");
        return;
    }

    const song = {
        id: Date.now(),
        name: name,
        artist: artist,
        genre: genre
    };

    songs.push(song);

    saveSongs();
    displaySongs();

    document.getElementById("songName").value = "";
    document.getElementById("artist").value = "";
    document.getElementById("genre").value = "";
}

function displaySongs() {
    const list = document.getElementById("songList");
    const search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    const filteredSongs = songs.filter(song =>
        song.name.toLowerCase().includes(search) ||
        song.artist.toLowerCase().includes(search)
    );

    if (filteredSongs.length === 0) {
        list.textContent = "No songs found. Add your favourite songs!";
    }

    filteredSongs.forEach(song => {
        const card = document.createElement("div");
        card.className = "song-card";

        const title = document.createElement("h3");
        title.textContent = "🎵 " + song.name;

        const artist = document.createElement("p");
        artist.textContent = "Artist: " + song.artist;

        const genre = document.createElement("p");
        genre.textContent = "Genre: " + song.genre;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Remove Song";
        deleteButton.onclick = () => removeSong(song.id);

        card.append(title, artist, genre, deleteButton);
        list.appendChild(card);
    });

    document.getElementById("totalSongs").textContent =
        "Total Songs: " + songs.length;
}

function removeSong(id) {
    songs = songs.filter(song => song.id !== id);

    saveSongs();
    displaySongs();
}

displaySongs();
