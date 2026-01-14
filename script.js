// Initialize Lenis
const lenis = new Lenis({
  autoRaf: true,
});

// Listen for the scroll event and log the event data
lenis.on('scroll', (e) => {
  console.log(e);
});




document.addEventListener('mousemove',function(deteails){
document.querySelectorAll('.img').forEach((elem) =>{
    const position = elem.getAttribute("value")
    const x = (window.innerWidth - deteails.clientX*position)/50;
    const y = (window.innerHeight - deteails.clientY*position)/50;

    elem.style.transform = `translateX(${x}px) translateY(${y}px)`
})
})