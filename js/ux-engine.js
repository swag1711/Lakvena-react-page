/**
 * Lakvena Collections - World-Class UX Engine
 * Instant Search Modal, Cart State, Mobile Tap Overlays, & 3D Parallax Tilt Engine
 */

(function ($) {
  'use strict';

  // Complete Product Catalog for Instant Live Search (26 Real Products)
  var catalog = [
    { id: 1, title: 'Lakvena Ruby & Emerald Kundan Antique Jhumkas', category: 'Antique Jhumka', price: '24ct Gold Finish', badge: 'Best Seller', img: 'images/product-jhumka-ruby-emerald.jpg', tag: 'jhumka antique ruby emerald' },
    { id: 2, title: 'Lakvena Royal Peacock Multi-Tier Jhumka Earrings', category: 'Peacock Jhumka', price: '24ct Gold Finish', badge: 'New Arrival', img: 'images/product-jhumka-peacock.jpg', tag: 'jhumka peacock ear drop' },
    { id: 3, title: 'Lakvena Emerald Green Beaded Royal Long Haram', category: '1-Gram Gold Haram', price: '24ct Gold Finish', badge: '24ct Finish', img: 'images/product-haram-emerald-green.jpg', tag: 'haram emerald green long necklace' },
    { id: 4, title: 'Lakvena Teal Blue Beaded Peacock Kundan Haram', category: '1-Gram Gold Haram', price: '24ct Gold Finish', badge: 'Exclusive', img: 'images/product-haram-teal-blue.jpg', tag: 'haram teal blue peacock' },
    { id: 5, title: 'Lakvena Ruby Red Beaded Floral Kundan Haram', category: '1-Gram Gold Haram', price: '24ct Gold Finish', badge: 'Bridal Special', img: 'images/product-haram-ruby-red.jpg', tag: 'haram ruby red long necklace' },
    { id: 6, title: 'Lakvena Emerald Kundan Pendant Gold Chain', category: 'Kundan Chain', price: '24ct Gold Finish', badge: 'Daily Glam', img: 'images/product-chain-emerald-pendant.jpg', tag: 'chain emerald pendant' },
    { id: 7, title: 'Lakvena Divine Chakra-Lotus-Kalash Charm Chain', category: 'Kundan Chain', price: '24ct Gold Finish', badge: 'Heritage', img: 'images/product-chain-divine-charms.jpg', tag: 'chain lotus chakra kalash' },
    { id: 8, title: 'Lakvena Peacock Kundan Pearl Pendant Chain', category: 'Kundan Chain', price: '24ct Gold Finish', badge: 'Trending', img: 'images/product-chain-peacock-pendant.jpg', tag: 'chain peacock pearl' },
    { id: 9, title: 'Lakvena Grand Ruby & Kundan Bridal Necklace Set', category: 'Royal Bridal Set', price: '24ct Gold Finish', badge: 'Royal Bridal', img: 'images/product-set-ruby-kundan-bridal.jpg', tag: 'set bridal ruby kundan necklace' },
    { id: 10, title: 'Lakvena Antique Temple Goddess Lakshmi Haram Set', category: 'Temple Gold Set', price: '24ct Gold Finish', badge: 'Temple Gold', img: 'images/product-set-temple-lakshmi.jpg', tag: 'temple haram lakshmi set' },
    { id: 11, title: 'Lakvena Multi-Strand Ruby Beaded Lakshmi Pendant Necklace', category: 'Temple Classic', price: '24ct Gold Finish', badge: 'Temple Classic', img: 'images/product-necklace-ruby-lakshmi-pendant.jpg', tag: 'necklace ruby lakshmi temple' },
    { id: 12, title: 'Lakvena Ruby Kemp Haram with Matching Maang Tikka', category: 'Bridal Haram Set', price: '24ct Gold Finish', badge: 'Bridal Set', img: 'images/product-set-ruby-kemp-tikka-haram.jpg', tag: 'haram tikka ruby kemp set' },
    { id: 13, title: 'Lakvena Bird Motif Gold Necklace Set with Earrings', category: 'Heritage Necklace Set', price: '24ct Gold Finish', badge: 'Heritage', img: 'images/product-set-bird-peacock-necklace.jpg', tag: 'necklace set bird peacock' },
    { id: 14, title: 'Lakvena Royal Ruby Emerald Kundan Grand Bridal Choker Set', category: 'Royal Bridal Set', price: '24ct Gold Finish', badge: 'Bridal Choker', img: 'images/product-set-ruby-emerald-kemp-grand-choker.jpg', tag: 'choker set ruby emerald bridal' },
    { id: 15, title: 'Lakvena Crescent Moon Ruby Kemp Gold Necklace Set', category: 'Kundan Classic', price: '24ct Gold Finish', badge: 'New Arrival', img: 'images/product-set-crescent-ruby-kemp-necklace.jpg', tag: 'necklace set crescent moon ruby' },
    { id: 16, title: 'Lakvena Royal Gajah Elephant Hasli Collar Necklace with Jhumka', category: 'Temple Classic', price: '24ct Gold Finish', badge: 'Heritage Hasli', img: 'images/product-necklace-royal-gajah-elephant-hasli.jpg', tag: 'necklace hasli elephant jhumka temple' },
    { id: 17, title: 'Lakvena Royal Floral Emerald & Ruby Kundan Necklace Set', category: 'Kundan Set', price: '₹593', badge: '₹593 Special', img: 'images/product-set-kundan-necklace-593.jpg', tag: 'necklace set kundan floral 593 offer' },
    { id: 18, title: 'Lakvena Minimalist Solitaire Clover Flower Gold Bracelet', category: 'Bracelets', price: '24ct Gold Finish', badge: 'New Arrival', img: 'images/product-bracelet-clover-flower-gold.jpg', tag: 'bracelet clover flower gold chain' },
    { id: 19, title: 'Lakvena Multi-Color Heart Charm Dual Chain Gold Bracelet', category: 'Bracelets', price: '24ct Gold Finish', badge: 'Trending', img: 'images/product-bracelet-multicolor-heart-charms.jpg', tag: 'bracelet heart charms multicolor' },
    { id: 20, title: 'Lakvena Royal Paisley Floral Kundan Vanki Armlet Set', category: 'Kundan Classic', price: '24ct Gold Finish', badge: 'Heritage Vanki', img: 'images/product-vanki-paisley-kundan-set.jpg', tag: 'vanki armlet ear cuff paisley kundan' },
    { id: 21, title: 'Lakvena Circular Solitaire Halo Kundan Gold Choker Set', category: 'Kundan Set', price: '24ct Gold Finish', badge: 'New Arrival', img: 'images/product-set-halo-circular-solitaire.jpg', tag: 'choker set halo solitaire kundan' },
    { id: 22, title: 'Lakvena Multi-Tier Peacock Spiral Kundan Jhumka Earrings', category: 'Peacock Jhumka', price: '24ct Gold Finish', badge: 'New Arrival', img: 'images/product-jhumka-peacock-multitier-spiral.jpg', tag: 'jhumka peacock spiral multitier' },
    { id: 23, title: 'Lakvena Temple Lakshmi Coin Antique Gold Bangles Pair', category: 'Temple Gold Set', price: '24ct Gold Finish', badge: 'Temple Collection', img: 'images/product-bangles-temple-lakshmi-coin-pair.jpg', tag: 'bangles temple lakshmi coin kada pair' },
    { id: 24, title: 'Lakvena Delicate Solitaire Floral & Oval Kundan Gold Choker Set', category: 'Kundan Set', price: '24ct Gold Finish', badge: 'New Arrival', img: 'images/product-set-delicate-floral-oval-kundan.jpg', tag: 'choker set oval solitaire kundan floral' },
    { id: 25, title: 'Lakvena Midnight Edition Peacock Multi-Tier Spiral Jhumka Earrings', category: 'Peacock Jhumka', price: '24ct Gold Finish', badge: 'Midnight Edition', img: 'images/product-jhumka-peacock-spiral-black.jpg', tag: 'jhumka peacock spiral midnight black' },
    { id: 26, title: 'Lakvena Midnight Edition Rose Pink Crystal Teardrop Gold Choker Set', category: 'Kundan Set', price: '24ct Gold Finish', badge: 'Midnight Edition', img: 'images/product-set-rose-pink-crystal-teardrop.jpg', tag: 'choker set rose pink crystal teardrop midnight black' },
    { id: 74, title: 'Lakvena Antique Goddess Lakshmi Temple Long Jhumkas', category: 'Antique Jhumka', price: '24ct Gold Finish', badge: 'Temple Special', img: 'images/product-jhumka-lakshmi-emerald-ruby-antique.jpg', tag: 'jhumka lakshmi antique temple coin emerald ruby' },
    { id: 75, title: 'Lakvena Floral Leaf Vine Ear Cuff with Pearl Drop', category: 'Ear Cuffs', price: '24ct Gold Finish', badge: 'New Arrival', img: 'images/product-earcuff-ruby-emerald-vine-pearl.jpg', tag: 'ear cuff vanki vine ruby emerald pearl leaf' },
    { id: 76, title: 'Lakvena Floral Crescent Ruby Kemp Chandbali Earrings', category: 'Chandbali', price: '24ct Gold Finish', badge: 'Trending', img: 'images/product-chandbali-ruby-kemp-pearl-cluster.jpg', tag: 'chandbali ruby kemp floral crescent pearl' },
    { id: 77, title: 'Lakvena Royal Emerald & Ruby Halo Chandbali Earrings', category: 'Chandbali', price: '24ct Gold Finish', badge: 'Royal Bridal', img: 'images/product-chandbali-emerald-ruby-flower-pearl.jpg', tag: 'chandbali emerald ruby halo floral pearl' },
    { id: 78, title: 'Lakvena Royal Peacock Crescent Chandbali with Triple Jhumka Drops', category: 'Peacock Chandbali', price: '24ct Gold Finish', badge: 'Exclusive', img: 'images/product-chandbali-peacock-triple-jhumka-ruby.jpg', tag: 'chandbali peacock triple jhumka ruby emerald pearl' },
    { id: 79, title: 'Lakvena Royal Crescent Peacock Chandbali Jhumka Earrings', category: 'Peacock Chandbali', price: '24ct Gold Finish', badge: 'New Arrival', img: 'images/product-chandbali-peacock-crescent-jhumka.jpg', tag: 'chandbali peacock crescent jhumka emerald ruby cz pearl' },
    { id: 80, title: 'Lakvena Solitaire Emerald-Cut CZ Cage Jhumka Earrings', category: 'Solitaire Jhumka', price: '24ct Gold Finish', badge: 'Trending', img: 'images/product-jhumka-solitaire-emerald-cut-cz-cage.jpg', tag: 'jhumka solitaire emerald cut cz cage gold pearl' },
    { id: 81, title: 'Lakvena Sunburst Ruby & Emerald Square Floral Mesh Chain Necklace Set', category: 'Kundan Set', price: '24ct Gold Finish', badge: 'Royal Bridal', img: 'images/product-set-ruby-emerald-square-floral-mesh.jpg', tag: 'necklace set sunburst ruby emerald square floral mesh chain' },
    { id: 82, title: 'Lakvena Cute Trendy Non-Piercing CZ Stone Nose Pin', category: 'Nose Pin', price: '₹26 Offer', badge: '₹26 Offer', img: 'images/product-nosepin-trendy-cz-stone-presson-set.jpg', tag: 'nose pin nose ring non piercing cz ruby emerald 26 offer everyday' },
    { id: 83, title: 'Lakvena Temple Sri Ram Parivar Antique Gold Chain Pendant Set', category: 'Temple Gold Set', price: '24ct Gold Finish', badge: 'Temple Gold', img: 'images/product-pendant-ram-parivar-temple-gold-chain.jpg', tag: 'pendant necklace ram parivar temple gold chain ruby emerald pearl' },
    { id: 84, title: 'Lakvena Grand Chandelier Crescent Ruby & Emerald Chandbali Earrings', category: 'Chandbali', price: '24ct Gold Finish', badge: 'Royal Bridal', img: 'images/product-chandbali-grand-chandelier-ruby-cz.jpg', tag: 'chandbali grand chandelier ruby emerald kemp cz pave floral' },
    { id: 85, title: 'Lakvena Royal Pink Teardrop Crystal 3-Tier Cage Jhumka Earrings', category: 'Tiered Jhumka', price: '24ct Gold Finish', badge: 'New Arrival', img: 'images/product-jhumka-pink-crystal-teardrop-cage.jpg', tag: 'jhumka pink crystal teardrop cage multitier pave pearl' },
    { id: 86, title: 'Lakvena Multi-Strand Pearl Chain Hanging Kemp & Enamel Gold Jhumkas', category: 'French Hook Jhumka', price: '24ct Gold Finish', badge: 'Exclusive', img: 'images/product-jhumka-pearl-chain-hanging-kemp-hook.jpg', tag: 'jhumka pearl chain hanging hook emerald ruby kemp enamel' },
    { id: 87, title: 'Lakvena Royal Elephant Motif CZ & Emerald Multi-Tier Jhumka Earrings', category: 'Elephant Jhumka', price: '24ct Gold Finish', badge: 'Exclusive', img: 'images/product-jhumka-royal-elephant-cz-emerald-multitier.jpg', tag: 'jhumka elephant motif cz emerald multitier royal pearl' },
    { id: 88, title: 'Lakvena Antique Temple Goddess Lakshmi Coin & Ruby Necklace Set', category: 'Temple Gold Set', price: '24ct Gold Finish', badge: 'Temple Gold', img: 'images/product-set-antique-temple-lakshmi-coin-ruby.jpg', tag: 'necklace set temple lakshmi coin ruby kemp antique gold' },
    { id: 89, title: 'Lakvena Goddess Lakshmi Medallion Triple Chain Necklace Set', category: 'Kundan Set', price: '24ct Gold Finish', badge: 'Royal Bridal', img: 'images/product-set-lakshmi-medallion-triple-chain-chandbali.jpg', tag: 'necklace set lakshmi medallion triple chain cz ruby emerald chandbali' },
    { id: 90, title: 'Lakvena French Hook Pearl String Emerald & Ruby Jhumka Earrings', category: 'French Hook Jhumka', price: '24ct Gold Finish', badge: 'New Arrival', img: 'images/product-jhumka-pearl-string-emerald-ruby-cabochon.jpg', tag: 'jhumka french hook pearl string emerald ruby cabochon' },
    { id: 91, title: 'Lakvena Peacock Feather S-Stud Ruby Lattice Multi-Tier Jhumka Earrings', category: 'Peacock Jhumka', price: '24ct Gold Finish', badge: 'Trending', img: 'images/product-jhumka-peacock-feather-ruby-lattice-multitier.jpg', tag: 'jhumka peacock feather s stud ruby lattice multitier pearl' },
    { id: 92, title: 'Lakvena Premium Pearl Cluster String Ruby & Emerald Kemp Jhumki Earrings', category: 'French Hook Jhumka', price: '24ct Gold Finish', badge: 'Bestseller', img: 'images/product-jhumki-premium-pearl-string-ruby-emerald.jpg', tag: 'jhumka jhumki premium pearl string ruby emerald kemp 1 gram gold' },
    { id: 93, title: 'Lakvena Antique Temple Gopuram Lakshmi Coral Pink & Gold Necklace & Jhumka Set', category: 'Temple Gold Set', price: '24ct Gold Finish', badge: 'Temple Gold', img: 'images/product-set-temple-gopuram-pink-lakshmi.jpg', tag: 'necklace set temple gopuram lakshmi coral pink gold jhumka peacock 1 gram gold' },
    { id: 94, title: 'Lakvena Regal Sapphire Blue & Solitaire CZ Bead Chain Necklace', category: 'CZ Solitaire', price: '24ct Gold Finish', badge: 'New Arrival', img: 'images/product-necklace-sapphire-blue-solitaire-bead.jpg', tag: 'necklace sapphire blue solitaire cz bead chain pearl drop gold micro plated' },
    { id: 95, title: 'Lakvena Marquise CZ Solitaire Floral Charm Necklace & Stud Set', category: 'CZ Solitaire Set', price: '24ct Gold Finish', badge: 'Trending', img: 'images/product-set-marquise-cz-floral-charm-necklace.jpg', tag: 'necklace set marquise cz solitaire floral charm stud earrings gold 1 gram' },
    { id: 96, title: 'Lakvena Antique Divine Lakshmi Shrine Temple Gold Necklace Set', category: 'Temple Gold Set', price: '24ct Gold Finish', badge: 'Temple Gold', img: 'images/product-set-antique-divine-lakshmi-shrine-temple.jpg', tag: 'necklace set divine lakshmi shrine temple gold antique ruby pearl drops' },
    { id: 97, title: 'Lakvena Grand CZ Oval Lakshmi Temple Haram & Stud Set', category: 'Temple Gold Haram', price: '24ct Gold Finish', badge: 'Bestseller', img: 'images/product-set-cz-oval-lakshmi-temple-haram.jpg', tag: 'necklace haram set cz oval lakshmi temple gold ruby emerald stud earrings' },
    { id: 98, title: 'Lakvena Royal CZ Framed Lakshmi Oval Medallion Necklace & Stud Set', category: 'CZ Solitaire Set', price: '24ct Gold Finish', badge: 'New Arrival', img: 'images/product-set-cz-framed-lakshmi-oval-medallion.jpg', tag: 'necklace set cz framed lakshmi oval medallion ruby emerald stud earrings' },
    { id: 99, title: 'Lakvena Antique Temple Lakshmi Medallion Choker & Stud Set', category: 'Temple Gold Set', price: '24ct Gold Finish', badge: 'Temple Gold', img: 'images/product-set-temple-lakshmi-medallion-choker.jpg', tag: 'necklace choker set temple lakshmi medallion ruby emerald kundan stud' },
    { id: 100, title: 'Lakvena Dual Kasu Coin Lakshmi Bridal Haram & Necklace Combo Set', category: 'Temple Gold Haram', price: '24ct Gold Finish', badge: 'Royal Bridal', img: 'images/product-set-dual-kasu-lakshmi-haram-combo.jpg', tag: 'necklace haram set dual kasu coin lakshmi bridal combo chandbali ruby emerald' },
    { id: 101, title: 'Lakvena Pave CZ Peacock Mandala Pendant & Chandelier Earring Set', category: 'CZ Solitaire Set', price: '24ct Gold Finish', badge: 'Trending', img: 'images/product-set-cz-peacock-mandala-purple-pendant.jpg', tag: 'necklace set cz peacock mandala amethyst purple pendant chandelier earrings' },
    { id: 102, title: 'Lakvena Grand Hasli Collar Temple Lakshmi Ruby Drop Necklace Set', category: 'Temple Gold Set', price: '24ct Gold Finish', badge: 'Bestseller', img: 'images/product-set-hasli-collar-temple-lakshmi-ruby-drop.jpg', tag: 'necklace set hasli collar temple lakshmi ruby drop chandelier earrings' },
    { id: 103, title: 'Lakvena Grand Temple Lakshmi Ruby Bead Fringe Choker Necklace & Earring Set', category: 'Temple Gold Set', price: '24ct Gold Finish', badge: 'Temple Gold', img: 'images/product-set-temple-lakshmi-ruby-bead-fringe-choker.jpg', tag: 'necklace set temple lakshmi ruby bead fringe choker jhumka earrings' },
    { id: 104, title: 'Lakvena Antique Temple Lakshmi & Peacock Emerald Bead Drop Haram & Jhumka Set', category: 'Temple Gold Haram', price: '24ct Gold Finish', badge: 'Royal Bridal', img: 'images/product-set-antique-lakshmi-emerald-bead-drop-haram.jpg', tag: 'necklace haram set antique lakshmi peacock emerald bead drop jhumka' },
    { id: 105, title: 'Lakvena Solitaire CZ & Ruby Mango Paisley Ganesha Temple Gold Charm Necklace Set', category: 'CZ Solitaire Set', price: '24ct Gold Finish', badge: 'Trending', img: 'images/product-set-cz-ruby-mango-paisley-ganesha.jpg', tag: 'necklace set solitaire cz ruby mango paisley ganesha temple gold charm' },
    { id: 106, title: 'Lakvena Royal 24ct Gold Leaf Lattice Wide Bangle Bracelet with Solitaire CZ Row', category: 'Bangles', price: '24ct Gold Finish', badge: 'New Arrival', img: 'images/product-bangle-leaf-lattice-cz-wide-gold.jpg', tag: 'bangle bracelet royal leaf lattice solitaire cz row wide gold cuff' },
    { id: 107, title: 'Lakvena Sleek Honeycomb Mesh Gold Open Cuff Bangle Bracelet', category: 'Bangles', price: '24ct Gold Finish', badge: 'Bestseller', img: 'images/product-bangle-honeycomb-mesh-open-cuff.jpg', tag: 'bangle bracelet sleek honeycomb mesh open cuff gold statement' },
    { id: 108, title: 'Lakvena Round Ruby & Emerald Floral Sunburst Pearl Stud Earrings', category: 'French Hook Jhumka', price: '24ct Gold Finish', badge: 'New Arrival', img: 'images/product-studs-ruby-emerald-sunburst-pearl.jpg', tag: 'earrings studs round ruby emerald floral sunburst pearl border' },
    { id: 109, title: 'Lakvena CZ & Ruby Temple Goddess Lakshmi Teardrop Collar Necklace Set', category: 'Temple Gold Set', price: '24ct Gold Finish', badge: 'Royal Bridal', img: 'images/product-set-cz-ruby-lakshmi-teardrop-collar.jpg', tag: 'necklace set collar cz ruby temple goddess lakshmi teardrop pearl drops' },
    { id: 110, title: 'Lakvena Emerald Cushion CZ Floral Choker & Earring Set', category: 'CZ Solitaire Set', price: '24ct Gold Finish', badge: 'Trending', img: 'images/product-set-emerald-cushion-cz-floral-choker.jpg', tag: 'necklace set choker emerald cushion cz floral pearl drop tassel' },
    { id: 111, title: 'Lakvena Emerald Band CZ & Ruby Mandala Medallion Necklace Set', category: 'CZ Solitaire Set', price: '24ct Gold Finish', badge: 'Bestseller', img: 'images/product-set-emerald-band-cz-ruby-mandala.jpg', tag: 'necklace set collar emerald band cz ruby mandala pendant pearl drop' },
    { id: 112, title: 'Lakvena Antique Temple Lakshmi Ruby Emerald Pearl Chandelier Earrings', category: 'French Hook Jhumka', price: '24ct Gold Finish', badge: 'Temple Gold', img: 'images/product-earrings-antique-lakshmi-ruby-emerald-pearl.jpg', tag: 'earrings temple lakshmi ruby emerald pearl tassel drop chandelier' }
  ];

  // 1. Inject Inline Search Dropdown into Header Navbar
  function ensureSearchDropdown() {
    var $container = $('.nav-center-search');
    if ($container.length === 0) return;

    if ($('#inlineSearchResultsDropdown').length === 0) {
      $container.append('<div id="inlineSearchResultsDropdown" class="header-search-dropdown"></div>');
    }
  }

  // 2. Render Inline Search Dropdown Results
  function renderInlineSearchResults(items) {
    ensureSearchDropdown();
    var $dropdown = $('#inlineSearchResultsDropdown');
    $dropdown.empty();

    if (items.length === 0) {
      $dropdown.html('<div class="text-center py-3 text-warning font-weight-bold" style="font-size: 13px;">No matching 1-gram gold jewellery found.</div>');
      $dropdown.addClass('active');
      return;
    }

    items.forEach(function (item) {
      var itemHtml = `
        <a href="product-single.html?id=${item.id}" class="header-search-dropdown-item">
          <img src="${item.img}" alt="${item.title}" class="header-search-dropdown-img">
          <div class="flex-grow-1 pr-2">
            <div class="header-search-dropdown-title">${item.title}</div>
            <div class="d-flex align-items-center justify-content-between">
              <span class="badge-gold-custom">${item.badge}</span>
              <span class="header-search-dropdown-price">${item.price}</span>
            </div>
          </div>
          <span class="icon-arrow-right text-warning ml-2" style="font-size: 14px;"></span>
        </a>
      `;
      $dropdown.append(itemHtml);
    });

    $dropdown.addClass('active');
  }

  function filterInlineSearch() {
    var query = $('#inlineSearchInput').val().toLowerCase().trim();
    if (!query) {
      $('#inlineSearchResultsDropdown').removeClass('active');
      return;
    }

    var filtered = catalog.filter(function (p) {
      return p.title.toLowerCase().includes(query) ||
             p.category.toLowerCase().includes(query) ||
             p.badge.toLowerCase().includes(query) ||
             p.tag.toLowerCase().includes(query);
    });

    renderInlineSearchResults(filtered);
  }

  // 3. Direct Inline Search Event Listeners
  $(document).on('input focus', '#inlineSearchInput', function () {
    filterInlineSearch();
  });

  $(document).on('click', function (e) {
    if (!$(e.target).closest('.nav-center-search').length) {
      $('#inlineSearchResultsDropdown').removeClass('active');
    }
  });

  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') {
      $('#inlineSearchResultsDropdown').removeClass('active');
    }
  });

  // 4. Toast Notification Manager
  window.showLakvenaToast = function (message) {
    var $toast = $('#lakvenaUxToast');
    if ($toast.length === 0) {
      $('body').append(`
        <div id="lakvenaUxToast" style="position: fixed; bottom: 30px; left: 50%; transform: translateX(-50%) translateY(100px); background: #0A0404; color: #FFD700; border: 2px solid #D4AF37; padding: 12px 24px; border-radius: 30px; font-weight: 700; font-size: 13.5px; z-index: 999999; box-shadow: 0 10px 30px rgba(0,0,0,0.5); opacity: 0; transition: all 0.4s ease;">
          <span class="icon-check-circle text-success mr-2"></span> <span id="toastMsgText"></span>
        </div>
      `);
      $toast = $('#lakvenaUxToast');
    }

    $('#toastMsgText').text(message);
    $toast.css({ opacity: 1, transform: 'translateX(-50%) translateY(0)' });

    setTimeout(function () {
      $toast.css({ opacity: 0, transform: 'translateX(-50%) translateY(100px)' });
    }, 2800);
  };

  // 5. Automatic Full Product Link & Image WhatsApp Message Generator
  function formatProductWhatsAppLink(element) {
    var $btn = $(element);
    var $card = $btn.closest('.product, .shop-item-card, .product-item, .col-md-4, .col-lg-3, .col-6');
    if (!$card.length) return;

    var card = $card[0];
    var singleLink = card.querySelector('a[href*="product-single.html"]');
    var prodUrl = singleLink ? singleLink.href : window.location.href;

    var imgEl = card.querySelector('img');
    var imgUrl = imgEl ? imgEl.src : '';

    var titleEl = card.querySelector('h3, .product-title, .title');
    var titleText = titleEl ? titleEl.innerText.replace(/\s+/g, ' ').trim() : (imgEl && imgEl.alt ? imgEl.alt.trim() : 'Lakvena Gold Jewellery');

    var finishEl = card.querySelector('.price-badge, .price');
    var finishText = finishEl ? finishEl.innerText.trim() : '24ct Gold Finish';

    var waMessage = "Hello Lakvena Collections! 👋\n\n" +
      "I am interested in inquiring about this item:\n\n" +
      "✨ *" + titleText + "*\n" +
      "🏷️ Finish: " + finishText + "\n\n" +
      (imgUrl ? "🖼️ *Item Image:* " + imgUrl + "\n" : "") +
      (prodUrl ? "🔗 *Product Page:* " + prodUrl + "\n\n" : "\n") +
      "Please provide pricing, availability & delivery details. Thank you!";

    $btn.attr('href', "https://api.whatsapp.com/send?phone=918500033085&text=" + encodeURIComponent(waMessage));
    $btn.attr('target', '_blank');
  }

  function updateAllProductCardWhatsAppLinks() {
    $('.btn-card-whatsapp, .buy-now').each(function () {
      formatProductWhatsAppLink(this);
    });
  }

  $(document).on('click mouseenter', '.btn-card-whatsapp, .buy-now', function () {
    formatProductWhatsAppLink(this);
    if (this.classList.contains('btn-card-whatsapp')) {
      window.showLakvenaToast('Opening Official WhatsApp Inquiry for this item...');
    }
  });

  // 6. Share Product Engine & Modal Manager
  function ensureShareModal() {
    if ($('#lakvenaShareModal').length === 0) {
      $('body').append(`
        <div id="lakvenaShareModal">
          <div class="share-modal-overlay"></div>
          <div class="share-modal-content">
            <button type="button" class="share-modal-close" id="closeShareModalBtn" aria-label="Close modal">&times;</button>
            
            <div class="text-center mb-3">
              <h4 style="font-family:'Cinzel', serif; color:#FFD700; font-weight:700; font-size:20px; margin-bottom:4px;">
                <span class="ion-md-share mr-2" style="color:#FFD700;"></span> Share Jewellery Piece
              </h4>
              <p style="color:#d1b696; font-size:12.5px; margin:0;">Share 1-gram gold jewellery with friends & family</p>
            </div>

            <div class="d-flex align-items-center mb-4 p-3" style="background: rgba(255,255,255,0.05); border-radius: 14px; border: 1px solid rgba(212,175,55,0.3);">
              <img id="shareModalImg" src="" alt="Product" class="share-product-preview-img mr-3" style="width: 65px; height: 65px; object-fit: cover; border-radius: 10px; border: 1px solid #D4AF37;">
              <div style="flex: 1; overflow: hidden; text-align: left;">
                <div id="shareModalTitle" class="font-weight-bold text-truncate" style="color: #FFD700; font-size: 15px; line-height: 1.3;">Lakvena Jewellery</div>
                <div id="shareModalBadge" class="badge-gold-custom mt-1" style="display: inline-block;">24ct Gold Finish</div>
              </div>
            </div>

            <div class="share-options-list">
              <a id="shareOptionWA" href="#" target="_blank" class="share-option-btn">
                <span class="ion-logo-whatsapp text-success" style="font-size: 22px; width: 24px;"></span>
                <span>Share via WhatsApp</span>
              </a>
              <button id="shareOptionCopy" type="button" class="share-option-btn">
                <span class="ion-md-copy text-warning" style="font-size: 20px; width: 24px;"></span>
                <span>Copy Direct Link & Details</span>
              </button>
              <button id="shareOptionNative" type="button" class="share-option-btn" style="display: none;">
                <span class="ion-md-share text-info" style="font-size: 20px; width: 24px;"></span>
                <span>Share via Phone Apps...</span>
              </button>
              <a id="shareOptionFB" href="#" target="_blank" class="share-option-btn">
                <span class="ion-logo-facebook" style="color: #1877F2; font-size: 20px; width: 24px;"></span>
                <span>Share on Facebook</span>
              </a>
              <a id="shareOptionTW" href="#" target="_blank" class="share-option-btn">
                <span class="ion-logo-twitter" style="color: #1DA1F2; font-size: 20px; width: 24px;"></span>
                <span>Share on X (Twitter)</span>
              </a>
            </div>
          </div>
        </div>
      `);
    }
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    } else {
      var textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      var successful = false;
      try {
        successful = document.execCommand('copy');
      } catch (err) {}
      document.body.removeChild(textarea);
      return successful ? Promise.resolve() : Promise.reject();
    }
  }

  var activeShareUrl = '';

  function resolvePublicUrl(rawUrl) {
    var u = rawUrl || window.location.href;
    if (!u || u.indexOf('javascript:') !== -1 || u === '#') {
      u = window.location.href;
    }

    var absUrl = u;
    try {
      absUrl = new URL(u, window.location.href).href;
    } catch (e) {
      absUrl = window.location.href;
    }

    if (absUrl.indexOf('localhost') !== -1 || absUrl.indexOf('127.0.0.1') !== -1 || absUrl.indexOf('file:') === 0) {
      var pathname = window.location.pathname;
      var search = window.location.search;

      if (u.indexOf('product-single.html') !== -1) {
        var match = u.match(/product-single\.html(\?[^#]*)?/);
        if (match) {
          pathname = '/product-single.html';
          search = match[1] || '';
        }
      }
      return 'https://www.lakvena.com' + pathname + search;
    }

    return absUrl;
  }

  function resolvePublicImageUrl(rawImgUrl) {
    if (!rawImgUrl) return '';
    var img = rawImgUrl;
    var imgMatch = img.match(/(images\/[^\?#]+)/);
    if (imgMatch) {
      return 'https://www.lakvena.com/' + imgMatch[1];
    }
    if (img.indexOf('http') === 0 && img.indexOf('localhost') === -1 && img.indexOf('127.0.0.1') === -1 && img.indexOf('file:') !== 0) {
      return img;
    }
    var cleanPath = img.replace(/^file:\/\/\//, '').replace(/^.*[\/\\]images[\/\\]/, 'images/').replace(/^[\/\\]+/, '');
    return 'https://www.lakvena.com/' + cleanPath;
  }

  var activeShareUrl = '';
  var activeShareText = '';
  var currentShareData = null;

  function openShareModal(data) {
    ensureShareModal();
    currentShareData = data;

    activeShareUrl = resolvePublicUrl(data.url);
    var publicImgUrl = resolvePublicImageUrl(data.img);

    $('#shareModalTitle').text(data.title || 'Lakvena Jewellery');
    $('#shareModalImg').attr('src', data.img || 'images/L3.png');
    $('#shareModalBadge').text(data.badge || '24ct Gold Finish');

    activeShareText = "Check out *" + (data.title || 'Lakvena Jewellery') + "* from Lakvena Collections! ✨\n\n" +
      (publicImgUrl ? "🖼️ Item Image: " + publicImgUrl + "\n" : "") +
      "🔗 Product Page: " + activeShareUrl;

    $('#shareOptionWA').attr('href', 'https://wa.me/?text=' + encodeURIComponent(activeShareText));
    $('#shareOptionFB').attr('href', 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(activeShareUrl));
    $('#shareOptionTW').attr('href', 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(activeShareUrl) + '&text=' + encodeURIComponent('Check out *' + (data.title || 'this jewellery') + '* from Lakvena Collections! ' + (publicImgUrl ? publicImgUrl : '')));

    if (navigator.share && typeof navigator.share === 'function') {
      $('#shareOptionNative').show();
    } else {
      $('#shareOptionNative').hide();
    }

    $('#lakvenaShareModal').addClass('active');
  }

  $(document).on('click', '#closeShareModalBtn, #lakvenaShareModal .share-modal-overlay', function () {
    $('#lakvenaShareModal').removeClass('active');
  });

  $(document).on('click', '#shareOptionNative', function (e) {
    e.preventDefault();
    if (currentShareData && navigator.share) {
      var publicUrl = resolvePublicUrl(currentShareData.url);
      var publicImgUrl = resolvePublicImageUrl(currentShareData.img);
      var shareText = "Hello! 👋 Check out this magnificent jewellery piece from Lakvena Collections:\n\n" +
        "✨ *" + (currentShareData.title || 'Lakvena Jewellery') + "*\n" +
        (publicImgUrl ? "🖼️ Item Image: " + publicImgUrl + "\n" : "");

      navigator.share({
        title: currentShareData.title || 'Lakvena Collections',
        text: shareText,
        url: publicUrl
      }).then(function () {
        if (window.showLakvenaToast) window.showLakvenaToast('Jewellery shared successfully!');
        $('#lakvenaShareModal').removeClass('active');
      }).catch(function () {});
    }
  });

  function triggerShareProduct(data) {
    openShareModal(data);
  }

  function injectShareButtonToProductCards() {
    $('.product').each(function () {
      var $card = $(this);
      
      // Inject top-right quick floating share button on image overlay if not present
      var $imgProd = $card.find('.img-prod');
      if ($imgProd.length && $imgProd.find('.btn-product-share-icon').length === 0) {
        $imgProd.append('<button type="button" class="btn-product-share-icon" title="Share Jewellery Piece"><span class="ion-md-share"></span></button>');
      }

      // Inject action button inside .product-card-actions if present
      var $actions = $card.find('.product-card-actions');
      if ($actions.length && $actions.find('.btn-card-share').length === 0) {
        $actions.append(`
          <button type="button" class="btn-card-action btn-card-share">
            <span class="ion-md-share mr-1"></span> Share
          </button>
        `);
      }
    });
  }

  function getProductDataFromCard(cardEl) {
    var $card = $(cardEl).closest('.product, .shop-item-card, .product-item, .col-md-4, .col-lg-3, .col-6');
    if (!$card.length) {
      var mainImgEl = document.querySelector('#mainProductImg, .product-carousel .item img, .img-prod img');
      return {
        title: document.getElementById('singleProductTitle')?.innerText || document.title || 'Lakvena Jewellery',
        url: window.location.href,
        img: mainImgEl ? mainImgEl.src : '',
        badge: '24ct Gold Finish'
      };
    }

    var card = $card[0];
    var singleLink = card.querySelector('a[href*="product-single.html"]');
    var prodUrl = singleLink ? singleLink.href : window.location.href;
    if (!prodUrl || prodUrl.indexOf('javascript:') !== -1) {
      prodUrl = window.location.href;
    }

    var imgEl = card.querySelector('img');
    var imgUrl = imgEl ? imgEl.src : '';

    var titleEl = card.querySelector('h3, .product-title, .title');
    var titleText = titleEl ? titleEl.innerText.replace(/\s+/g, ' ').trim() : (imgEl && imgEl.alt ? imgEl.alt.trim() : 'Lakvena Gold Jewellery');

    var finishEl = card.querySelector('.price-badge, .price');
    var finishText = finishEl ? finishEl.innerText.trim() : '24ct Gold Finish';

    return {
      title: titleText,
      url: prodUrl,
      img: imgUrl,
      badge: finishText
    };
  }

  $(document).on('click', '.img-prod', function (e) {
    if ($(e.target).closest('.btn-card-share, .btn-product-share-icon').length) {
      e.preventDefault();
      e.stopPropagation();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      return false;
    }
  });

  $(document).on('click', '.btn-card-share, .btn-product-share-icon', function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    var data = getProductDataFromCard(this);
    triggerShareProduct(data);
    return false;
  });

  $(document).on('click', '#btnSingleShareProduct', function (e) {
    e.preventDefault();
    e.stopPropagation();
    var mainImgEl = document.querySelector('#mainProductImg') || document.querySelector('.product-carousel .item img') || document.querySelector('.img-prod img');
    var data = {
      title: document.getElementById('singleProductTitle')?.innerText.trim() || 'Lakvena Jewellery',
      url: window.location.href,
      img: mainImgEl ? mainImgEl.src : '',
      badge: document.getElementById('singleProductPrice')?.innerText.trim() || '24ct Gold Finish'
    };
    triggerShareProduct(data);
    return false;
  });

  $(document).on('click', '#shareOptionCopy', function (e) {
    e.preventDefault();
    e.stopPropagation();
    if (activeShareText || activeShareUrl) {
      var copyPayload = activeShareText || activeShareUrl;
      copyTextToClipboard(copyPayload).then(function () {
        if (window.showLakvenaToast) window.showLakvenaToast('Product details & image link copied!');
        $('#lakvenaShareModal').removeClass('active');
      }).catch(function () {
        if (window.showLakvenaToast) window.showLakvenaToast('Link: ' + activeShareUrl);
      });
    }
    return false;
  });

  // 7. Mobile Navbar Auto-Collapse Manager & Auto WhatsApp Link Formatter
  $(function () {
    injectShareButtonToProductCards();
    updateAllProductCardWhatsAppLinks();
    $(document).on('click', '#ftco-nav a', function () {
      if ($(window).width() < 992) {
        var $ftcoNav = $('#ftco-nav');
        if ($ftcoNav.hasClass('show')) {
          $ftcoNav.collapse('hide');
          $('.navbar-toggler').attr('aria-expanded', 'false').addClass('collapsed');
        }
      }
    });

    var lastScrollTop = 0;
    $(window).on('scroll load', function () {
      // Update Top Gold Scroll Progress Bar Line
      var winScroll = $(window).scrollTop();
      var height = $(document).height() - $(window).height();
      var scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      $('#scrollProgressBar').css('width', scrolled + '%');

      if ($(window).width() < 992) {
        var st = $(this).scrollTop();
        if (Math.abs(lastScrollTop - st) > 15) {
          var $ftcoNav = $('#ftco-nav');
          if ($ftcoNav.hasClass('show')) {
            $ftcoNav.collapse('hide');
            $('.navbar-toggler').attr('aria-expanded', 'false').addClass('collapsed');
          }
          lastScrollTop = st;
        }
      }
    });

    $(document).on('click', function (e) {
      if ($(window).width() < 992) {
        if (!$(e.target).closest('#ftco-navbar').length) {
          var $ftcoNav = $('#ftco-nav');
          if ($ftcoNav.hasClass('show')) {
            $ftcoNav.collapse('hide');
            $('.navbar-toggler').attr('aria-expanded', 'false').addClass('collapsed');
          }
        }
      }
    });
  });

  // 8. Interactive 3D Card Parallax Mouse Tilt Engine
  $(document).on('mousemove', '.product, .category-card', function (e) {
    if ($(window).width() < 768) return;
    var $card = $(this);
    var rect = this.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;
    var centerX = rect.width / 2;
    var centerY = rect.height / 2;
    var rotateX = ((y - centerY) / centerY) * -9;
    var rotateY = ((x - centerX) / centerX) * 9;

    $card.css({
      transform: 'perspective(1000px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) translateY(-8px) scale(1.03)',
      transition: 'transform 0.1s ease-out'
    });
  });

  $(document).on('mouseleave', '.product, .category-card', function () {
    $(this).css({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)',
      transition: 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)'
    });
  });

})(jQuery);
