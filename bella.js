// ═══════════════════════════════════════════════════════════
//  BELLA — Lumière Beauty Salon Chatbot
//  Deep reasoning engine shared across all pages
// ═══════════════════════════════════════════════════════════

var KB = {
  services: {
    hair: {
      name: "Hair Services",
      list: "Women's Cut and Style from $85. Men's Cut from $55. Blow Dry and Style from $65. Hair Colour (full) from $180. Balayage and Highlights from $220. Keratin Treatment from $280. Hair Extensions consultation from $150.",
      detail: "Our senior stylists specialise in precision cuts, colour correction, balayage, highlights, and all types of extensions. We use only professional-grade colour brands including Wella, Redken, and Olaplex. All colour services include a complimentary Olaplex bond treatment."
    },
    skin: {
      name: "Skin and Facial Treatments",
      list: "Express Facial from $95. Signature Lumière Facial from $145. Hydrafacial from $195. Chemical Peel from $165. Microdermabrasion from $135. LED Light Therapy from $85. Dermaplaning from $110.",
      detail: "Our licensed aestheticians use medical-grade products and technology to treat all skin concerns including acne, pigmentation, fine lines, dehydration, and sensitivity. We carry Aspect, Dermalogica, and SkinCeuticals product lines."
    },
    brows: {
      name: "Brows and Lashes",
      list: "Brow Shaping and Wax from $35. Brow Tint from $28. Lash Lift and Tint from $115. Classic Lash Extensions from $145. Hybrid Lash Extensions from $185. Volume Lash Extensions from $210. Lash Fill from $75.",
      detail: "Our brow and lash specialists are certified in all lash extension techniques and brow design. We use only premium, hypoallergenic lash adhesives and quality synthetic or mink extensions. Patch testing is required 48 hours before your first lash extension appointment."
    },
    nails: {
      name: "Nail Services",
      list: "Manicure from $45. Gel Manicure from $65. Pedicure from $65. Gel Pedicure from $85. Nail Extensions (acrylic) from $110. Gel Extensions from $120. Nail Art from $10 per nail. Nail Removal from $35.",
      detail: "Our nail technicians are trained in all nail techniques and use premium gel and acrylic brands. We maintain strict hygiene standards with all implements sterilised between every client."
    },
    waxing: {
      name: "Waxing and Hair Removal",
      list: "Eyebrow Wax from $25. Lip Wax from $18. Full Face Wax from $55. Underarm Wax from $30. Half Leg from $45. Full Leg from $75. Brazilian Wax from $70. Full Body Wax from $185.",
      detail: "We use premium hard wax for sensitive areas and strip wax for larger areas. Our therapists are experienced in Brazilian and all body waxing. We recommend exfoliating 24 hours before and avoiding waxing during your period for sensitive areas."
    },
    massage: {
      name: "Body and Massage",
      list: "Relaxation Massage (60 min) from $110. Deep Tissue Massage (60 min) from $120. Hot Stone Massage from $135. Pregnancy Massage from $115. Couples Massage from $220. Back and Shoulder Treatment from $85.",
      detail: "Our qualified massage therapists offer a range of therapeutic and relaxation treatments. Pregnancy massage is available from the second trimester. Deep tissue is ideal for muscular tension and sports recovery."
    },
    makeup: {
      name: "Makeup",
      list: "Everyday Makeup from $95. Special Occasion Makeup from $135. Bridal Makeup from $195. Bridesmaid Makeup from $115. Makeup Lesson (60 min) from $145.",
      detail: "Our makeup artists use professional brands including Charlotte Tilbury, MAC, and NARS. Bridal bookings include a trial session. We recommend booking bridal makeup 6 to 12 months in advance."
    },
    packages: {
      name: "Packages and Deals",
      list: "The Lumière Pamper Package (facial + massage + manicure) from $295 (save $55). The Glow Package (Hydrafacial + lash lift + brow shape) from $295 (save $45). Bridal Party Package from $185 per person (min 4 guests). Monthly Membership from $99 per month.",
      detail: "Our packages offer significant savings compared to individual bookings. The monthly membership includes one facial, one massage, and 20% off all other services throughout the month."
    }
  },
  booking: {
    how: "You can book online 24/7 through our website, call us on (03) 9876 4321, or chat with Bella here to book. We recommend booking 1 to 2 weeks in advance for popular services. Bridal and group bookings require more notice.",
    cancellation: "We ask for at least 24 hours notice to cancel or reschedule. Late cancellations or no-shows may incur a 50% service fee. We hold your card on file for appointments over $100.",
    deposit: "A $30 deposit is required for first-time clients and all bookings over $150. This is deducted from your service total on the day.",
    new: "New clients receive 15% off their first service. Just mention this offer when booking. Not valid with other promotions."
  },
  general: {
    location: "We are located at 12 Blossom Lane, South Yarra VIC 3141. We are a 3-minute walk from South Yarra train station and have 2-hour street parking on Blossom Lane.",
    hours: "Monday and Tuesday: 9am to 6pm. Wednesday to Friday: 9am to 8pm. Saturday: 8am to 6pm. Sunday: 10am to 5pm.",
    contact: "Phone: (03) 9876 4321. Email: hello@lumierebeauty.com.au. Instagram: @lumierebeauty.",
    parking: "2-hour street parking available on Blossom Lane. The Chapel Street car park is a 4-minute walk.",
    products: "We retail Dermalogica, Olaplex, Wella, and OPI products in-salon and online. Ask your therapist for personalised product recommendations after your service.",
    gift: "Gift vouchers are available in any amount from $50 and never expire. Purchase in-salon, over the phone, or through our website. Perfect for birthdays, Mother's Day, or any occasion.",
    patch: "A patch test is required 48 hours before your first lash extension appointment and any chemical service if you have sensitive skin. Please call us to arrange a complimentary patch test."
  }
};

var INTENTS = [
  { name:"greeting",   kw:["hello","hi","hey","good morning","good afternoon","good evening","hiya","howdy"] },
  { name:"thanks",     kw:["thank you","thanks","thank","appreciate","helpful","perfect","wonderful","cheers","that helps"] },
  { name:"book",       kw:["book","booking","appointment","schedule","reserve","when can","availability","available","next appointment","come in","visit","see you","get in"] },
  { name:"hair",       kw:["hair","cut","colour","color","balayage","highlight","keratin","blow dry","blowdry","style","extension","trim","fringe","layers","colour correction","redken","olaplex","wella"] },
  { name:"skin",       kw:["facial","skin","hydrafacial","peel","chemical peel","microderm","LED","dermaplaning","acne","pigment","fine line","wrinkle","glow","treatment","aesthet","dermalogica"] },
  { name:"brows",      kw:["brow","eyebrow","lash","lashes","extensions","lift","tint","lash lift","volume lash","hybrid","classic lash","fill","arch"] },
  { name:"nails",      kw:["nail","nails","manicure","pedicure","gel","acrylic","nail art","extension","shellac","polish","OPI"] },
  { name:"waxing",     kw:["wax","waxing","brazilian","hair removal","leg","underarm","lip wax","strip","body wax"] },
  { name:"massage",    kw:["massage","relax","deep tissue","hot stone","pregnancy massage","body","couples","back","shoulder","tension"] },
  { name:"makeup",     kw:["makeup","make up","make-up","bridal","wedding","foundation","contouring","smoky","airbrush","special occasion","bridesmaid","lesson"] },
  { name:"packages",   kw:["package","deal","bundle","membership","pamper","glow package","save","discount","special","offer","value"] },
  { name:"price",      kw:["price","prices","cost","how much","fee","charge","rate","expensive","cheap","afford","pricing"] },
  { name:"hours",      kw:["hour","hours","open","opening","close","when","time","monday","tuesday","wednesday","thursday","friday","saturday","sunday","weekend","today","tomorrow"] },
  { name:"location",   kw:["where","location","address","find you","south yarra","how to get","direction","parking","near","station","blossom"] },
  { name:"gift",       kw:["gift","voucher","present","birthday","mother","occasion","buy","purchase","gift card"] },
  { name:"products",   kw:["product","retail","buy product","take home","olaplex","dermalogica","OPI","wella","recommend"] },
  { name:"new",        kw:["new client","first time","first visit","never been","discount","15%","first service"] },
  { name:"cancellation",kw:["cancel","cancellation","reschedule","change","policy","no show","deposit","refund"] },
  { name:"patch",      kw:["patch test","allergy","sensitive","reaction","test","before","lash allergy"] }
];

var convHistory = [];
var lastIntent = null;
var lastService = null;
var bookData = {};
var stage = "idle";

function initBella() {
  var widget  = document.getElementById("bella-widget");
  var launcher = document.getElementById("bella-launcher");
  var msgs    = document.getElementById("bella-msgs");
  var input   = document.getElementById("bella-input");
  var sendBtn = document.getElementById("bella-send");

  if (!widget) return;

  launcher.addEventListener("click", function() {
    widget.classList.toggle("open");
    if (widget.classList.contains("open") && msgs.children.length === 0) {
      setTimeout(bellaInit, 350);
    }
  });

  sendBtn.addEventListener("click", doSend);
  input.addEventListener("keydown", function(e) { if (e.key === "Enter") doSend(); });

  function doSend() {
    var txt = input.value.trim();
    if (!txt) return;
    input.value = "";
    msgs.querySelectorAll(".bl-btns").forEach(function(b){ b.remove(); });
    addBub(txt, "user");
    convHistory.push({ role:"user", text: txt });
    process(txt);
  }

  function addBub(html, who) {
    var b = document.createElement("div");
    b.className = "bl-bub " + who;
    b.innerHTML = html;
    msgs.appendChild(b);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function addBtns(labels) {
    var wrap = document.createElement("div");
    wrap.className = "bl-btns";
    labels.forEach(function(lbl) {
      var b = document.createElement("button");
      b.className = "bl-btn";
      b.textContent = lbl;
      b.addEventListener("click", function() {
        wrap.remove();
        addBub(lbl, "user");
        convHistory.push({ role:"user", text: lbl });
        process(lbl);
      });
      wrap.appendChild(b);
    });
    msgs.appendChild(wrap);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function typing(cb, ms) {
    var t = document.createElement("div");
    t.className = "bl-typing";
    t.innerHTML = "<span></span><span></span><span></span>";
    msgs.appendChild(t);
    msgs.scrollTop = msgs.scrollHeight;
    setTimeout(function(){ t.remove(); cb(); }, ms || 800);
  }

  function bella(html, btns, ms) {
    typing(function() {
      addBub(html, "bot");
      convHistory.push({ role:"bot", text: html });
      if (btns && btns.length) addBtns(btns);
    }, ms || 800);
  }

  var mainMenu = ["Book an Appointment", "Our Services", "Prices and Packages", "Hours and Location", "Gift Vouchers", "New Client Offer"];

  function bellaInit() {
    stage = "idle";
    bella(
      "Hello, beautiful! Welcome to <strong>Lumi&egrave;re Beauty</strong>. I am Bella, your personal beauty assistant. I can help you book an appointment, explore our services, or answer any questions about the salon.<br><br>How can I help you today?",
      mainMenu, 600
    );
  }

  // Expose globally so pages can trigger it
  window.bellaInit = bellaInit;
  window.openBella = function() {
    widget.classList.add("open");
    if (msgs.children.length === 0) setTimeout(bellaInit, 350);
  };

  function detectIntent(text) {
    var t = text.toLowerCase();
    var best = null, bestScore = 0;
    INTENTS.forEach(function(intent) {
      var score = 0;
      intent.kw.forEach(function(kw){ if (t.includes(kw.toLowerCase())) score++; });
      if (score > bestScore) { bestScore = score; best = intent.name; }
    });
    return bestScore > 0 ? best : null;
  }

  function process(txt) {
    var t = txt.toLowerCase();

    // Booking flow
    if (stage === "book_service") { handleBookService(txt); return; }
    if (stage === "book_date")    { handleBookDate(txt); return; }
    if (stage === "book_time")    { handleBookTime(txt); return; }
    if (stage === "book_name")    { handleBookName(txt); return; }
    if (stage === "book_phone")   { handleBookPhone(txt); return; }
    if (stage === "book_done")    { handleBookDone(txt); return; }

    // Button shortcuts
    if (t === "book an appointment") { startBooking(); return; }
    if (t === "our services") { showServices(); return; }
    if (t === "prices and packages") { showPrices(); return; }
    if (t === "hours and location") { showHoursLocation(); return; }
    if (t === "gift vouchers") { showGift(); return; }
    if (t === "new client offer") { showNewClient(); return; }
    if (t === "back to menu" || t === "main menu") {
      stage = "idle";
      bella("Of course! What else can I help you with?", mainMenu, 400);
      return;
    }

    // Service detail buttons
    var svcMap = { "hair services":"hair","skin treatments":"skin","brows and lashes":"brows","nail services":"nails","waxing":"waxing","massage and body":"massage","makeup":"makeup","packages and deals":"packages" };
    if (svcMap[t]) { lastService = svcMap[t]; showService(svcMap[t]); return; }

    // Context follow-up on last service
    if (lastService && /price|cost|how much|fee|charge/.test(t)) {
      var svc = KB.services[lastService];
      bella("<strong>" + svc.name + " Prices</strong><br><br>" + svc.list, ["Book " + svc.name,"Back to Menu"]);
      return;
    }
    if (lastService && /tell me more|more detail|more info|what.*involve|elaborate/.test(t)) {
      var svc = KB.services[lastService];
      bella(svc.detail, ["Book " + svc.name,"Back to Menu"]);
      return;
    }

    // General follow-up
    if (!detectIntent(t) && /^(yes|yeah|sure|please|okay|ok|go ahead|tell me|more)\b/.test(t)) {
      if (lastIntent) { respondByIntent(lastIntent, txt); return; }
      bella("Of course! What would you like to know?", mainMenu, 500);
      return;
    }

    var intent = detectIntent(txt);
    if (intent) { lastIntent = intent; respondByIntent(intent, txt); }
    else {
      bella("I want to make sure I help you properly. Could you tell me a little more, or choose from the options below?", mainMenu, 700);
    }
  }

  function respondByIntent(intent, txt) {
    switch(intent) {
      case "greeting":
        bella("Hello, gorgeous! I am Bella, the Lumi&egrave;re Beauty assistant. How can I help you today?", mainMenu, 500);
        break;
      case "thanks":
        bella("You are so welcome! We cannot wait to pamper you. Is there anything else I can help with?", ["Book an Appointment","Back to Menu"], 500);
        break;
      case "book":
        startBooking();
        break;
      case "hair":
        lastService = "hair"; showService("hair");
        break;
      case "skin":
        lastService = "skin"; showService("skin");
        break;
      case "brows":
        lastService = "brows"; showService("brows");
        break;
      case "nails":
        lastService = "nails"; showService("nails");
        break;
      case "waxing":
        lastService = "waxing"; showService("waxing");
        break;
      case "massage":
        lastService = "massage"; showService("massage");
        break;
      case "makeup":
        lastService = "makeup"; showService("makeup");
        break;
      case "packages":
        lastService = "packages"; showService("packages");
        break;
      case "price":
        if (lastService) {
          var svc = KB.services[lastService];
          bella("<strong>" + svc.name + " Prices</strong><br><br>" + svc.list, ["Book This Service","Back to Menu"]);
        } else {
          showPrices();
        }
        break;
      case "hours":
        bella("<strong>Our Hours</strong><br><br>" + KB.general.hours + "<br><br>You can book online 24/7 or call us during business hours on (03) 9876 4321.", ["Book an Appointment","Back to Menu"]);
        break;
      case "location":
        bella("<strong>Find Us</strong><br><br>" + KB.general.location + "<br><br><strong>Parking:</strong> " + KB.general.parking, ["Book an Appointment","Back to Menu"]);
        break;
      case "gift":
        showGift();
        break;
      case "products":
        bella("<strong>Our Products</strong><br><br>" + KB.general.products + "<br><br>Would you like to know about a specific product range?", ["Back to Menu"]);
        break;
      case "new":
        showNewClient();
        break;
      case "cancellation":
        bella("<strong>Cancellation Policy</strong><br><br>" + KB.booking.cancellation + "<br><br>" + KB.booking.deposit, ["Book an Appointment","Back to Menu"]);
        break;
      case "patch":
        bella("<strong>Patch Testing</strong><br><br>" + KB.general.patch + "<br><br>Please call us on (03) 9876 4321 to arrange your complimentary patch test.", ["Call Us","Back to Menu"]);
        break;
      default:
        bella("I want to make sure I help you properly. Could you tell me a little more, or choose from the options below?", mainMenu, 700);
    }
  }

  function showService(key) {
    var svc = KB.services[key];
    bella("<strong>" + svc.name + "</strong><br><br>" + svc.list, ["Book " + svc.name,"Tell Me More","Prices for This Service","Back to Menu"]);
  }

  function showServices() {
    bella(
      "<strong>Our Services at Lumi&egrave;re Beauty</strong><br><br>" +
      "&#x2022; Hair Services<br>&#x2022; Skin and Facial Treatments<br>" +
      "&#x2022; Brows and Lashes<br>&#x2022; Nail Services<br>" +
      "&#x2022; Waxing and Hair Removal<br>&#x2022; Massage and Body<br>" +
      "&#x2022; Makeup<br>&#x2022; Packages and Deals<br><br>" +
      "Which service would you like to know more about?",
      ["Hair Services","Skin Treatments","Brows and Lashes","Nail Services","Waxing","Massage and Body","Makeup","Packages and Deals","Back to Menu"]
    );
  }

  function showPrices() {
    bella(
      "We offer services across all beauty categories. Here is a quick overview of our starting prices:<br><br>" +
      "&#x2022; Hair from <strong>$55</strong><br>&#x2022; Facials from <strong>$95</strong><br>" +
      "&#x2022; Lash extensions from <strong>$145</strong><br>&#x2022; Nails from <strong>$45</strong><br>" +
      "&#x2022; Waxing from <strong>$18</strong><br>&#x2022; Massage from <strong>$85</strong><br>" +
      "&#x2022; Makeup from <strong>$95</strong><br>&#x2022; Packages from <strong>$295</strong><br><br>" +
      "Which service would you like full pricing for?",
      ["Hair Services","Skin Treatments","Brows and Lashes","Nail Services","Waxing","Massage and Body","Packages and Deals","Back to Menu"]
    );
  }

  function showHoursLocation() {
    bella(
      "<strong>Hours and Location</strong><br><br>" +
      "<strong>Hours:</strong><br>" + KB.general.hours + "<br><br>" +
      "<strong>Location:</strong><br>" + KB.general.location + "<br><br>" +
      "<strong>Contact:</strong><br>" + KB.general.contact,
      ["Book an Appointment","Back to Menu"]
    );
  }

  function showGift() {
    bella("<strong>Gift Vouchers</strong><br><br>" + KB.general.gift + "<br><br>Would you like to know more or book an appointment?", ["Book an Appointment","Back to Menu"]);
  }

  function showNewClient() {
    bella("<strong>New Client Offer</strong><br><br>" + KB.booking.new + "<br><br>Ready to book your first visit?", ["Book an Appointment","Our Services","Back to Menu"]);
  }

  // BOOKING FLOW
  function startBooking() {
    stage = "book_service";
    bookData = {};
    bella("Wonderful! Let us get you booked in. Which service are you looking to book?",
      ["Hair Services","Skin Treatments","Brows and Lashes","Nail Services","Waxing","Massage and Body","Makeup","Packages","Not Sure — Help Me Choose"]);
  }

  function handleBookService(txt) {
    if (txt.toLowerCase().includes("not sure")) {
      bella("No problem at all! What is the occasion or what are you hoping to achieve? For example a special event, relaxation, a skin concern, or just a treat. I will point you to the perfect service.", null, 700);
      stage = "idle";
      return;
    }
    bookData.service = txt;
    stage = "book_date";
    bella("Perfect choice. What date works best for you?", ["Today","Tomorrow","This Weekend","Choose a Date"]);
  }

  function handleBookDate(txt) {
    bookData.date = txt;
    stage = "book_time";
    bella("And what time suits you?", ["Morning (9am\u201312pm)","Afternoon (12pm\u20134pm)","Late Afternoon (4pm\u20138pm)","Any Time"]);
  }

  function handleBookTime(txt) {
    bookData.time = txt;
    stage = "book_name";
    bella("May I take your full name?");
  }

  function handleBookName(txt) {
    bookData.name = txt;
    stage = "book_phone";
    bella("Thank you, " + txt.split(" ")[0] + "! And your best contact number?");
  }

  function handleBookPhone(txt) {
    bookData.phone = txt;
    stage = "book_done";
    bella(
      "Your appointment is confirmed! Here is your summary:<br><br>" +
      "&#x2728; <strong>Service:</strong> " + bookData.service + "<br>" +
      "&#x1F4C5; <strong>Date:</strong> " + bookData.date + "<br>" +
      "&#x23F0; <strong>Time:</strong> " + bookData.time + "<br>" +
      "&#x1F464; <strong>Name:</strong> " + bookData.name + "<br>" +
      "&#x1F4DE; <strong>Contact:</strong> " + bookData.phone + "<br><br>" +
      "Our team will call you within 2 hours to confirm. New clients receive <strong>15% off</strong> their first service! Is there anything else I can help with?",
      ["View Our Services","Hours and Location","Back to Menu","That is all, thank you!"]
    );
  }

  function handleBookDone(txt) {
    var t = txt.toLowerCase();
    if (t.includes("service")) { stage = "idle"; showServices(); return; }
    if (t.includes("hour") || t.includes("location")) { stage = "idle"; showHoursLocation(); return; }
    stage = "idle";
    bella("We cannot wait to welcome you to Lumi&egrave;re Beauty. See you soon! &#x1F338;", mainMenu, 600);
  }

  // Extra button routing
  document.addEventListener("click", function(e) {
    if (!e.target.classList.contains("bl-btn")) return;
    var lbl = e.target.textContent.toLowerCase().trim();
    if (lbl === "tell me more" && lastService) {
      msgs.querySelectorAll(".bl-btns").forEach(function(b){b.remove();});
      addBub(e.target.textContent,"user");
      bella(KB.services[lastService].detail, ["Book This Service","Back to Menu"]);
      e.stopImmediatePropagation();
    }
    if (lbl === "prices for this service" && lastService) {
      msgs.querySelectorAll(".bl-btns").forEach(function(b){b.remove();});
      addBub(e.target.textContent,"user");
      bella("<strong>Prices</strong><br><br>" + KB.services[lastService].list, ["Book This Service","Back to Menu"]);
      e.stopImmediatePropagation();
    }
    if (lbl.startsWith("book ") && stage === "idle") {
      msgs.querySelectorAll(".bl-btns").forEach(function(b){b.remove();});
      addBub(e.target.textContent,"user");
      startBooking();
      e.stopImmediatePropagation();
    }
  });
}

document.addEventListener("DOMContentLoaded", initBella);
