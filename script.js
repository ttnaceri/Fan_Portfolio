const themeBtn=document.getElementById("themeBtn");
const saved=localStorage.getItem("portfolio-theme");
if(saved==="light"){document.body.classList.add("light");themeBtn.textContent="☾";}
themeBtn.addEventListener("click",()=>{
  document.body.classList.toggle("light");
  const light=document.body.classList.contains("light");
  localStorage.setItem("portfolio-theme",light?"light":"dark");
  themeBtn.textContent=light?"☾":"☼";
});
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener("click",e=>{
    const el=document.querySelector(a.getAttribute("href"));
    if(el){e.preventDefault();el.scrollIntoView({behavior:"smooth",block:"start"});}
  });
});