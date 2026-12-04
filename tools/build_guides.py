#!/usr/bin/env python3
"""Builds the /guides/ pages for kliqzertech.me from the content below.
Run from the repo root: python3 tools/build_guides.py
Each guide is written for one narrow search a small-business owner actually types,
so it can rank without fighting big agencies for "web design"."""
import json, html, pathlib, datetime

SITE = "https://kliqzertech.me"
TODAY = datetime.date.today().isoformat()
ROOT = pathlib.Path(__file__).resolve().parent.parent

GUIDES = [
  {
    "slug": "website-for-mobile-dog-groomers",
    "title": "Website for mobile dog groomers in Australia and New Zealand | Kliqzer Tech",
    "desc": "What a mobile dog grooming website needs: suburbs you cover, breed-based prices, online booking by area and day, and before-and-after photos. Plain advice from a small web studio.",
    "h1": "A website for your mobile dog grooming van",
    "lede": "Mobile groomers win work differently from salons. People want to know three things fast: do you come to my suburb, what will my breed cost, and when is your next free slot. A good site answers all three before they pick up the phone.",
    "sections": [
      ("What the site needs", [
        "<strong>A suburb list or service-area map.</strong> The first question every new customer has. Put it on the home page, not three clicks deep.",
        "<strong>Prices by size or breed.</strong> A simple table (small, medium, large, plus extras like nail clips or de-shedding) stops the price-shopping calls and filters out people outside your range.",
        "<strong>Booking by area and day.</strong> If you do the northern suburbs on Tuesdays, the booking form should only offer Tuesdays to those postcodes. This saves you hours of driving between far-apart jobs.",
        "<strong>Before-and-after photos.</strong> Grooming is visual. A gallery of real dogs from your van sells better than any paragraph.",
        "<strong>Your policies in plain words.</strong> Vaccinations, matted coats, aggressive dogs, cancellations. Writing them once saves the same conversation fifty times."
      ]),
      ("How it brings in bookings", [
        "People search phrases like \"mobile dog groomer near me\" or \"dog grooming van\" plus their suburb. A page that names the suburbs you actually cover has a real chance of showing up for those searches, because big chains rarely bother.",
        "Regular customers can rebook themselves after each groom, which keeps your calendar full without a phone call.",
        "A Facebook page alone does not appear for most of these searches, and posts vanish from people's feeds within a day."
      ])
    ],
    "faq": [
      ("I already use a booking app. Do I still need a website?", "Usually yes, and the two work together. The website is where people find you on Google and decide to trust you; the booking app can sit inside it, so customers book without leaving your site."),
      ("Can the site show which suburbs I do on which day?", "Yes. We set the booking form so each area only shows the days you are there, and you can change the rota yourself."),
      ("How long does a site like this take?", "A focused site with services, prices, gallery and booking usually takes one to two weeks once we have your photos and price list.")
    ],
    "demo": ("/concepts/muddle-and-brush/", "See a sample groomer site we designed")
  },
  {
    "slug": "website-for-window-cleaners",
    "title": "Website for window cleaners and solar panel cleaners | Kliqzer Tech",
    "desc": "How a window cleaning website turns searches into quote requests: quote by storeys and window count, solar panel cleaning, regular-service plans and a clear service area.",
    "h1": "A website that gets your window cleaning business quote requests",
    "lede": "Window cleaning customers decide fast and mostly on trust and price. A site that lets them describe their home in thirty seconds and get a quote back beats a phone number on a listing every time.",
    "sections": [
      ("What the site needs", [
        "<strong>A quick quote form.</strong> Number of storeys, rough window count, inside or outside, screens and tracks, solar panels. Those five answers let you price most homes without a visit.",
        "<strong>Solar panel cleaning as its own page.</strong> It is a separate search with its own customers, and many window cleaners hide it in one line.",
        "<strong>Regular-service plans.</strong> Quarterly or six-monthly cleans are where the steady income is. Show them as a choice, not an afterthought.",
        "<strong>Proof you are safe on ladders and roofs.</strong> Insurance, years in business, and photos of real jobs. People are letting you onto their roof.",
        "<strong>Commercial work, if you do it.</strong> Shopfronts and offices search differently from homeowners and want to see a separate page."
      ]),
      ("How it brings in work", [
        "Searches like \"window cleaner\" plus a suburb, or \"solar panel cleaning\" plus a town, have far fewer competing websites than you would expect outside the capital cities.",
        "A quote form works after hours, when most homeowners are actually thinking about it.",
        "Before-and-after photos of streaky versus clear glass do the selling for you."
      ])
    ],
    "faq": [
      ("Can customers get a price without me visiting?", "For most homes, yes. The form collects storeys, window count and extras, and you reply with a price or a range. You still decide every quote."),
      ("Should solar panel cleaning have its own page?", "Yes. People search for it separately, and a dedicated page is much more likely to show up for those searches than a single mention on a services list."),
      ("I only have a Facebook page. Is that enough?", "It helps with people who already know you. New customers searching Google mostly won't see it, which is the gap a simple site fills.")
    ],
    "demo": None
  },
  {
    "slug": "website-for-auto-electricians",
    "title": "Website for auto electricians: caravans, 4WD and dual battery work | Kliqzer Tech",
    "desc": "A website for auto electricians that wins caravan and 4WD jobs: dual battery systems, Anderson plugs, brake controllers, aircon, and an easy way to book the vehicle in.",
    "h1": "A website for auto electricians who want more caravan and 4WD jobs",
    "lede": "General repairs come from regulars, but the well-paid fit-out jobs come from people searching. Caravan owners and 4WD drivers plan these jobs online, compare a few shops, and book the one that clearly does what they need.",
    "sections": [
      ("What the site needs", [
        "<strong>A page per high-value job.</strong> Dual battery systems, DC-DC chargers, solar for caravans, Anderson plugs, electric brake controllers, auto aircon. Each one is a separate search.",
        "<strong>Photos of real installs.</strong> Tidy wiring in a canopy or a caravan boot is exactly what these customers want to see before they hand over their vehicle.",
        "<strong>A book-the-vehicle-in form.</strong> Make, model, what they want done, preferred days. You confirm the time; they skip the phone tag.",
        "<strong>Mobile or workshop, clearly stated.</strong> If you come to farms or caravan parks, say where.",
        "<strong>Brands you fit.</strong> People search by product name, so listing the battery and charger brands you install helps them find you."
      ]),
      ("How it brings in work", [
        "Fit-out searches are specific, like \"dual battery install\" plus a town. In regional areas there are often only a handful of local sites competing for them.",
        "Travellers passing through search on their phones when something fails. A site that loads fast and shows your number and hours wins that call.",
        "Every photo of a finished install is proof for the next customer."
      ])
    ],
    "faq": [
      ("Will I get more small jobs I don't want?", "The site can steer people. Lead with the work you want more of, and keep the rest to a short list."),
      ("Can customers book their vehicle in online?", "Yes. A simple request form sends you the vehicle details and preferred days, and you confirm a time that suits the workshop."),
      ("Do I need to write the content?", "No. We write it from a short chat with you about the jobs you do and the gear you fit.")
    ],
    "demo": None
  },
  {
    "slug": "online-booking-website-for-beauty-salons",
    "title": "Online booking website for beauty salons that still book by phone | Kliqzer Tech",
    "desc": "Moving a beauty salon from phone-only bookings to online booking: a treatment menu with times and prices, deposits for no-shows, gift vouchers, and keeping your regulars happy.",
    "h1": "Moving your salon from phone bookings to online booking",
    "lede": "Many long-running salons still take every booking by phone. It works, but it means calls during treatments, missed calls after hours, and no-shows with nothing to show for them. Online booking fixes most of that without losing the personal touch.",
    "sections": [
      ("What the site needs", [
        "<strong>A clear treatment menu.</strong> Each service with its time and price, grouped the way clients think: brows and lashes, waxing, nails, tanning, facials.",
        "<strong>Online booking that matches your real diary.</strong> Clients pick a treatment and a free slot; you set the hours, breaks and which staff do what.",
        "<strong>Deposits or card holds for no-shows,</strong> if you want them, for longer or first-time appointments.",
        "<strong>Gift vouchers.</strong> They sell themselves around Christmas and Mother's Day, and the money arrives before the appointment.",
        "<strong>Your story and your space.</strong> Years in business, who does the treatments, and real photos. People choose a salon on trust."
      ]),
      ("Do you need your own site if you use a booking platform?", [
        "Booking platforms are useful, but your listing sits next to competitors on the same platform. Your own site shows only you, appears for searches with your name and town, and can still use the booking system you like.",
        "If you change booking providers later, your website, your address and your Google presence stay the same."
      ])
    ],
    "faq": [
      ("My regulars like calling. Will they have to book online?", "No. The phone still works. Online booking simply catches the people who would have called after hours or given up."),
      ("Can I take deposits?", "Yes, for chosen treatments or new clients only. It is the most effective fix for no-shows."),
      ("Can I sell gift vouchers on the site?", "Yes. Clients buy and receive a voucher by email, and you see every sale.")
    ],
    "demo": ("/concepts/muddle-and-brush/", "See a sample booking site we designed")
  },
  {
    "slug": "facebook-page-to-website",
    "title": "Only have a Facebook page for your business? When to get a website | Kliqzer Tech",
    "desc": "A Facebook page is not a website. What you miss with Facebook alone, what to move across, and how to keep both working together. Honest advice for small businesses.",
    "h1": "Your business only has a Facebook page. Is it time for a website?",
    "lede": "Plenty of good small businesses run on a Facebook page alone, and for regulars it works. The gap is everyone else: people who search Google, people not on Facebook, and people who want to check you out before they call.",
    "sections": [
      ("What a Facebook page can't do", [
        "<strong>Show up for most searches.</strong> When someone types your service and town into Google, a Facebook page rarely appears near the top.",
        "<strong>Belong to you.</strong> Facebook decides who sees your posts, how your page looks, and whether your account stays open.",
        "<strong>Answer questions at a glance.</strong> Prices, areas, hours and policies get buried under months of posts.",
        "<strong>Take proper bookings, quotes or payments</strong> the way you want them set up."
      ]),
      ("What to move across first", [
        "Your services and prices, your service area and hours, your best photos, your reviews, and a simple way to get in touch or book.",
        "Keep the Facebook page. Link it from the site and the site from it. Facebook keeps regulars updated; the website wins new customers."
      ])
    ],
    "faq": [
      ("Isn't a website expensive to keep running?", "A simple, fast site can be very cheap to host. The main cost is building it well once."),
      ("Will I have to post on two places now?", "No. The website changes rarely: services, prices, photos. Your day-to-day posts can stay on Facebook."),
      ("I'm not a tech person. Who updates it?", "We can look after updates for you, or show you how to change prices and photos yourself.")
    ],
    "demo": None
  },
  {
    "slug": "leaving-a-directory-or-builder-website",
    "title": "Paying a directory or ad company for your website? How to move and keep your domain | Kliqzer Tech",
    "desc": "If a directory, advertising company or website builder controls your site, here is how to check who owns your domain, what to save, and how to move without losing your address or your Google ranking.",
    "h1": "Moving your website away from a directory, ad package or website builder",
    "lede": "Many small businesses got their website bundled with an advertising package or built on a subscription builder years ago. It still costs money every month, it is hard to change, and often nobody is sure who actually owns the web address. Here is how to check and move safely.",
    "sections": [
      ("Check these before you cancel anything", [
        "<strong>Who owns the domain.</strong> Look up your web address on a domain lookup service and see whose name or company is listed as the registrant. If it isn't you, ask for it to be transferred to you first.",
        "<strong>Your email.</strong> If your business email runs on the same domain, it must be moved too, or it will stop working when the old package ends.",
        "<strong>Your content.</strong> Save your text, photos, price lists and reviews. Some packages delete everything the day the contract ends.",
        "<strong>Your contract terms.</strong> Note the notice period and any fee for transferring the domain."
      ]),
      ("How a move works", [
        "We build the new site first, on a private preview address, so nothing changes for your customers.",
        "When you're happy, the domain is pointed at the new site. Old page addresses are redirected to their new equivalents, so links and Google rankings carry over.",
        "Only then do you cancel the old package. Your customers never see a gap."
      ])
    ],
    "faq": [
      ("Will I lose my Google ranking?", "Not if the move is done properly. Redirecting each old page to its new home is the step that keeps your ranking, and it is the step that is most often skipped."),
      ("What if the old company owns my domain?", "Ask them in writing to transfer it to you. Most will, sometimes for a fee. If they won't, we can help you plan a move to a new address with as little disruption as possible."),
      ("Can I keep my business email?", "Yes. We set up email on your domain before the switch, so messages keep arriving.")
    ],
    "demo": None
  }
]

CSS_LINK = '<link rel="stylesheet" href="/assets/site.css?v=6"><link rel="stylesheet" href="/assets/guide.css?v=1">'

HEAD = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="https://kliqzertech.me/assets/logo-full-600.png">
<meta name="theme-color" content="#23152E">
<link rel="icon" type="image/png" href="/assets/favicon.png">
<link rel="preload" href="/assets/fonts/archivo-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>
{css}
<script type="application/ld+json">{ld}</script>
</head>
<body>
<header class="site-head">
  <div class="wrap nav">
    <a class="brand" href="/" aria-label="Kliqzer Tech home"><img src="/assets/logo-mark-240.png" alt="" width="240" height="151">Kliqzer Tech</a>
    <ul>
      <li><a href="/#services">Services</a></li>
      <li><a href="/#work">Work</a></li>
      <li><a href="/guides/">Guides</a></li>
      <li><a class="btn btn-ink" href="/#contact">Start a project</a></li>
    </ul>
  </div>
</header>
<main class="guide wrap">
"""

FOOT = """</main>
<footer>
  <div class="wrap row">
    <span class="brand" style="font-size:.95rem"><img src="/assets/logo-mark-240.png" alt="" width="240" height="151">Kliqzer Tech</span>
    <span><a href="/guides/">Guides</a> · <a href="/privacy/">Privacy</a> · <a href="mailto:kliqzeroutreach@gmail.com">kliqzeroutreach@gmail.com</a></span>
    <span>© 2026 Kliqzer Tech</span>
  </div>
</footer>
</body>
</html>
"""

def esc(s): return html.escape(s, quote=True)

def guide_page(g):
    url = f"{SITE}/guides/{g['slug']}/"
    ld = [
      {"@context": "https://schema.org", "@type": "Article", "headline": g["h1"], "description": g["desc"],
       "url": url, "dateModified": TODAY, "inLanguage": "en",
       "author": {"@type": "Person", "name": "Debi Prasad Samal", "url": SITE + "/"},
       "publisher": {"@type": "Organization", "name": "Kliqzer Technologies", "logo": {"@type": "ImageObject", "url": SITE + "/assets/logo-full-600.png"}}},
      {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
        {"@type": "ListItem", "position": 2, "name": "Guides", "item": SITE + "/guides/"},
        {"@type": "ListItem", "position": 3, "name": g["h1"], "item": url}]},
      {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in g["faq"]]}
    ]
    out = [HEAD.format(title=esc(g["title"]), desc=esc(g["desc"]), url=url, css=CSS_LINK, ld=json.dumps(ld, ensure_ascii=False))]
    out.append(f'<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/guides/">Guides</a></nav>')
    out.append(f'<article>\n<h1>{esc(g["h1"])}</h1>\n<p class="lede">{esc(g["lede"])}</p>')
    for head, paras in g["sections"]:
        out.append(f'<h2>{esc(head)}</h2>')
        if any(p.startswith("<strong>") for p in paras):
            out.append("<ul>" + "".join(f"<li>{p}</li>" for p in paras) + "</ul>")
        else:
            out.extend(f"<p>{esc(p)}</p>" for p in paras)
    out.append('<h2>Questions owners ask</h2><div class="faq">')
    for q, a in g["faq"]:
        out.append(f'<details><summary>{esc(q)}<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 3v12M3 9h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></summary><p>{esc(a)}</p></details>')
    out.append('</div>')
    cta = '<aside class="cta"><h2>Want to see what yours could look like?</h2><p>Tell us about your business and we will send a free one-page mockup. No obligation, and no sales calls unless you ask for one.</p><p class="cta-row"><a class="btn btn-ink" href="/#contact">Ask for a free mockup</a>'
    if g["demo"]:
        cta += f'<a class="btn btn-line" href="{g["demo"][0]}">{esc(g["demo"][1])}</a>'
    cta += '</p></aside>'
    out.append(cta)
    others = [o for o in GUIDES if o["slug"] != g["slug"]][:4]
    out.append('<h2 class="more">More guides</h2><ul class="more-list">' + "".join(
        f'<li><a href="/guides/{o["slug"]}/">{esc(o["h1"])}</a></li>' for o in others) + "</ul>")
    out.append("</article>")
    out.append(FOOT)
    return "\n".join(out)

def index_page():
    url = f"{SITE}/guides/"
    title = "Website guides for small businesses | Kliqzer Tech"
    desc = "Plain, practical guides for small business owners: websites for groomers, window cleaners, auto electricians and salons, moving off Facebook, and leaving a directory website."
    ld = {"@context": "https://schema.org", "@type": "CollectionPage", "name": title, "url": url, "description": desc}
    out = [HEAD.format(title=esc(title), desc=esc(desc), url=url, css=CSS_LINK, ld=json.dumps(ld))]
    out.append('<article><h1>Website guides for small businesses</h1><p class="lede">Short, practical guides written for owners, not developers. Each one covers what a site in your line of work actually needs, and what to skip.</p><ul class="guide-list">')
    for g in GUIDES:
        out.append(f'<li><a href="/guides/{g["slug"]}/"><strong>{esc(g["h1"])}</strong><span>{esc(g["desc"])}</span></a></li>')
    out.append('</ul></article>')
    out.append(FOOT)
    return "\n".join(out)

def main():
    for g in GUIDES:
        d = ROOT / "guides" / g["slug"]; d.mkdir(parents=True, exist_ok=True)
        (d / "index.html").write_text(guide_page(g), encoding="utf-8")
    (ROOT / "guides").mkdir(exist_ok=True)
    (ROOT / "guides" / "index.html").write_text(index_page(), encoding="utf-8")
    urls = [(SITE + "/", "1.0"), (SITE + "/guides/", "0.8")] + [(f"{SITE}/guides/{g['slug']}/", "0.7") for g in GUIDES] + [(SITE + "/privacy/", "0.3")]
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    sm += [f"  <url><loc>{u}</loc><lastmod>{TODAY}</lastmod><priority>{p}</priority></url>" for u, p in urls]
    sm.append("</urlset>")
    (ROOT / "sitemap.xml").write_text("\n".join(sm) + "\n", encoding="utf-8")
    print("built", len(GUIDES), "guides")

if __name__ == "__main__":
    main()
