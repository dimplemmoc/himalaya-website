(function () {
  "use strict";

  function param(name) {
    return new URLSearchParams(window.location.search).get(name) || "";
  }

  function setMeta(selector, attribute, value) {
    var el = document.querySelector(selector);
    if (el && value) el.setAttribute(attribute, value);
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value || "";
  }

  var BLOG_OVERRIDES = {
    "himalayas-himalaya-parvat-8438": {
      slug: "himalayas-himalaya-parvat-8438",
      preserve_h1: true,
      exact_seo_title: true,
      h1: "The Himalayas: Discover the Majestic Mountains of Uttarakhand",
      title: "The Himalayas: Discover the Majestic Mountains of Uttarakhand",
      seo_title: "The Himalayas of Uttarakhand | Mountains, Nature & Culture",
      meta_description: "Explore the beauty of the Himalayas in Uttarakhand, from snow-covered peaks and green valleys to mountain villages, forests and local culture.",
      category_label: "MOUNTAINS • NATURE & CULTURE",
      place: "Uttarakhand Himalayas",
      length: "Flexible",
      style: "Nature, villages and culture",
      headline: "The Himalayas: Discover the Majestic Mountains of Uttarakhand",
      description: "The Himalayas are among the world's most remarkable mountain ranges, stretching across several countries and offering an extraordinary variety of landscapes, cultures and natural environments.",
      highlights: [
        "<strong>Nanda Devi Region:</strong> Known for its magnificent mountain scenery and protected natural landscapes.",
        "<strong>Valley of Flowers:</strong> A beautiful high-altitude valley famous for its seasonal alpine flowers.",
        "<strong>Har Ki Dun Valley:</strong> Known for traditional villages, mountain views and trekking routes.",
        "<strong>Kedarnath Region:</strong> Famous for its Himalayan setting and spiritual significance.",
        "<strong>Chopta:</strong> A scenic mountain destination surrounded by forests and impressive peaks."
      ],
      content_html:
        "<p>In India, Uttarakhand is one of the most beautiful regions of the Himalayas. Known as Devbhoomi, the state is home to snow-covered peaks, green valleys, ancient temples, flowing rivers, dense forests and traditional mountain villages.</p>" +
        "<p>But the Himalayas are more than beautiful landscapes. They are also home to communities whose lifestyles, traditions and livelihoods are deeply connected with the mountains.</p>" +
        "<h3>The Natural Beauty of Uttarakhand</h3>" +
        "<p>Uttarakhand offers a remarkable variety of mountain landscapes.</p>" +
        "<p>From the green forests of the lower Himalayas to the dramatic high-altitude peaks, every region has its own character.</p>" +
        "<p>Some of the natural highlights include:</p>" +
        "<ul>" +
          "<li><strong>Nanda Devi Region:</strong> Known for its magnificent mountain scenery and protected natural landscapes.</li>" +
          "<li><strong>Valley of Flowers:</strong> A beautiful high-altitude valley famous for its seasonal alpine flowers.</li>" +
          "<li><strong>Har Ki Dun Valley:</strong> Known for traditional villages, mountain views and trekking routes.</li>" +
          "<li><strong>Kedarnath Region:</strong> Famous for its Himalayan setting and spiritual significance.</li>" +
          "<li><strong>Chopta:</strong> A scenic mountain destination surrounded by forests and impressive peaks.</li>" +
        "</ul>" +
        "<h3>Rivers, Forests and Wildlife</h3>" +
        "<p>The Himalayan environment plays an important role in the natural life of Uttarakhand.</p>" +
        "<p>Rivers such as the Ganga, Yamuna, Alaknanda and Bhagirathi flow through the state and support communities, agriculture and ecosystems.</p>" +
        "<p>The region's forests include oak, pine, deodar and other native vegetation. They also provide habitats for diverse wildlife and bird species.</p>" +
        "<h3>Mountain Villages and Local Culture</h3>" +
        "<p>Beyond popular tourist destinations, Uttarakhand has many traditional villages where everyday life reflects a close relationship with nature.</p>" +
        "<p>Terraced farming, traditional houses, local festivals, regional food and community traditions are important parts of mountain culture.</p>" +
        "<p>Visiting these villages gives travellers an opportunity to understand the Himalayas beyond sightseeing.</p>" +
        "<h3>The Best Way to Experience the Himalayas</h3>" +
        "<p>There are many ways to explore Uttarakhand's mountains:</p>" +
        "<ul>" +
          "<li>Trekking and hiking through mountain trails.</li>" +
          "<li>Exploring traditional Himalayan villages.</li>" +
          "<li>Enjoying nature walks and forest experiences.</li>" +
          "<li>Discovering local food and cultural traditions.</li>" +
          "<li>Staying in peaceful mountain homestays.</li>" +
          "<li>Experiencing stargazing and outdoor adventures.</li>" +
        "</ul>" +
        "<p>Choose activities according to the season, weather, fitness level and local conditions.</p>" +
        "<h3>Protecting the Himalayan Environment</h3>" +
        "<p>The mountains are beautiful but also environmentally sensitive.</p>" +
        "<p>Responsible travellers should avoid littering, respect wildlife, follow local guidelines and support local communities.</p>" +
        "<h3>Experience the Himalayas with Live Local Himalaya</h3>" +
        "<p>At Live Local Himalaya, we believe the best way to experience the mountains is to connect with their landscapes, people and traditions.</p>" +
        "<p>Discover Uttarakhand through local experiences, village stays, nature walks and meaningful journeys.</p>" +
        "<p><strong>Explore Uttarakhand with Live Local Himalaya and experience the mountains beyond ordinary tourism.</strong></p>"
    },
    "himalaya-food-5355": {
      slug: "himalaya-food-5355",
      preserve_h1: true,
      exact_seo_title: true,
      h1: "Himalayan Food: Discover the Traditional Flavours of Uttarakhand",
      title: "Himalayan Food: Discover the Traditional Flavours of Uttarakhand",
      seo_title: "Traditional Himalayan Food of Uttarakhand | Pahadi Cuisine",
      meta_description: "Discover traditional food of Uttarakhand, including Kumaoni and Garhwali dishes, local ingredients, mountain recipes and Pahadi food culture.",
      category_label: "FOOD • PAHADI CUISINE",
      place: "Kumaon & Garhwal, Uttarakhand",
      length: "Flexible",
      style: "Local food and village stays",
      headline: "Himalayan Food: Discover the Traditional Flavours of Uttarakhand",
      description: "Food is one of the best ways to understand the culture and lifestyle of a region. In Uttarakhand, traditional Himalayan food reflects the mountains, climate, local agriculture and everyday life of the people.",
      highlights: [
        "<strong>Mandua (finger millet):</strong> A staple mountain grain used in traditional flatbreads and meals.",
        "<strong>Jhangora (barnyard millet):</strong> Used in wholesome mountain dishes and traditional sweets.",
        "<strong>Bhatt (black soybean):</strong> The signature ingredient behind flavourful Kumaoni preparations.",
        "<strong>Gahat (horse gram):</strong> A nutritious pulse treasured across Himalayan households.",
        "<strong>Seasonal green vegetables, local pulses and herbs:</strong> Fresh ingredients deeply tied to mountain diets."
      ],
      content_html:
        "<p>Popularly known as Pahadi cuisine, the food traditions of Kumaon and Garhwal are known for their local ingredients, simple cooking methods and distinctive flavours.</p>" +
        "<p>From nutritious lentil preparations to millet-based breads and traditional sweets, every dish has a story connected with mountain life.</p>" +
        "<h3>What Makes Uttarakhand's Food Special?</h3>" +
        "<p>Traditional Pahadi cooking often uses ingredients that are locally grown or available in the region.</p>" +
        "<p>These include:</p>" +
        "<ul>" +
          "<li>Mandua (finger millet).</li>" +
          "<li>Jhangora (barnyard millet).</li>" +
          "<li>Bhatt (black soybean).</li>" +
          "<li>Gahat (horse gram).</li>" +
          "<li>Seasonal green vegetables.</li>" +
          "<li>Local pulses and herbs.</li>" +
        "</ul>" +
        "<p>These ingredients have traditionally been an important part of mountain diets.</p>" +
        "<h3>Popular Kumaoni Dishes</h3>" +
        "<p>Kumaon has a rich culinary heritage. Some popular dishes include:</p>" +
        "<ul>" +
          "<li><strong>Aloo Ke Gutke:</strong> A traditional potato preparation cooked with local spices.</li>" +
          "<li><strong>Bhatt Ki Churkani:</strong> A flavourful dish made using black soybeans.</li>" +
          "<li><strong>Gahat Ki Dal:</strong> A traditional horse gram preparation enjoyed in many Kumaoni households.</li>" +
          "<li><strong>Kafuli:</strong> A nutritious preparation made with leafy greens.</li>" +
          "<li><strong>Bal Mithai:</strong> A famous sweet associated with Almora and the Kumaon region.</li>" +
        "</ul>" +
        "<h3>Traditional Garhwali Food</h3>" +
        "<p>Garhwal also has its own distinctive food traditions.</p>" +
        "<p>Some well-known dishes include:</p>" +
        "<ul>" +
          "<li><strong>Chainsoo:</strong> A traditional preparation made from roasted black gram.</li>" +
          "<li><strong>Phaanu:</strong> A lentil-based dish prepared in different regional styles.</li>" +
          "<li><strong>Kafuli:</strong> A popular green vegetable preparation found in the region.</li>" +
          "<li><strong>Mandua Roti:</strong> A traditional flatbread made using finger millet flour.</li>" +
          "<li><strong>Jhangora Ki Kheer:</strong> A sweet dish prepared using barnyard millet.</li>" +
        "</ul>" +
        "<h3>Food and Mountain Lifestyle</h3>" +
        "<p>Traditional mountain food is closely connected with farming seasons, family traditions and local resources.</p>" +
        "<p>Many recipes are passed down through generations, with each household adding its own cooking style.</p>" +
        "<p>Food also plays an important role in local festivals, celebrations and community gatherings.</p>" +
        "<h3>Experience Pahadi Food During Your Stay</h3>" +
        "<p>Travelling through Uttarakhand gives you an opportunity to explore regional food beyond regular restaurant menus.</p>" +
        "<p>During a village stay, you may get the chance to enjoy home-cooked meals, learn about local ingredients and understand traditional cooking practices.</p>" +
        "<p>The experience depends on the destination, local hosts and seasonal availability.</p>" +
        "<h3>Taste the Real Flavours of Uttarakhand</h3>" +
        "<p>At Live Local Himalaya, we believe local food is an important part of understanding mountain culture.</p>" +
        "<p>Explore Uttarakhand through its traditional recipes, local communities and authentic food experiences.</p>" +
        "<p><strong>Plan a village stay and discover the traditional flavours of Uttarakhand.</strong></p>"
    },
    "himalaya-8154": {
      slug: "himalaya-8154",
      preserve_h1: true,
      exact_seo_title: true,
      h1: "Explore the Himalayas of Uttarakhand: A Journey Through Nature and Adventure",
      title: "Explore the Himalayas of Uttarakhand: A Journey Through Nature and Adventure",
      seo_title: "Explore Uttarakhand Himalayas | Trekking, Nature & Adventure",
      meta_description: "Discover the best of the Uttarakhand Himalayas, including trekking, village experiences, scenic valleys, rivers, forests and outdoor adventures.",
      category_label: "ADVENTURE • UTTARAKHAND HIMALAYAS",
      place: "Uttarakhand Himalayas",
      length: "Flexible",
      style: "Trekking, nature and adventure",
      headline: "Explore the Himalayas of Uttarakhand: A Journey Through Nature and Adventure",
      description: "If you love mountains, fresh air, beautiful landscapes and outdoor adventures, Uttarakhand is a destination worth exploring.",
      highlights: [
        "<strong>Rishikesh:</strong> Popular for the Ganga, yoga, rafting and adventure activities.",
        "<strong>Auli:</strong> Known for its mountain views, winter landscapes and skiing opportunities.",
        "<strong>Chopta:</strong> A peaceful destination surrounded by forests and mountain scenery.",
        "<strong>Valley of Flowers:</strong> Famous for seasonal alpine flowers and high-altitude landscapes.",
        "<strong>Har Ki Dun:</strong> A beautiful valley known for trekking and traditional mountain villages.",
        "<strong>Munsiyari:</strong> Offers impressive views of the Panchachuli mountain range."
      ],
      content_html:
        "<p>Located in the Indian Himalayan region, Uttarakhand offers a variety of experiences for different kinds of travellers.</p>" +
        "<p>Whether you enjoy trekking through mountain trails, exploring peaceful villages, discovering local traditions or simply spending time surrounded by nature, the state has something special to offer.</p>" +
        "<h3>Discover Beautiful Himalayan Destinations</h3>" +
        "<p>Uttarakhand has many destinations known for their natural beauty and cultural importance.</p>" +
        "<ul>" +
          "<li><strong>Rishikesh:</strong> Popular for the Ganga, yoga, rafting and adventure activities.</li>" +
          "<li><strong>Auli:</strong> Known for its mountain views, winter landscapes and skiing opportunities.</li>" +
          "<li><strong>Chopta:</strong> A peaceful destination surrounded by forests and mountain scenery.</li>" +
          "<li><strong>Valley of Flowers:</strong> Famous for seasonal alpine flowers and high-altitude landscapes.</li>" +
          "<li><strong>Har Ki Dun:</strong> A beautiful valley known for trekking and traditional mountain villages.</li>" +
          "<li><strong>Munsiyari:</strong> Offers impressive views of the Panchachuli mountain range.</li>" +
        "</ul>" +
        "<p>Each destination offers a different way to experience the Himalayas.</p>" +
        "<h3>Adventure Activities in Uttarakhand</h3>" +
        "<p>The region is popular among travellers who enjoy outdoor activities.</p>" +
        "<p>Depending on the destination and season, you can explore:</p>" +
        "<ul>" +
          "<li>Trekking and hiking.</li>" +
          "<li>River rafting.</li>" +
          "<li>Camping.</li>" +
          "<li>Rock climbing.</li>" +
          "<li>Paragliding at suitable locations.</li>" +
          "<li>Nature walks and birdwatching.</li>" +
          "<li>Mountain photography.</li>" +
        "</ul>" +
        "<p>Always choose authorised operators and check weather, safety requirements and local permissions before participating.</p>" +
        "<h3>Experience the Local Side of the Mountains</h3>" +
        "<p>A Himalayan journey does not have to be limited to famous tourist spots.</p>" +
        "<p>Traditional villages offer opportunities to experience local lifestyles, regional food, agricultural practices and cultural traditions.</p>" +
        "<p>You can explore village paths, meet local residents, discover traditional architecture and enjoy the slower rhythm of mountain life.</p>" +
        "<h3>When Should You Visit?</h3>" +
        "<p>Uttarakhand offers different experiences throughout the year.</p>" +
        "<ul>" +
          "<li><strong>Spring:</strong> Pleasant weather and seasonal flowers in many regions.</li>" +
          "<li><strong>Summer:</strong> Suitable for exploring many mountain destinations and trekking routes.</li>" +
          "<li><strong>Monsoon:</strong> Lush green landscapes, but heavy rainfall and landslides can affect travel.</li>" +
          "<li><strong>Autumn:</strong> Often offers clear mountain views and favourable conditions in many areas.</li>" +
          "<li><strong>Winter:</strong> Snow experiences in selected destinations, depending on weather and accessibility.</li>" +
        "</ul>" +
        "<p>Always check current conditions before travelling.</p>" +
        "<h3>Travel Responsibly in the Himalayas</h3>" +
        "<p>Mountain environments are sensitive. Respect local traditions, avoid plastic waste, follow trekking guidelines and support local businesses wherever possible.</p>" +
        "<p>Responsible travel helps protect the landscapes and communities that make Uttarakhand special.</p>" +
        "<h3>Your Himalayan Journey Starts Here</h3>" +
        "<p>At Live Local Himalaya, we want to help travellers discover Uttarakhand through nature, adventure, local culture and meaningful experiences.</p>" +
        "<p>Whether you are planning a short mountain escape or a longer village stay, there is always something new to discover.</p>" +
        "<p><strong>Start planning your Uttarakhand Himalayan journey with Live Local Himalaya.</strong></p>"
    },
    "why-we-started-live-local-himalaya-5241": {
      slug: "why-we-started-live-local-himalaya-5241",
      preserve_h1: true,
      exact_seo_title: true,
      h1: "Why We Started Live Local Himalaya: A Love for Mountains and Local Life",
      title: "Why We Started Live Local Himalaya: A Love for Mountains and Local Life",
      seo_title: "Our Story | Why We Started Live Local Himalaya",
      meta_description: "Discover the idea behind Live Local Himalaya and our vision to connect travellers with Uttarakhand's local communities, culture, nature and village experiences.",
      category_label: "OUR STORY • LIVE LOCAL HIMALAYA",
      place: "Uttarakhand Himalayas",
      length: "Flexible",
      style: "Slow travel and local life",
      headline: "Why We Started Live Local Himalaya: A Love for Mountains and Local Life",
      description: "The Himalayas are more than a travel destination. They are a place of natural beauty, culture, traditions and everyday stories.",
      highlights: [
        "Explore traditional Himalayan villages.",
        "Enjoy regional food and local hospitality.",
        "Discover local customs and traditions.",
        "Walk through forests and mountain trails.",
        "Learn about everyday life in the mountains.",
        "Support local hosts and community businesses."
      ],
      content_html:
        "<p>For many travellers, a mountain holiday means visiting popular viewpoints, taking photographs and returning home. But there is another side of the Himalayas that deserves to be discovered.</p>" +
        "<p>It is the side of traditional villages, local food, community life, peaceful nature trails and the people who make these mountains their home.</p>" +
        "<p>This is the idea behind Live Local Himalaya.</p>" +
        "<h3>Our Vision: Experience More Than Just Destinations</h3>" +
        "<p>We believe travel should be about experiencing a place, not simply ticking destinations off a list.</p>" +
        "<p>Uttarakhand has countless beautiful locations, but its real charm also lies in its villages, local traditions, mountain lifestyles and natural surroundings.</p>" +
        "<p>We want to help travellers discover these experiences at a slower and more meaningful pace.</p>" +
        "<h3>Connecting Travellers With Local Life</h3>" +
        "<p>Local communities are an important part of the Himalayan experience.</p>" +
        "<p>Through local stays and cultural experiences, travellers can get opportunities to:</p>" +
        "<ul>" +
          "<li>Explore traditional Himalayan villages.</li>" +
          "<li>Enjoy regional food and local hospitality.</li>" +
          "<li>Discover local customs and traditions.</li>" +
          "<li>Walk through forests and mountain trails.</li>" +
          "<li>Learn about everyday life in the mountains.</li>" +
          "<li>Support local hosts and community businesses.</li>" +
        "</ul>" +
        "<p>Every experience depends on the destination and the arrangements available.</p>" +
        "<h3>Making Space for Slow Travel</h3>" +
        "<p>Not every mountain journey needs to be rushed.</p>" +
        "<p>Some people want a weekend escape, while others want to spend 15, 20 or 30 days in a peaceful mountain environment.</p>" +
        "<p>We believe longer stays can create opportunities to understand a destination more deeply.</p>" +
        "<p>For remote workers, nature lovers and slow travellers, a village stay can offer a different rhythm of life, subject to practical needs such as internet connectivity, accommodation and accessibility.</p>" +
        "<h3>Nature, Culture and Adventure</h3>" +
        "<p>Our vision brings together different ways of experiencing Uttarakhand:</p>" +
        "<ul>" +
          "<li>Nature walks and forest trails.</li>" +
          "<li>Trekking and hiking experiences.</li>" +
          "<li>Stargazing and peaceful mountain evenings.</li>" +
          "<li>Traditional village stays.</li>" +
          "<li>Local food and cultural experiences.</li>" +
          "<li>Outdoor adventures at suitable destinations.</li>" +
          "<li>Longer mountain stays for remote workers.</li>" +
        "</ul>" +
        "<h3>Responsible Travel Matters</h3>" +
        "<p>The Himalayas are beautiful but environmentally sensitive.</p>" +
        "<p>We encourage travellers to respect local communities, protect natural surroundings, follow local guidelines and travel responsibly.</p>" +
        "<p>We also believe local experiences should be shared with respect for the people, traditions and places involved.</p>" +
        "<h3>Experience the Himalayas. Live the Local Life.</h3>" +
        "<p>Live Local Himalaya is built around a simple idea: discover the mountains through the people, culture and nature that make them special.</p>" +
        "<p>We invite you to explore Uttarakhand beyond ordinary sightseeing and experience a more meaningful connection with the Himalayas.</p>" +
        "<p><strong>Join us in discovering the local side of Uttarakhand. Your Himalayan journey starts here.</strong></p>"
    },
    "stay-in-local-villages": {
      slug: "stay-in-local-villages",
      preserve_h1: true,
      exact_seo_title: true,
      h1: "Stay in Local Villages of Uttarakhand: Experience the Real Himalayan Life",
      title: "Stay in Local Villages of Uttarakhand: Experience the Real Himalayan Life",
      seo_title: "Village Stays in Uttarakhand | Experience Local Himalayan Life",
      meta_description: "Discover village stays in Uttarakhand, traditional homestays, local food, mountain culture, nature walks and peaceful Himalayan surroundings.",
      category_label: "VILLAGE LIFE • UTTARAKHAND",
      featured_image_url: "images/pexels-deekshyant-134459764-10778690.jpg",
      featured_image_alt: "Stay in Local Villages of Uttarakhand",
      gallery: [
        "images/pexels-dxaxoxfz-16153351.jpg",
        "images/pexels-llizzk-18276996.jpg"
      ],
      place: "Kumaon & Garhwal, Uttarakhand",
      length: "Flexible (2–30 nights)",
      style: "Village homestay",
      headline: "Stay in Local Villages of Uttarakhand: Experience the Real Himalayan Life",
      description: "Imagine waking up to fresh mountain air, hearing birds in the morning and enjoying a home-cooked breakfast surrounded by beautiful Himalayan landscapes.",
      highlights: [
        "<strong>Traditional Homestays:</strong> Experience local hospitality and stay in a family-run or locally managed property.",
        "<strong>Village Walks:</strong> Explore traditional houses, terraced fields, narrow paths and surrounding landscapes.",
        "<strong>Local Food:</strong> Enjoy regional dishes prepared with locally available ingredients.",
        "<strong>Nature Experiences:</strong> Discover nearby forests, mountain trails, rivers and scenic viewpoints.",
        "<strong>Cultural Connections:</strong> Learn about local traditions, festivals, farming practices and everyday life."
      ],
      content_html:
        "<p>A village stay in Uttarakhand offers an opportunity to experience a different side of mountain travel.</p>" +
        "<p>Instead of staying only in busy tourist towns, you can spend time in traditional villages, discover local food, explore nearby trails and understand the everyday lifestyle of mountain communities.</p>" +
        "<h3>Why Choose a Village Stay?</h3>" +
        "<p>A village stay gives you the chance to experience the Himalayas at a slower pace.</p>" +
        "<p>You can enjoy peaceful surroundings, meet local residents and discover the small details of mountain life that are often missed during a short sightseeing trip.</p>" +
        "<p>It is a wonderful option for nature lovers, couples, families, solo travellers and people looking for a quieter holiday.</p>" +
        "<h3>What Can You Experience?</h3>" +
        "<p>Depending on the village and accommodation, your stay may include:</p>" +
        "<ul>" +
          "<li><strong>Traditional Homestays:</strong> Experience local hospitality and stay in a family-run or locally managed property.</li>" +
          "<li><strong>Village Walks:</strong> Explore traditional houses, terraced fields, narrow paths and surrounding landscapes.</li>" +
          "<li><strong>Local Food:</strong> Enjoy regional dishes prepared with locally available ingredients.</li>" +
          "<li><strong>Nature Experiences:</strong> Discover nearby forests, mountain trails, rivers and scenic viewpoints.</li>" +
          "<li><strong>Cultural Connections:</strong> Learn about local traditions, festivals, farming practices and everyday life.</li>" +
        "</ul>" +
        "<h3>Village Stays Across Uttarakhand</h3>" +
        "<p>Uttarakhand has many beautiful regions where travellers can explore village life.</p>" +
        "<ul>" +
          "<li><strong>Kumaon:</strong> Discover traditional villages, forest landscapes and regional food around destinations such as Almora, Binsar and Mukteshwar.</li>" +
          "<li><strong>Garhwal:</strong> Explore mountain communities and traditional lifestyles in regions around Tehri, Uttarkashi and Chamoli.</li>" +
          "<li><strong>Pithoragarh Region:</strong> Discover beautiful mountain landscapes and village culture in the eastern Kumaon Himalayas.</li>" +
          "<li><strong>Har Ki Dun Region:</strong> Experience the distinctive mountain landscape and traditional settlements of the Govind Pashu Vihar region, subject to route and seasonal access.</li>" +
        "</ul>" +
        "<p>The experience varies by location, season and local arrangements.</p>" +
        "<h3>A Perfect Choice for Longer Stays</h3>" +
        "<p>Village stays are not only for weekend travellers.</p>" +
        "<p>If you enjoy remote working or slow travel, spending 15, 20 or 30 days in a peaceful mountain location can offer a refreshing change.</p>" +
        "<p>Before booking, check internet connectivity, mobile network coverage, workspace, electricity backup, food arrangements and accessibility.</p>" +
        "<h3>How to Be a Responsible Guest</h3>" +
        "<p>Remember that a village is someone's home and community.</p>" +
        "<ul>" +
          "<li>Respect local customs and traditions.</li>" +
          "<li>Ask permission before photographing people.</li>" +
          "<li>Keep your surroundings clean.</li>" +
          "<li>Avoid unnecessary noise.</li>" +
          "<li>Support local hosts and businesses.</li>" +
          "<li>Respect private property and community spaces.</li>" +
        "</ul>" +
        "<h3>Find Your Place in the Mountains</h3>" +
        "<p>At Live Local Himalaya, we want to make it easier for travellers to discover Uttarakhand through local stays, nature and meaningful cultural experiences.</p>" +
        "<p>Come for the mountain views, stay for the local life and take home memories beyond ordinary tourism.</p>" +
        "<p><strong>Explore village stays in Uttarakhand with Live Local Himalaya and plan your next mountain escape.</strong></p>"
    }
  };

  function getCuratedPost(slug) {
    if (!window.LLH_DEFAULT_BLOGS || !Array.isArray(window.LLH_DEFAULT_BLOGS)) return null;
    var cleanSlug = String(slug || "").toLowerCase().trim();
    return window.LLH_DEFAULT_BLOGS.find(function (p) {
      return String(p.slug || "").toLowerCase() === cleanSlug || String(p.id || "").toLowerCase() === cleanSlug;
    }) || null;
  }

  function getLocalPost(slug) {
    try {
      var saved = localStorage.getItem("llh-blogs-store");
      if (saved) {
        var parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          var cleanSlug = String(slug || "").toLowerCase().trim();
          return parsed.find(function (p) {
            return String(p.slug || "").toLowerCase() === cleanSlug || String(p.id || "").toLowerCase() === cleanSlug;
          });
        }
      }
    } catch (e) {}
    return null;
  }

  async function getSupabasePost(slug) {
    if (!window.supabase || !window.HIMALAYA_SUPABASE_URL || !window.HIMALAYA_SUPABASE_PUBLISHABLE_KEY) {
      return null;
    }

    var client = window.supabase.createClient(window.HIMALAYA_SUPABASE_URL, window.HIMALAYA_SUPABASE_PUBLISHABLE_KEY);
    var result = await client
      .from("blog_posts")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .is("deleted_at", null)
      .maybeSingle();

    if (result.error) throw result.error;
    return result.data || null;
  }

  async function getApiPost(slug) {
    try {
      var res = await fetch("api/blogs.php?slug=" + encodeURIComponent(slug), {
        headers: { Accept: "application/json" },
        cache: "no-store"
      });
      if (!res.ok) return null;
      var data = await res.json();
      return data && data.post ? data.post : null;
    } catch (e) {
      return null;
    }
  }

  function renderPost(post) {
    var mainTitle = post.h1 || post.title || "Local Story";
    if (typeof mainTitle === "string" && !post.preserve_h1) {
      mainTitle = mainTitle.replace(/\bHIMALAYA\s+FOOD\b/gi, "LOCAL FOOD")
                           .replace(/\bHIMALAYAN\s+FOOD\b/gi, "LOCAL FOOD")
                           .replace(/\bHIMALAYAS?\b/gi, "LOCAL");
    }
    var seoTitle = post.seo_title || mainTitle;
    document.title = post.exact_seo_title ? seoTitle : (seoTitle + " | Live Local Himalaya");

    // 1. FIRST: H1 in Hero section
    setText("article-h1", mainTitle);

    var rawCategory = (post.category_label || post.category || "VILLAGE LIFE").toUpperCase();
    rawCategory = rawCategory.replace(/\bHIMALAYAS?\b/gi, "LOCAL");
    setText("article-kicker", "LIVE LOCAL HIMALAYA");
    setText("article-category", rawCategory);

    // Meta details (Place / date / duration)
    var metaText = post.meta;
    if (!metaText) {
      var dateVal = post.published_at || post.created_at;
      var dateStr = dateVal ? new Date(dateVal + (dateVal.length === 10 ? "T12:00:00" : "")).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }) : "";
      metaText = (post.place || "Himalayan Valley") + (dateStr ? " · " + dateStr : "");
    }
    setText("article-meta", metaText);

    // Hero background image
    var heroImg = document.getElementById("article-hero-image");
    var mainImgUrl = post.featured_image_url || post.image_url || "images/pexels-deekshyant-134459764-10778690.jpg";
    if (heroImg) {
      heroImg.src = mainImgUrl;
      heroImg.alt = post.featured_image_alt || mainTitle;
    }

    // 2. SECOND: Headline / Title (H2)
    var headlineText = post.headline || ("Discovering " + mainTitle);
    setText("article-headline", headlineText);

    // 3. THIRD: Description (Lead paragraph)
    var descText = post.description || post.excerpt || "Explore the authentic quiet rhythm of Himalayan village life, home-cooked local meals, and peaceful mountain trails.";
    setText("article-description", descText);

    // 4. FOURTH: Images side-by-side (2 images, bounded, not full length)
    var gallery1 = document.getElementById("article-gallery-1");
    var gallery2 = document.getElementById("article-gallery-2");
    var galleryArr = post.gallery || [];
    
    // Pick 2 suitable side-by-side images
    var img1 = galleryArr[0] || "images/pexels-dxaxoxfz-16153351.jpg";
    var img2 = galleryArr[1] || "images/pexels-llizzk-18276996.jpg";
    
    if (gallery1) {
      gallery1.src = img1;
      gallery1.alt = mainTitle + " view 1";
    }
    if (gallery2) {
      gallery2.src = img2;
      gallery2.alt = mainTitle + " view 2";
    }

    // 5. FIFTH: What you'll experience highlights
    var highlightsList = document.getElementById("article-highlights");
    var highlightsSection = document.getElementById("article-highlights-section");
    var rawHighlights = post.highlights;
    if (Array.isArray(rawHighlights) && rawHighlights.length > 0) {
      if (highlightsList) {
        highlightsList.innerHTML = rawHighlights.map(function (item) {
          return "<li><span>" + item + "</span></li>";
        }).join("");
      }
      if (highlightsSection) highlightsSection.hidden = false;
    } else if (highlightsList) {
      highlightsList.innerHTML = 
        "<li>A warm welcome from people who know the place by heart</li>" +
        "<li>Slow village walks and time to explore at your own pace</li>" +
        "<li>Home-cooked local food and stories shared over tea</li>";
    }

    // 6. SIXTH: Full article body content
    var bodyDiv = document.getElementById("article-body");
    if (bodyDiv) {
      bodyDiv.innerHTML = "";
      var rawContent = post.content_html || post.content;
      if (rawContent) {
        if (window.DOMPurify) {
          bodyDiv.innerHTML = DOMPurify.sanitize(rawContent, { USE_PROFILES: { html: true } });
        } else if (/<[a-z][\s\S]*>/i.test(rawContent)) {
          bodyDiv.innerHTML = rawContent;
        } else {
          String(rawContent).split(/\n\s*\n/).forEach(function (paragraph) {
            var val = paragraph.trim();
            if (!val) return;
            var p = document.createElement("p");
            p.textContent = val;
            bodyDiv.appendChild(p);
          });
        }
      }
    }

    // 7. Right sticky plan card
    setText("article-plan-title", "Ask for a quote");
    setText("article-place", post.place || "Kumaon, Uttarakhand");
    setText("article-length", post.length || "2 nights");
    setText("article-style", post.style || "Village homestay");

    // SEO updates
    var metaDesc = post.meta_description || post.description || post.excerpt || "";
    if (post.slug) {
      var canonical = window.location.origin + "/blog-details.html?slug=" + encodeURIComponent(post.slug);
      setMeta('link[rel="canonical"]', "href", canonical);
      setMeta('meta[property="og:url"]', "content", canonical);
    }
    setMeta('meta[name="description"]', "content", metaDesc);
    setMeta('meta[property="og:title"]', "content", seoTitle);
    setMeta('meta[property="og:description"]', "content", metaDesc);
    setMeta('meta[name="twitter:title"]', "content", seoTitle);
    setMeta('meta[name="twitter:description"]', "content", metaDesc);
  }

  async function start() {
    var pathMatch = window.location.pathname.match(/^\/blog\/([^/]+)\/?$/);
    var slug = param("slug") || (pathMatch ? decodeURIComponent(pathMatch[1]) : "");

    // If no slug, check if title was passed in query params
    if (!slug) {
      var queryTitle = param("title");
      if (queryTitle) {
        slug = queryTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      }
    }

    // Default to 'stay-in-local-villages' if completely empty
    if (!slug) {
      slug = "stay-in-local-villages";
    }

    // 0. Check explicit blog overrides (preserve Supabase featured image if available)
    var overrideKey = String(slug || "").toLowerCase().trim();
    if (BLOG_OVERRIDES[overrideKey]) {
      var overridePost = BLOG_OVERRIDES[overrideKey];
      var merged = Object.assign({}, overridePost);
      try {
        var existingSb = await getSupabasePost(slug);
        if (existingSb && existingSb.featured_image_url) {
          merged.featured_image_url = existingSb.featured_image_url;
        }
      } catch (e) {}
      renderPost(merged);
      return;
    }

    // 1. Try curated local dataset
    var curated = getCuratedPost(slug);
    if (curated) {
      renderPost(curated);
      return;
    }

    // 2. Try Supabase
    try {
      var supabasePost = await getSupabasePost(slug);
      if (supabasePost) {
        renderPost(supabasePost);
        return;
      }
    } catch (e) {}

    // 3. Try localStorage
    var localPost = getLocalPost(slug);
    if (localPost && (!localPost.status || localPost.status === "published")) {
      renderPost(localPost);
      return;
    }

    // 4. Try API
    try {
      var apiPost = await getApiPost(slug);
      if (apiPost) {
        renderPost(apiPost);
        return;
      }
    } catch (e) {}

    // Fallback to first curated post
    if (window.LLH_DEFAULT_BLOGS && window.LLH_DEFAULT_BLOGS.length > 0) {
      renderPost(window.LLH_DEFAULT_BLOGS[0]);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
