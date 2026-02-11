function pointerMove(){
    window.addEventListener("mousemove", function(dets){
        document.querySelector("#cursor").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px)`;
    });
}

function shadowMove(){
    window.addEventListener("mousemove", function (dets){
        document.querySelector("#cursorShadow").style.transform = `translate(${dets.clientX-100}px, ${dets.clientY-100}px)`;
    });
}

function heroAnimate(){
    gsap.to(".bound span", {
        y: 0,
        duration: 1.5,
        ease: "expo.out",
        stagger: 0.2
    });
}

pointerMove();
shadowMove();   
heroAnimate();