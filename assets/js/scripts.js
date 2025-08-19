// Pegar um elemento pelo ID
const toggleTheme = document.getElementById("toggleTheme");
const rootHtml = document.documentElement

// Criando a função changeTheme
function changeTheme(){
   const currentTheme = rootHtml.getAttribute("data-theme");

   // Operador > TERNÁRIO > (CONDICAO ? VERDADEIRO : FALSO);
   currentTheme === "dark" ? rootHtml.setAttribute("data-theme", "light"): rootHtml.setAttribute("data-theme", "dark");
   
   // if(currentTheme === "dark"){
   //    rootHtml.setAttribute("data-theme", "light");
   // }else{
   //    rootHtml.setAttribute("data-theme", "dark");
   // }

   toggleTheme.classList.toggle("bi-sun");
   toggleTheme.classList.toggle("bi-moon-stars");
}

// Chamando a função changeTheme
toggleTheme.addEventListener("click", changeTheme);   