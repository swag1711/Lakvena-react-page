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
    { id: 26, title: 'Lakvena Midnight Edition Rose Pink Crystal Teardrop Gold Choker Set', category: 'Kundan Set', price: '24ct Gold Finish', badge: 'Midnight Edition', img: 'images/product-set-rose-pink-crystal-teardrop.jpg', tag: 'choker set rose pink crystal teardrop midnight black' }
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

  // 5. Toast Feedback on WhatsApp Inquiry
  $(document).on('click', '.btn-card-whatsapp', function () {
    window.showLakvenaToast('Opening Official WhatsApp Inquiry for this item...');
  });

  // 6. Mobile Navbar Auto-Collapse Manager
  $(function () {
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

  // 7. Interactive 3D Card Parallax Mouse Tilt Engine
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
