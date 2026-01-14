function downloadSong() {
    const songLink = document.getElementById("songLink").value;
    const result = document.getElementById("result");

    // Validation
    if (songLink.trim() === "") {
        alert("Please paste a Spotify song link!");
        return;
    }

    result.innerHTML = "Fetching song details...";

    // Extract track ID from Spotify link
    // Example link:
    // https://open.spotify.com/track/3JC5Xx48KqzYYlbTr6weCv
    let trackId = songLink.split("/track/")[1];
    if (trackId.includes("?")) {
        trackId = trackId.split("?")[0];
    }

    // RapidAPI request (Playback / Streams API)
    fetch(`https://spotify-track-streams-playback-count1.p.rapidapi.com/tracks/spotify_track_streams?spotify_track_id=6ho0GyrWZN3mhi9zVRW7xi&isrc=CA5KR1821202`, {
        method: "GET",
        headers: {
            "X-RapidAPI-Key": "Your_API_Key",
            "X-RapidAPI-Host": "spotify-track-streams-playback-count1.p.rapidapi.com"
        }
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);

        // Display result
        result.innerHTML = `
            <b>Song:</b> ${data.track_name || "N/A"} <br>
            <b>Artist:</b> ${data.artist_name || "N/A"} <br>
            <b>Streams:</b> ${data.streams || "Not available"}
        `;

        alert("Song details fetched successfully!");
    })
    .catch(error => {
        console.error(error);
        result.innerHTML = "Unable to fetch song details.";
        alert("Error fetching data from RapidAPI");
    });
}
