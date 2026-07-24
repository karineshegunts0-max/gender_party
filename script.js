const reveals = document.querySelectorAll(".reveal-up");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -6% 0px" }
  );

  reveals.forEach((el) => observer.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

const whenBlock = document.querySelector(".when");
if (whenBlock) {
  if ("IntersectionObserver" in window) {
    const clockObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-live");
            clockObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    clockObserver.observe(whenBlock);
  } else {
    whenBlock.classList.add("is-live");
  }
}
