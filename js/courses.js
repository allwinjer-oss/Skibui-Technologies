/* ==========================================================================
   Skibui Technologies - Training Courses & Internships Module
   ========================================================================== */

(function () {
  var COURSES = [
    {
      id: 'fullstack-web',
      title: 'Full Stack Web Development',
      category: 'Web & Full Stack',
      duration: '12 Weeks (Training + Internship)',
      mode: 'Online / Offline at Viluppuram',
      description:
        'Master end-to-end web engineering from responsive HTML5/CSS3 interfaces to scalable REST APIs and relational/NoSQL databases.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'SQL & MongoDB'],
      outcomes: [
        'Build and deploy 3 production-ready web applications',
        'Design RESTful APIs with authentication and role access',
        'Complete internship certification & GitHub portfolio'
      ]
    },
    {
      id: 'mern-stack',
      title: 'MERN Stack Development',
      category: 'Web & Full Stack',
      duration: '10 Weeks (Live Project Track)',
      mode: 'Online / Offline at Viluppuram',
      description:
        'Industry-focused program covering MongoDB, Express.js, React, and Node.js with modern state management and cloud deployment.',
      tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT'],
      outcomes: [
        'Architect full-stack SPAs with clean component patterns',
        'Implement real-time dashboards and payment-ready APIs',
        'Prepare for product startup & software developer interviews'
      ]
    },
    {
      id: 'react-js',
      title: 'React JS',
      category: 'Web & Full Stack',
      duration: '6 Weeks',
      mode: 'Online / Offline at Viluppuram',
      description:
        'Deep dive into modern React hooks, routing, API integration, performance tuning, and modular frontend architecture.',
      tags: ['React 18', 'Hooks', 'Context API', 'REST APIs', 'Vite'],
      outcomes: [
        'Build dynamic multi-view SPAs with reusable components',
        'Consume third-party APIs with loading and error states',
        'Deploy optimized frontend builds to cloud hosting'
      ]
    },
    {
      id: 'python-prog',
      title: 'Python Programming',
      category: 'Programming & Data',
      duration: '6 Weeks',
      mode: 'Online / Offline at Viluppuram',
      description:
        'Strong foundation in Python syntax, OOP, file handling, automation scripts, and backend basics with Flask/Django.',
      tags: ['Python 3', 'OOP', 'Flask', 'Automation', 'DSA Basics'],
      outcomes: [
        'Write clean, modular Python code for real problem statements',
        'Automate data processing and build lightweight web APIs',
        'Crack technical coding rounds with confidence'
      ]
    },
    {
      id: 'java-prog',
      title: 'Java Programming',
      category: 'Programming & Data',
      duration: '8 Weeks',
      mode: 'Online / Offline at Viluppuram',
      description:
        'Comprehensive Core Java, object-oriented architecture, Collections Framework, JDBC, and Spring Boot essentials.',
      tags: ['Core Java', 'OOP', 'Collections', 'JDBC', 'Spring Boot'],
      outcomes: [
        'Master enterprise-grade OOP design and exception handling',
        'Connect Java applications cleanly to SQL databases',
        'Develop mini-projects suited for campus placements'
      ]
    },
    {
      id: 'data-science',
      title: 'Data Science',
      category: 'Programming & Data',
      duration: '10 Weeks',
      mode: 'Online / Offline at Viluppuram',
      description:
        'Learn data wrangling, exploratory visualization, statistical modeling, and predictive analytics using Python.',
      tags: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-Learn', 'SQL'],
      outcomes: [
        'Clean, analyze, and visualize complex real-world datasets',
        'Build regression, classification, and clustering models',
        'Present data-driven insights with interactive notebooks'
      ]
    },
    {
      id: 'artificial-intelligence',
      title: 'Artificial Intelligence',
      category: 'Programming & Data',
      duration: '10 Weeks',
      mode: 'Online / Offline at Viluppuram',
      description:
        'Hands-on AI training covering neural networks, OpenCV computer vision, NLP pipelines, and model deployment.',
      tags: ['TensorFlow', 'OpenCV', 'NLP', 'Deep Learning', 'Python'],
      outcomes: [
        'Train computer vision and natural language models',
        'Deploy AI inference models behind web interfaces',
        'Build IEEE-grade AI prototypes for final year projects'
      ]
    },
    {
      id: 'ui-ux-design',
      title: 'UI/UX Design',
      category: 'Design & Marketing',
      duration: '6 Weeks',
      mode: 'Online / Offline at Viluppuram',
      description:
        'Learn user research, wireframing, design systems, interactive prototyping in Figma, and developer handoff.',
      tags: ['Figma', 'Wireframing', 'Design Systems', 'Prototyping', 'UX'],
      outcomes: [
        'Conduct user flows, personas, and usability testing',
        'Craft mobile & web UI kits with auto-layout and tokens',
        'Publish 2 complete Behance/Dribbble UI/UX case studies'
      ]
    },
    {
      id: 'graphic-design',
      title: 'Graphic Design',
      category: 'Design & Marketing',
      duration: '6 Weeks',
      mode: 'Online / Offline at Viluppuram',
      description:
        'Master brand identity, social media creatives, typography, color psychology, and print/digital visual communication.',
      tags: ['Photoshop', 'Illustrator', 'Canva Pro', 'Branding', 'Typography'],
      outcomes: [
        'Design logos, posters, pitch decks, and social campaigns',
        'Apply grid alignment, hierarchy, and visual storytelling',
        'Deliver client-ready print and digital brand assets'
      ]
    },
    {
      id: 'digital-marketing',
      title: 'Digital Marketing',
      category: 'Design & Marketing',
      duration: '6 Weeks',
      mode: 'Online / Offline at Viluppuram',
      description:
        'Practical growth marketing training spanning Meta Ads, Google Ads, content strategy, lead funnels, and analytics.',
      tags: ['Meta Ads', 'Google Ads', 'Content Strategy', 'GA4', 'Funnels'],
      outcomes: [
        'Launch and optimize paid ad campaigns for local businesses',
        'Measure ROI using Google Analytics and conversion tracking',
        'Create full-funnel social media growth strategies'
      ]
    },
    {
      id: 'seo-training',
      title: 'SEO Training',
      category: 'Design & Marketing',
      duration: '4 Weeks',
      mode: 'Online / Offline at Viluppuram',
      description:
        'Focused Search Engine Optimization course covering technical SEO, keyword architecture, local GMB ranking, and audits.',
      tags: ['On-Page SEO', 'Technical SEO', 'Search Console', 'Local SEO'],
      outcomes: [
        'Perform complete site audits and keyword gap analysis',
        'Rank local Tamil Nadu businesses on Google Maps & Search',
        'Improve Core Web Vitals, schema markup, and backlinks'
      ]
    }
  ];

  function createCourseCard(course) {
    var tagsHtml = course.tags
      .map(function (t) {
        return '<span class="tag tag-blue">' + t + '</span>';
      })
      .join('');

    var outcomesHtml = course.outcomes
      .map(function (o) {
        return (
          '<li>' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' +
            '<span>' + o + '</span>' +
          '</li>'
        );
      })
      .join('');

    return (
      '<article class="glass-card" data-category="' + course.category + '">' +
        '<span class="domain-badge">' + course.category + '</span>' +
        '<h3>' + course.title + '</h3>' +
        '<p style="margin-top:10px;font-size:0.94rem;">' + course.description + '</p>' +
        '<div class="meta-row">' +
          '<span class="meta-item">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>' +
            course.duration +
          '</span>' +
          '<span class="meta-item">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>' +
            course.mode +
          '</span>' +
        '</div>' +
        '<div class="tag-list">' + tagsHtml + '</div>' +
        '<ul class="deliverables-list">' + outcomesHtml + '</ul>' +
        '<div class="card-footer-actions">' +
          '<button type="button" class="btn btn-primary btn-sm" data-enroll-course="' + course.title + '">Enroll Now</button>' +
          '<button type="button" class="btn btn-secondary btn-sm" data-download-syllabus="' + course.id + '">Download Syllabus</button>' +
        '</div>' +
      '</article>'
    );
  }

  function downloadCourseSyllabus(courseId) {
    var course = COURSES.find(function (c) { return c.id === courseId; });
    if (!course) return;

    var content = [
      '====================================================================',
      'SKIBUI TECHNOLOGIES — COURSE & INTERNSHIP SYLLABUS',
      'Viluppuram, Tamil Nadu | +91 93601 82271 | admin@skibui.in',
      '====================================================================',
      '',
      'Course Title   : ' + course.title,
      'Track          : ' + course.category,
      'Duration       : ' + course.duration,
      'Delivery Mode  : ' + course.mode,
      '',
      'Overview:',
      course.description,
      '',
      'Core Technologies Covered:',
      '- ' + course.tags.join(', '),
      '',
      'Key Learning Outcomes:',
      course.outcomes.map(function (o, idx) { return (idx + 1) + '. ' + o; }).join('\n'),
      '',
      'Program Highlights:',
      '- 1-on-1 Mentorship & Hands-on Lab Sessions',
      '- Real-Time Live Project Implementation',
      '- Internship Completion Certificate & Resume Review',
      '',
      'Visit us: KK Rd, opposite Guru Mahal Road, Arumugam Layout,',
      'V. Marudur, Viluppuram, Tamil Nadu 605103.'
    ].join('\n');

    var blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = course.id + '-syllabus-skibui.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);

    if (window.SkibuiValidation) {
      window.SkibuiValidation.showToast(
        'Syllabus Downloaded',
        course.title + ' syllabus has been saved to your device.',
        'success'
      );
    }
  }

  function ensureEnrollmentModal() {
    if (document.getElementById('enrollModal')) return;

    var optionsHtml = COURSES.map(function (c) {
      return '<option value="' + c.title + '">' + c.title + '</option>';
    }).join('');

    var html =
      '<div class="modal-backdrop" id="enrollModal" role="dialog" aria-modal="true" aria-labelledby="enrollModalTitle">' +
        '<div class="modal-dialog">' +
          '<div class="modal-header">' +
            '<div>' +
              '<h3 class="modal-title" id="enrollModalTitle">Course &amp; Internship Enrollment</h3>' +
              '<p class="modal-subtitle">Reserve your seat for offline training in Viluppuram or live online batches.</p>' +
            '</div>' +
            '<button type="button" class="modal-close" data-close-modal="enrollModal" aria-label="Close modal">' +
              '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
            '</button>' +
          '</div>' +
          '<div class="modal-body">' +
            '<form id="enrollForm" novalidate>' +
              '<div class="form-grid">' +
                '<div class="form-group">' +
                  '<label class="form-label" for="enrollName">Student Name *</label>' +
                  '<input class="form-control" id="enrollName" type="text" placeholder="e.g. Priya Dharshini" data-validate="min3" required />' +
                  '<span class="error-text"></span>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label class="form-label" for="enrollPhone">Phone Number *</label>' +
                  '<input class="form-control" id="enrollPhone" type="tel" placeholder="+91 98765 43210" data-validate="phone" required />' +
                  '<span class="error-text"></span>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label class="form-label" for="enrollEmail">Email Address *</label>' +
                  '<input class="form-control" id="enrollEmail" type="email" placeholder="student@email.com" data-validate="email" required />' +
                  '<span class="error-text"></span>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label class="form-label" for="enrollCollege">College Name *</label>' +
                  '<input class="form-control" id="enrollCollege" type="text" placeholder="e.g. UCEV / IFET / Mailam Engg" data-validate="min3" required />' +
                  '<span class="error-text"></span>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label class="form-label" for="enrollCourse">Selected Course *</label>' +
                  '<select class="form-control" id="enrollCourse" required>' +
                    '<option value="">Choose a course</option>' +
                    optionsHtml +
                  '</select>' +
                  '<span class="error-text"></span>' +
                '</div>' +
                '<div class="form-group">' +
                  '<label class="form-label" for="enrollMode">Preferred Mode *</label>' +
                  '<select class="form-control" id="enrollMode" required>' +
                    '<option value="">Select mode</option>' +
                    '<option value="Offline at Viluppuram">Offline at Viluppuram</option>' +
                    '<option value="Online Live Batch">Online Live Batch</option>' +
                    '<option value="Weekend / Hybrid">Weekend / Hybrid</option>' +
                  '</select>' +
                  '<span class="error-text"></span>' +
                '</div>' +
              '</div>' +
              '<button type="submit" class="btn btn-primary" style="width:100%">Confirm Enrollment Request</button>' +
            '</form>' +
          '</div>' +
        '</div>' +
      '</div>';

    document.body.insertAdjacentHTML('beforeend', html);

    var form = document.getElementById('enrollForm');
    if (window.SkibuiValidation) {
      window.SkibuiValidation.attachLiveValidation(form);
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!window.SkibuiValidation.validateForm(form)) return;
        var courseName = document.getElementById('enrollCourse').value;
        var mode = document.getElementById('enrollMode').value;
        window.SkibuiValidation.showToast(
          'Enrollment Submitted!',
          'Registered interest for ' + courseName + ' (' + mode + '). Our coordinator will call you soon.',
          'success'
        );
        form.reset();
        window.SkibuiModal.close('enrollModal');
      });
    }
  }

  function openEnrollModal(courseTitle) {
    ensureEnrollmentModal();
    var select = document.getElementById('enrollCourse');
    if (select && courseTitle) {
      select.value = courseTitle;
    }
    window.SkibuiModal.open('enrollModal');
  }

  function renderCourses(category) {
    var grid = document.getElementById('coursesGrid');
    if (!grid) return;

    var filtered = category && category !== 'All'
      ? COURSES.filter(function (c) { return c.category === category; })
      : COURSES;

    grid.innerHTML = filtered.map(createCourseCard).join('');

    var countEl = document.getElementById('coursesCount');
    if (countEl) {
      countEl.textContent = 'Showing ' + filtered.length + ' of ' + COURSES.length + ' Programs';
    }
  }

  function renderHomePopularCourses() {
    var homeGrid = document.getElementById('homePopularCourses');
    if (!homeGrid) return;
    var featuredIds = ['fullstack-web', 'artificial-intelligence', 'ui-ux-design'];
    var featured = COURSES.filter(function (c) {
      return featuredIds.indexOf(c.id) !== -1;
    });
    homeGrid.innerHTML = featured.map(createCourseCard).join('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    ensureEnrollmentModal();
    renderCourses('All');
    renderHomePopularCourses();

    var filterContainer = document.getElementById('courseFilters');
    if (filterContainer) {
      filterContainer.addEventListener('click', function (e) {
        var btn = e.target.closest('.filter-btn');
        if (!btn) return;
        filterContainer.querySelectorAll('.filter-btn').forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');
        renderCourses(btn.getAttribute('data-filter'));
      });
    }

    document.addEventListener('click', function (e) {
      var enrollBtn = e.target.closest('[data-enroll-course]');
      if (enrollBtn) {
        openEnrollModal(enrollBtn.getAttribute('data-enroll-course'));
        return;
      }

      var syllabusBtn = e.target.closest('[data-download-syllabus]');
      if (syllabusBtn) {
        downloadCourseSyllabus(syllabusBtn.getAttribute('data-download-syllabus'));
      }
    });
  });

  window.SKIBUI_COURSES = COURSES;
})();
