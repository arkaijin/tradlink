/* resetcode.js - "Forgot password" with a 6-digit code instead of a link.
   Needs the Supabase "Reset password" email template to contain {{ .Token }}.
   Load after auth.js (put it near the end of the script list). */
(function () {
  let lastSend = 0, verified = false;
  const say = (t, good) => { const r = document.getElementById("rpx"); if (r) { r.style.color = good ? "var(--grn)" : ""; r.textContent = t; } };

  async function sendCode(email) {
    if (Date.now() - lastSend < 30000) return "Please wait a few seconds before asking for another code.";
    lastSend = Date.now();
    const r = await SB.auth.resetPasswordForEmail(email);
    return r.error ? (r.error.message || "Could not send the code.") : "";
  }

  window.forgotPw = async function () {
    const f = document.getElementById("em"), er = document.getElementById("er");
    const email = ((f && f.value) || "").trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email)) { if (er) { er.style.color = ""; er.textContent = "Type your email above first, then tap Forgot password."; } return; }
    const m = await sendCode(email);
    if (m) { if (er) { er.style.color = ""; er.textContent = m; } return; }
    showReset(email);
  };

  function showReset(email) {
    verified = false;
    $("au").hidden = false;
    $("au").innerHTML = '<div class="aw" style="grid-template-columns:1fr"><div class="ac">' +
      '<button class="x" aria-label="Close" onclick="$(\'au\').hidden=true">' + I("x") + '</button>' +
      '<a class="vf" id="rpback" style="cursor:pointer;display:inline-block;margin-bottom:10px">\u2190 Back</a>' +
      '<h2>Reset your password</h2><p class="m" style="margin:8px 0 12px">If ' + esc(email) + ' has an account, we sent a 6-digit code to it. Enter the code and choose a new password.</p>' +
      '<label class="fl">Verification code<div class="fi">' + I("shield") + '<input id="rpc" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="123456" style="letter-spacing:6px;font-size:20px"></div></label>' +
      '<label class="fl">New password<div class="fi">' + I("shield") + '<input id="rpn" type="password" autocomplete="new-password"></div></label>' +
      '<label class="fl">Confirm new password<div class="fi">' + I("shield") + '<input id="rpn2" type="password" autocomplete="new-password"></div></label>' +
      '<div class="er" id="rpx"></div><button class="btn" id="rpb">Save new password</button>' +
      '<button class="btn o" style="margin-top:10px" id="rpr">Resend the code</button></div></div>';
    try { eyeFor($("rpn")); eyeFor($("rpn2")); } catch (e) {}
    $("rpc").oninput = () => { $("rpc").value = $("rpc").value.replace(/\D/g, "").slice(0, 6); };
    $("rpback").onclick = () => openAuth("login");
    $("rpr").onclick = async () => { const m = await sendCode(email); say(m || "A new code was sent. Check your inbox.", !m); };
    $("rpb").onclick = () => submit(email);
    $("rpc").focus();
  }

  async function submit(email) {
    const code = $("rpc").value.trim(), a = $("rpn").value, b = $("rpn2").value, btn = $("rpb");
    if (!verified && !/^\d{6}$/.test(code)) { say("Enter the 6-digit code from your email."); return; }
    const bad = (window.pwProblem && pwProblem(a, email)) || (a !== b ? "The two passwords do not match." : "");
    if (bad) { say(bad); return; }
    btn.disabled = true; say("Checking\u2026", true);
    window.__tlCodeReset = true;                       // stops the old "choose a new password" box from also opening
    try {
      if (!verified) { const v = await SB.auth.verifyOtp({email, token: code, type: "recovery"}); if (v.error) throw v.error; verified = true; }
      const u = await SB.auth.updateUser({password: a}); if (u.error) throw u.error;
      say("Password changed. Logging you in\u2026", true);
      setTimeout(() => location.reload(), 1200);
    } catch (e) {
      window.__tlCodeReset = false; btn.disabled = false;
      const m = String((e && e.message) || e).toLowerCase();
      say(!verified && /expired|invalid/.test(m) ? "That code is wrong or has expired. Check it, or tap Resend the code." : ((e && e.message) || "Something went wrong."));
    }
  }

  const _chg = window.chgPw;
  window.chgPw = function () { if (window.__tlCodeReset) return; return typeof _chg === "function" ? _chg.apply(this, arguments) : undefined; };
})();
