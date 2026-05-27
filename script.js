function scrollToSection(){
  window.scrollTo({
    top: window.innerHeight,
    behavior:'smooth'
  })
}

function showSurprise(){
  document.getElementById('hiddenMessage')
  .classList.add('show')
}

const glow = document.querySelector('.cursor-glow')

window.addEventListener('mousemove',(e)=>{
  glow.style.left = e.clientX - 150 + 'px'
  glow.style.top = e.clientY - 150 + 'px'
})

const music = document.getElementById('bgMusic')
const musicBtn = document.getElementById('musicToggle')

let playing = false

musicBtn.addEventListener('click',()=>{

  if(!playing){
    music.play()
    musicBtn.innerHTML = '❚❚'
    playing = true
  }
  else{
    music.pause()
    musicBtn.innerHTML = '♪'
    playing = false
  }

})