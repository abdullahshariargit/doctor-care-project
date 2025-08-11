// initialize dom classes and id   

const sections=document.querySelectorAll('section[id]');
const navLinks=document.querySelectorAll('nav a[href^="#"]');
const menu=document.querySelectorAll('.navbar-menu');
const burger=document.querySelectorAll('.navbar-burger');
const close=document.querySelectorAll('.navbar-close');
const backdrop=document.querySelectorAll('.navbar-backdrop');
const mobileMenuLinks=document.querySelectorAll('#mobile-menu a[href^="#"]');
// console.log(mobileMenuLinks);


document.addEventListener('DOMContentLoaded',()=>{
    handlescroll();
    window.addEventListener('scroll',handlescroll);

    if(burger.length && menu.length ){
        handleMobileMenuToggle(burger, menu);

    }
    if(close.length && backdrop.length && menu.length){  
        handleMobileMenuClose(close, backdrop, menu);
    }

    if(mobileMenuLinks.length && navLinks.length && menu.length ){
        handleMobileMenuLinksClick(mobileMenuLinks, navLinks, menu);
     }
})

function handlescroll(){
    const sections=document.querySelectorAll('section[id]');
    const navLinks=document.querySelectorAll('nav a[href^="#"]');
  setActiveLink(sections, navLinks);
}

function setActiveLink(sections,navlinks){
    let index=sections.length;

    while(--index && window.scrollY+150 < sections[index].offsetTop){};
    navLinks.forEach((link)=>{
        link.classList.remove('active');
    });
    if(navLinks[index]){
        navLinks[index].classList.add('active');
    }
console.log(sections,navlinks);
}


function handleMobileMenuToggle(burger, menu){

    burger.forEach(b=>{
     b.addEventListener('click',()=>{
        menu.forEach(m=>m.classList.toggle('hidden'));
     })
    
    });
}

function handleMobileMenuClose(close, backdrop, menu){

    close.forEach(c=>{
        c.addEventListener('click',()=>{
            menu.forEach(m=>m.classList.add('hidden'));
        })
    });

    backdrop.forEach(b=>{
        b.addEventListener('click',()=>{
            menu.forEach(m=>m.classList.add('hidden'));
        })
    });
}

function handleMobileMenuLinksClick(mobileMenuLinks, navLinks, menu){
    mobileMenuLinks.forEach(anchor=>{
     anchor.addEventListener('click', ()=>{
          navLinks.forEach(link=>link.classList.remove('active'));
          const targetLink=document.querySelector(`nav a[href="${this.getAttribute('href')}"]`);
          if(targetLink){
            targetLink.classList.add('active');
          }
          menu.forEach(m=>m.classList.toggle('hidden'));
     })

    })
}