/* ==========================================================================
   Skibui Technologies - SKIBUITRONICS Electronics Store Catalog
   All store/product/electronics interactions navigate to https://skibuitronics.com/
   ========================================================================== */

(function () {
  var STORE_URL = 'https://skibuitronics.com/';

  var PRODUCTS = [
    {
      id: 'arduino-uno-r3',
      name: 'Arduino Uno R3 Development Board',
      category: 'Development Boards',
      price: '₹490',
      image: 'assets/products/arduino-uno.svg',
      description: 'ATmega328P microcontroller board with 14 digital I/O pins, 6 analog inputs, USB-B cable, and full IDE compatibility.'
    },
    {
      id: 'arduino-nano-v3',
      name: 'Arduino Nano V3.0 (Soldered)',
      category: 'Arduino Components',
      price: '₹290',
      image: 'assets/products/arduino-nano.svg',
      description: 'Compact breadboard-friendly Arduino board ideal for wearable electronics, mini-projects, and drone/robot controllers.'
    },
    {
      id: 'esp32-wroom-devkit',
      name: 'ESP32-WROOM-32 Wi-Fi + BLE DevKit',
      category: 'ESP32 Products',
      price: '₹420',
      image: 'assets/products/esp32-devkit.svg',
      description: 'Dual-core 240 MHz IoT microcontroller with built-in Wi-Fi, Bluetooth Low Energy, touch pins, and deep-sleep modes.'
    },
    {
      id: 'esp32-cam-module',
      name: 'ESP32-CAM Wi-Fi + OV2640 Camera',
      category: 'ESP32 Products',
      price: '₹590',
      image: 'assets/products/esp32-cam.svg',
      description: 'Ultra-compact Wi-Fi camera board with OV2640 2MP lens and MicroSD slot for smart doorbells and AI vision projects.'
    },
    {
      id: 'raspberry-pi-4b',
      name: 'Raspberry Pi 4 Model B (4GB RAM)',
      category: 'Development Boards',
      price: '₹5,450',
      image: 'assets/products/raspberry-pi-4.svg',
      description: 'Quad-core 64-bit single-board computer for edge AI, OpenCV vision projects, Linux servers, and embedded robotics.'
    },
    {
      id: 'pi-case-fan-cam-kit',
      name: 'Raspberry Pi Cooling Case & CSI Camera Kit',
      category: 'Raspberry Pi Accessories',
      price: '₹1,150',
      image: 'assets/products/pi-camera-kit.svg',
      description: 'Protective ABS enclosure with dual copper heatsinks, quiet cooling fan, and 5MP CSI ribbon camera module.'
    },
    {
      id: 'hc-sr04-ultrasonic',
      name: 'HC-SR04 Ultrasonic Distance Sensor',
      category: 'Sensors & Modules',
      price: '₹95',
      image: 'assets/products/ultrasonic-hc-sr04.svg',
      description: 'Reliable non-contact sonar ranging module for obstacle-avoiding robots, smart bins, and water-level meters.'
    },
    {
      id: 'dht22-sensor-module',
      name: 'DHT22 Digital Temp & Humidity Sensor',
      category: 'Sensors & Modules',
      price: '₹260',
      image: 'assets/products/dht22-sensor.svg',
      description: 'High-accuracy calibrated digital climate sensor for smart agriculture, weather stations, and cold-storage IoT nodes.'
    },
    {
      id: 'mq135-air-quality',
      name: 'MQ-135 Air Quality & Gas Sensor Module',
      category: 'Sensors & Modules',
      price: '₹165',
      image: 'assets/products/mq135-gas.svg',
      description: 'Detects ammonia, smoke, benzene, CO2, and air pollution levels with both analog and threshold digital outputs.'
    },
    {
      id: 'l298n-motor-driver',
      name: 'L298N Dual H-Bridge Motor Driver',
      category: 'Arduino Components',
      price: '₹180',
      image: 'assets/products/l298n-driver.svg',
      description: 'Heavy-duty dual-channel DC and stepper motor driver module with onboard 5V regulator and large heatsink.'
    },
    {
      id: '4wd-robot-chassis',
      name: '4WD Smart Robot Car Chassis Kit',
      category: 'Robotics Kits',
      price: '₹790',
      image: 'assets/products/smart-robot-chassis.svg',
      description: 'Complete mechanical chassis featuring dual acrylic plates, 4x geared BO motors, high-grip wheels, and battery holder.'
    },
    {
      id: 'line-follower-kit',
      name: 'Line Follower & Obstacle Robot Kit',
      category: 'Robotics Kits',
      price: '₹1,650',
      image: 'assets/products/line-follower-kit.svg',
      description: 'Ready-to-build student robotics kit with Arduino Uno, L298N driver, IR sensor array, ultrasonic sensor, and jumper pack.'
    },
    {
      id: 'iot-smart-farming-kit',
      name: 'IoT Smart Agriculture Starter Kit',
      category: 'IoT Starter Kits',
      price: '₹1,890',
      image: 'assets/products/iot-agri-kit.svg',
      description: 'All-in-one smart irrigation kit with ESP32, soil moisture probe, DHT11 sensor, 1-channel relay, and mini submersible pump.'
    },
    {
      id: 'iot-smart-home-kit',
      name: 'ESP32 Smart Home Automation Kit',
      category: 'IoT Starter Kits',
      price: '₹1,750',
      image: 'assets/products/iot-home-kit.svg',
      description: 'Complete student and maker kit featuring ESP32, 4-channel relay board, 0.96" OLED display, PIR motion sensor, and jumpers.'
    }
  ];

  function createProductCard(product) {
    return (
      '<article class="glass-card skibuitronics-card" data-category="' + product.category + '" style="cursor:pointer;">' +
        '<div class="card-media">' +
          '<img src="' + product.image + '" alt="' + product.name + '" loading="lazy" />' +
        '</div>' +
        '<span class="domain-badge">' + product.category + '</span>' +
        '<h3>' + product.name + '</h3>' +
        '<p style="margin-top:8px;font-size:0.91rem;">' + product.description + '</p>' +
        '<div style="display:flex;align-items:baseline;justify-content:space-between;margin-top:16px;">' +
          '<span class="price-tag">' + product.price + '</span>' +
          '<span class="price-note">SKIBUITRONICS Store</span>' +
        '</div>' +
        '<div class="card-footer-actions">' +
          '<a href="' + STORE_URL + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="width:100%;">Explore on Skibuitronics</a>' +
        '</div>' +
      '</article>'
    );
  }

  function renderProducts() {
    var grid = document.getElementById('electronicsGrid');
    if (!grid) return;
    grid.innerHTML = PRODUCTS.map(createProductCard).join('');
  }

  function navigateToStore() {
    window.open(STORE_URL, '_blank', 'noopener,noreferrer');
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderProducts();

    var isElectronicsPage = document.body.classList.contains('electronics-page');
    var electronicsSection = document.getElementById('electronics');

    if (isElectronicsPage) {
      // On electronics.html, clicking anywhere in the main catalog/content redirects to skibuitronics.com
      var mainEl = document.querySelector('main');
      if (mainEl) {
        mainEl.style.cursor = 'pointer';
        mainEl.addEventListener('click', function (e) {
          var anchor = e.target.closest('a[href="' + STORE_URL + '"]');
          if (anchor) return;
          e.preventDefault();
          navigateToStore();
        });
      }
    } else if (electronicsSection) {
      // In the single-page #electronics section, clicking any filter chip, card, or store button navigates to skibuitronics.com
      electronicsSection.addEventListener('click', function (e) {
        if (e.target.closest('a[href="' + STORE_URL + '"]')) return;
        if (e.target.closest('.skibuitronics-card, .filter-btn, .hardware-chip, .search-input, button')) {
          e.preventDefault();
          navigateToStore();
        }
      });
    }
  });

  window.SKIBUI_PRODUCTS = PRODUCTS;
  window.SKIBUITRONICS_URL = STORE_URL;
})();
