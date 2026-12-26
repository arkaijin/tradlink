/* signupdone.js - shows a clear "You're in" message the first time a tradesperson submits their listing.
   Load after experience.js (it uses tlAsk). */
(function () {
  const _sl = window.saveListing;
  if (typeof _sl !== "function") return;
  window.saveListing = async function (s) {
    const r = await _sl.apply(this, arguments);
    if (s === "pending_review") window.__tlSubmitted = true;       // first submit only; edits to a live listing use "approved"
    return r;
  };
  onDom(() => {
    if (!window.__tlSubmitted || typeof PF === "undefined" || !PF.done) return;
    window.__tlSubmitted = false;
    const body = "Your listing is live in Search. Your documents will be reviewed within 48 hours. Until then you show a grey Pending verification badge. It turns blue when your documents are approved, and we will email you.";
    if (window.tlAsk) tlAsk({title: "You're in", body, ok: "Done", single: true}); else alert("You're in. " + body);
  });
})();
