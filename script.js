var cursor=document.querySelector('#cursor')
var main=document.querySelector('main')


main.addEventListener('mousemove',(elam)=>{
    cursor.style.left = elam.x +'px'
    cursor.style.top = elam.y +'px'
})