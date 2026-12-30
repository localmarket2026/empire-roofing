/* ==========================================================================
   Empire Roofing & Remodeling LLC | Interactive Behavior (Zero Dependencies)
   ========================================================================== */

(function () {
  'use strict';

  // 1. White Sticky Header Transition on Scroll (matches live site 100px offset)
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 100);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile Navigation Drawer
  var menuToggle = document.querySelector('[data-mobile-menu-toggle]');
  var mobileDrawer = document.getElementById('mobile-drawer');
  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', function () {
      var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mobileDrawer.classList.toggle('is-open', !expanded);
    });
    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.classList.remove('is-open');
      });
    });
  }

  // 3. Desktop Services Dropdown (Click-to-pin + forgiving mouse hover bridge)
  var dropdown = document.querySelector('[data-nav-dropdown]');
  if (dropdown) {
    var dropdownBtn = dropdown.querySelector('.nav-dropdown__btn');
    if (dropdownBtn) {
      var isPinned = false;
      var closeTimer = null;

      var clearCloseTimer = function () {
        if (closeTimer) {
          clearTimeout(closeTimer);
          closeTimer = null;
        }
      };

      var setDropdownOpen = function (open, pinned) {
        clearCloseTimer();
        if (typeof pinned === 'boolean') {
          isPinned = pinned;
        }
        dropdown.classList.toggle('is-open', open);
        dropdownBtn.setAttribute('aria-expanded', String(open));
      };

      dropdownBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (!isPinned) {
          // Clicking Services always pins the menu open (even if already shown via hover)
          setDropdownOpen(true, true);
        } else {
          // Clicking Services again while pinned cleanly closes it
          setDropdownOpen(false, false);
        }
      });

      dropdown.addEventListener('pointerenter', function (e) {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        clearCloseTimer();
        if (!dropdown.classList.contains('is-open')) {
          setDropdownOpen(true, false);
        }
      });

      dropdown.addEventListener('pointerleave', function (e) {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        if (isPinned) return;
        clearCloseTimer();
        closeTimer = setTimeout(function () {
          if (!isPinned) {
            setDropdownOpen(false, false);
          }
        }, 240);
      });

      dropdown.addEventListener('focusout', function (e) {
        if (e.relatedTarget && dropdown.contains(e.relatedTarget)) return;
        if (!isPinned) {
          setDropdownOpen(false, false);
        }
      });

      document.addEventListener('click', function (e) {
        if (!dropdown.contains(e.target)) {
          setDropdownOpen(false, false);
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && dropdown.classList.contains('is-open')) {
          setDropdownOpen(false, false);
          dropdownBtn.focus();
        }
      });
    }
  }

  // 4. Hero Background Slider (< and > arrows matching reference design)
  var slides = Array.prototype.slice.call(document.querySelectorAll('[data-hero-slide]'));
  var prevBtn = document.querySelector('[data-hero-prev]');
  var nextBtn = document.querySelector('[data-hero-next]');
  var currentSlide = 0;

  function showSlide(idx) {
    if (!slides.length) return;
    currentSlide = (idx + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.classList.toggle('is-active', i === currentSlide);
    });
  }
  if (prevBtn) prevBtn.addEventListener('click', function () { showSlide(currentSlide - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { showSlide(currentSlide + 1); });

  // 5. Before / After Project Switcher (Real Empire Before/After Pairs)
  var baBeforeImg = document.getElementById('ba-before-img');
  var baAfterImg = document.getElementById('ba-after-img');
  var baLabelLeft = document.getElementById('ba-label-left');
  var baLabelRight = document.getElementById('ba-label-right');
  var baCaption = document.getElementById('ba-caption');

  var baProjects = {
    siding: {
      beforeSrc: '/assets/images/01-siding-before.jpg',
      beforeAlt: 'Before photo showing weathered white lap siding on coastal Lowcountry home',
      afterSrc: '/assets/images/01-siding-after.jpg',
      afterAlt: 'After photo showing newly installed coastal navy James Hardie shake siding with white trim',
      leftLabel: 'BEFORE',
      rightLabel: 'AFTER',
      caption: 'Coastal Navy James Hardie Fiber Cement Shake Siding & Trim Replacement.'
    },
    addition: {
      beforeSrc: '/assets/images/01-General-Remodeling-and-Construction-before.jpg',
      beforeAlt: 'In-progress addition wrapped in James Hardie Weather Barrier with flashed windows',
      afterSrc: '/assets/images/01-General-Remodeling-and-Construction-after.jpg',
      afterAlt: 'Completed home addition finished in olive James Hardie lap siding and white trim',
      leftLabel: 'IN PROGRESS',
      rightLabel: 'COMPLETED',
      caption: 'Home Addition with James Hardie Weather Barrier, Window Flashing & Fiber Cement Lap Siding.'
    },
    deck: {
      beforeSrc: '/assets/images/Cutom-deck.jpg',
      beforeAlt: 'Custom deck structural framing and finished composite wrap-around steps',
      afterSrc: '/assets/images/Latest-Deck-Designs.jpg',
      afterAlt: 'Finished coastal composite deck outdoor living space',
      leftLabel: 'BUILD & STEPS',
      rightLabel: 'FINISHED DECK',
      caption: 'Custom Composite Deck Construction (Trex & TimberTech options available).'
    },
    'hardie-historic': {
      beforeSrc: '/assets/images/10-siding-before.jpg',
      beforeAlt: 'Before photo of historic yellow Lowcountry home with arched windows prior to James Hardie ColorPlus replacement',
      afterSrc: '/assets/images/10-siding-after.jpg',
      afterAlt: 'After photo of historic Lowcountry home transformed into coastal navy James Hardie ColorPlus Plank lap siding with crisp white arched window trim',
      leftLabel: 'BEFORE',
      rightLabel: 'AFTER',
      caption: 'Historic Yellow Exterior Transformed to Deep Coastal Navy James Hardie ColorPlus Plank Siding & Crisp White Arched Window Trim.'
    },
    'hardie-marsh': {
      beforeSrc: '/assets/images/06-siding-before.jpg',
      beforeAlt: 'Before photo of raised marsh-front Lowcountry home with weathered white horizontal siding',
      afterSrc: '/assets/images/06-siding-after.jpg',
      afterAlt: 'After photo of raised marsh-front Lowcountry home finished in deep coastal navy James Hardie Shingle shake siding with white trim',
      leftLabel: 'BEFORE',
      rightLabel: 'AFTER',
      caption: 'Marsh-Front Raised Lowcountry Home Upgraded to Deep Navy James Hardie Shingle (Shake) Siding & White Trim.'
    },
    'hardie-batten': {
      beforeSrc: '/assets/images/18-siding-before.jpg',
      beforeAlt: 'Before photo of aged white horizontal siding with faded paint',
      afterSrc: '/assets/images/18-siding-after.jpg',
      afterAlt: 'After photo showing light coastal gray vertical Board and Batten siding with white trim and custom metal window awning',
      leftLabel: 'BEFORE',
      rightLabel: 'AFTER',
      caption: 'Vertical Board & Batten Exterior Transformation With Crisp White Trim & Custom Standing-Seam Metal Window Awning.'
    },
    'hardie-gray': {
      beforeSrc: '/assets/images/08-siding-before.jpg',
      beforeAlt: 'Before photo of aged mint-green siding and weathered chimney chase',
      afterSrc: '/assets/images/08-siding-after.jpg',
      afterAlt: 'After photo showing dove-gray James Hardie Plank lap siding, white corner trim, and rebuilt chimney chase',
      leftLabel: 'BEFORE',
      rightLabel: 'AFTER',
      caption: 'Dove-Gray James Hardie Plank Lap Siding, White Corner Trim & Rebuilt Exterior Chimney Chase.'
    },
    'siding-crimson': {
      beforeSrc: '/assets/images/19-siding-before.jpg',
      beforeAlt: 'Before photo of aged beige vinyl siding with faded green shutters',
      afterSrc: '/assets/images/19-siding-after.jpg',
      afterAlt: 'After photo showing rich crimson horizontal siding with bright white trim and black shutters',
      leftLabel: 'BEFORE',
      rightLabel: 'AFTER',
      caption: 'Full-Exterior Horizontal Siding Replacement in Deep Crimson With Crisp White Trim & Black Shutters.'
    },
    'deck-cable': {
      beforeSrc: '/assets/images/07-General-Remodeling-and-Construction-before.jpg',
      beforeAlt: 'Before photo of weathered peeling wood deck during tear-off down to structural floor joists',
      afterSrc: '/assets/images/07-General-Remodeling-and-Construction-after.jpg',
      afterAlt: 'After photo of TimberTech composite deck with marine-grade stainless steel cable railings and 6-inch matching drink rail overlooking pool and golf course',
      leftLabel: 'BEFORE',
      rightLabel: 'AFTER',
      caption: 'Poolside & Golf-Course TimberTech Composite Deck With 14-Run Stainless Steel Cable Railings & 6-Inch Matching Drink Rail.'
    },
    'deck-framing': {
      beforeSrc: '/assets/images/03-General-Remodeling-and-Construction-before.jpg',
      beforeAlt: 'In-progress custom deck framing built 12 inches on center with heavy-duty wrap-around stair stringers',
      afterSrc: '/assets/images/03-General-Remodeling-and-Construction-after.jpg',
      afterAlt: 'Completed composite backyard deck with wide wrap-around stairs and custom built-in storage bench',
      leftLabel: '12" O.C. FRAMING',
      rightLabel: 'COMPLETED DECK',
      caption: '12-Inch On-Center Structural Framing & Multi-Stringer Wrap-Around Stairs Finished in Low-Maintenance Composite Decking & Built-In Bench.'
    },
    'porch-covered': {
      beforeSrc: '/assets/images/12-General-Remodeling-and-Construction-before.jpg',
      beforeAlt: 'In-progress covered back porch framing with 6x6 support posts, roof rafters, and wall tie-in flashing',
      afterSrc: '/assets/images/12-General-Remodeling-and-Construction-after.jpg',
      afterAlt: 'Completed full-width covered back porch with dual ceiling fans, white columns, concrete slab, and integrated roof',
      leftLabel: 'FRAMING STAGE',
      rightLabel: 'FINISHED PORCH',
      caption: 'Full-Width Covered Back Porch Tied Cleanly Into Existing Home Roofline With Dual Ceiling Fans, White Columns & Concrete Patio.'
    },
    'porch-4season': {
      beforeSrc: '/assets/images/02-General-Remodeling-and-Construction-before.jpg',
      beforeAlt: 'Before photo of older weathered screened porch and timber planters',
      afterSrc: '/assets/images/02-General-Remodeling-and-Construction-after.jpg',
      afterAlt: 'Completed 4-season convertible window porch with dark composite decking, crisp white framing, and lift-up screened panels',
      leftLabel: 'BEFORE',
      rightLabel: 'AFTER',
      caption: '4-Season Convertible Screened Window Porch With Dark Composite Decking, Lift-Up Weather Panels & Crisp White Trim.'
    },
    'remodel-shower': {
      beforeSrc: '/assets/images/20-General-Remodeling-and-Construction-before.jpg',
      beforeAlt: 'In-progress bathroom renovation showing exposed framing, R-13 insulation, PEX plumbing lines, and GoBoard waterproof tile backer board',
      afterSrc: '/assets/images/20-General-Remodeling-and-Construction-after.jpg',
      afterAlt: 'Completed luxury walk-in tile shower with built-in corner bench, dual mosaic niches, marble-look floor, and matte-black frameless hinged glass door',
      leftLabel: 'WATERPROOFING STAGE',
      rightLabel: 'COMPLETED SHOWER',
      caption: 'Full Primary Bath Gut Renovation: R-13 Insulation, PEX Plumbing & GoBoard Waterproofing to Custom Tile Walk-In Shower With Corner Bench & Frameless Glass.'
    },
    'remodel-closet': {
      beforeSrc: '/assets/images/13-General-Remodeling-and-Construction-before.jpg',
      beforeAlt: 'In-progress custom walk-in closet showing raw wood shelving framing and drywall finishing',
      afterSrc: '/assets/images/13-General-Remodeling-and-Construction-after.jpg',
      afterAlt: 'Completed custom walk-in closet with painted white built-in shelving, hanging rods, and deep slate accent wall',
      leftLabel: 'CARPENTRY STAGE',
      rightLabel: 'FINISHED CLOSET',
      caption: 'Custom Walk-In Closet Built-In Shelving, Finish Carpentry & Interior Painting.'
    },
    'remodel-exterior': {
      beforeSrc: '/assets/images/15-General-Remodeling-and-Construction-before.jpg',
      beforeAlt: 'In-progress two-story coastal exterior renovation with concrete sonotube footers, 6x6 support columns, and structural framing crew',
      afterSrc: '/assets/images/15-General-Remodeling-and-Construction-after.jpg',
      afterAlt: 'Completed two-story coastal home exterior renovation with second-story balcony, French doors, cable railings, and multi-window facade',
      leftLabel: 'STRUCTURAL FRAMING',
      rightLabel: 'COMPLETED EXTERIOR',
      caption: 'Two-Story Coastal Exterior Renovation With Rebar Concrete Footers, Heavy Framing, French Doors & Second-Story Balcony.'
    },
    'leak-chimney': {
      beforeSrc: '/assets/images/07-roofing-before.jpg',
      beforeAlt: 'Exposed water-damaged roof decking cut out next to a brick chimney during exterior leak repair',
      afterSrc: '/assets/images/07-roofing-after.jpg',
      afterAlt: 'Completed chimney leak repair with fresh decking, matched shingles, and custom bent metal step and counter flashing',
      leftLabel: 'ROTTED DECKING',
      rightLabel: 'FLASHED CHIMNEY',
      caption: 'Chimney Leak Repair: Water-Damaged Roof Decking Replaced, Shingles Matched & Custom Bent Metal Counter-Flashing Sealed Tight.'
    },
    'leak-window': {
      beforeSrc: '/assets/images/01-General-Remodeling-and-Construction-before.jpg',
      beforeAlt: 'Exterior wall and window openings sealed with James Hardie Weather Barrier and double window flashing tape',
      afterSrc: '/assets/images/01-General-Remodeling-and-Construction-after.jpg',
      afterAlt: 'Completed watertight exterior with flashed windows, crisp white trim, and olive fiber cement lap siding',
      leftLabel: '5-LAYER WINDOW WRAP',
      rightLabel: 'WATERTIGHT FINISH',
      caption: 'Window & Wall Leak Repair: Rotten Sheathing Replaced, James Hardie Weather Barrier Installed & Double Window Flashing Tape Applied.'
    },
    'leak-siding-chimney': {
      beforeSrc: '/assets/images/08-siding-before.jpg',
      beforeAlt: 'Weathered exterior siding and leaking chimney chase before full moisture repair',
      afterSrc: '/assets/images/08-siding-after.jpg',
      afterAlt: 'Rebuilt watertight chimney chase and dove-gray James Hardie Plank lap siding with crisp white trim',
      leftLabel: 'LEAKING CHASE',
      rightLabel: 'SEALED EXTERIOR',
      caption: 'Leaking Siding & Chimney Chase Rebuild With Multi-Layer Moisture Flashing & Fiber Cement Lap Siding.'
    },
    'leak-roof': {
      beforeSrc: '/assets/images/01-roofing-before.jpg',
      beforeAlt: 'Residential roof replacement in progress with synthetic moisture underlayment and ridge ventilation',
      afterSrc: '/assets/images/01-roofing-after.jpg',
      afterAlt: 'Completed charcoal architectural shingle roof with continuous ridge vent and clean perimeter flashing',
      leftLabel: 'UNDERLAYMENT',
      rightLabel: 'FINISHED ROOF',
      caption: 'Residential Roof Replacement: Full Tear-Off, Synthetic Underlayment, Continuous Ridge Vent & Architectural Shingles.'
    },
    'roof-flat': {
      beforeSrc: '/assets/images/05-roofing-before.jpg',
      beforeAlt: 'Aging dark low-slope flat commercial roof before waterproof membrane restoration',
      afterSrc: '/assets/images/05-roofing-after.jpg',
      afterAlt: 'Restored bright-white reflective waterproof flat roof coating sealed tightly around brick chimney and vents',
      leftLabel: 'BEFORE',
      rightLabel: 'COATED ROOF',
      caption: 'Low-Slope & Flat Roof Waterproof Restoration: Reflective White Elastomeric Coating Sealed Around Chimneys, Parapet Walls & Vents.'
    },
    'roof-historic': {
      beforeSrc: '/assets/images/03-roofing-before.jpg',
      beforeAlt: 'Weathered brown residential shingle roof prior to replacement',
      afterSrc: '/assets/images/03-roofing-after.jpg',
      afterAlt: 'Newly installed forest-green architectural shingle roof with flashed chimney chase over full Lowcountry front porch',
      leftLabel: 'BEFORE',
      rightLabel: 'AFTER',
      caption: 'Full Architectural Shingle Replacement With Upgraded Underlayment, Chimney Flashing & Full-Length Porch Coverage.'
    },
    'comm-storefront': {
      beforeSrc: '/assets/images/IMG_6051.jpg',
      beforeAlt: 'Before photo of weathered vertical wood commercial storefront wall above stone wainscoting',
      afterSrc: '/assets/images/IMG_6819.jpg',
      afterAlt: 'After photo of finished dark brown vertical James Hardie Board and Batten commercial facade above stone wainscoting',
      leftLabel: 'BEFORE',
      rightLabel: 'FINISHED FACADE',
      caption: 'Retail Storefront Facade Renovation: Weathered Wood Wall Replaced With Vertical Board & Batten Siding, Weather Barrier & Clean Metal Flashing Above Stone Wainscoting.'
    },
    'comm-flat-roof': {
      beforeSrc: '/assets/images/Resized_20230915_101423.jpeg',
      beforeAlt: 'Before photo of aging dark flat commercial roof in downtown Moncks Corner being prepped for coating',
      afterSrc: '/assets/images/Resized_20230916_130457.jpeg',
      afterAlt: 'After photo of bright white reflective waterproof commercial flat roof coating sealed around chimney, vents, and parapet walls',
      leftLabel: 'BEFORE',
      rightLabel: 'COATED ROOF',
      caption: 'Downtown Moncks Corner Commercial Flat Roof Restoration With Reflective White Elastomeric Waterproof Coating.'
    },
    'comm-envelope': {
      beforeSrc: '/assets/images/IMG_1610.jpg',
      beforeAlt: 'In-progress two-story exterior envelope renovation with OSB sheathing, rigid insulation, window flashing tape, and scaffolding',
      afterSrc: '/assets/images/10-siding-after.jpg',
      afterAlt: 'Completed coastal navy fiber cement exterior with crisp white window trim and architectural finishes',
      leftLabel: 'SHEATHING STAGE',
      rightLabel: 'FINISHED EXTERIOR',
      caption: 'Multi-Story Building Envelope Upgrade: OSB Sheathing Repair, Insulation, Double Window Flashing Tape & Fiber Cement Siding.'
    },
    'comm-stair-portico': {
      beforeSrc: '/assets/images/06-General-Remodeling-and-Construction-before.jpg',
      beforeAlt: 'Heavy multi-stringer double exterior staircase and elevated entry landing under structural construction',
      afterSrc: '/assets/images/06-General-Remodeling-and-Construction-after.jpg',
      afterAlt: 'Completed grand elevated covered entry portico with dual staircases, fluted columns, and metal roof',
      leftLabel: 'FRAMING STAGE',
      rightLabel: 'FINISHED ENTRY',
      caption: 'Heavy Multi-Stringer Exterior Entry Staircase & Elevated Covered Portico Framing, Railings & Finish Trim.'
    }
  };

  document.querySelectorAll('[data-ba-project]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-ba-project');
      var proj = baProjects[key];
      if (!proj || !baBeforeImg || !baAfterImg) return;
      baBeforeImg.src = proj.beforeSrc;
      baBeforeImg.alt = proj.beforeAlt;
      baAfterImg.src = proj.afterSrc;
      baAfterImg.alt = proj.afterAlt;
      if (baLabelLeft) baLabelLeft.textContent = proj.leftLabel;
      if (baLabelRight) baLabelRight.textContent = proj.rightLabel;
      if (baCaption) baCaption.textContent = proj.caption;

      document.querySelectorAll('[data-ba-project]').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
    });
  });

  // 5B. Before & After Gallery Category Filter (projects.html)
  var baFilterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-ba-filter]'));
  var baGalleryCards = Array.prototype.slice.call(document.querySelectorAll('[data-ba-category]'));
  var baFilterCount = document.getElementById('ba-filter-count');

  if (baFilterBtns.length && baGalleryCards.length) {
    baFilterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-ba-filter') || 'all';
        var visible = 0;

        baGalleryCards.forEach(function (card) {
          var cat = card.getAttribute('data-ba-category') || '';
          var show = filter === 'all' || cat === filter;
          card.hidden = !show;
          if (show) visible += 1;
        });

        baFilterBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        if (baFilterCount) {
          baFilterCount.textContent = 'Showing ' + visible + ' of ' + baGalleryCards.length + ' verified Before & After transformations';
        }
      });
    });
  }

  // 5C. Testimonials & Reviews Category Filter (reviews.html)
  var revFilterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-review-filter]'));
  var revCards = Array.prototype.slice.call(document.querySelectorAll('[data-review-category]'));
  var revFilterCount = document.getElementById('review-filter-count');

  if (revFilterBtns.length && revCards.length) {
    revFilterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-review-filter') || 'all';
        var visible = 0;

        revCards.forEach(function (card) {
          var cat = card.getAttribute('data-review-category') || '';
          var show = filter === 'all' || cat === filter;
          card.hidden = !show;
          if (show) visible += 1;
        });

        revFilterBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        if (revFilterCount) {
          revFilterCount.textContent = 'Showing ' + visible + ' of ' + revCards.length + ' verified 5-star customer reviews';
        }
      });
    });
  }

  // 5D. James Hardie ColorPlus Siding Colors Filter & Sample Selector (james-hardie-siding.html)
  var colorFilterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-color-filter]'));
  var colorSwatches = Array.prototype.slice.call(document.querySelectorAll('[data-color-name]'));
  var colorFilterCount = document.getElementById('hardie-color-count');
  var colorSelectedLabel = document.getElementById('hardie-selected-color');
  var colorSampleCta = document.getElementById('hardie-sample-cta');

  if (colorFilterBtns.length && colorSwatches.length) {
    colorFilterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var filter = btn.getAttribute('data-color-filter') || 'all';
        var visible = 0;

        colorSwatches.forEach(function (card) {
          var fam = card.getAttribute('data-color-family') || '';
          var show = filter === 'all' || fam === filter;
          card.hidden = !show;
          if (show) visible += 1;
        });

        colorFilterBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        if (colorFilterCount) {
          colorFilterCount.textContent = 'Showing ' + visible + ' of ' + colorSwatches.length + ' South Carolina Statement Collection\u00AE colors';
        }
      });
    });

    var activeColorName = '';
    colorSwatches.forEach(function (card) {
      card.addEventListener('click', function () {
        activeColorName = card.getAttribute('data-color-name') || '';
        colorSwatches.forEach(function (c) {
          var sel = c === card;
          c.classList.toggle('is-selected', sel);
          c.setAttribute('aria-pressed', String(sel));
        });
        if (colorSelectedLabel && activeColorName) {
          colorSelectedLabel.textContent = 'Selected Sample: ' + activeColorName + ' (James Hardie\u00AE ColorPlus\u00AE)';
        }
        if (colorSampleCta && activeColorName) {
          colorSampleCta.textContent = 'Request ' + activeColorName + ' Sample Visit';
        }
      });
    });

    if (colorSampleCta) {
      colorSampleCta.addEventListener('click', function () {
        var sel = document.getElementById('service-type');
        if (sel) {
          sel.value = 'James Hardie ColorPlus Pre-Painted Siding';
        }
        var detailsEl = document.getElementById('lead-details');
        if (detailsEl && activeColorName) {
          var note = 'Interested in viewing physical James Hardie ColorPlus sample: ' + activeColorName + '.';
          if (detailsEl.value.indexOf(activeColorName) === -1) {
            detailsEl.value = detailsEl.value ? (detailsEl.value.trim() + ' ' + note) : note;
          }
        }
      });
    }
  }

  // 6. Accessible FAQ Accordion
  document.querySelectorAll('[data-faq-trigger]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var panelId = btn.getAttribute('aria-controls');
      var panel = panelId ? document.getElementById(panelId) : null;
      var icon = btn.querySelector('.faq-item__icon');
      if (!panel) return;
      var isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isExpanded));
      panel.hidden = isExpanded;
      if (icon) icon.textContent = isExpanded ? '+' : '\u2212';
    });
  });

  // 7. Service Pre-Selection Links -> Estimate Form Dropdown
  var serviceSelect = document.getElementById('service-type');
  document.querySelectorAll('[data-select-service]').forEach(function (el) {
    el.addEventListener('click', function () {
      var val = el.getAttribute('data-select-service');
      if (serviceSelect && val) serviceSelect.value = val;
    });
  });

  // 8. Live Estimate Form Handler (Web3Forms FormData API + 12s Timeout + GA4 generate_lead)
  var form = document.getElementById('estimate-form');
  var formStatus = document.getElementById('form-status');
  if (form && formStatus) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var hp = form.querySelector('input[name="company_website"]');
      if (hp && hp.value.trim() !== '') {
        return;
      }

      var actionUrl = (form.getAttribute('action') || form.getAttribute('data-action-url') || '').trim();
      var accessKey = (form.getAttribute('data-access-key') || '').trim();
      var nameInput = form.querySelector('#lead-name');
      var phoneInput = form.querySelector('#lead-phone');
      var emailInput = form.querySelector('#lead-email');
      var locInput = form.querySelector('#lead-location');
      var timingInput = form.querySelector('#lead-timing');
      var detailsInput = form.querySelector('#lead-details');
      var submitBtn = form.querySelector('button[type="submit"]');

      var name = (nameInput ? nameInput.value : '').trim();
      var phone = (phoneInput ? phoneInput.value : '').trim();
      var email = (emailInput ? emailInput.value : '').trim();
      var loc = (locInput ? locInput.value : '').trim();
      var timing = (timingInput ? timingInput.value : '').trim();
      var details = (detailsInput ? detailsInput.value : '').trim();
      var service = serviceSelect ? serviceSelect.value : 'James Hardie / TimberTech Siding';

      if (!name || !phone) {
        formStatus.hidden = false;
        formStatus.style.borderColor = '#C92A2A';
        formStatus.innerHTML = '<strong>Please enter your name and phone number</strong> so Tim and our team can call you back, or call us directly at <a href="tel:+18437048566" style="text-decoration:underline;font-weight:700;">(843) 704-8566</a>.';
        if (!name && nameInput) nameInput.focus();
        else if (!phone && phoneInput) phoneInput.focus();
        return;
      }

      if (!actionUrl) {
        formStatus.hidden = false;
        formStatus.innerHTML = 'To request an estimate right now, call <a href="tel:+18437048566" style="text-decoration:underline;font-weight:700;">(843) 704-8566</a> or email <a href="mailto:tim.gentry@empiresc.net" style="text-decoration:underline;font-weight:700;">tim.gentry@empiresc.net</a>.';
        formStatus.focus();
        return;
      }

      var originalBtnText = submitBtn ? submitBtn.textContent : 'Request Your Free Estimate';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Your Request...';
      }

      var fd = new FormData();
      fd.append('access_key', accessKey);
      fd.append('subject', 'New Estimate Request: ' + service + ' (' + name + ')');
      fd.append('from_name', 'Empire Roofing & Remodeling Website');
      fd.append('name', name);
      fd.append('phone', phone);
      if (email && email.indexOf('@') > 0) {
        fd.append('email', email);
      }
      fd.append('service', service);
      fd.append('city_or_zip', loc || 'Not provided');
      if (timing) {
        fd.append('best_time_to_call', timing);
      }
      fd.append('message', details || 'Requested an estimate for ' + service);
      fd.append('page_url', window.location.href);

      var controller = typeof AbortController === 'function' ? new AbortController() : null;
      var timeoutId = controller ? setTimeout(function () { controller.abort(); }, 12000) : null;

      fetch(actionUrl, {
        method: 'POST',
        body: fd,
        signal: controller ? controller.signal : undefined
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) {
            if (!res.ok || data.success === false || data.success === 'false') {
              throw new Error(data.message || 'Submission failed');
            }
            return data;
          });
        })
        .then(function () {
          formStatus.hidden = false;
          formStatus.style.borderColor = '#1E7E34';
          formStatus.innerHTML =
            '<strong>Thank you, ' + escapeHtml(name) + '! Your estimate request has been sent.</strong> ' +
            'Tim Gentry and the Empire Roofing &amp; Remodeling team received your request for <strong>' + escapeHtml(service) + '</strong> and will follow up promptly. ' +
            'Need urgent leak help right now? Call <a href="tel:+18437048566" style="text-decoration:underline;font-weight:700;">(843) 704-8566</a>.';
          form.reset();
          formStatus.focus();

          if (typeof window.gtag === 'function') {
            window.gtag('event', 'generate_lead', {
              event_category: 'Estimate Form',
              event_label: service,
              page_location: window.location.href
            });
          }
        })
        .catch(function () {
          formStatus.hidden = false;
          formStatus.style.borderColor = '#C92A2A';
          formStatus.innerHTML =
            '<strong>We could not submit the form right now.</strong> ' +
            'Please call us directly at <a href="tel:+18437048566" style="text-decoration:underline;font-weight:700;">(843) 704-8566</a> ' +
            'or email <a href="mailto:tim.gentry@empiresc.net" style="text-decoration:underline;font-weight:700;">tim.gentry@empiresc.net</a> and we will take care of you right away.';
          formStatus.focus();
        })
        .finally(function () {
          if (timeoutId) clearTimeout(timeoutId);
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
          }
        });
    });
  }

  // 9. GA4 Click-to-Call Tracking
  document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'click_to_call', {
          event_category: 'Phone',
          event_label: link.getAttribute('href'),
          page_location: window.location.href
        });
      }
    });
  });

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
})();
