import { ResumeData } from '../types';

export const resumeData: ResumeData = {
  personalInfo: {
    name: "VANI GAYATRI S R",
    email: "vanigayatri8g@gmail.com",
    location: "Thiruvananthapuram, Kerala, India",
    institution: "LBS Institute of Technology for Women, Poojapura",
    university: "APJ Abdul Kalam Technological University (KTU)",
    degree: "Bachelor's Degree in Engineering / Technology",
    graduationYear: "2029",
    objective: "Motivated and enthusiastic student seeking internship opportunities to enhance technical skills, gain practical industry experience, and contribute effectively to organizational goals while continuing to learn and grow professionally.",
    languages: ["English", "Malayalam"],
    strengths: [
      "Quick Learner",
      "Teamwork",
      "Time Management",
      "Adaptability",
      "Creativity"
    ]
  },
  skills: [
    {
      title: "Core Programming & CS Foundations",
      skills: [
        {
          name: "Python Programming",
          level: 82,
          category: "Programming",
          iconName: "Code2",
          description: "Data structures, logic building, algorithmic scripting, and automation."
        },
        {
          name: "C Programming",
          level: 85,
          category: "Programming",
          iconName: "Terminal",
          description: "Procedural logic, memory management basics, pointers, and problem solving."
        },
        {
          name: "Basic Programming Concepts",
          level: 88,
          category: "Programming",
          iconName: "Cpu",
          description: "Control structures, loops, modular code functions, and algorithm design."
        }
      ]
    },
    {
      title: "Hardware, IoT & Electronics",
      skills: [
        {
          name: "Robotics & IoT Interfacing",
          level: 80,
          category: "Hardware",
          iconName: "Bot",
          description: "25-hour internship training on microcontrollers, sensors, and circuit automation."
        },
        {
          name: "Embedded Sensor Systems",
          level: 78,
          category: "Hardware",
          iconName: "Wifi",
          description: "Real-time telemetry, IoT data communication, and hardware prototyping."
        }
      ]
    },
    {
      title: "Data Analytics & Productivity Tools",
      skills: [
        {
          name: "Microsoft Excel (Certified)",
          level: 86,
          category: "Tools",
          iconName: "FileSpreadsheet",
          description: "Spreadsheet modeling, formulas, pivot tables, and data visualizations."
        },
        {
          name: "Canva & Visual Design",
          level: 90,
          category: "Tools",
          iconName: "Palette",
          description: "UI/UX graphics, presentation decks, event flyers, and visual branding."
        },
        {
          name: "MS Office Suite (Word, PPT)",
          level: 92,
          category: "Tools",
          iconName: "FileText",
          description: "Technical document creation, structured reporting, and slide presentations."
        }
      ]
    },
    {
      title: "Professional & Leadership Traits",
      skills: [
        {
          name: "Communication Skills",
          level: 92,
          category: "Soft Skills",
          iconName: "MessageSquare",
          description: "Effective verbal/written articulation, technical presentation, and peer collaboration."
        },
        {
          name: "Time Management & Adaptability",
          level: 90,
          category: "Soft Skills",
          iconName: "Clock",
          description: "Multitasking academic workloads, rapid learning, and event organization."
        },
        {
          name: "Teamwork & Event Coordination",
          level: 88,
          category: "Soft Skills",
          iconName: "Users",
          description: "Active volunteer in college events, group problem solving, and leadership."
        }
      ]
    }
  ],
  certifications: [
    {
      id: "cert-robotics-iot",
      title: "Robotics & IoT (25-Hour Internship)",
      issuer: "LBS Centre for Science and Technology",
      issueDate: "March 11, 2026",
      duration: "20-01-2026 To 10-03-2026 (25 Hours)",
      certificateId: "RCNO102/2551",
      skills: ["Robotics", "IoT Sensors", "Microcontrollers", "Circuit Automation", "Hardware Programming"],
      description: "Comprehensive 25-hour hands-on internship covering hardware sensor interfacing, microcontroller automation, wireless IoT telemetry, and robotics fundamentals organized at LBS Institute of Technology for Women.",
      imageThumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
      verifyUrl: "#verify-lbs"
    },
    {
      id: "cert-excel-coursera",
      title: "Getting Started with Microsoft Excel",
      issuer: "Coursera Guided Project",
      issueDate: "2026",
      skills: ["Spreadsheet Modeling", "Data Analysis", "Pivot Tables", "Chart Visualizations", "Excel Formulas"],
      description: "Hands-on certification focusing on core data manipulation techniques, formula architecture, visual charting, and spreadsheet organization for quantitative analysis.",
      imageThumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      verifyUrl: "#verify-coursera"
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "Autonomous IoT Environmental Sensor & Telemetry Node",
      category: "Robotics & IoT",
      description: "Designed and programmed a micro-controller system equipped with temperature, light, and proximity sensors as part of the 25-hour LBS IoT Internship. Streams live telemetry data for smart monitoring.",
      technologies: ["IoT Hardware", "C Programming", "Sensors", "Automation", "Serial Telemetry"],
      metrics: [
        { label: "Lab Hours", value: "25 Hrs" },
        { label: "Sensor Uptime", value: "99.9%" },
        { label: "Response Time", value: "< 50ms" }
      ],
      featured: true,
      codeSnippet: `// IoT Sensor Reading in C logic
#define SENSOR_PIN A0
void setup() {
  Serial.begin(9600);
  pinMode(LED_BUILTIN, OUTPUT);
}
void loop() {
  int val = analogRead(SENSOR_PIN);
  float voltage = val * (5.0 / 1023.0);
  Serial.print("Telemetry Voltage: ");
  Serial.println(voltage);
  if(voltage > 3.0) digitalWrite(LED_BUILTIN, HIGH);
  else digitalWrite(LED_BUILTIN, LOW);
  delay(500);
}`
    },
    {
      id: "proj-2",
      title: "Academic Metrics & Financial Analytics Dashboard in Excel",
      category: "Data Analysis & Excel",
      description: "Structured quantitative dashboard analyzing student performance, budget allocations, and course progression curves using dynamic Excel formulas, conditional formatting, and custom chart models.",
      technologies: ["Microsoft Excel", "Data Modeling", "Pivot Charts", "Canva UI"],
      metrics: [
        { label: "Data Records", value: "1,200+" },
        { label: "Accuracy", value: "100%" },
        { label: "Viz Cleanliness", value: "High" }
      ],
      featured: true
    },
    {
      id: "proj-3",
      title: "Python Algorithmic Problem Solver & Logic Visualizer",
      category: "Software Development",
      description: "Collection of optimized C and Python algorithms featuring array search operations, string manipulations, and data structure simulations designed with clean modular structure.",
      technologies: ["Python", "C", "Algorithms", "Logic Building"],
      metrics: [
        { label: "Algorithms", value: "35+" },
        { label: "Exec Speed", value: "O(n log n)" },
        { label: "Test Coverage", value: "100%" }
      ],
      featured: true
    }
  ],
  extracurriculars: [
    "Active participant in college events, workshops, and technical seminars at LBS Institute of Technology for Women.",
    "Student volunteer for state-level college technical symposiums and campus drives.",
    "Member of technical student committees contributing to event coordination and stage logistics."
  ]
};
