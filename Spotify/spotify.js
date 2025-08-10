console.log("javascripting");

// ========================
// Global Variables
// ========================
let currsong = new Audio();
let currfolder;
let songs;

// ========================
// Utility Functions
// ========================

// Format seconds into mm:ss
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Reset progress circle
const reset = () => {
  document.querySelector(".circle").style.left = "0%";
};

// ========================
// Core Functions
// ========================

// Fetch song list from folder
async function getsongs(folder) {
  currfolder = folder;
  let response = await fetch(`${currfolder}/`);
  let html = await response.text();

  let div = document.createElement("div");
  div.innerHTML = html;

  let as = div.getElementsByTagName("a");
  songs = [];

  for (let i = 0; i < as.length; i++) {
    if (as[i].href.endsWith(".mp3")) {
      songs.push(decodeURIComponent(as[i].href.split("/").pop()));
    }
  }

  // Populate song list UI
  let songul = document.querySelector(".songlist ul");
  songul.innerHTML = "";
  for (const song of songs) {
    songul.innerHTML += `
      <li>
        <img class="invert" src="/Spotify/svg's/music.svg" alt="">
        <div class="info">
          <div>${song.replace(".mp3", "")}</div>
        </div>
        <div class="playnow">
          <span>Play Now</span>
          <img class="invert" src="/Spotify/svg's/play.svg" alt="">
        </div>
      </li>`;
  }

  // Attach click events to each song
  let playing = document.querySelectorAll(".songlist li");
  playing.forEach(el => {
    el.addEventListener("click", () => {
      reset();
      playmusic(el.querySelector(".info div").innerHTML.trim());
      play.src = "/Spotify/svg's/paused.svg";
    });
  });

}

// Play a given track
const playmusic = (track) => {
  currsong.src = `${currfolder}/${track}.mp3`;
  currsong.play();

  document.querySelector(".songinfo").innerHTML = track.replace(".mp3", "");
  document.querySelector(".songtime").innerHTML = "00:00/00:00";
};



//Displaying the all albums


async function displayalbums() {
  let response = await fetch("/Spotify/songs/");
  let html = await response.text();
  let cardcont = document.querySelector(".card-cont")

  let div = document.createElement("div");
  div.innerHTML = html;


  let as = div.getElementsByTagName("a");


  let array = Array.from(as)
  for (let index = 0; index < array.length; index++) {
    const e = array[index];


    if (e.href.includes("/songs/")) {
      let folder = e.href.split("/")[5]
      //get the metadata

      try {
        // Get the metadata
        let resMeta = await fetch(`/Spotify/songs/${folder}/info.json`);
        if (!resMeta.ok) continue; // skip if missing
        let metadata = await resMeta.json();

        cardcont.innerHTML += `
          <div data-folder="${folder}" class="card">
            <div class="play">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="25" height="25" fill="none">
                <path d="M18.8906 12.846C18.5371 14.189 16.8667 15.138 13.5257 17.0361C10.296 18.8709 8.6812 19.7884 7.37983 19.4196C6.8418 19.2671 6.35159 18.9776 5.95624 18.5787C5 17.6139 5 15.7426 5 12C5 8.2574 5 6.3861 5.95624 5.42132C6.35159 5.02245 6.8418 4.73288 7.37983 4.58042C8.6812 4.21165 10.296 5.12907 13.5257 6.96393C16.8667 8.86197 18.5371 9.811 18.8906 11.154C19.0365 11.7084 19.0365 12.2916 18.8906 12.846Z" stroke="black" fill="#000000" stroke-width="1.5" stroke-linejoin="round" />
              </svg>
            </div>
            <img src="/Spotify/songs/${folder}/cover.jpg" alt="${metadata.title} Album">
            <h2>${metadata.title}</h2>
            <p>${metadata.description}</p>
          </div>`;
      } catch (err) {
        console.error(`Error loading folder ${folder}`, err);
      }
    }
  }





  //Dynamic Albums
  Array.from(document.getElementsByClassName("card")).forEach(e => {
    e.addEventListener("click", async item => {

      await getsongs(`songs/${item.currentTarget.dataset.folder}`);
    });
  });
}
// ========================
// Main Initialization
// ========================
async function main() {
  await getsongs("songs/ncs");

  displayalbums();

  // Previous button
  prev.addEventListener("click", () => {
    let current = decodeURIComponent(currsong.src.split("/").pop());
    let filenames = songs.map(s => decodeURIComponent(s.split("/").pop()));
    let index = filenames.indexOf(current);
    if (index - 1 >= 0) {
      playmusic(filenames[index - 1].split(".mp3")[0]);
    }
  });

  // Next button
  next.addEventListener("click", () => {
    let current = decodeURIComponent(currsong.src.split("/").pop());
    let filenames = songs.map(s => decodeURIComponent(s.split("/").pop()));
    let index = filenames.indexOf(current);
    if (index + 1 < filenames.length) {
      playmusic(filenames[index + 1].split(".mp3")[0]);
    }
  });


}

// ========================
// Event Listeners
// ========================

// Play / Pause toggle
play.addEventListener("click", () => {
  if (currsong.paused) {
    currsong.play();
    play.src = "/Spotify/svg's/paused.svg";
  } else {
    currsong.pause();
    play.src = "/Spotify/svg's/play.svg";
  }
});

// Time update + progress bar
currsong.addEventListener("timeupdate", () => {
  document.querySelector(".songtime").innerHTML =
    `${formatTime(currsong.currentTime)}/${formatTime(currsong.duration)}`;
  const progresspercent = (currsong.currentTime / currsong.duration) * 100;
  document.querySelector(".circle").style.left = `${progresspercent}%`;
});

// Seekbar click
document.querySelector(".seekbar").addEventListener("click", e => {
  const pos = e.offsetX / e.target.getBoundingClientRect().width;
  document.querySelector(".circle").style.left = `${pos * 100}%`;
  currsong.currentTime = currsong.duration * pos;
});

// Hamburger menu
document.querySelector(".hamburger").addEventListener("click", () => {
  document.querySelector(".left").style.left = "0%";
});

// Close menu
document.querySelector(".cross").addEventListener("click", () => {
  document.querySelector(".left").style.left = "-100%";
});

// Volume control
document.querySelector(".range input").addEventListener("input", e => {
  const percent = parseInt(e.target.value);
  const volume = Math.pow(percent / 100, 2);
  currsong.volume = volume;

});

//mute/unmute
document.querySelector(".volume > img").addEventListener("click", e => {
  let src = e.target.src;

  if (src.includes("volume.svg")) {
    e.target.src = "/Spotify/svg's/mute.svg";
    currsong.volume = 0;
    document.querySelector(".range input").value = 0
  } else {
    e.target.src = "/Spotify/svg's/volume.svg";
    currsong.volume = 0.2;
    document.querySelector(".range input").value = 20
  }
});




// ========================
// Start App
// ========================
main();
