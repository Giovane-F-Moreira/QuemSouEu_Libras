
const player = document.getElementById("video-player");
const placeholder = document.getElementById("video-placeholder");
const errorMessage = document.getElementById("error-message");

// Obtém o parâmetro enviado pela URL
const params = new URLSearchParams(window.location.search);

const videoParam = params.get("video");

// Extrai o ID de um link do Google Drive
function getDriveId(value) {

    if (!value) {
        return null;
    }

    // Aceita diretamente o ID do arquivo
    if (/^[a-zA-Z0-9_-]+$/.test(value)) {
        return value;
    }

    // Tenta identificar o ID em um link compartilhado
    const match = value.match(
        /\/file\/d\/([a-zA-Z0-9_-]+)/
    );

    if (match) {
        return match[1];
    }

    // Também aceita links com ?id=ID
    try {
        const url = new URL(value);

        return url.searchParams.get("id");

    } catch (error) {
        return null;
    }
}

// Carrega o vídeo
function loadVideo() {

    const videoId = getDriveId(videoParam);

    if (!videoId) {

        placeholder.hidden = true;
        errorMessage.hidden = false;

        return;
    }

    const videoUrl =
        `https://drive.google.com/file/d/${videoId}/preview?autoplay=1`;

    player.src = videoUrl;

    player.hidden = false;
    placeholder.hidden = true;
    errorMessage.hidden = true;

}

// Inicializa a página
loadVideo();
