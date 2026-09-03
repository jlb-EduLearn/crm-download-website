const phoneScene = document.querySelector("#phoneScene");

if (phoneScene && window.matchMedia("(pointer: fine)").matches) {
  const dampen = 22;

  window.addEventListener("mousemove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * dampen;
    const y = (event.clientY / window.innerHeight - 0.5) * dampen;

    phoneScene.style.transform = `rotateX(${-y / 2}deg) rotateY(${x}deg)`;
  });

  window.addEventListener("mouseleave", () => {
    phoneScene.style.transform = "rotateX(0deg) rotateY(0deg)";
  });
}
