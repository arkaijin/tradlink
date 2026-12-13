/* TradeLink currency: every price on TradeLink is in Papua New Guinea kina (K).
   Run 13-kina.sql once first. Load after professional.js. */
const curSym = () => "K";

const _sl5 = window.saveListing;
window.saveListing = async function (s) {
  await _sl5(s);
  try { await ck(SB.from("trade_listings").update({currency: "PGK"}).eq("owner_id", ME_ID)); }
  catch (e) { console.warn("Currency not saved (run 13-kina.sql?)", e.message || e); }
};
const _lm5 = window.loadMe;
window.loadMe = async function () {
  const r = await _lm5();
  if (r && ME_ID && role === "t" && typeof PF !== "undefined" && PF.t) PF.t.cur = "PGK";
  return r;
};
