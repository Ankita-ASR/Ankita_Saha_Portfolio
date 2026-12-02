// Single source of truth for the portfolio project catalogue.
const PROJECTS = [
  {
    "id": "smart-parking",
    "title": "Arduino-Based Automated Smart Parking & Entry Management System",
    "shortTitle": "Smart Parking & Entry Management",
    "category": "Embedded",
    "description": "We built a two-bay parking model with two Arduino Uno boards. An ultrasonic sensor detects a vehicle at the entrance, and infrared sensors check which bays are occupied. The servo raises the barrier when a bay is free. When both bays are full, the barrier stays down and a red light comes on. The LCD shows the number of available spaces.",
    "tags": [
      "Arduino Uno",
      "IR sensors",
      "Servo motor",
      "LCD"
    ],
    "links": [
      {
        "text": "View department project page ↗",
        "url": "https://cse.neu.ac.bd/projects/arduino-based-automated-smart-parking-entry-management-system/"
      }
    ],
    "featured": true,
    "image": "assets/parking-entry.webp",
    "imageKind": "Actual prototype photograph",
    "extraHTML": "<dl class=\"project-credits\">\n<dt>Team members</dt><dd>Ankita Saha and Mahmuda Binte Asad</dd>\n<dt>Supervised by</dt><dd>Abdullah Al Shiam<br/><span>Assistant Professor, Department of Computer Science and Engineering, Netrokona University</span></dd>\n</dl><details class=\"prototype-details\"><summary>View prototype layout and LCD</summary><div class=\"prototype-gallery\"><figure><img alt=\"Overhead view of the two bays, sensor modules, servo arm, LCD and wiring\" height=\"491\" loading=\"lazy\" src=\"assets/parking-layout.webp\" width=\"701\"/><figcaption>Overhead view of the parking bays, gate and control circuit.</figcaption></figure><figure><img alt=\"LCD showing the status of each bay beside the entry sensor\" height=\"1280\" loading=\"lazy\" src=\"assets/parking-lcd.webp\" width=\"960\"/><figcaption>The LCD shows bay 1 free and bay 2 occupied.</figcaption></figure></div></details>"
  },
  {
    "id": "women-safety",
    "title": "Women Safety Surveillance System",
    "shortTitle": "Women Safety Surveillance System",
    "category": "AI / Computer Vision",
    "description": "A YOLOv8-based prototype for identifying violence, stalking and non-violent activities, with webcam inference and warning alerts.",
    "tags": [
      "Python",
      "YOLOv8",
      "OpenCV",
      "Roboflow"
    ],
    "links": [
      {
        "text": "Source code",
        "url": "https://github.com/Ankita-ASR/Women-Safety-Surveillance-System"
      }
    ],
    "featured": false,
    "image": "https://images.pexels.com/photos/10902545/pexels-photo-10902545.jpeg?auto=compress&cs=tinysrgb&w=1000",
    "imageKind": "Related stock photograph (Pexels)",
    "extraHTML": "",
    "imageAlt": "Wall-mounted CCTV camera",
    "imageSource": "https://www.pexels.com/photo/surveillance-camera-mounted-on-the-wall-10902545/"
  },
  {
    "id": "library-management",
    "title": "Library Management System",
    "shortTitle": "Library Management System",
    "category": "Web",
    "description": "A database-driven application for managing books, users and everyday library operations.",
    "tags": [
      "Django",
      "MySQL"
    ],
    "links": [
      {
        "text": "Source code",
        "url": "https://github.com/Ankita-ASR/Library_management_system"
      }
    ],
    "featured": true,
    "image": "https://images.pexels.com/photos/13278839/pexels-photo-13278839.jpeg?auto=compress&cs=tinysrgb&w=1000",
    "imageKind": "Related stock photograph (Pexels)",
    "extraHTML": "",
    "imageAlt": "Library bookshelves",
    "imageSource": "https://www.pexels.com/photo/books-in-the-library-13278839/"
  },
  {
    "id": "parcel-optimizer",
    "title": "Smart Parcel Delivery Optimizer",
    "shortTitle": "Smart Parcel Delivery Optimizer",
    "category": "Algorithms",
    "description": "An algorithmic project combining shortest-path routing and knapsack optimization for parcel delivery.",
    "tags": [
      "C++",
      "Dijkstra",
      "Knapsack"
    ],
    "links": [],
    "featured": false,
    "image": "https://images.pexels.com/photos/6170458/pexels-photo-6170458.jpeg?auto=compress&cs=tinysrgb&w=1000",
    "imageKind": "Related stock photograph (Pexels)",
    "extraHTML": "",
    "imageAlt": "Parcels inside a delivery van",
    "imageSource": "https://www.pexels.com/photo/parcels-inside-a-delivery-van-6170458/"
  },
  {
    "id": "neatplanner",
    "title": "NeatPlanner",
    "shortTitle": "NeatPlanner",
    "category": "Android",
    "description": "An Android task-management application for organizing daily activities.",
    "tags": [
      "Java",
      "XML",
      "Firebase"
    ],
    "links": [],
    "featured": false,
    "image": "https://images.pexels.com/photos/5417666/pexels-photo-5417666.jpeg?auto=compress&cs=tinysrgb&w=1000",
    "imageKind": "Related stock photograph (Pexels)",
    "extraHTML": "",
    "imageAlt": "Planner and calendar",
    "imageSource": "https://www.pexels.com/photo/planner-and-calendar-on-pick-background-5417666/"
  },
  {
    "id": "findit",
    "title": "FindIt — Lost & Found",
    "shortTitle": "FindIt — Lost & Found",
    "category": "Web",
    "description": "A responsive web interface for reporting and browsing lost and found items, with registration and item listing features.",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "links": [],
    "featured": true,
    "image": "assets/project-thumbnails/findit-screenshot.webp",
    "imageKind": "Actual project screenshot",
    "extraHTML": "",
    "imageAlt": "Wallet and keys on a table",
    "imageSource": "https://www.pexels.com/photo/keys-5930/"
  },
  {
    "id": "todo-list",
    "title": "ToDo List Application",
    "shortTitle": "ToDo List Application",
    "category": "Software",
    "description": "A practical task-management application for organizing and tracking everyday tasks.",
    "tags": [],
    "links": [
      {
        "text": "Source code",
        "url": "https://github.com/Ankita-ASR/ToDoListApplication"
      }
    ],
    "featured": true,
    "image": "assets/project-thumbnails/todo-screenshot.webp",
    "imageKind": "Actual project screenshot",
    "extraHTML": "",
    "imageAlt": "To-do list in a notebook",
    "imageSource": "https://www.pexels.com/photo/close-up-of-an-empty-to-do-list-in-a-notebook-5861190/"
  },
  {
    "id": "personal-portfolio",
    "title": "Personal Portfolio",
    "shortTitle": "Personal Portfolio",
    "category": "Web",
    "description": "A responsive portfolio showcasing academic background, technical projects, research interests and leadership.",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "links": [
      {
        "text": "Open portfolio",
        "url": "index.html"
      }
    ],
    "featured": false,
    "image": "assets/project-thumbnails/personal-portfolio.jpg",
    "imageKind": "Screenshot of an earlier version of my portfolio",
    "extraHTML": "",
    "imageAlt": "Homepage of my personal portfolio"
  }
];
