const phoneScene = document.querySelector("#phoneScene");

if (phoneScene && window.matchMedia("(pointer: fine)").matches) {
  const dampen = 22;
  const getBaseScale = () => {
    if (window.innerWidth <= 560) {
      return 0.76;
    }

    if (window.innerWidth <= 920) {
      return 0.92;
    }

    return 1;
  };

  window.addEventListener("mousemove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * dampen;
    const y = (event.clientY / window.innerHeight - 0.5) * dampen;
    const scale = getBaseScale();

    phoneScene.style.transform = `scale(${scale}) rotateX(${-y / 2}deg) rotateY(${x}deg)`;
  });

  window.addEventListener("mouseleave", () => {
    phoneScene.style.transform = `scale(${getBaseScale()}) rotateX(0deg) rotateY(0deg)`;
  });
}
