// Project data. The Work section is built from this list, so adding a project
// means adding one object here instead of copying a block of HTML.
// Loaded as a plain script (not fetched JSON) so the site still works when
// index.html is opened straight from the file system.
// Each project has an optional "ar" object with the Arabic text; any field missing
// there falls back to the English one.
const PROJECTS = [
  {
    title: "Campus Event Management System",
    year: 2026,
    month: 5,
    tags: ["java"],
    summary:
      "A Java application for booking campus events across four venue and event types. " +
      "It handles login, input validation, and custom exceptions so bad data fails clearly " +
      "instead of quietly.",
    stack: "Java, object oriented design, custom exceptions",
    role: "Solo project",
    image: "assets/images/project-1.svg",
    alt: "Screenshot placeholder for the Campus Event Management System",
    ar: {
      title: "نظام إدارة فعاليات الجامعة",
      summary:
        "تطبيق Java لحجز فعاليات الجامعة عبر أربعة أنواع من القاعات والفعاليات. " +
        "يتعامل مع تسجيل الدخول والتحقق من المدخلات والاستثناءات المخصصة، بحيث تظهر " +
        "البيانات الخاطئة بوضوح بدلًا من أن تمر دون انتباه.",
      stack: "Java، التصميم كائني التوجه، الاستثناءات المخصصة",
      role: "مشروع فردي",
      alt: "صورة مؤقتة لنظام إدارة فعاليات الجامعة"
    }
  },
  {
    title: "Arabic Grammar Quiz App",
    year: 2026,
    month: 3,
    tags: ["web"],
    summary:
      "A quiz app built from past exam papers, covering verb conjugation and الإعراب. " +
      "Questions are stored as data rather than hard coded markup, so adding a topic means " +
      "adding a file instead of rewriting the page.",
    stack: "JavaScript, JSON, Arabic typography",
    role: "Solo project",
    image: "assets/images/project-2.svg",
    alt: "Screenshot placeholder for the Arabic grammar quiz app",
    ar: {
      title: "تطبيق اختبارات النحو العربي",
      summary:
        "تطبيق اختبارات مبني من أسئلة الاختبارات السابقة، يغطي تصريف الأفعال والإعراب. " +
        "الأسئلة مخزنة كبيانات وليست مكتوبة داخل الصفحة، لذا فإضافة موضوع جديد تعني " +
        "إضافة ملف بدلًا من إعادة كتابة الصفحة.",
      stack: "JavaScript، JSON، الطباعة العربية",
      role: "مشروع فردي",
      alt: "صورة مؤقتة لتطبيق اختبارات النحو العربي"
    }
  },
  {
    title: "KFUPM AI Calendar Assistant",
    year: 2026,
    month: 5,
    tags: ["team"],
    summary:
      "A team concept for a scheduling assistant that collects deadlines from Blackboard, " +
      "Outlook, and Teams and ranks them by urgency. I worked on the system design and the pitch.",
    stack: "System design, API integration, product pitch",
    role: "Team project, system design and pitch",
    image: "assets/images/project-3.svg",
    alt: "Screenshot placeholder for the KFUPM AI Calendar Assistant",
    ar: {
      title: "مساعد التقويم الذكي لجامعة الملك فهد",
      summary:
        "فكرة جماعية لمساعد جدولة يجمع المواعيد النهائية من Blackboard و Outlook و Teams " +
        "ويرتبها حسب الأولوية. عملت على تصميم النظام والعرض التقديمي.",
      stack: "تصميم الأنظمة، ربط الواجهات البرمجية، العرض التقديمي للمنتج",
      role: "مشروع جماعي، تصميم النظام والعرض التقديمي",
      alt: "صورة مؤقتة لمساعد التقويم الذكي"
    }
  },
  {
    title: "Hydrogen cell",
    year: 2020,
    month: 7,
    tags: ["team"],
    summary:
      "A team concept for producing clean energy and drinkable water from humid air. " +
      "It condenses the air into clean water, which is then separated into oxygen and hydrogen. " +
      "The oxygen is released into the environment and the hydrogen is used as energy.",
    stack: "Arduino C, and requirement engineering",
    role: "Team project, system design and pitch",
    image: "assets/images/project-4.svg",
    alt: "Screenshot placeholder for the hydrogen cell",
    ar: {
      title: "خلية الهيدروجين",
      summary:
        "فكرة جماعية لإنتاج طاقة نظيفة ومياه صالحة للشرب من الهواء الرطب. " +
        "تكثّف الهواء إلى ماء نظيف، ثم يُفصل الماء إلى أكسجين وهيدروجين. " +
        "يُطلق الأكسجين في البيئة ويُستخدم الهيدروجين مصدرًا للطاقة.",
      stack: "Arduino C، هندسة المتطلبات",
      role: "مشروع جماعي، تصميم النظام والعرض التقديمي",
      alt: "صورة مؤقتة لخلية الهيدروجين"
    }
  }
];
