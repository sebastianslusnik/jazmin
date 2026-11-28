const tabs = [...document.querySelectorAll("[role=tab]")];
function activate(tab, focus = false) {
    tabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute("aria-selected", String(active));
        t.tabIndex = active ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !active;
    });
    if (focus) tab.focus();
}
tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (e) => {
        let next;
        if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabs.length - 1;
        else return;
        e.preventDefault();
        activate(tabs[next], true);
    });
});
activate(tabs[0]);
const theme = document.getElementById("theme");
function setTheme(dark) {
    document.body.classList.toggle("dark", dark);
    theme.setAttribute("aria-pressed", String(dark));
    theme.textContent = dark ? "☀ Világos Mód" : "☾ Sötét Mód";
    try {
        localStorage.setItem("ella-theme", dark ? "dark" : "light");
    } catch (e) {}
}
try {
    setTheme(localStorage.getItem("ella-theme") === "dark");
} catch (e) {}
theme.addEventListener("click", () => setTheme(!document.body.classList.contains("dark")));
// Modifier cette date pour adapter l'âge à la chronologie du RP.
const rpDate = new Date(2026, 11, 27),
    birth = new Date(2005, 5, 27);
let age = rpDate.getFullYear() - birth.getFullYear();
if (
    rpDate.getMonth() < birth.getMonth() ||
    (rpDate.getMonth() === birth.getMonth() && rpDate.getDate() < birth.getDate())
)
    age--;
document.getElementById("age").textContent = age + " ans (" + rpDate.getFullYear() + ")";

// IMAGES : renseigner les URL ici pour personnaliser le code directement.
const defaultPhotos = {}; // PHOTO_CONFIG
let photos = { ...defaultPhotos };
try {
    photos = { ...photos, ...JSON.parse(localStorage.getItem("ella-photos-v2") || "{}") };
} catch (e) {}
const editor = document.getElementById("editor"),
    viewer = document.getElementById("viewer"),
    url = document.getElementById("imageUrl"),
    file = document.getElementById("imageFile"),
    status = document.getElementById("imageStatus");
let selected;
function renderPhotos() {
    document.querySelectorAll("[data-photo]").forEach((slot) => {
        const key = slot.dataset.photo;
        slot.querySelectorAll("img,.edit,.zoom").forEach((e) => e.remove());
        slot.classList.toggle("filled", !!photos[key]);
        if (photos[key]) {
            const img = document.createElement("img");
            img.src = photos[key];
            img.alt = slot.dataset.label;
            img.onerror = () => {
                img.remove();
                slot.classList.remove("filled");
            };
            slot.append(img);
            const zoom = document.createElement("button");
            zoom.className = "zoom";
            zoom.setAttribute("aria-label", "Agrandir " + slot.dataset.label);
            zoom.onclick = () => {
                const v = document.getElementById("viewImage");
                v.src = photos[key];
                v.alt = slot.dataset.label;
                viewer.showModal();
            };
            slot.append(zoom);
        }
        const edit = document.createElement("button");
        edit.className = "edit";
        edit.textContent = "✎ Modifier";
        edit.onclick = () => {
            selected = key;
            document.getElementById("editLabel").textContent = slot.dataset.label;
            url.value = photos[key]?.startsWith("http") ? photos[key] : "";
            file.value = "";
            status.textContent = "";
            editor.showModal();
        };
        slot.append(edit);
    });
}
function persist() {
    try {
        localStorage.setItem("ella-photos-v2", JSON.stringify(photos));
    } catch (e) {
        alert("Stockage local plein ou indisponible. Les nouvelles images risquent de ne pas être conservées.");
    }
    renderPhotos();
}
function readPhoto(f) {
    return new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onerror = reject;
        r.onload = () => {
            const im = new Image();
            im.onerror = reject;
            im.onload = () => {
                const c = document.createElement("canvas"),
                    scale = Math.min(1, 1400 / Math.max(im.width, im.height));
                c.width = Math.round(im.width * scale);
                c.height = Math.round(im.height * scale);
                c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
                resolve(c.toDataURL("image/webp", 0.82));
            };
            im.src = r.result;
        };
        r.readAsDataURL(f);
    });
}
document.getElementById("savePhoto").onclick = async () => {
    try {
        let value;
        if (file.files[0]) value = await readPhoto(file.files[0]);
        else {
            value = url.value.trim();
            if (!/^https?:\/\//i.test(value)) throw Error("Ajoute une URL http(s) ou un fichier image.");
        }
        photos[selected] = value;
        persist();
        editor.close();
    } catch (e) {
        status.textContent = e.message || "Image illisible.";
    }
};
document.getElementById("removePhoto").onclick = () => {
    photos[selected] = "";
    persist();
    editor.close();
};
document.getElementById("cancelPhoto").onclick = () => editor.close();
document.getElementById("closeViewer").onclick = () => viewer.close();
renderPhotos();
(() => {
    // CONFIGURATION : coller un lien Spotify (titre ou playlist), ou un fichier MP3.
    const musicSource =
        "https://open.spotify.com/embed/playlist/5krRZnCNEiwYFhd7vIwQ2V?utm_source=generator&si=2bd3eeacdd46407a";
    const audio = document.getElementById("miniAudio"),
        panel = document.getElementById("musicPanel"),
        open = document.getElementById("musicOpen"),
        status = document.getElementById("miniStatus"),
        play = document.getElementById("miniPlay");
    open.onclick = () => {
        panel.hidden = !panel.hidden;
        open.setAttribute("aria-expanded", String(!panel.hidden));
        document.getElementById("musicArrow").textContent = panel.hidden ? "⌃" : "⌄";
    };
    let spotify = null;
    try {
        const u = new URL(musicSource);
        if (u.hostname === "open.spotify.com") {
            const m = u.pathname.match(/(?:^|\/)(track|playlist)\/([A-Za-z0-9]+)\/?$/);
            if (m) spotify = "https://open.spotify.com/embed/" + m[1] + "/" + m[2];
        }
    } catch (e) {}
    if (spotify) {
        const frame = document.createElement("iframe");
        frame.src = spotify + "?theme=0";
        frame.title = "Lecteur Spotify";
        frame.width = "100%";
        frame.height = "152";
        frame.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
        frame.style.border = "0";
        frame.style.borderRadius = "8px";
        document.getElementById("musicEmbed").append(frame);
        return;
    }
    if (!musicSource || musicSource.includes("spotify.com")) {
        status.textContent = "Ajoute un lien Spotify ou MP3 dans musicSource.";
        return;
    }
    document.getElementById("mp3Controls").hidden = false;
    audio.src = musicSource;
    audio.volume = 0.15;
    let pending = true;
    function start() {
        audio.play().catch(() => {
            status.textContent = "Appuie sur Lecture pour écouter.";
        });
    }
    play.onclick = () => {
        pending = false;
        if (audio.paused) start();
        else audio.pause();
    };
    audio.onplay = () => {
        pending = false;
        play.textContent = "Ⅱ Pause";
        status.textContent = "En boucle";
    };
    audio.onpause = () => {
        play.textContent = "▶ Lecture";
    };
    audio.onerror = () => {
        pending = false;
        status.textContent = "Fichier audio inaccessible.";
    };
    document.getElementById("miniVolume").oninput = (e) => {
        audio.volume = Number(e.target.value) / 100;
    };
    document.addEventListener("click", (e) => {
        if (pending && !e.target.closest(".mini-music")) {
            pending = false;
            start();
        }
    });
    start();
})();