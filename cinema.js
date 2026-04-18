/* cinematic scene transitions */
function sceneFade(nextPage){
  document.body.classList.add("fade-out");

  setTimeout(()=>{
    window.location.href = nextPage;
  },1500);
}
