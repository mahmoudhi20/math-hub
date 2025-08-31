// Video Modal
const modal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".lesson-video").forEach(video => {
  video.addEventListener("click", () => {
    modal.style.display = "block";
    modalVideo.src = video.querySelector("source").src;
    modalVideo.play();
  });
});

