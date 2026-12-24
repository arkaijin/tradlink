/* reviews.js - reviews are always open. Any logged-in person with a finished profile can review a tradesperson.
   Comments are 3 to 80 words. Run 15-reviews.sql once first. Load this file LAST (after experience.js). */
(function () {
  const MAXW = 80, MINW = 3;
  const words = s => (String(s || "").trim().match(/\S+/g) || []).length;
  const fmt = d => new Date(d).toLocaleDateString(undefined, {day: "numeric", month: "short", year: "numeric"});
  let CURT = null, RV = {rating: 0};

  /* remember which tradesperson page is on screen */
  const _pub = window.pub;
  if (typeof _pub === "function") window.pub = function (t) { CURT = t; return _pub.apply(this, arguments); };

  /* ---------- show the reviews on a public page ---------- */
  async function loadFor(lid) {
    try { const r = await SB.from("public_reviews").select("*").eq("listing_id", lid).order("created_at", {ascending: false}); return r.error ? null : r.data; }
    catch (e) { return null; }
  }
  function cardHTML(list, lid) {
    const n = list.length, avg = n ? list.reduce((a, r) => a + r.rating, 0) / n : 0;
    const head = n ? avg.toFixed(1) + " " + stars(Math.round(avg)) + " (" + n + (n == 1 ? " review" : " reviews") + ")" : "No reviews yet. Be the first to review.";
    return '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><b>' + head + '</b><button class="btn o" style="padding:7px 14px" onclick="writeReview(\'' + lid + '\')">Write a review</button></div>' +
      list.map(r => '<div style="border-top:1px solid var(--line);margin-top:12px;padding-top:10px"><div><b>' + esc(r.reviewer) + '</b> <span class="rt">' + stars(r.rating) + '</span> <span class="m">' + fmt(r.created_at) + "</span>" +
        (r.verified_job ? ' <span class="tag" style="margin:0 0 0 6px">Verified job</span>' : "") + "</div>" +
        (r.comment ? '<div style="margin-top:4px">' + esc(r.comment) + "</div>" : "") +
        (r.owner_reply ? '<div class="m" style="margin-top:6px;padding-left:10px;border-left:3px solid var(--blue)"><b>Reply from the tradesperson:</b> ' + esc(r.owner_reply) + "</div>" : "") + "</div>").join("");
  }
  async function fill(box, hold, lid) {
    const list = await loadFor(lid); if (!list) return;
    let d = box.querySelector("#rvlist");
    if (!d) { d = document.createElement("div"); d.id = "rvlist"; if (hold) hold.replaceWith(d); else box.appendChild(d); }
    d.innerHTML = cardHTML(list, lid);
    const sm = [...document.querySelectorAll("#pf .info .m")].find(e => /No reviews yet|I no gat rivyu/.test(e.textContent));   // the "No reviews yet" line under the name
    if (sm && /No reviews yet|I no gat rivyu/.test(sm.textContent)) sm.textContent = list.length ? (list.reduce((a, r) => a + r.rating, 0) / list.length).toFixed(1) + " \u2605 (" + list.length + ")" : "No reviews yet";
  }
  window.refreshReviews = function () {
    const d = document.getElementById("rvlist"); if (!d || !CURT || !CURT.lid) return;
    fill(d.parentNode, null, CURT.lid);
  };
  onDom(() => {
    const prof = document.getElementById("profile"), pf = document.getElementById("pf");
    if (!prof || prof.hidden || !pf || !CURT || !CURT.lid) return;
    const h = [...pf.querySelectorAll("h3")].find(x => ["Reviews", "Ol rivyu"].includes(x.textContent.trim())); if (!h) return;
    const box = h.parentNode; if (box.dataset.rv === CURT.lid) return;
    box.dataset.rv = CURT.lid;
    fill(box, h.nextElementSibling, CURT.lid);
  });

  /* ---------- the review form ---------- */
  function paint() { document.querySelectorAll("#rvs span").forEach(s => { s.textContent = +s.dataset.n <= RV.rating ? "\u2605" : "\u2606"; }); }
  window.writeReview = function (lid, bid) {
    if (!U) { openAuth("login"); return; }
    if (typeof PF !== "undefined" && !PF.done) {
      const go = y => { if (y) { try { openDash("pf"); } catch (e) {} } };
      if (window.tlAsk) tlAsk({title: "Complete your profile first", body: "Please finish your profile before you write a review. It helps keep reviews genuine.", ok: "Complete my profile", cancel: "Not now"}).then(go);
      else go(confirm("Please complete your profile before you write a review. Open your profile now?"));
      return;
    }
    RV = {rating: 0};
    $("au").hidden = false;
    $("au").innerHTML = '<div class="aw" style="grid-template-columns:1fr"><div class="ac"><button class="x" aria-label="Close" onclick="$(\'au\').hidden=true">' + I("x") + '</button><h2>Write a review</h2><p class="m" style="margin:4px 0 10px">Share your experience in up to ' + MAXW + ' words. Please be honest and fair.</p>' +
      '<div class="fl">Your rating<div id="rvs" style="font-size:32px;color:var(--gold);cursor:pointer;letter-spacing:4px">' + [1, 2, 3, 4, 5].map(n => '<span data-n="' + n + '" role="button" aria-label="' + n + ' star">\u2606</span>').join("") + "</div></div>" +
      '<label class="fl">Your comment<div class="fi"><textarea id="rvc" rows="4" placeholder="What was it like working with them?"></textarea></div></label><div class="m" id="rvn" style="text-align:right">0 / ' + MAXW + ' words</div>' +
      '<div class="er" id="rvx"></div><button class="btn" id="rvb">Submit review</button></div></div>';
    document.querySelectorAll("#rvs span").forEach(s => s.onclick = () => { RV.rating = +s.dataset.n; paint(); });
    const c = $("rvc"), n = $("rvn");
    c.oninput = () => { const w = words(c.value); n.textContent = w + " / " + MAXW + " words"; n.style.color = w > MAXW ? "#e5384f" : ""; };
    $("rvb").onclick = () => sendReviewNew(lid, bid);
    c.focus();
  };
  window.sendReviewNew = async function (lid, bid) {
    const x = $("rvx"), b = $("rvb"), text = $("rvc").value.trim(), w = words(text);
    x.textContent = "";
    if (!RV.rating) { x.textContent = "Please choose a star rating."; return; }
    if (w < MINW) { x.textContent = "Please write a short comment (at least " + MINW + " words)."; return; }
    if (w > MAXW) { x.textContent = "Please keep your comment to " + MAXW + " words or fewer. It is " + w + " words now."; return; }
    b.disabled = true;
    try {
      const row = {listing_id: lid, customer_id: ME_ID, rating: RV.rating, comment: text};
      if (bid) row.booking_id = bid;
      const r = await SB.from("reviews").insert(row); if (r.error) throw r.error;
      $("au").hidden = true;
      try { await loadReviews(); } catch (e) {}
      refreshReviews();
      if (typeof pane !== "undefined" && pane === "rv") { try { pn("rv"); } catch (e) {} }
      if (window.tlAsk) tlAsk({title: "Thank you", body: "Your review has been posted.", ok: "OK", single: true});
    } catch (e) {
      const m = String((e && e.message) || e);
      x.textContent = /duplicate|unique/i.test(m) ? "You have already reviewed this tradesperson." : /row-level/i.test(m) ? "You cannot review this tradesperson. You cannot review your own listing." : m;
      b.disabled = false;
    }
  };
  /* the old "Leave a review" link on completed bookings now uses the same form */
  window.openReview = function (bid) { const b = (typeof BKS !== "undefined" ? BKS : []).find(x => x.id == bid); if (b) writeReview(b.listing_id, bid); };
})();
