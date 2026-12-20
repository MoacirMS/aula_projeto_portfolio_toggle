function toggleMode() {
   const html = document.documentElement;
   html.classList.toggle("light");

   const img = document.querySelector("#profile img");

   if (html.classList.contains("light")) {
      img.setAttribute("src", "./assets/avatar-light.png");
      img.setAttribute(
         "alt",
         "foto de perfil do itachi com oculos escuro para o fundo light.",
      );
   } else {
      img.setAttribute("src", "./assets/avatar-dark.png");
      img.setAttribute(
         "alt",
         "foto de perfil do itachi com oculos branco/transparente para o fundo escuro.",
      );
   }
}
