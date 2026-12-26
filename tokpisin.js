/* tokpisin.js - English / Tok Pisin for the whole site.
   * After signup (first time logged in) the person chooses English or Tok Pisin.
   * The choice is saved on their account and can be changed in Settings > Language.
   * Text on screen is swapped using the dictionary TPI below. A phrase that is not in the dictionary stays in English.
   * To add or fix a phrase, edit TPI: "English text": "Tok Pisin text".
   * To see which phrases are still missing: in the browser Console run   localStorage.tl_debug = "1"   then refresh, use the site, and run   tlMissing()
   Load this file LAST (after experience.js and reviews.js). */
(function () {
  const TPI = {
    /* ---- general ---- */
    "Home": "Hom", "Browse": "Lukluk", "Browse Tradespeople": "Lukluk long ol Wokman", "Browse tradespeople": "Lukluk long ol wokman",
    "About": "Long mipela", "About TradeLink": "Long TradeLink", "Contact": "Toktok wantaim mipela", "Contact us": "Toktok wantaim mipela",
    "Log in": "Go insait", "Log in instead": "Go insait", "Log Out": "Go ausait", "Log out": "Go ausait", "Sign up": "Rejistarim yu",
    "My Dashboard": "Dasbot bilong mi", "Dashboard": "Dasbot", "Menu": "Menu", "Admin": "Admin", "Messages": "Ol mesej", "Message": "Mesej",
    "Cancel": "Lusim", "Close": "Pasim", "Back": "Go bek", "\u2190 Back": "\u2190 Go bek", "\u2190 Back to results": "\u2190 Go bek long ol result",
    "Save": "Seivim", "Save Changes": "Seivim ol senis", "Save Draft": "Seivim draft", "Save Profile": "Seivim Profael", "Saving\u2026": "Seivim\u2026",
    "Edit": "Senisim", "Remove": "Rausim", "Continue": "Go het", "Done": "Pinis", "OK": "OK", "Open": "Op", "View": "Lukim", "View all": "Lukim olgeta",
    "Send": "Salim", "Thank you": "Tenkyu", "Please wait\u2026": "Plis wetim\u2026", "and": "na", "Yes": "Yes", "No": "Nogat", "Select\u2026": "Makim\u2026",
    "Preview": "Lukim paslain", "Note:": "Tok:", "Notes": "Ol tok", "Active": "Wok i go", "Confirmed": "Orait pinis", "Verified": "Skelim pinis",
    "Pending verification": "Wetim skelim", "Coming soon": "Klostu bai kam", "COMING SOON": "KLOSTU BAI KAM",

    /* ---- front page ---- */
    "Find the right tradesperson, for every job.": "Painim stret wokman, long olgeta wok.",
    "Find the right tradesperson": "Painim stret wokman",
    "Connect with trusted professionals in your area. Get quality work done, with confidence.": "Kontakim ol wokman yu ken bilip long ol long hap bilong yu. Kisim gutpela wok na no ken wari.",
    "Skilled. Verified. Local.": "Gat skil. Skelim pinis. Bilong ples.", "Trusted Trades. Local.": "Ol wokman yu ken bilip long ol. Bilong ples.",
    "Find trusted tradespeople near you": "Painim ol wokman yu ken bilip long ol klostu long yu",
    "Find help in your area, when you need it.": "Painim helpim long hap bilong yu, taim yu nidim.",
    "How It Works": "Olsem wanem em i wok", "How it works": "Olsem wanem em i wok", "1. Search": "1. Painim", "2. Compare": "2. Skelim", "3. Connect": "3. Kontakim",
    "Check prices, photos, availability and reviews.": "Lukim ol prais, ol piksa, taim i op na ol rivyu.",
    "Message them, ask for a quote or book a service.": "Salim mesej long ol, askim prais o buking long wok.",
    "Reviewed Listings": "Ol lis ol i skelim pinis", "Every listing is checked before it goes public.": "Olgeta lis ol i skelim pastaim bipo ol man i lukim.",
    "Secure Messaging": "Sef Mesej", "Chat safely through the platform": "Toktok long sef rot long dispela ples",
    "Local & Reliable": "Bilong ples na yu ken bilip", "Support your local community": "Helpim komuniti bilong yu",
    "For tradespeople": "Long ol wokman", "Top Rated": "Gutpela moa", "Top Rated Tradespeople": "Ol Wokman i Gutpela Moa",
    "Stay listed in Search": "Stap long lis bilong Painim", "More connections": "Moa kontak", "Greater opportunities": "Moa gutpela sans", "Support local business": "Helpim ol bisnis bilong ples",

    /* ---- sign up / log in ---- */
    "Create an account": "Mekim wanpela akaun", "Welcome back": "Welkam bek", "Log in to your account to continue.": "Go insait long akaun bilong yu long go het.",
    "Join TradeLink and get started today.": "Joinim TradeLink na statim tude.", "Full name": "Olgeta nem", "Enter your full name": "Putim olgeta nem bilong yu",
    "Email": "Imel", "Email address": "Adres bilong imel", "Password": "Paswet", "New password": "Nupela paswet", "Confirm password": "Kamapim paswet gen",
    "Confirm new password": "Kamapim nupela paswet gen", "Re-enter your password": "Putim paswet bilong yu gen", "Create a password": "Mekim wanpela paswet",
    "Create Account": "Mekim Akaun", "Already have an account?": "Yu gat akaun pinis?", "Don't have an account?": "Yu no gat akaun?",
    "Forgot password?": "Yu lus tingting long paswet?", "Remember me": "Tingim mi", "Show password": "Soim paswet",
    "I agree to the": "Mi orait long", "By continuing, you agree to the": "Taim yu go het, yu orait long",
    "Terms": "Ol Lo", "Terms of Service": "Ol Lo bilong Wok", "Privacy": "Praivesi", "Privacy Policy": "Lo bilong Praivesi",
    "Enter your code": "Putim kod bilong yu", "Verification code": "Kod bilong skelim", "Verify": "Skelim", "Resend the code": "Salim kod gen",
    "Use a different email": "Yusim narapela imel", "Cannot find it? Check your spam or junk folder.": "Yu no painim? Lukim spam o junk folda bilong yu.",
    "Choose a new password": "Makim nupela paswet", "Save password": "Seivim paswet", "Change password": "Senisim paswet",
    "Customer": "Kastoma", "Customers": "Ol Kastoma", "Tradesperson": "Wokman", "Tradespeople": "Ol Wokman",
    "How would you like to use TradeLink?": "Yu laik yusim TradeLink olsem wanem?", "Choose how you will use TradeLink.": "Makim olsem wanem yu bai yusim TradeLink.",
    "Find and hire trusted tradespeople. Profile stays private.": "Painim na hairim ol wokman yu ken bilip long ol. Profael bilong yu i stap praivet.",
    "Create a listing and offer services. Public after approval.": "Mekim wanpela lis na givim wok. Ol man i ken lukim bihain long orait.",

    /* ---- dashboard menu ---- */
    "Find Tradespeople": "Painim ol Wokman", "Find tradespeople": "Painim ol wokman", "My Bookings": "Ol Buking bilong mi", "Saved Tradespeople": "Ol Wokman mi seivim",
    "My Reviews": "Ol Rivyu bilong mi", "Profile": "Profael", "Help and Support": "Helpim", "Security": "Sekuriti", "Settings": "Ol seting",
    "My payments": "Ol peim bilong mi", "Quick Actions": "Ol kwik wok", "Recent Messages": "Ol nupela mesej", "Upcoming Bookings": "Ol buking i kam",
    "Account Status": "Stat bilong akaun", "Member since": "Memba stat long", "View Profile": "Lukim Profael", "Book Service": "Buking long Wok",
    "Request a Quote": "Askim Prais", "Request a booking": "Askim long buking", "Send request": "Salim askim", "Send Message": "Salim Mesej", "Send message": "Salim mesej",
    "Type a message": "Raitim wanpela mesej", "Chat safely through TradeLink.": "Toktok long sef rot long TradeLink.", "No conversations yet.": "I no gat toktok yet.",
    "No messages yet.": "I no gat mesej yet.", "No bookings yet.": "I no gat buking yet.", "No photos yet.": "I no gat piksa yet.", "No services yet.": "I no gat wok yet.",
    "Nothing upcoming yet.": "I no gat wanpela samting i kam yet.", "Nothing waiting.": "I no gat wanpela samting i wet.", "None yet.": "I no gat yet.",

    /* ---- search ---- */
    "Trade Type": "Kain wok", "Location": "Ples", "Any location": "Olgeta ples", "Your location": "Ples bilong yu", "Near me": "Klostu long mi", "Finding\u2026": "Painim\u2026",
    "Sort by:": "Redim long:", "Best Match": "Gutpela moa", "Price: Low to High": "Prais: Liklik i go long bikpela", "Filters": "Ol filta", "Show Results": "Soim Ol Result",
    "Search": "Painim", "Search for tradespeople or services...": "Painim wokman o wok...", "No tradespeople yet": "I no gat wokman yet",
    "Services & Prices": "Ol wok na prais", "Services and Pricing": "Ol wok na prais", "Gallery": "Ol piksa", "Work Gallery": "Ol piksa bilong wok", "Availability": "Taim i op",
    "About Me": "Long mi", "About me": "Long mi", "Reviews": "Ol rivyu", "Report this listing": "Tokim hevi long dispela lis", "Experience": "Save long wok", "Service area": "Hap bilong wok",

    /* ---- reviews ---- */
    "Write a review": "Raitim wanpela rivyu", "Submit review": "Salim rivyu", "Your rating": "Namba bilong yu", "Your comment": "Tok bilong yu",
    "No reviews yet": "I no gat rivyu yet", "No reviews yet. Be the first to review.": "I no gat rivyu yet. Yu kamap namba wan long raitim rivyu.",
    "Verified job": "Wok i tru pinis", "Your review has been posted.": "Rivyu bilong yu i go pinis.", "Leave a review": "Lusim wanpela rivyu",
    "Share your experience in up to 80 words. Please be honest and fair.": "Autim tingting bilong yu long 80 tok o liklik moa. Plis tokim tru na stret.",
    "What was it like working with them?": "Wok wantaim ol i olsem wanem?", "Write a reply": "Raitim wanpela bekim tok", "Send reply": "Salim bekim tok",

    /* ---- profile ---- */
    "Create your profile": "Mekim profael bilong yu", "Create a profile": "Mekim wanpela profael", "Create Your Professional Profile": "Mekim Profael Bilong Wok Bilong Yu",
    "Your personal account. Customers do not have a public listing.": "Pesinal akaun bilong yu. Ol kastoma i no gat lis ol man i lukim.",
    "You are in Customer mode": "Yu stap long Kastoma mod", "You are in Tradesperson mode": "Yu stap long Wokman mod",
    "Switch to Tradesperson mode": "Senisim i go long Wokman mod", "Switch to Customer mode": "Senisim i go long Kastoma mod",
    "Switch to Tradesperson": "Senisim i go long Wokman", "Switch to Customer": "Senisim i go long Kastoma",
    "Can you add a profile photo? (optional)": "Yu ken putim wanpela piksa bilong yu? (no mas)", "What name should tradespeople see? (optional)": "Wanem nem ol wokman i ken lukim? (no mas)",
    "What is your phone number?": "Wanem namba bilong telefon bilong yu?", "What is your nationality?": "Yu bilong wanem kantri?",
    "Which suburb or town do you live in?": "Yu stap long wanem hap o taun?", "Use my current location": "Yusim ples mi stap long en nau",
    "Is there anything you would like tradespeople to know about you? (optional)": "Gat wanpela samting yu laik ol wokman i save long yu? (no mas)",
    "Do not enter your home address.": "No putim adres bilong haus bilong yu.", "Submit Profile": "Salim Profael", "Edit Profile": "Senisim Profael", "Edit Professional Profile": "Senisim Profael Bilong Wok",
    "Preview Listing": "Lukim paslain lis", "Preview Public Listing": "Lukim paslain lis ol man i lukim", "View Public Listing": "Lukim lis ol man i lukim",
    "Supporting documents": "Ol pepa i sapotim", "Photo ID": "Piksa bilong ID", "Trade or qualification certificate": "Setifiket bilong wok o skul",
    "Trade licence or registration (optional)": "Laisens bilong wok o rejistresen (no mas)", "Add photo or file": "Putim piksa o pail", "Add another file": "Putim narapela pail",
    "Waiting for review": "Wetim skelim", "Accepted": "Orait pinis", "Not accepted": "I no orait", "Sent for review": "Salim pinis long skelim",
    "Take a photo": "Kisim piksa", "Choose from photos": "Makim long ol piksa", "Choose from files": "Makim long ol pail",
    "I do not have a certificate. TradeLink will review my work instead.": "Mi no gat setifiket. TradeLink bai skelim wok bilong mi.",
    "Business phone": "Telefon bilong bisnis", "Skills": "Ol skil", "Qualifications": "Ol setifiket", "Languages": "Tok ples", "Add Service": "Putim Wok", "Remove Service": "Rausim Wok",
    "Preferred date and time": "Dei na taim yu laikim", "Notes": "Ol tok",

    /* ---- premium ---- */
    "TradeLink Premium": "TradeLink Premium", "Premium is coming soon": "Premium i kam klostu",
    "TradeLink is free for tradespeople while we launch. Your listing stays visible in Search. We will tell you before Premium opens, and your 30-day free trial will start on that day.": "TradeLink i fri long ol wokman taim mipela i statim. Lis bilong yu i stap long Painim. Mipela bai tokim yu bipo Premium i op, na fri traim bilong 30 de bilong yu bai stat long dispela de.",
    "More visibility. More opportunities. More value.": "Moa ol i lukim yu. Moa gutpela sans. Moa vaelyu.", "See Premium plans": "Lukim ol Premium plen",
    "Free trial:": "Fri traim:", "Choose a plan to go live again": "Makim wanpela plen long go bek long ol i lukim yu", "Pay with": "Peim wantaim", "Choose how to pay": "Makim olsem wanem yu peim",
    "Checkout": "Peim", "Summary": "Namba olgeta", "Total now": "Olgeta nau", "I have paid. Submit details": "Mi peim pinis. Salim ol detel", "I will pay later": "Bai mi peim bihain",

    /* ---- settings, pop-ups ---- */
    "Manage your account, notifications, privacy and support.": "Stretim akaun, ol nius, praivesi na helpim bilong yu.", "Account": "Akaun",
    "Change": "Senisim", "Use a strong password you do not use anywhere else.": "Yusim strongpela paswet yu no save yusim long narapela hap.", "My profile": "Profael bilong mi",
    "Name, photo, location and contact details": "Nem, piksa, ples na ol detel bilong kontak", "Account mode": "Mod bilong akaun", "Notifications": "Ol nius",
    "New messages": "Ol nupela mesej", "Tell me when someone sends me a message": "Tokim mi taim wanpela i salim mesej long mi", "Booking updates": "Ol nius long buking",
    "Requests, confirmations and changes": "Ol askim, ol tru na ol senis", "Tips and news": "Ol tingting na nius", "Occasional updates from TradeLink": "Sampela nius long TradeLink",
    "Privacy and data": "Praivesi na ol data", "Download my data": "Daunlodim ol data bilong mi", "Download": "Daunlodim", "Read": "Ridim",
    "How TradeLink uses and protects your information": "Olsem wanem TradeLink i yusim na kepim gut ol save bilong yu", "The rules for using TradeLink.": "Ol lo bilong yusim TradeLink.",
    "Help and support": "Helpim", "Contact TradeLink": "Toktok wantaim TradeLink", "Questions, problems or feedback": "Askim, hevi o tingting bilong yu", "Report a problem": "Tokim wanpela hevi",
    "Sessions and account": "Ol sesen na akaun", "Sign out of TradeLink on this device": "Go ausait long TradeLink long dispela masin", "Log out everywhere": "Go ausait long olgeta hap",
    "Log out all": "Go ausait long olgeta", "Delete my account": "Rausim akaun bilong mi", "Request deletion": "Askim long rausim",
    "Ask us to permanently delete your account and data": "Askim mipela long rausim akaun na ol data bilong yu olgeta",
    "Log out of TradeLink?": "Go ausait long TradeLink?", "Stay logged in": "Stap insait",
    "You will need to log in again to message tradespeople, manage bookings or edit your profile.": "Bai yu mas go insait gen long salim mesej long ol wokman, stretim ol buking o senisim profael bilong yu.",
    "Welcome to TradeLink": "Welkam long TradeLink", "Sign up with email": "Rejistarim yu wantaim imel", "I already have an account. Log in": "Mi gat akaun pinis. Go insait", "Maybe later": "Bihain",
    "Create a free account or log in to find trusted tradespeople, message them and book jobs.": "Mekim wanpela fri akaun o go insait long painim ol wokman yu ken bilip long ol, salim mesej long ol na buking long wok.",
    "Complete your profile first": "Pinisim profael bilong yu pastaim", "Complete my profile": "Pinisim profael bilong mi", "Not now": "Nogat nau",
    "Please finish your profile before you message or book a tradesperson. It only takes a minute and helps keep TradeLink safe and trusted for everyone.": "Plis pinisim profael bilong yu pastaim bipo yu salim mesej o buking long wanpela wokman. Em i kisim wanpela minit tasol na em i helpim TradeLink i stap sef.",
    "Please finish your profile before you write a review. It helps keep reviews genuine.": "Plis pinisim profael bilong yu pastaim bipo yu raitim rivyu. Dispela i helpim ol rivyu i stap tru.",

    /* ---- language card ---- */
    "Language": "Tok ples", "Choose the language TradeLink uses.": "Makim tok ples TradeLink i yusim.", "English": "English", "Tok Pisin": "Tok Pisin"
  };

  /* ---------------- engine ---------------- */
  let lang = "en";
  try { lang = localStorage.getItem("tl_lang") === "tpi" ? "tpi" : "en"; } catch (e) {}
  const DEBUG = (() => { try { return localStorage.getItem("tl_debug") === "1"; } catch (e) { return false; } })();
  const missing = new Set(), orig = new WeakMap();
  const norm = s => String(s).replace(/\s+/g, " ").trim();
  const SKIP = "script,style,textarea,input,select,.bb,[data-notr],code,pre";
  const skipEl = el => !el || !!el.closest(SKIP) || (!!el.closest("#rvlist") && !el.closest("button"));

  function trText(text) {
    const v = TPI[norm(text)]; if (!v) return null;
    return text.match(/^\s*/)[0] + v + text.match(/\s*$/)[0];
  }
  function applyNode(n) {
    const el = n.parentElement; if (!el || skipEl(el)) return;
    if (lang === "tpi") {
      const cur = n.nodeValue, o = orig.get(n);
      if (o && o.tpi === cur) return;
      const t = trText(cur);
      if (t) { orig.set(n, {en: cur, tpi: t}); n.nodeValue = t; }
      else if (DEBUG && /[A-Za-z]{3}/.test(cur)) missing.add(norm(cur));
    } else {
      const o = orig.get(n);
      if (o && n.nodeValue === o.tpi) { n.nodeValue = o.en; orig.delete(n); }
    }
  }
  const ATTRS = ["placeholder", "aria-label", "title"];
  function applyAttrs(el) {
    ATTRS.forEach(a => {
      if (!el.hasAttribute(a)) return;
      const key = "tlen" + a.replace("-", ""), cur = el.getAttribute(a);
      if (lang === "tpi") {
        if (el.dataset[key] === undefined && TPI[norm(cur)]) { el.dataset[key] = cur; el.setAttribute(a, TPI[norm(cur)]); }
      } else if (el.dataset[key] !== undefined) { el.setAttribute(a, el.dataset[key]); delete el.dataset[key]; }
    });
  }
  function walk(root) {
    if (!root) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
    while (w.nextNode()) nodes.push(w.currentNode);
    nodes.forEach(applyNode);
    if (root.querySelectorAll) root.querySelectorAll("[placeholder],[aria-label],[title]").forEach(applyAttrs);
  }
  let busy = false;
  new MutationObserver(muts => {
    if (busy || lang !== "tpi") return;
    busy = true;
    try {
      muts.forEach(m => {
        if (m.type === "characterData") applyNode(m.target);
        m.addedNodes.forEach(n => { if (n.nodeType === 3) applyNode(n); else if (n.nodeType === 1) walk(n); });
      });
    } finally { busy = false; }
  }).observe(document.body, {childList: true, subtree: true, characterData: true});

  function markButtons() {
    document.querySelectorAll("#tllang [data-l]").forEach(b => { b.className = "btn" + (b.dataset.l === lang ? "" : " o"); b.style.padding = "8px 18px"; });
  }
  window.tlSetLang = function (l, quiet) {
    lang = l === "tpi" ? "tpi" : "en";
    try { localStorage.setItem("tl_lang", lang); } catch (e) {}
    document.documentElement.lang = lang === "tpi" ? "tpi" : "en";
    walk(document.body); markButtons(); syncSelects();
    if (!quiet && typeof ME_ID !== "undefined" && ME_ID) { try { SB.auth.updateUser({data: {lang}}); } catch (e) {} }
  };
  window.tlMissing = () => [...missing].sort();
  if (lang === "tpi") { document.documentElement.lang = "tpi"; walk(document.body); }

  /* ---------------- the language dropdown in the top bar: only English and Tok Pisin ---------------- */
  function syncSelects() { document.querySelectorAll("select[data-tlsel]").forEach(s => { s.value = lang; }); }
  function fixSelects() {
    document.querySelectorAll("select").forEach(s => {
      if (s.dataset.tlsel) {
        if (s.options.length !== 2 || s.options[1].value !== "tpi") { s.innerHTML = '<option value="en">English</option><option value="tpi">Tok Pisin</option>'; s.value = lang; }
        return;
      }
      if (![...s.options].some(o => o.textContent.trim() === "English")) return;
      const n = s.cloneNode(false);               // a fresh copy, so the old language code no longer controls it
      n.removeAttribute("onchange"); n.dataset.tlsel = "1";
      n.innerHTML = '<option value="en">English</option><option value="tpi">Tok Pisin</option>';
      n.value = lang;
      n.addEventListener("change", () => tlSetLang(n.value));
      s.replaceWith(n);
    });
  }
  onDom(fixSelects);
  fixSelects();

  /* ---------------- the choice after signup ---------------- */
  function showChoice() {
    if (document.getElementById("tllangpop")) return;
    const w = document.createElement("div"); w.className = "tlo"; w.id = "tllangpop";
    w.innerHTML = '<div class="tlm" role="dialog" aria-modal="true" data-notr><h2>Choose your language</h2><p>Makim tok ples bilong yu</p><button class="tlb pri" data-l="en">English</button><button class="tlb pri" data-l="tpi">Tok Pisin</button><p style="margin:14px 0 0;font-size:12px">You can change this later in Settings. / Yu ken senisim bihain long Settings.</p></div>';
    w.querySelectorAll("[data-l]").forEach(b => b.onclick = () => { tlSetLang(b.dataset.l); w.remove(); });
    document.body.appendChild(w);
  }
  let asked = false;
  onDom(() => {
    if (typeof ME_ID === "undefined" || !ME_ID) { asked = false; return; }
    if (!asked) {
      asked = true;
      SB.auth.getUser().then(r => {
        const u = r && r.data && r.data.user, saved = u && u.user_metadata && u.user_metadata.lang;
        if (saved) tlSetLang(saved, true); else if (u) showChoice();
      }).catch(() => {});
    }
    /* Settings > Language card */
    const set = document.querySelector(".tlset");
    if (set && !document.getElementById("tllang")) {
      const c = document.createElement("div"); c.id = "tllang"; c.className = "card pad";
      c.innerHTML = '<h3>Language</h3><p class="m" style="margin:2px 0 10px">Choose the language TradeLink uses.</p><div style="display:flex;gap:10px"><button data-l="en">English</button><button data-l="tpi">Tok Pisin</button></div>';
      c.querySelectorAll("[data-l]").forEach(b => b.onclick = () => tlSetLang(b.dataset.l));
      set.children[0].insertAdjacentElement("afterend", c); markButtons();
    }
  });
})();
