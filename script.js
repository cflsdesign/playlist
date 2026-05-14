document.addEventListener('DOMContentLoaded', function() {
    const playlist = document.getElementById('playlist');
    const songInput = document.getElementById('songInput');
    const addButton = document.getElementById('addButton');

    addButton.addEventListener('click', addSong);
    songInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addSong();
        }
    });

    function addSong() {
        const songName = songInput.value.trim();
        if (songName) {
            const songDiv = document.createElement('div');
            songDiv.className = 'song';
            songDiv.innerHTML = `
                <span>${songName}</span>
                <button onclick="removeSong(this)">Remove</button>
            `;
            playlist.appendChild(songDiv);
            songInput.value = '';
        }
    }
});

function removeSong(button) {
    const songDiv = button.parentElement;
    songDiv.remove();
}