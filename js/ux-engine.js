/**
 * Lakvena Collections - World-Class UX Engine
 * Instant Search Modal, Cart State, Mobile Tap Overlays, & WhatsApp Interactivity
 */

(function ($) {
  'use strict';

  // Sample Product Catalog for Instant Live Search
  var catalog = [
    { id: 1, title: 'Lakvena Ruby & Emerald Kundan Antique Jhumkas', category: 'jewellery', price: '24ct Gold Finish', badge: 'Best Seller', img: 'images/product-jhumka-ruby-emerald.jpg', tag: 'jhumka' },
    { id: 2, title: 'Lakvena Royal Peacock Multi-Tier Jhumka Earrings', category: 'jewellery', price: '24ct Gold Finish', badge: 'New Arrival', img: 'images/product-jhumka-peacock.jpg', tag: 'jhumka' },
    { id: 3, title: 'Lakvena Emerald Green Beaded Royal Long Haram', category: 'jewellery', price: '24ct Gold Finish', badge: '24ct Finish', img: 'images/product-haram-emerald-green.jpg', tag: 'haram' },
    { id: 4, title: 'Lakvena Teal Blue Beaded Peacock Kundan Haram', category: 'jewellery', price: '24ct Gold Finish', badge: 'Exclusive', img: 'images/product-haram-teal-blue.jpg', tag: 'haram' },
    { id: 5, title: 'Lakvena Ruby Red Beaded Floral Kundan Haram', category: 'jewellery', price: '24ct Gold Finish', badge: 'Bridal Special', img: 'images/product-haram-ruby-red.jpg', tag: 'haram' },
    { id: 6, title: 'Lakvena Emerald Kundan Pendant Gold Chain', category: 'jewellery', price: '24ct Gold Finish', badge: 'Daily Glam', img: 'images/product-chain-emerald-pendant.jpg', tag: 'chain' },
    { id: 7, title: 'Lakvena Divine Chakra-Lotus-Kalash Charm Chain', category: 'jewellery', price: '24ct Gold Finish', badge: 'Heritage', img: 'images/product-chain-divine-charms.jpg', tag: 'chain' },
    { id: 8, title: 'Lakvena Peacock Kundan Pearl Pendant Chain', category: 'jewellery', price: '24ct Gold Finish', badge: 'Trending', img: 'images/product-chain-peacock-pendant.jpg', tag: 'chain' },
    { id: 9, title: 'Lakvena Grand Ruby & Kundan Bridal Necklace Set', category: 'jewellery', price: '24ct Gold Finish', badge: 'Royal Bridal', img: 'images/product-set-ruby-kundan-bridal.jpg', tag: 'set' },
    { id: 10, title: 'Lakvena Antique Temple Goddess Lakshmi Haram Set', category: 'jewellery', price: '24ct Gold Finish', badge: 'Temple Gold', img: 'images/product-set-temple-lakshmi.jpg', tag: 'set' },
    { id: 11, title: 'Lakvena Multi-Strand Ruby Beaded Lakshmi Pendant Necklace', category: 'jewellery', price: '24ct Gold Finish', badge: 'Temple Classic', img: 'images/product-necklace-ruby-lakshmi-pendant.jpg', tag: 'necklace' },
    { id: 12, title: 'Lakvena Ruby Kemp Haram with Matching Maang Tikka', category: 'jewellery', price: '24ct Gold Finish', badge: 'Bridal Set', img: 'images/product-set-ruby-kemp-tikka-haram.jpg', tag: 'set' },
    { id: 13, title: 'Lakvena Bird Motif Gold Necklace Set with Earrings', category: 'jewellery', price: '24ct Gold Finish', badge: 'Heritage Weave', img: 'images/product-set-bird-peacock-necklace.jpg', tag: 'set' }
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
          <span className="icon-check-circle text-success mr-2"></span> <span id="toastMsgText"></span>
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
    // Close mobile menu when clicking any nav link
    $(document).on('click', '#ftco-nav a', function () {
      if ($(window).width() < 992) {
        var $ftcoNav = $('#ftco-nav');
        if ($ftcoNav.hasClass('show')) {
          $ftcoNav.collapse('hide');
          $('.navbar-toggler').attr('aria-expanded', 'false').addClass('collapsed');
        }
      }
    });

    // Close mobile menu when scrolling down/up
    var lastScrollTop = 0;
    $(window).on('scroll', function () {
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

    // Close mobile menu when tapping outside the header
    $(document).on('click touchstart', function (e) {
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

})(jQuery);


