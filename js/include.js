function loadSection(id, file, callback) {
  fetch(file)
    .then(res => res.text())
    .then(data => {
      document.getElementById(id).innerHTML = data;
      if(callback) callback();
    });
}

let loaded = 0;
function sectionLoaded(){
  loaded++;
  if(loaded === 7){ // total sections
    initApp(); // start JS only after everything loads
  }
}

loadSection("hero", "sections/hero.html", sectionLoaded);
loadSection("problem", "sections/problem.html", sectionLoaded);
loadSection("model", "sections/model.html", sectionLoaded);
loadSection("tiers", "sections/tiers.html", sectionLoaded);
loadSection("cta", "sections/cta.html", sectionLoaded);
loadSection("footer", "sections/footer.html", sectionLoaded);
loadSection("modal", "sections/modal.html", sectionLoaded);
