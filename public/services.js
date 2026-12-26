const zoom = document.getElementById('zoom')
document.querySelectorAll('button[data-zoom]').forEach(button=>{
 button.addEventListener('click',()=>{
  const image=button.querySelector('img')
  const view=zoom.querySelector('img')
  view.src=image.src
  view.alt=image.alt
  zoom.showModal()
 })
})
zoom.addEventListener('click',()=>zoom.close())
