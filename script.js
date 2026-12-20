/*
   function cria uma função, que é como uma receita reutilizável.
   toggleMode é o nome dessa receita.
   Ela será executada quando o elemento #switch receber um clique no HTML.
*/
function toggleMode() {
   /*
      document representa toda a página carregada no navegador.
      documentElement representa a raiz do documento, que é a tag <html>.
      Assim, estamos guardando a tag <html> dentro da constante chamada html.
   */
   const html = document.documentElement;

   /*
      classList é uma lista das classes colocadas no elemento <html>.
      Uma classe é uma etiqueta usada pelo HTML e pelo CSS.
      toggle("light") liga ou desliga essa etiqueta:
      - adiciona "light" quando ela não existe;
      - remove "light" quando ela já existe.
   */
   html.classList.toggle("light");

   /*
      querySelector procura um elemento na página usando um seletor CSS.
      "#profile img" significa "a imagem que está dentro de #profile".
      A imagem encontrada é guardada na constante img.
   */
   const img = document.querySelector("#profile img");

   /*
      if é uma decisão.
      contains("light") verifica se a tag <html> ainda possui a classe "light".
      Se a resposta for verdadeira, o navegador executa o primeiro bloco.
      Caso contrário, executa o bloco do else.
   */
   if (html.classList.contains("light")) {
      /*
         setAttribute altera um atributo do elemento.
         "src" é o atributo que guarda o caminho da imagem.
         Aqui trocamos a imagem pela versão apropriada ao fundo claro.
      */
      img.setAttribute("src", "./assets/avatar-light.png");

      /*
         "alt" é o texto alternativo da imagem.
         Ele ajuda leitores de tela e aparece caso a imagem não carregue.
      */
      img.setAttribute(
         "alt",
         "foto de perfil do itachi com oculos escuro para o fundo light.",
      );
   } else {
      /*
         Este bloco é executado quando a classe "light" foi removida.
         Por isso, a imagem volta para a versão apropriada ao fundo escuro.
      */
      img.setAttribute("src", "./assets/avatar-dark.png");

      // Atualizamos o texto alternativo para combinar com a nova imagem.
      img.setAttribute(
         "alt",
         "foto de perfil do itachi com oculos branco/transparente para o fundo escuro.",
      );
   }
}
