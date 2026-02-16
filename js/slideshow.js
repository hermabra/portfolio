// Optional: Add scroll fade-in effect
const faders = document.querySelectorAll('.intro, .services, .portfolio');

const options = { threshold: 0.1 };

const appearOnScroll = new IntersectionObserver(function(entries, observer){
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, options);

faders.forEach(fader => {
  fader.style.opacity = 0;
  fader.style.transform = 'translateY(50px)';
  fader.style.transition = 'all 0.6s ease-out';
  appearOnScroll.observe(fader);
});
