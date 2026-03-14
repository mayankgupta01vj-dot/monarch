document.addEventListener("contextmenu", e => e.preventDefault());

let highestZ = 1;

class Paper {

  constructor(){
    this.holdingPaper = false
    this.rotating = false

    this.mouseX = 0
    this.mouseY = 0

    this.prevMouseX = 0
    this.prevMouseY = 0

    this.velX = 0
    this.velY = 0

    this.mouseTouchX = 0
    this.mouseTouchY = 0

    this.rotation = Math.random()*30-15

    this.currentPaperX = 0
    this.currentPaperY = 0

    this.lastTap = 0
  }

  init(paper){

    /* -------- DESKTOP MOVE -------- */

    document.addEventListener("mousemove",(e)=>{

      if(!this.rotating){
        this.mouseX = e.clientX
        this.mouseY = e.clientY

        this.velX = this.mouseX - this.prevMouseX
        this.velY = this.mouseY - this.prevMouseY
      }

      const dirX = e.clientX - this.mouseTouchX
      const dirY = e.clientY - this.mouseTouchY

      const dirLength = Math.sqrt(dirX*dirX + dirY*dirY) || 1

      const angle = Math.atan2(dirY/dirLength, dirX/dirLength)

      let degrees = 180 * angle / Math.PI
      degrees = (360 + Math.round(degrees)) % 360

      if(this.rotating){
        this.rotation = degrees
      }

      if(this.holdingPaper){

        if(!this.rotating){
          this.currentPaperX += this.velX
          this.currentPaperY += this.velY
        }

        this.prevMouseX = this.mouseX
        this.prevMouseY = this.mouseY

        this.updateTransform(paper)
      }

    })

    /* -------- DESKTOP CLICK -------- */

    paper.addEventListener("mousedown",(e)=>{

      if(this.holdingPaper) return

      this.holdingPaper = true

      paper.style.zIndex = highestZ++

      if(e.button === 0){
        this.mouseTouchX = this.mouseX
        this.mouseTouchY = this.mouseY

        this.prevMouseX = this.mouseX
        this.prevMouseY = this.mouseY
      }

      if(e.button === 2){
        this.rotating = true
      }

    })

    window.addEventListener("mouseup",()=>{
      this.holdingPaper = false
      this.rotating = false
    })

    /* -------- MOBILE DOUBLE TAP -------- */

    paper.addEventListener("touchstart",(e)=>{

      const now = Date.now()
      const tapLength = now - this.lastTap

      if(tapLength < 300 && tapLength > 0){

        this.holdingPaper = true
        paper.style.zIndex = highestZ++

        const touch = e.touches[0]

        this.mouseTouchX = touch.clientX
        this.mouseTouchY = touch.clientY

        this.prevMouseX = touch.clientX
        this.prevMouseY = touch.clientY
      }

      this.lastTap = now

    })

    /* -------- MOBILE MOVE -------- */

    document.addEventListener("touchmove",(e)=>{

      if(!this.holdingPaper) return

      const touch = e.touches[0]

      this.mouseX = touch.clientX
      this.mouseY = touch.clientY

      this.velX = this.mouseX - this.prevMouseX
      this.velY = this.mouseY - this.prevMouseY

      this.currentPaperX += this.velX
      this.currentPaperY += this.velY

      this.prevMouseX = this.mouseX
      this.prevMouseY = this.mouseY

      this.updateTransform(paper)

    })

    window.addEventListener("touchend",()=>{
      this.holdingPaper = false
      this.rotating = false
    })

  }

  updateTransform(paper){
    paper.style.transform =
    `translateX(${this.currentPaperX}px)
     translateY(${this.currentPaperY}px)
     rotateZ(${this.rotation}deg)`
  }

}

const papers = document.querySelectorAll(".paper")

papers.forEach(paper=>{
  const p = new Paper()
  p.init(paper)
})