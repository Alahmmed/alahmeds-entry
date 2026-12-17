(() => {
  const chooser = document.getElementById("chooser");
  const transfer = document.getElementById("transfer");
  function openStudy() {
    chooser.hidden = true;
    transfer.hidden = false;
    const script = document.createElement("script");
    script.src = "/redirect.js";
    script.onerror = () => { document.getElementById("manual").hidden = false; };
    document.head.appendChild(script);
  }
  if (location.search || location.hash || !["/", "/index.html"].includes(location.pathname)) openStudy();
  else document.getElementById("study").addEventListener("click", openStudy, {once:true});
})();
