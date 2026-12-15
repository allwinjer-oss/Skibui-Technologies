/* ==========================================================================
   Skibui Technologies - Final Year & Academic Projects Module
   ========================================================================== */

(function () {
  var PROJECTS = [
    {
      id: 'ai-smart-attendance',
      title: 'AI-Based Smart Attendance System',
      domain: 'AI & Machine Learning',
      image: 'assets/images/projects/ai-attendance.svg',
      abstract:
        'Automated real-time classroom and workplace attendance system using facial recognition embeddings, anti-spoofing liveness detection, and automated CSV/dashboard reporting.',
      techStack: ['Python', 'OpenCV', 'FaceNet / dlib', 'Flask', 'SQLite'],
      hardware: 'HD Webcam / Laptop Camera (Optional Raspberry Pi 4 + Pi Camera)',
      deliverables: ['IEEE Base Paper & Abstract', 'Complete Source Code & Dataset', 'Architecture & UML Diagrams', 'Viva Voce PPT & Live Demo']
    },
    {
      id: 'ml-disease-prediction',
      title: 'ML-Based Disease Prediction',
      domain: 'AI & Machine Learning',
      image: 'assets/images/projects/disease-prediction.svg',
      abstract:
        'Predictive healthcare diagnosis portal utilizing ensemble machine learning models to assess diabetes, heart risk, and liver health from clinical parameters.',
      techStack: ['Python', 'Scikit-Learn', 'Random Forest', 'XGBoost', 'Streamlit / Flask'],
      hardware: 'Standard PC / Cloud Server (No specialized hardware required)',
      deliverables: ['IEEE Research Documentation', 'Trained Models & Evaluation Metrics', 'Interactive Web UI', 'Complete Project Report']
    },
    {
      id: 'iot-smart-agriculture',
      title: 'IoT Smart Agriculture Monitoring',
      domain: 'IoT & Embedded Systems',
      image: 'assets/images/projects/smart-agriculture.svg',
      abstract:
        'Precision farming solution monitoring soil moisture, ambient humidity, temperature, and automated drip irrigation pump switching with cloud alerts.',
      techStack: ['ESP32', 'Embedded C / Arduino IDE', 'MQTT', 'Blynk / Web Dashboard'],
      hardware: 'ESP32 DevKit, Capacitive Soil Moisture Sensor, DHT22, 5V Relay, Mini Water Pump',
      deliverables: ['Tested Hardware Kit', 'Firmware & Cloud Dashboard', 'Circuit Schematic & PCB Guide', 'IEEE Paper & Project Report']
    },
    {
      id: 'esp32-home-automation',
      title: 'ESP32 Home Automation',
      domain: 'IoT & Embedded Systems',
      image: 'assets/images/projects/esp32-home.svg',
      abstract:
        'Wi-Fi and voice-ready smart home appliance controller with manual override switches, energy scheduling, and real-time mobile telemetry.',
      techStack: ['ESP32', 'C++', 'WebSockets / MQTT', 'Mobile App / Web UI'],
      hardware: 'ESP32-WROOM-32, 4-Channel Optocoupler Relay Module, DHT11, 5V Power Supply',
      deliverables: ['Working Hardware Prototype', 'Mobile & Web Control Code', 'Block Diagram & Documentation', 'Live Lab Demonstration']
    },
    {
      id: 'ai-fake-news',
      title: 'AI Fake News Detection',
      domain: 'AI & Machine Learning',
      image: 'assets/images/projects/fake-news.svg',
      abstract:
        'Natural Language Processing classifier that analyzes article headlines and body content using TF-IDF and transformer embeddings to flag misinformation.',
      techStack: ['Python', 'NLTK / SpaCy', 'BERT / Logistic Regression', 'FastAPI / React'],
      hardware: 'Standard Laptop / Desktop',
      deliverables: ['Model Training Notebooks', 'Web Classifier Application', 'Confusion Matrix & ROC Charts', 'IEEE Format Documentation']
    },
    {
      id: 'smart-energy-monitoring',
      title: 'Smart Energy Monitoring',
      domain: 'IoT & Embedded Systems',
      image: 'assets/images/projects/smart-energy.svg',
      abstract:
        'Real-time AC voltage, current, power factor, and kWh consumption meter with threshold overload cutoff alerts and monthly tariff prediction.',
      techStack: ['ESP32', 'Embedded C', 'Chart.js Dashboard', 'Firebase / REST API'],
      hardware: 'ESP32, PZEM-004T AC Energy Sensor / ACS712, OLED 0.96" Display, Relay',
      deliverables: ['Calibrated Hardware Unit', 'Live Telemetry Dashboard', 'Circuit & Safety Guide', 'IEEE Report & PPT']
    },
    {
      id: 'online-exam-management',
      title: 'Online Examination Management',
      domain: 'Web & Mobile Apps',
      image: 'assets/images/projects/online-exam.svg',
      abstract:
        'Role-based digital assessment platform with timed MCQ/coding tests, tab-switch proctoring alerts, instant grading, and analytics for faculty.',
      techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth'],
      hardware: 'Standard Web Browser & Cloud / Localhost Setup',
      deliverables: ['Full MERN Source Code', 'Admin, Faculty & Student Portals', 'ER & DFD Diagrams', 'Deployment & Viva Support']
    },
    {
      id: 'ai-traffic-management',
      title: 'AI Traffic Management',
      domain: 'AI & Machine Learning',
      image: 'assets/images/projects/ai-traffic.svg',
      abstract:
        'Computer vision system that counts vehicle density across four road lanes in real time and dynamically adjusts traffic signal green-light timers.',
      techStack: ['Python', 'YOLOv8', 'OpenCV', 'PyTorch', 'Simulation UI'],
      hardware: 'Webcam / Video Feed (Optional Arduino + LED Traffic Signal Prototype)',
      deliverables: ['Object Detection Pipeline', 'Dynamic Signal Controller', 'IEEE Documentation & PPT', 'Code Walkthrough']
    },
    {
      id: 'autonomous-robotics',
      title: 'Autonomous Robotics System',
      domain: 'Robotics',
      image: 'assets/images/projects/autonomous-robotics.svg',
      abstract:
        'Multi-sensor autonomous navigation rover capable of obstacle avoidance, path correction, and wireless telemetry monitoring for warehouse or campus transport.',
      techStack: ['Arduino Mega / ESP32', 'Embedded C++', 'Ultrasonic & IR Fusion', 'PID Control'],
      hardware: '4WD Chassis, Arduino Mega/Uno, L298N Motor Driver, HC-SR04 Array, Li-Ion Battery Pack',
      deliverables: ['Assembled Autonomous Rover', 'Firmware & Sensor Calibration', 'Hardware Architecture Report', 'Testing & Demo Session']
    },
    {
      id: 'face-recognition-security',
      title: 'Face Recognition Security System',
      domain: 'AI & Machine Learning',
      image: 'assets/images/projects/face-security.svg',
      abstract:
        'Smart door access and intrusion alert solution combining Raspberry Pi edge computer vision with solenoid lock actuation and instant intruder snapshots.',
      techStack: ['Python', 'OpenCV', 'LBPH / DeepFace', 'Raspberry Pi OS', 'Telegram/Email Alerts'],
      hardware: 'Raspberry Pi 4, Pi Camera / USB Cam, 5V Relay, 12V Solenoid Lock',
      deliverables: ['Integrated Edge AI Hardware Kit', 'Source Code & Database', 'System Architecture & IEEE Paper', '1-on-1 Viva Preparation']
    },
    {
      id: 'smart-campus-bus',
      title: 'Smart Campus Bus Tracking App',
      domain: 'Web & Mobile Apps',
      image: 'assets/images/projects/campus-bus.svg',
      abstract:
        'Real-time college transport tracking application providing live route coordinates, ETA notifications for students, and admin fleet management.',
      techStack: ['React / PWA', 'Node.js', 'Socket.io', 'MongoDB', 'Leaflet / GPS Telemetry'],
      hardware: 'Optional NEO-6M GPS + ESP8266 Tracker Unit or Mobile GPS Simulator',
      deliverables: ['Student & Driver Apps', 'Backend Real-Time Server', 'System Design & Test Cases', 'Complete Project Report']
    },
    {
      id: 'gesture-robotic-arm',
      title: 'Gesture-Controlled Robotic Arm',
      domain: 'Robotics',
      image: 'assets/images/projects/robotic-arm.svg',
      abstract:
        '4-DOF articulated robotic arm controlled wirelessly via hand-tilt accelerometer gestures for hazardous material handling and automation labs.',
      techStack: ['Arduino Nano', 'ESP-NOW / NRF24L01', 'C++', 'Servo Kinematics'],
      hardware: '4-DOF Robotic Arm Frame, 4x MG995/SG90 Servos, MPU6050 Gyro Sensor, 2x Arduino',
      deliverables: ['Calibrated Arm + Glove Controller', 'Transmitter & Receiver Code', 'Mechanical & Circuit Docs', 'Live Lab Demo']
    }
  ];

  function createProjectCard(project) {
    var tagsHtml = project.techStack
      .map(function (t) {
        return '<span class="tag tag-cyan">' + t + '</span>';
      })
      .join('');

    return (
      '<article class="glass-card" data-domain="' + project.domain + '">' +
        '<div class="card-media">' +
          '<img src="' + project.image + '" alt="' + project.title + '" loading="lazy" />' +
        '</div>' +
        '<span class="domain-badge">' + project.domain + '</span>' +
        '<h3>' + project.title + '</h3>' +
        '<p style="margin-top:8px;font-size:0.92rem;">' + project.abstract + '</p>' +
        '<div class="tag-list">' + tagsHtml + '</div>' +
        '<p style="font-size:0.83rem;color:var(--slate-600);margin-top:4px;"><strong>Hardware:</strong> ' + project.hardware + '</p>' +
        '<div class="card-footer-actions">' +
          '<button type="button" class="btn btn-secondary btn-sm" data-project-details="' + project.id + '">View Details</button>' +
          '<button type="button" class="btn btn-primary btn-sm" data-book-demo="' + project.title + '">Book Project Demo</button>' +
        '</div>' +
      '</article>'
    );
  }

  function ensureProjectModals() {
    if (!document.getElementById('projectDetailModal')) {
      var detailHtml =
        '<div class="modal-backdrop" id="projectDetailModal" role="dialog" aria-modal="true" aria-labelledby="projDetailTitle">' +
          '<div class="modal-dialog modal-lg">' +
            '<div class="modal-header">' +
              '<div>' +
                '<span class="domain-badge" id="projDetailDomain" style="margin-bottom:8px;"></span>' +
                '<h3 class="modal-title" id="projDetailTitle">Project Title</h3>' +
              '</div>' +
              '<button type="button" class="modal-close" data-close-modal="projectDetailModal" aria-label="Close modal">' +
                '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
              '</button>' +
            '</div>' +
            '<div class="modal-body" id="projDetailBody"></div>' +
          '</div>' +
        '</div>';
      document.body.insertAdjacentHTML('beforeend', detailHtml);
    }

    if (!document.getElementById('projectDemoModal')) {
      var optionsHtml = PROJECTS.map(function (p) {
        return '<option value="' + p.title + '">' + p.title + '</option>';
      }).join('');

      var demoHtml =
        '<div class="modal-backdrop" id="projectDemoModal" role="dialog" aria-modal="true" aria-labelledby="projDemoTitle">' +
          '<div class="modal-dialog">' +
            '<div class="modal-header">' +
              '<div>' +
                '<h3 class="modal-title" id="projDemoTitle">Book a Final Year Project Demo</h3>' +
                '<p class="modal-subtitle">Schedule an in-person lab walkthrough in Viluppuram or live online demo.</p>' +
              '</div>' +
              '<button type="button" class="modal-close" data-close-modal="projectDemoModal" aria-label="Close modal">' +
                '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
              '</button>' +
            '</div>' +
            '<div class="modal-body">' +
              '<form id="projectDemoForm" novalidate>' +
                '<div class="form-grid">' +
                  '<div class="form-group">' +
                    '<label class="form-label" for="demoStudentName">Student Name *</label>' +
                    '<input class="form-control" id="demoStudentName" type="text" placeholder="e.g. Arun Kumar" data-validate="min3" required />' +
                    '<span class="error-text"></span>' +
                  '</div>' +
                  '<div class="form-group">' +
                    '<label class="form-label" for="demoPhone">Phone / WhatsApp *</label>' +
                    '<input class="form-control" id="demoPhone" type="tel" placeholder="+91 98765 43210" data-validate="phone" required />' +
                    '<span class="error-text"></span>' +
                  '</div>' +
                  '<div class="form-group">' +
                    '<label class="form-label" for="demoEmail">Email Address *</label>' +
                    '<input class="form-control" id="demoEmail" type="email" placeholder="student@college.edu" data-validate="email" required />' +
                    '<span class="error-text"></span>' +
                  '</div>' +
                  '<div class="form-group">' +
                    '<label class="form-label" for="demoCollege">College &amp; Department *</label>' +
                    '<input class="form-control" id="demoCollege" type="text" placeholder="e.g. CSE / ECE / IT" data-validate="min3" required />' +
                    '<span class="error-text"></span>' +
                  '</div>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label class="form-label" for="demoProjectSelect">Selected Project *</label>' +
                  '<select class="form-control" id="demoProjectSelect" required>' +
                    '<option value="">Choose a project</option>' +
                    optionsHtml +
                    '<option value="Custom Project Idea">Custom Project Idea</option>' +
                  '</select>' +
                  '<span class="error-text"></span>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label class="form-label" for="demoMode">Preferred Demo Mode *</label>' +
                  '<select class="form-control" id="demoMode" required>' +
                    '<option value="">Select mode</option>' +
                    '<option value="Offline Lab Visit (Viluppuram)">Offline Lab Visit (Viluppuram)</option>' +
                    '<option value="Live Google Meet / Screen Share">Live Google Meet / Screen Share</option>' +
                  '</select>' +
                  '<span class="error-text"></span>' +
                '</div>' +
                '<button type="submit" class="btn btn-primary" style="width:100%">Request Project Demo</button>' +
              '</form>' +
            '</div>' +
          '</div>' +
        '</div>';

      document.body.insertAdjacentHTML('beforeend', demoHtml);

      var form = document.getElementById('projectDemoForm');
      if (window.SkibuiValidation) {
        window.SkibuiValidation.attachLiveValidation(form);
        form.addEventListener('submit', function (e) {
          e.preventDefault();
          if (!window.SkibuiValidation.validateForm(form)) return;
          var proj = document.getElementById('demoProjectSelect').value;
          window.SkibuiValidation.showToast(
            'Project Demo Booked!',
            'Our project mentor will schedule your demo for "' + proj + '" shortly.',
            'success'
          );
          form.reset();
          window.SkibuiModal.close('projectDemoModal');
        });
      }
    }
  }

  function openProjectDetails(projectId) {
    ensureProjectModals();
    var p = PROJECTS.find(function (item) { return item.id === projectId; });
    if (!p) return;

    document.getElementById('projDetailDomain').textContent = p.domain;
    document.getElementById('projDetailTitle').textContent = p.title;

    var tags = p.techStack.map(function (t) { return '<span class="tag tag-blue">' + t + '</span>'; }).join('');
    var deliverables = p.deliverables.map(function (d) {
      return '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg><span>' + d + '</span></li>';
    }).join('');

    document.getElementById('projDetailBody').innerHTML =
      '<div class="card-media" style="margin-bottom:20px;">' +
        '<img src="' + p.image + '" alt="' + p.title + '" />' +
      '</div>' +
      '<h4 style="margin-bottom:8px;">Project Abstract</h4>' +
      '<p style="margin-bottom:16px;">' + p.abstract + '</p>' +
      '<h4 style="margin-bottom:8px;">Technology Stack</h4>' +
      '<div class="tag-list" style="margin-top:0;margin-bottom:16px;">' + tags + '</div>' +
      '<h4 style="margin-bottom:6px;">Hardware Requirements</h4>' +
      '<p style="margin-bottom:16px;">' + p.hardware + '</p>' +
      '<h4 style="margin-bottom:8px;">What You Receive (IEEE Standard Support)</h4>' +
      '<ul class="deliverables-list">' + deliverables + '</ul>' +
      '<div class="card-footer-actions" style="padding-top:16px;">' +
        '<button type="button" class="btn btn-primary" data-book-demo-from-detail="' + p.title + '">Book Project Demo</button>' +
        '<button type="button" class="btn btn-secondary" data-close-modal="projectDetailModal">Close</button>' +
      '</div>';

    window.SkibuiModal.open('projectDetailModal');
  }

  function openProjectDemoModal(projectTitle) {
    ensureProjectModals();
    var select = document.getElementById('demoProjectSelect');
    if (select && projectTitle) {
      select.value = projectTitle;
    }
    window.SkibuiModal.open('projectDemoModal');
  }

  function renderProjects(domain) {
    var grid = document.getElementById('projectsGrid');
    if (!grid) return;

    var filtered = domain && domain !== 'All'
      ? PROJECTS.filter(function (p) { return p.domain === domain; })
      : PROJECTS;

    grid.innerHTML = filtered.map(createProjectCard).join('');

    var countEl = document.getElementById('projectsCount');
    if (countEl) {
      countEl.textContent = 'Showing ' + filtered.length + ' of ' + PROJECTS.length + ' Projects';
    }
  }

  function renderHomeFeaturedProjects() {
    var grid = document.getElementById('homeFeaturedProjects');
    if (!grid) return;
    var featuredIds = ['ai-smart-attendance', 'iot-smart-agriculture', 'autonomous-robotics'];
    var featured = PROJECTS.filter(function (p) {
      return featuredIds.indexOf(p.id) !== -1;
    });
    grid.innerHTML = featured.map(createProjectCard).join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    ensureProjectModals();
    renderProjects('All');
    renderHomeFeaturedProjects();

    var filterContainer = document.getElementById('projectFilters');
    if (filterContainer) {
      filterContainer.addEventListener('click', function (e) {
        var btn = e.target.closest('.filter-btn');
        if (!btn) return;
        filterContainer.querySelectorAll('.filter-btn').forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');
        renderProjects(btn.getAttribute('data-filter'));
      });
    }

    document.addEventListener('click', function (e) {
      var detailBtn = e.target.closest('[data-project-details]');
      if (detailBtn) {
        openProjectDetails(detailBtn.getAttribute('data-project-details'));
        return;
      }

      var demoBtn = e.target.closest('[data-book-demo]');
      if (demoBtn) {
        openProjectDemoModal(demoBtn.getAttribute('data-book-demo'));
        return;
      }

      var detailDemoBtn = e.target.closest('[data-book-demo-from-detail]');
      if (detailDemoBtn) {
        window.SkibuiModal.close('projectDetailModal');
        openProjectDemoModal(detailDemoBtn.getAttribute('data-book-demo-from-detail'));
      }
    });
  });

  window.SKIBUI_PROJECTS = PROJECTS;
})();
