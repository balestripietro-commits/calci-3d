/* Dal 29/12/2026 il sito 3D è quello ufficiale su travelpodcasting.it/calci/: questo indirizzo di prova
   rimanda subito alla stessa pagina lì. In locale lo script non fa nulla. */
(function () {
  if (location.hostname !== "balestripietro-commits.github.io") return;
  var prefix = "/calci-3d/";
  var path = location.pathname.indexOf(prefix) === 0 ? location.pathname.slice(prefix.length) : "";
  location.replace("https://travelpodcasting.it/calci/" + path + location.search + location.hash);
})();
