/* ==========================================================================
   Skibui Technologies - SKIBUITRONICS Electronics Store Catalog
   ========================================================================== */

(function () {
  var PRODUCTS = [
    {
      id: 'arduino-uno-r3',
      name: 'Arduino Uno R3 Development Board',
      category: 'Development Boards',
      price: '₹490',
      image: 'assets/products/arduino-uno.svg',
      description: 'ATmega328P microcontroller board with 14 digital I/O pins, 6 analog inputs, USB-B cable, and full IDE compatibility.',
      specs: ['MCU: ATmega328P (16 MHz)', 'Operating Voltage: 5V', 'Flash Memory: 32 KB', 'Includes USB Programming Cable']
    },
    {
      id: 'arduino-nano-v3',
      name: 'Arduino Nano V3.0 (Soldered)',
      category: 'Arduino Components',
      price: '₹290',
      image: 'assets/products/arduino-nano.svg',
      description: 'Compact breadboard-friendly Arduino board ideal for wearable electronics, mini-projects, and drone/robot controllers.',
      specs: ['MCU: ATmega328P', 'Form Factor: Breadboard-friendly', '8 Analog Inputs & PWM pins', 'Pre-soldered Header Pins']
    },
    {
      id: 'esp32-wroom-devkit',
      name: 'ESP32-WROOM-32 Wi-Fi + BLE DevKit',
      category: 'ESP32 Products',
      price: '₹420',
      image: 'assets/products/esp32-devkit.svg',
      description: 'Dual-core 240 MHz IoT microcontroller with built-in Wi-Fi, Bluetooth Low Energy, touch pins, and deep-sleep modes.',
      specs: ['Dual-Core Xtensa LX6 240MHz', 'Wi-Fi 802.11 b/g/n + BLE 4.2', '30/38 GPIO Pins with ADC/DAC', 'Micro-USB / CP2102 Driver']
    },
    {
      id: 'esp32-cam-module',
      name: 'ESP32-CAM Wi-Fi + OV2640 Camera',
      category: 'ESP32 Products',
      price: '₹590',
      image: 'assets/products/esp32-cam.svg',
      description: 'Ultra-compact Wi-Fi camera board with OV2640 2MP lens and MicroSD slot for smart doorbells and AI vision projects.',
      specs: ['OV2640 2MP Camera Included', 'MicroSD Card Slot up to 4GB', 'Built-in Flash LED', 'Supports Face Detection & RTSP']
    },
    {
      id: 'raspberry-pi-4b',
      name: 'Raspberry Pi 4 Model B (4GB RAM)',
      category: 'Development Boards',
      price: '₹5,450',
      image: 'assets/products/raspberry-pi-4.svg',
      description: 'Quad-core 64-bit single-board computer for edge AI, OpenCV vision projects, Linux servers, and embedded robotics.',
      specs: ['Broadcom BCM2711 Quad-Core', '4GB LPDDR4 RAM', 'Dual Micro-HDMI 4K Output', 'Gigabit Ethernet + Dual-Band Wi-Fi']
    },
    {
      id: 'pi-case-fan-cam-kit',
      name: 'Raspberry Pi Cooling Case & CSI Camera Kit',
      category: 'Raspberry Pi Accessories',
      price: '₹1,150',
      image: 'assets/products/pi-camera-kit.svg',
      description: 'Protective ABS enclosure with dual copper heatsinks, quiet cooling fan, and 5MP CSI ribbon camera module.',
      specs: ['5MP OV5647 CSI Camera + Ribbon', '5V Silent Brushless Cooling Fan', '3x Aluminum/Copper Heatsinks', 'Fits Raspberry Pi 4B']
    },
    {
      id: 'hc-sr04-ultrasonic',
      name: 'HC-SR04 Ultrasonic Distance Sensor',
      category: 'Sensors & Modules',
      price: '₹95',
      image: 'assets/products/ultrasonic-hc-sr04.svg',
      description: 'Reliable non-contact sonar ranging module for obstacle-avoiding robots, smart bins, and water-level meters.',
      specs: ['Range: 2 cm to 400 cm', 'Accuracy: ±3 mm', '5V DC Operating Voltage', '4-Pin Interface (VCC, Trig, Echo, GND)']
    },
    {
      id: 'dht22-sensor-module',
      name: 'DHT22 Digital Temp & Humidity Sensor',
      category: 'Sensors & Modules',
      price: '₹260',
      image: 'assets/products/dht22-sensor.svg',
      description: 'High-accuracy calibrated digital climate sensor for smart agriculture, weather stations, and cold-storage IoT nodes.',
      specs: ['Temp Range: -40°C to 80°C', 'Humidity: 0–100% RH (±2%)', 'Single-Wire Digital Signal', '3.3V – 5V Compatible']
    },
    {
      id: 'mq135-air-quality',
      name: 'MQ-135 Air Quality & Gas Sensor Module',
      category: 'Sensors & Modules',
      price: '₹165',
      image: 'assets/products/mq135-gas.svg',
      description: 'Detects ammonia, smoke, benzene, CO2, and air pollution levels with both analog and threshold digital outputs.',
      specs: ['Dual Analog + Digital Output', 'Onboard Sensitivity Potentiometer', '5V Heater Supply', 'Ideal for Environmental IoT']
    },
    {
      id: 'l298n-motor-driver',
      name: 'L298N Dual H-Bridge Motor Driver',
      category: 'Arduino Components',
      price: '₹180',
      image: 'assets/products/l298n-driver.svg',
      description: 'Heavy-duty dual-channel DC and stepper motor driver module with onboard 5V regulator and large heatsink.',
      specs: ['Drive Voltage: 5V – 35V DC', 'Peak Current: 2A per Channel', 'Drives 2 DC Motors or 1 Stepper', 'PWM Speed & Direction Control']
    },
    {
      id: '4wd-robot-chassis',
      name: '4WD Smart Robot Car Chassis Kit',
      category: 'Robotics Kits',
      price: '₹790',
      image: 'assets/products/smart-robot-chassis.svg',
      description: 'Complete mechanical chassis featuring dual acrylic plates, 4x geared BO motors, high-grip wheels, and battery holder.',
      specs: ['4x 150 RPM Geared BO Motors', '4x 65mm Rubber Grip Wheels', 'Laser-Cut Dual Acrylic Deck', 'Includes Fasteners & Battery Box']
    },
    {
      id: 'line-follower-kit',
      name: 'Line Follower & Obstacle Robot Kit',
      category: 'Robotics Kits',
      price: '₹1,650',
      image: 'assets/products/line-follower-kit.svg',
      description: 'Ready-to-build student robotics kit with Arduino Uno, L298N driver, IR sensor array, ultrasonic sensor, and jumper pack.',
      specs: ['Arduino Uno + L298N Included', '3x IR Line Tracking Sensors', 'HC-SR04 Ultrasonic Module', 'Step-by-Step Code & Wiring Guide']
    },
    {
      id: 'iot-smart-farming-kit',
      name: 'IoT Smart Agriculture Starter Kit',
      category: 'IoT Starter Kits',
      price: '₹1,890',
      image: 'assets/products/iot-agri-kit.svg',
      description: 'All-in-one smart irrigation kit with ESP32, soil moisture probe, DHT11 sensor, 1-channel relay, and mini submersible pump.',
      specs: ['ESP32 Wi-Fi Board + Breadboard', 'Capacitive Soil Sensor + DHT11', 'Mini 5V DC Water Pump + Tube', 'Includes Sample Cloud Telemetry Code']
    },
    {
      id: 'iot-smart-home-kit',
      name: 'ESP32 Smart Home Automation Kit',
      category: 'IoT Starter Kits',
      price: '₹1,750',
      image: 'assets/products/iot-home-kit.svg',
      description: 'Complete student and maker kit featuring ESP32, 4-channel relay board, 0.96" OLED display, PIR motion sensor, and jumpers.',
      specs: ['ESP32 DevKit + 4-Ch Relay Module', '0.96" I2C OLED Display', 'HC-SR501 PIR Motion + Buzzer', 'Sample MQTT / App Control Guide']
    }
  ];

  var activeCategory = 'All';
  var searchQuery = '';

  function createProductCard(product) {
    return (
      '<article class="glass-card" data-category="' + product.category + '">' +
        '<div class="card-media">' +
          '<img src="' + product.image + '" alt="' + product.name + '" loading="lazy" />' +
        '</div>' +
        '<span class="domain-badge">' + product.category + '</span>' +
        '<h3>' + product.name + '</h3>' +
        '<p style="margin-top:8px;font-size:0.91rem;">' + product.description + '</p>' +
        '<div style="display:flex;align-items:baseline;justify-content:space-between;margin-top:16px;">' +
          '<span class="price-tag">' + product.price + '</span>' +
          '<span class="price-note">In Stock • Lab Tested</span>' +
        '</div>' +
        '<div class="card-footer-actions">' +
          '<button type="button" class="btn btn-secondary btn-sm" data-product-details="' + product.id + '">View Details</button>' +
          '<button type="button" class="btn btn-primary btn-sm" data-enquire-product="' + product.name + '">Enquire Now</button>' +
        '</div>' +
      '</article>'
    );
  }

  function ensureElectronicsModals() {
    if (!document.getElementById('productDetailModal')) {
      var detailHtml =
        '<div class="modal-backdrop" id="productDetailModal" role="dialog" aria-modal="true" aria-labelledby="prodDetailTitle">' +
          '<div class="modal-dialog modal-lg">' +
            '<div class="modal-header">' +
              '<div>' +
                '<span class="domain-badge" id="prodDetailCategory" style="margin-bottom:8px;"></span>' +
                '<h3 class="modal-title" id="prodDetailTitle">Product Name</h3>' +
              '</div>' +
              '<button type="button" class="modal-close" data-close-modal="productDetailModal" aria-label="Close modal">' +
                '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
              '</button>' +
            '</div>' +
            '<div class="modal-body" id="prodDetailBody"></div>' +
          '</div>' +
        '</div>';
      document.body.insertAdjacentHTML('beforeend', detailHtml);
    }

    if (!document.getElementById('productEnquiryModal')) {
      var optionsHtml = PRODUCTS.map(function (p) {
        return '<option value="' + p.name + '">' + p.name + ' (' + p.price + ')</option>';
      }).join('');

      var enqHtml =
        '<div class="modal-backdrop" id="productEnquiryModal" role="dialog" aria-modal="true" aria-labelledby="prodEnqTitle">' +
          '<div class="modal-dialog">' +
            '<div class="modal-header">' +
              '<div>' +
                '<h3 class="modal-title" id="prodEnqTitle">SKIBUITRONICS Hardware Enquiry</h3>' +
                '<p class="modal-subtitle">Check bulk student pricing, availability, or Viluppuram pickup timing.</p>' +
              '</div>' +
              '<button type="button" class="modal-close" data-close-modal="productEnquiryModal" aria-label="Close modal">' +
                '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
              '</button>' +
            '</div>' +
            '<div class="modal-body">' +
              '<form id="productEnquiryForm" novalidate>' +
                '<div class="form-grid">' +
                  '<div class="form-group">' +
                    '<label class="form-label" for="prodEnqName">Your Name *</label>' +
                    '<input class="form-control" id="prodEnqName" type="text" placeholder="e.g. Vignesh Raj" data-validate="min3" required />' +
                    '<span class="error-text"></span>' +
                  '</div>' +
                  '<div class="form-group">' +
                    '<label class="form-label" for="prodEnqPhone">Phone / WhatsApp *</label>' +
                    '<input class="form-control" id="prodEnqPhone" type="tel" placeholder="+91 98765 43210" data-validate="phone" required />' +
                    '<span class="error-text"></span>' +
                  '</div>' +
                  '<div class="form-group">' +
                    '<label class="form-label" for="prodEnqEmail">Email Address *</label>' +
                    '<input class="form-control" id="prodEnqEmail" type="email" placeholder="you@email.com" data-validate="email" required />' +
                    '<span class="error-text"></span>' +
                  '</div>' +
                  '<div class="form-group">' +
                    '<label class="form-label" for="prodEnqQty">Required Quantity *</label>' +
                    '<input class="form-control" id="prodEnqQty" type="number" min="1" value="1" required />' +
                    '<span class="error-text"></span>' +
                  '</div>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label class="form-label" for="prodEnqItem">Product / Component *</label>' +
                  '<select class="form-control" id="prodEnqItem" required>' +
                    '<option value="">Select component</option>' +
                    optionsHtml +
                    '<option value="Custom BOM / Bulk College Order">Custom BOM / Bulk College Order</option>' +
                  '</select>' +
                  '<span class="error-text"></span>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label class="form-label" for="prodEnqNotes">Notes / Pickup Preference</label>' +
                  '<textarea class="form-control" id="prodEnqNotes" placeholder="Mention additional components or college project requirements..." style="min-height:86px;"></textarea>' +
                  '<span class="error-text"></span>' +
                '</div>' +
                '<button type="submit" class="btn btn-primary" style="width:100%">Send Component Enquiry</button>' +
              '</form>' +
            '</div>' +
          '</div>' +
        '</div>';

      document.body.insertAdjacentHTML('beforeend', enqHtml);

      var form = document.getElementById('productEnquiryForm');
      if (window.SkibuiValidation) {
        window.SkibuiValidation.attachLiveValidation(form);
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          if (!window.SkibuiValidation.validateForm(form)) return;
          var item = document.getElementById('prodEnqItem').value;
          window.SkibuiValidation.showToast(
            'Hardware Enquiry Sent!',
            'SKIBUITRONICS team will confirm availability for "' + item + '" shortly.',
            'success'
          );
          form.reset();
          document.getElementById('prodEnqQty').value = '1';
          window.SkibuiModal.close('productEnquiryModal');
        });
      }
    }
  }

  function openProductDetails(productId) {
    ensureElectronicsModals();
    var p = PRODUCTS.find(function (item) { return item.id === productId; });
    if (!p) return;

    document.getElementById('prodDetailCategory').textContent = p.category;
    document.getElementById('prodDetailTitle').textContent = p.name;

    var specsHtml = p.specs.map(function (s) {
      return '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg><span>' + s + '</span></li>';
    }).join('');

    document.getElementById('prodDetailBody').innerHTML =
      '<div class="card-media" style="margin-bottom:20px;">' +
        '<img src="' + p.image + '" alt="' + p.name + '" />' +
      '</div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:14px;">' +
        '<span class="price-tag" style="font-size:1.55rem;">' + p.price + '</span>' +
        '<span class="tag tag-cyan">Available at Viluppuram Store &amp; Project Lab</span>' +
      '</div>' +
      '<p style="margin-bottom:16px;">' + p.description + '</p>' +
      '<h4 style="margin-bottom:8px;">Technical Specifications</h4>' +
      '<ul class="deliverables-list">' + specsHtml + '</ul>' +
      '<div class="card-footer-actions" style="padding-top:16px;">' +
        '<button type="button" class="btn btn-primary" data-enquire-from-detail="' + p.name + '">Enquire Now</button>' +
        '<button type="button" class="btn btn-secondary" data-close-modal="productDetailModal">Close</button>' +
      '</div>';

    window.SkibuiModal.open('productDetailModal');
  }

  function openProductEnquiryModal(productName) {
    ensureElectronicsModals();
    var select = document.getElementById('prodEnqItem');
    if (select && productName) {
      select.value = productName;
    }
    window.SkibuiModal.open('productEnquiryModal');
  }

  function renderProducts() {
    var grid = document.getElementById('electronicsGrid');
    if (!grid) return;

    var q = searchQuery.trim().toLowerCase();
    var filtered = PRODUCTS.filter(function (p) {
      var catMatch = activeCategory === 'All' || p.category === activeCategory;
      var textMatch = !q ||
        p.name.toLowerCase().indexOf(q) !== -1 ||
        p.description.toLowerCase().indexOf(q) !== -1 ||
        p.category.toLowerCase().indexOf(q) !== -1 ||
        p.specs.join(' ').toLowerCase().indexOf(q) !== -1;
      return catMatch && textMatch;
    });

    var countEl = document.getElementById('electronicsCount');
    if (countEl) {
      countEl.textContent = 'Showing ' + filtered.length + ' of ' + PRODUCTS.length + ' Components';
    }

    if (filtered.length === 0) {
      grid.innerHTML =
        '<div class="empty-state">' +
          '<h3 style="margin-bottom:8px;">No components matched your search</h3>' +
          '<p style="margin-bottom:18px;">Try another keyword like ESP32, Arduino, Ultrasonic, or Robotics.</p>' +
          '<button type="button" class="btn btn-primary btn-sm" id="resetElectronicsFilters">Reset Catalog Filters</button>' +
        '</div>';
      return;
    }

    grid.innerHTML = filtered.map(createProductCard).join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    ensureElectronicsModals();
    renderProducts();

    var filterContainer = document.getElementById('electronicsFilters');
    if (filterContainer) {
      filterContainer.addEventListener('click', function (e) {
        var btn = e.target.closest('.filter-btn');
        if (!btn) return;
        filterContainer.querySelectorAll('.filter-btn').forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');
        activeCategory = btn.getAttribute('data-filter');
        renderProducts();
      });
    }

    var searchInput = document.getElementById('productSearch');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        searchQuery = e.target.value;
        renderProducts();
      });
    }

    document.addEventListener('click', function (e) {
      if (e.target.id === 'resetElectronicsFilters') {
        activeCategory = 'All';
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        if (filterContainer) {
          filterContainer.querySelectorAll('.filter-btn').forEach(function (b) {
            b.classList.toggle('active', b.getAttribute('data-filter') === 'All');
          });
        }
        renderProducts();
        return;
      }

      var detailBtn = e.target.closest('[data-product-details]');
      if (detailBtn) {
        openProductDetails(detailBtn.getAttribute('data-product-details'));
        return;
      }

      var enqBtn = e.target.closest('[data-enquire-product]');
      if (enqBtn) {
        openProductEnquiryModal(enqBtn.getAttribute('data-enquire-product'));
        return;
      }

      var detailEnqBtn = e.target.closest('[data-enquire-from-detail]');
      if (detailEnqBtn) {
        window.SkibuiModal.close('productDetailModal');
        openProductEnquiryModal(detailEnqBtn.getAttribute('data-enquire-from-detail'));
      }
    });
  });

  window.SKIBUI_PRODUCTS = PRODUCTS;
})();
