// Visitor counting (GoatCounter: no cookies, no pop-up, no personal data).
// Results: https://themarcoramos.goatcounter.com
// To turn it off, empty the quotes below.
const GOATCOUNTER_CODE = "themarcoramos";

if (GOATCOUNTER_CODE) {
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
  document.head.append(s);

  // Count which PDFs and workbooks people open.
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href$=".pdf"], a[href$=".xlsx"]');
    if (a && window.goatcounter?.count) {
      const file = a.getAttribute("href").split("/").pop();
      window.goatcounter.count({ path: "file-" + file, title: file, event: true });
    }
  });
}
