/* Version 7 — edit this file for project content. Date is the START date (YYYY-MM-DD).
   For years without a known month/day, use January 1 as a sorting key only.
   Images are separate; use only cleared files in assets/approved/. */
window.PORTFOLIO_DATA = {
  "profile": {
    "name": "Nikunj Patel",
    "designation": "P.Eng.",
    "role": "Senior Simulation Engineer",
    "specialties": "Mechanical Engineering · Product Development · Professional Engineer · CAE",
    "tagline": "Engineering solutions from concept to product release.",
    "intro": "Mechanical product development and simulation engineering across EV/HEV thermal systems, electromechanical actuators, fluid machinery and structural design. I combine first-principles analysis, multiphysics modelling and validation to turn engineering challenges into practical products.",
    "linkedin": "https://www.linkedin.com/in/nikunj-patel-cae/",
    "email": "",
    "resume": ""
  },
  "periods": {
    "Litens Automotive": "2022 – Present",
    "Mold-Masters": "2019 – 2022",
    "University of Windsor": "2018 – 2020",
    "Milacron": "2014 – 2018",
    "Academic Competition": "2010 – 2012",
    "Personal Engineering Projects": "2002 – 2006"
  },
  "projects": [
    {
      "id": "pcb-thermal",
      "position": "Senior Simulation Engineer",
      "title": "PCB Thermal Simulation",
      "date": "2026-04-01",
      "period": "Apr 2026 – Present",
      "employer": "Litens Automotive",
      "group": "Professional",
      "area": "Thermal",
      "summary": "Thermal modelling of motor controllers and axial-flux PCB stators.",
      "image": "assets/approved/pcb-thermal-01.png",
      "gallery": [
        {
          "src": "assets/approved/pcb-thermal-01.png",
          "title": "Axial Flux Motor PCB Stator Board Thermal Simulation",
          "notice": "Because of proprietary work the actual images of the simulation can’t be shared and for the representation purposes following images are shared to resemble the actual work during the project."
        },
        {
          "src": "assets/approved/pcb-thermal-02.png",
          "title": "Representative Assembly of an Axial Flux PCB Motor and Its Stator",
          "notice": "Because of proprietary work the actual images of the simulation can’t be shared and for the representation purposes following images are shared to resemble the actual work during the project."
        },
        {
          "src": "assets/approved/pcb-thermal-03.png",
          "title": "PCB board Material Fraction (Copper Vs FR4)",
          "notice": "Because of proprietary work the actual images of the simulation can’t be shared and for the representation purposes following images are shared to resemble the actual work during the project."
        },
        {
          "src": "assets/approved/pcb-thermal-04.png",
          "title": "Thermal Via Density Effect (1D Calculation, 3D Simulation and Validation)",
          "notice": "Because of proprietary work the actual images of the simulation can’t be shared and for the representation purposes following images are shared to resemble the actual work during the project."
        },
        {
          "src": "assets/approved/pcb-thermal-05.png",
          "title": "High-Fidelity 3D Thermal Simulation of PCB Traces and Thermal Vias",
          "notice": "Because of proprietary work the actual images of the simulation can’t be shared and for the representation purposes following images are shared to resemble the actual work during the project."
        }
      ],
      "icon": "cpu",
      "overview": "",
      "contributions": [
        "Performed thermal simulations to evaluate heat transfer and temperature distribution in motor controllers and axial-flux motor PCB stators.",
        "Estimated copper volume fractions in complex multilayer PCBs using Ansys Electronics Desktop and Ansys Fluent.",
        "Optimized thermal resistance paths to improve heat dissipation while meeting specified design constraints.",
        "Developed simplified digital-twin models from detailed 3D assemblies for system-level thermal simulation."
      ],
      "achievement": "Improved simulation workflow efficiency by developing an in-house thermal component library and simplifying complex assemblies while maintaining simulation accuracy.",
      "tools": [
        "Ansys Electronics Desktop",
        "Ansys Fluent",
        "Thermal modelling"
      ]
    },
    {
      "id": "pump-cfd",
      "position": "Senior Simulation Engineer",
      "title": "Electric Water Pump CFD & Optimization",
      "date": "2026-02-01",
      "period": "Feb 2026 – Present",
      "employer": "Litens Automotive",
      "group": "Professional",
      "area": "CFD",
      "summary": "Hydraulic performance and transient CFD for centrifugal pumps.",
      "image": "assets/approved/pump-cfd-01.png",
      "gallery": [
        {
          "src": "assets/approved/pump-cfd-01.png",
          "title": "eAX Electric Water Pump",
          "notice": "The image shows the publicly available image of eAx from the Liten."
        },
        {
          "src": "assets/approved/pump-cfd-02.png",
          "title": "Centrifugal Pump Flow Simulation (CFTurbo & Simerics MP & Fluent)",
          "notice": "Because of proprietary work the actual images of the simulation can’t be shared and for the representation purposes following images are shared to resemble the actual work during the project."
        },
        {
          "src": "assets/approved/pump-cfd-03.png",
          "title": "Centrifugal Pump Flow Simulation (CFTurbo & Simerics MP & Fluent)",
          "notice": "Because of proprietary work the actual images of the simulation can’t be shared and for the representation purposes following images are shared to resemble the actual work during the project."
        },
        {
          "src": "assets/approved/pump-cfd-04.png",
          "title": "Centrifugal Pump Flow Simulation (CFTurbo & Simerics MP & Fluent)",
          "notice": "Because of proprietary work the actual images of the simulation can’t be shared and for the representation purposes following images are shared to resemble the actual work during the project."
        }
      ],
      "icon": "droplets",
      "overview": "",
      "contributions": [
        "Conducted hydraulic CFD simulations and design optimization of automotive electric centrifugal pumps using CFturbo and Simerics/Fluent.",
        "Performed CFD simulations of centrifugal pumps using CFturbo and Simerics across the specified temperature, power, pressure and flow-rate ranges.",
        "Delivered platform operating-point results.",
        "Developed analytical pump-efficiency prediction tools and consolidated simulation results into a centralized performance database.",
        "Performed transient CFD simulations to estimate fluid-induced forces for subsequent noise, vibration, and harshness (NVH) analysis.",
        "Developed standardized simulation workflows, naming conventions, and data-management guidelines to improve traceability and cross-team collaboration",
        "Initiated Python-based automation of the CFturbo–Simerics workflow to improve simulation efficiency and repeatability."
      ],
      "achievement": "Established a repeatable centrifugal pump CFD workflow and centralized performance library to support consistent simulation and design evaluation across multiple pump platforms.",
      "tools": [
        "CFturbo",
        "Simerics",
        "Ansys Fluent",
        "Python"
      ]
    },
    {
      "id": "cycloidal",
      "position": "Senior Simulation Engineer",
      "title": "Cycloidal Actuator Dynamics",
      "date": "2026-01-01",
      "period": "Jan – Mar 2026",
      "employer": "Litens Automotive",
      "group": "Professional",
      "area": "Mechanical",
      "summary": "Multibody dynamics, gear contact and actuator efficiency.",
      "image": "assets/approved/cycloidal-01.png",
      "gallery": [
        {
          "src": "assets/approved/cycloidal-01.png",
          "title": "Cycloidal Actuator",
          "notice": "The image shows the publicly available image of the Cycloidal Actuator from the Litens."
        }
      ],
      "icon": "settings",
      "overview": "",
      "contributions": [
        "Developed and standardized a multibody dynamics (MBD) model of a cycloidal gearbox actuator using Altair Inspire Motion.",
        "Simulated actuator motion, internal contact forces, and mechanical efficiency.",
        "Evaluated actuator performance, with the simulation predicting approximately 60% efficiency"
      ],
      "achievement": "Established a standardized MBD simulation methodology for evaluating cycloidal actuator kinematics, contact forces, and mechanical efficiency.",
      "tools": [
        "Altair Inspire Motion",
        "Multibody Dynamics"
      ]
    },
    {
      "id": "gerotor",
      "position": "Senior Simulation Engineer",
      "title": "Gerotor Oil Pump Modelling",
      "date": "2025-12-01",
      "period": "Dec 2025 – Jul 2026",
      "employer": "Litens Automotive",
      "group": "Professional",
      "area": "Systems",
      "summary": "1D oil-pump modelling and simulation-tool evaluation.",
      "image": "assets/approved/gerotor-01.png",
      "gallery": [
        {
          "src": "assets/approved/gerotor-01.png",
          "title": "Gerotor 1D Simulation",
          "notice": "Because of proprietary work the actual images of the simulation can’t be shared and for the representation purposes following images are shared to resemble the actual work during the project."
        }
      ],
      "icon": "gauge",
      "overview": "",
      "contributions": [
        "Developed a 1D gerotor oil-pump simulation model in GT-SUITE.",
        "Evaluated Ansys and GT-SUITE modelling capabilities for gerotor pump performance prediction"
      ],
      "achievement": "Bridged 1D and 3D methods for oil-pump simulation.",
      "tools": [
        "GT-SUITE",
        "Ansys"
      ]
    },
    {
      "id": "drone",
      "position": "Product Development Engineer",
      "title": "Drone Motor & Propeller Development",
      "date": "2025-11-01",
      "period": "Nov 2025 – Feb 2026",
      "employer": "Litens Automotive",
      "group": "Professional",
      "area": "Mechanical",
      "summary": "Motor concept design, propeller CFD and structural assessment.",
      "image": "assets/approved/drone-01.png",
      "gallery": [
        {
          "src": "assets/approved/drone-01.png",
          "title": "Drone Motor",
          "notice": "The image shows the publicly available image of the drone motor from the Litens."
        },
        {
          "src": "assets/approved/drone-02.png",
          "title": "Flow simulation for the Drone Impeller",
          "notice": "The image shows the simulated impeller in Solidworks Flow Simulation."
        }
      ],
      "icon": "fan",
      "overview": "",
      "contributions": [
        "Developed the mechanical design concept for a 100 W drone motor, including component layout and standardized propeller-mounting interfaces.",
        "Conducted propeller flow simulations using SolidWorks Flow Simulation",
        "Performed preliminary structural FEA to evaluate housing and PCB deformation affecting the rotor-to-PCB air gap.",
        "Developed a MATLAB/Simulink control-system model and investigated its extension to a 1.5 kW motor.",
        "Defined a lift-test concept and supported prototype component selection and procurement."
      ],
      "achievement": "Advanced a new drone-motor concept through mechanical design, CFD, structural analysis, control-system modelling, and prototype planning.",
      "tools": [
        "SolidWorks",
        "SolidWorks Flow Simulation",
        "MATLAB/Simulink"
      ]
    },
    {
      "id": "minihub2",
      "position": "Product Development Engineer",
      "title": "MiniHub — Second Generation",
      "date": "2025-07-01",
      "period": "Jul – Nov 2025",
      "employer": "Litens Automotive",
      "group": "Professional",
      "area": "Mechanical",
      "summary": "Compact actuator packaging, gear design and valve optimization.",
      "image": "assets/approved/minihub2-01.png",
      "gallery": [
        {
          "src": "assets/approved/minihub2-01.png",
          "title": "MiniHub Second Generation",
          "notice": "The image shows the MiniHub (Second Gen) publicly available image from the Litens. In simple words it is a combination of valves and pump, that has the potential to reduce the coolant pipping and electrical cabling in HEV-EV vehicles."
        },
        {
          "src": "assets/approved/minihub2-02.png",
          "title": "Gear Non-Linear Simulation",
          "notice": "Because of proprietary work the actual images of the simulation can’t be shared and for the representation purposes the image is shared to resemble the actual work during the project."
        },
        {
          "src": "assets/approved/minihub2-03.png",
          "title": "Gear Train Concept",
          "notice": "Because of proprietary work the actual image of the gear train can’t be shared and for the representation purposes the image is shared to resemble the actual work during the project."
        }
      ],
      "icon": "boxes",
      "overview": "",
      "contributions": [
        "Reduced the MiniHub package dimension by 10.6 mm (approximately 20%) through mechanical layout and design optimization.",
        "Optimized ball-valve geometry to reduce hydraulic pressure drop.",
        "Refined actuator gear-train geometry through gear module selection, stress analysis, and material evaluation.",
        "Performed shaft loading, tolerance stack-up, and gear center-distance studies to support design robustness.",
        "Evaluated alternative motor technologies and benchmarked competitor actuators to identify opportunities for performance and packaging improvements.",
        "Corporate patent: CA2023051339"
      ],
      "achievement": "Contributed to a more compact MiniHub actuator design and completed the Sample A design release for prototype development.",
      "tools": [
        "SolidWorks",
        "KISSsoft",
        "CFD",
        "GD&T"
      ]
    },
    {
      "id": "hpb",
      "position": "Product Development Engineer",
      "title": "Heat Pump Booster — Thermal & Structural",
      "date": "2024-01-01",
      "period": "2024 – Mid 2025",
      "employer": "Litens Automotive",
      "group": "Professional",
      "area": "Thermal",
      "summary": "Power electronics cooling, structural dynamics and validation.",
      "image": "assets/approved/hpb-01.png",
      "gallery": [
        {
          "src": "assets/approved/hpb-01.png",
          "title": "Heat Pump Booster",
          "notice": "The image shows the Heat Pump Booster publicly available image from the official webpage."
        },
        {
          "src": "assets/approved/hpb-02.png",
          "title": "Thermal Simulation for the Controller and the Heat Exchanger in the Assembly",
          "notice": "Because of proprietary work the actual images of the simulation can’t be shared and for the representation purposes following images are shared to resemble the actual work during the project."
        },
        {
          "src": "assets/approved/hpb-03.png",
          "title": "Thermal Simulation for the Controller and the Heat Exchanger in the Assembly",
          "notice": "Because of proprietary work the actual images of the simulation can’t be shared and for the representation purposes following images are shared to resemble the actual work during the project."
        }
      ],
      "icon": "thermometer",
      "overview": "Thermal and structural engineering development for a high-voltage automotive heat-pump booster system incorporating IGBT/PCB electronics and a heater rated up to 10 kW.",
      "contributions": [
        "Developed an optimized PCB support bracket using topology optimization and structural FEA, supporting its release for production",
        "Performed nonlinear shock, modal, harmonic-response, and random-vibration analyses to evaluate structural integrity under dynamic loading.",
        "Heat Transfer: Developed analytical thermal-resistance models and validated performance for the components like IGBT-Mosfet, Thermal-Via, TIMs, Cold Plates through 3D transient simulations and testing.",
        "Designed and built a cost-effective thermal-resistance test bench for evaluating stacked thermal interface materials (TIMs).",
        "Assessed TIM performance based on thermal resistance, cost, thermal cycling, and grease pump-out behaviour.",
        "Evaluated spring-connector designs using linear and nonlinear FEA to assess stress and reaction forces under shock loading."
      ],
      "achievement": "Improved high-voltage electronics cooling performance by 65% and established simulation and experimental validation methodologies for thermal and structural design.",
      "tools": [
        "Ansys",
        "SolidWorks Simulation",
        "Thermal testing"
      ]
    },
    {
      "id": "minihub1",
      "position": "Product Development Engineer",
      "title": "MiniHub eAx Actuator — First Generation",
      "date": "2023-01-01",
      "period": "2023 – 2025",
      "employer": "Litens Automotive",
      "group": "Professional",
      "area": "Mechanical",
      "summary": "Three-stage drivetrain design, prototype validation and valve CFD.",
      "image": "assets/approved/minihub1-01.png",
      "gallery": [
        {
          "src": "assets/approved/minihub1-01.png",
          "title": "MiniHub (First Gen)",
          "notice": "The image shows the MiniHub (First Gen) publicly available image from the official webpage. In simple words it is a combination of valves and pump, that has the potential to reduce the coolant pipping and electrical cabling in HEV-EV vehicles."
        }
      ],
      "icon": "cog",
      "overview": "",
      "contributions": [
        "Developed a three-stage, 12 V electromechanical actuator, including motor selection, gear-ratio optimization, gear geometry generation, and structural stress analysis. (Corporate Patent: US20250327453A1)",
        "Improved measured actuator efficiency from 24% to 54% through drivetrain optimization.",
        "Supported actuator prototype validation, including durability testing exceeding 660,000 cycles on the first prototype.",
        "Developed and evaluated alternative ball-valve geometries to reduce hydraulic pressure drop using CFD.",
        "Developed a ball-valve position-detection algorithm to compensate for mechanical backlash and reduce reliance on hard-stop detection.",
        "Created actuator-efficiency measurement procedures and engineering calculation tools to support design evaluation."
      ],
      "achievement": "Improved actuator mechanical efficiency and contributed to patented thermal-module technology through mechanical design, gear-train optimization, and valve development.",
      "tools": [
        "KISSsoft",
        "SolidWorks",
        "CFD",
        "Actuator testing"
      ]
    },
    {
      "id": "emulti",
      "position": "Product Development Engineer II",
      "title": "E-Multi Electric Injection Unit",
      "date": "2021-01-01",
      "period": "2021 – 2022",
      "employer": "Mold-Masters",
      "group": "Professional",
      "area": "Mechanical",
      "summary": "All-electric injection-unit design and component sizing.",
      "image": "assets/approved/emulti-01.png",
      "gallery": [
        {
          "src": "assets/approved/emulti-01.png",
          "title": "E-Multi Unit",
          "notice": "The image shows an E-multi unit used as an auxiliary injection unit for an injection molding machine."
        }
      ],
      "icon": "wrench",
      "overview": "Mechanical design and product development of an auxiliary all-electric injection unit for multi-material injection moulding applications, including temperature-sensitive materials.",
      "contributions": [
        "Supported mechanical product development from concept generation through production release and improvements to existing product platforms.",
        "Designed and optimized mechanical components using engineering calculations and finite element analysis.",
        "Sized and selected key machine components, including ball screws, linear guides, bearings, springs, sprockets, structural members, belt drives, and electric actuators."
      ],
      "achievement": "",
      "tools": [
        "Mechanical design",
        "FEA",
        "Machine elements"
      ]
    },
    {
      "id": "cabinet",
      "position": "Mechanical Engineer",
      "title": "High-Power Electronics Cabinet",
      "date": "2019-01-01",
      "period": "2019 – 2021",
      "employer": "Mold-Masters",
      "group": "Professional",
      "area": "Thermal",
      "summary": "Electronics enclosure design, cooling and modular configuration.",
      "image": "assets/approved/cabinet-01.png",
      "gallery": [
        {
          "src": "assets/approved/cabinet-01.png",
          "title": "Hot-runner Controller Cabinet",
          "notice": "Mechanical design was completed by me for the following cabinet."
        }
      ],
      "icon": "server",
      "overview": "Developed a mechanical design for an enclosure for the hot-mold power supplier.",
      "contributions": [
        "Designed sheet-metal enclosures for high-power hot-runner control systems.",
        "Optimized PCB layouts and electrical component placement to improve packaging and maintainability.",
        "Collaborated with multidisciplinary engineering teams to develop and customize control cabinet configurations.",
        "Performed thermal analysis using Ansys to evaluate cooling requirements for enclosed electronic components."
      ],
      "achievement": "Developed a standardized configuration tool to streamline the selection and arrangement of components across modular control cabinet designs.",
      "tools": [
        "Sheet metal CAD",
        "Ansys",
        "Modular design"
      ]
    },
    {
      "id": "bearing",
      "title": "Accelerated Bearing Life Testing",
      "date": "2018-01-01",
      "period": "2018 – 2020",
      "employer": "University of Windsor — MASc",
      "group": "Research",
      "area": "Validation",
      "summary": "High-speed bearing test bench, simulation and fault diagnostics.",
      "image": "assets/approved/bearing-01.png",
      "gallery": [
        {
          "src": "assets/approved/bearing-01.png",
          "title": "Testbench",
          "notice": "A testbench is developed to test the bearing and validate the theory to accelerate bearing testing"
        },
        {
          "src": "assets/approved/bearing-02.png",
          "title": "Multibody dynamic Model in Simscape",
          "notice": "The model is developed in Simscape to check the force acting on bearing while testing. It also provides an additional support of the theoretically calculated force."
        },
        {
          "src": "assets/approved/bearing-03.png",
          "title": "Fault Detection",
          "notice": "The images show the fault detection in the bearing with analysis of the electrical signal received from the motor that drives the bearing. The method is identify by extracting the signature by analyzing the measured electric current consumption signal in high resolution form the motor. The model has successfully separated the faulty and healthy bearing assemblies before and after the test completion."
        }
      ],
      "icon": "activity",
      "overview": "Developed and validated an accelerated life-testing methodology for high-speed radial ball bearings operating at rotational speeds up to 60,000 rpm.",
      "contributions": [
        "Developed and evaluated the testing concept using analytical calculations; Ansys, and Simscape Multibody Simulations.",
        "Designed and validated an experimental test bench to evaluate bearing loading and performance.",
        "Developed a bearing-health diagnostic approach using brushless DC motor current signals.",
        "Applied Fast Fourier Transform (FFT) and Empirical Mode Decomposition (EMD) techniques to extract diagnostic features.",
        "Used MATLAB and Diagnostic Feature Designer to distinguish healthy from faulty bearing assemblies."
      ],
      "achievement": "Developed and experimentally validated an accelerated bearing-testing methodology that reduced testing duration by a factor of six.",
      "tools": [
        "Ansys",
        "Simscape Multibody",
        "MATLAB",
        "FFT / EMD"
      ],
      "milestoneEmployer": "University of Windsor"
    },
    {
      "id": "hyperloop",
      "title": "Hyperloop Friction Drivetrain",
      "date": "2018-01-01",
      "period": "2018 – 2020",
      "employer": "University of Windsor — Student Team",
      "group": "Research",
      "area": "Mechanical",
      "summary": "BLDC propulsion system and self-energizing braking concept.",
      "image": "assets/approved/hyperloop-01.png",
      "gallery": [
        {
          "src": "assets/approved/hyperloop-01.png",
          "title": "Hyperloop Vehicle Image",
          "notice": ""
        },
        {
          "src": "assets/approved/hyperloop-02.png",
          "title": "Hyperloop Vehicle Image",
          "notice": ""
        },
        {
          "src": "assets/approved/hyperloop-03.png",
          "title": "Friction Drivetrain",
          "notice": "The vehicle has two drive trains, one is frictional drive train powered by BLDC motor, and the second one is linear induction motor. The image shows the friction drivetrain model that I developed from concept to final production along with simulation of the key components of it."
        },
        {
          "src": "assets/approved/hyperloop-04.png",
          "title": "Structural FEA",
          "notice": "The image shows the simulation of a structural part of the drive-train."
        }
      ],
      "icon": "train-front",
      "overview": "A Hyperloop vehicle was made as a part of university student team",
      "contributions": [
        "Served as technical lead for the brushless DC motor-driven friction propulsion system.",
        "Led the mechanical design and development of the friction drivetrain from concept through manufacturing.",
        "Developed CAD models in SolidWorks and conducted structural FEA using Ansys.",
        "Contributed to the development of a self-energizing braking mechanism utilizing vehicle momentum."
      ],
      "achievement": "Led the development of the friction drivetrain and implemented a self-energizing braking concept for a university Hyperloop competition vehicle.",
      "tools": [
        "SolidWorks",
        "Ansys FEA",
        "Mechanical design"
      ],
      "milestoneEmployer": "University of Windsor"
    },
    {
      "id": "milacron",
      "position": "Engineer - Design and Development",
      "title": "All-Electric Injection Moulding Machines",
      "date": "2014-01-01",
      "period": "2014 – 2018",
      "employer": "Milacron",
      "group": "Professional",
      "area": "Mechanical",
      "summary": "Machine-level product design, actuator integration and release.",
      "image": "assets/approved/milacron-01.png",
      "gallery": [
        {
          "src": "assets/approved/milacron-01.png",
          "title": "All-Electric Injection Moulding Machines",
          "notice": ""
        }
      ],
      "icon": "factory",
      "overview": "Mechanical design and development of all-electric injection moulding machines, including customized equipment and new product configurations.",
      "contributions": [
        "Supported mechanical design from concept development through prototype validation and production release.",
        "Developed customized machine configurations to meet application-specific requirements.",
        "Performed structural calculations and FEA, including free-body diagram development, load definition, and boundary-condition selection.",
        "Defined servo-motor duty cycles and collaborated with electrical engineering teams on electromechanical actuator integration.",
        "Developed and managed large CAD assemblies containing more than 2,000 components using PTC Creo and Windchill by keeping the standards of ASME Y14.5-2009.",
        "Prepared engineering bills of materials and supported manufacturing, assembly, quality, testing, and retrofit activities."
      ],
      "achievement": "Developed an in-house engineering calculation tool to support bearing selection and sizing across multiple machine configurations.",
      "tools": [
        "PTC Creo",
        "Windchill",
        "FEA",
        "GD&T"
      ]
    },
    {
      "id": "baja",
      "title": "BAJA SAE India — All-Terrain Vehicle",
      "date": "2011-01-01",
      "period": "2011 – 2012",
      "employer": "Academic Competition",
      "group": "Early projects",
      "area": "Mechanical",
      "summary": "Student team technical leadership and ATV mechanical design.",
      "image": "assets/approved/baja-01.png",
      "gallery": [
        {
          "src": "assets/approved/baja-01.png",
          "title": "BAJA SAE India — All-Terrain Vehicle",
          "notice": ""
        },
        {
          "src": "assets/approved/baja-02.png",
          "title": "BAJA SAE India — All-Terrain Vehicle",
          "notice": ""
        }
      ],
      "icon": "car-front",
      "overview": "Designed and manufactured an All Terrain Vehicle (ATV)",
      "contributions": [
        "Served as technical lead and vice-captain of a 23-member student team.",
        "Designed and performed engineering calculations for an all-terrain vehicle, including its powertrain, chassis, and double-wishbone suspension system.",
        "Coordinated the development of the vehicle's electrical systems"
      ],
      "achievement": "Ranked among the top 20 teams out of approximately 400 participating teams.",
      "tools": [
        "Mechanical design",
        "Vehicle systems",
        "Team leadership"
      ]
    },
    {
      "id": "aqua",
      "title": "Aqua Robot — Waterborne Vehicle",
      "date": "2010-01-01",
      "period": "2010",
      "employer": "Academic Competition",
      "group": "Early projects",
      "area": "Mechanical",
      "summary": "Low-cost, remotely controlled waterborne robot.",
      "image": "assets/approved/aqua-01.png",
      "gallery": [
        {
          "src": "assets/approved/aqua-01.png",
          "title": "Aqua Robot — Waterborne Vehicle",
          "notice": ""
        }
      ],
      "icon": "waves",
      "overview": "",
      "contributions": [],
      "achievement": "Secured first place in a state-level engineering competition.",
      "tools": [
        "Hobby Projects"
      ],
      "video": "https://youtu.be/wYpbiaLZKJI?si=WDYMYj871NIphK3m",
      "descriptionBullets": [
        "Developed a low-cost waterborne robotic vehicle using basic mechanical components and electric motors.",
        "Designed and assembled the mechanical structure, propulsion mechanism, and remote-control system.",
        "Demonstrated the robot's operation and manoeuvrability in water during the competition."
      ]
    },
    {
      "id": "hobby",
      "title": "Early Robotics & Hobby Projects",
      "date": "2002-01-01",
      "period": "2002 – 2006",
      "employer": "Personal Engineering Projects",
      "group": "Early projects",
      "area": "Mechanical",
      "summary": "Remote-control vehicle prototypes built from reclaimed components.",
      "image": "assets/approved/hobby-01.png",
      "gallery": [
        {
          "src": "assets/approved/hobby-01.png",
          "title": "Early Robotics & Hobby Projects",
          "notice": ""
        },
        {
          "src": "assets/approved/hobby-02.png",
          "title": "Early Robotics & Hobby Projects",
          "notice": ""
        },
        {
          "src": "assets/approved/hobby-03.png",
          "title": "Early Robotics & Hobby Projects",
          "notice": ""
        },
        {
          "src": "assets/approved/hobby-04.png",
          "title": "Early Robotics & Hobby Projects",
          "notice": ""
        }
      ],
      "icon": "bot",
      "overview": "Designed and built remotely controlled vehicle prototypes using reclaimed mechanical parts and readily available electrical components, developing an early interest in mechanical design, fabrication, and engineering problem-solving.",
      "contributions": [],
      "achievement": "",
      "tools": [
        "Hobby Projects"
      ]
    }
  ],
  "skillGroups": [
    {
      "name": "Thermal Engineering & Heat Transfer",
      "tools": [
        "Ansys Fluent",
        "Ansys Mechanical",
        "SolidWorks Simulation"
      ],
      "details": [
        "Thermal resistance networks",
        "conjugate heat transfer",
        "transient thermal simulation",
        "PCB thermal modelling",
        "thermal-via analysis",
        "TIM evaluation"
      ]
    },
    {
      "name": "Structural FEA & Multiphysics",
      "tools": [
        "Ansys Mechanical",
        "SolidWorks Simulation",
        "Ansys Discovery",
        "MSC Marc (legacy)"
      ],
      "details": [
        "Linear and nonlinear FEA",
        "contact mechanics",
        "topology optimization",
        "structural integrity",
        "stress and deformation analysis"
      ]
    },
    {
      "name": "Structural Dynamics & Vibration",
      "tools": [
        "Ansys Mechanical",
        "SolidWorks Simulation"
      ],
      "details": [
        "Modal",
        "harmonic-response",
        "random-vibration and nonlinear shock analysis",
        "PSD-based loading",
        "structural dynamic response"
      ]
    },
    {
      "name": "CFD & Fluid Systems",
      "tools": [
        "Ansys Fluent",
        "Simerics MP/MP+",
        "CFturbo",
        "SolidWorks Flow Simulation"
      ],
      "details": [
        "Centrifugal pump CFD",
        "gerotor pump analysis",
        "pressure-drop optimization",
        "fluid-induced forces",
        "hydraulic performance and flow distribution"
      ]
    },
    {
      "name": "Mechanical Design, CAD & PDM",
      "tools": [
        "SolidWorks",
        "PTC Creo",
        "Windchill"
      ],
      "details": [
        "3D part and assembly modelling",
        "mechanical design",
        "design optimization",
        "GD&T (ASME Y14.5)",
        "tolerance stack-up",
        "manufacturing drawings"
      ]
    },
    {
      "name": "1D System Simulation",
      "tools": [
        "GT-SUITE",
        "MATLAB",
        "Simulink",
        "AVL CRUISE"
      ],
      "details": [
        "System-level modelling",
        "hydraulic system evaluation",
        "thermal system models",
        "analytical performance prediction"
      ]
    },
    {
      "name": "Multibody Dynamics & Motion",
      "tools": [
        "Simscape Multibody",
        "Altair Inspire Motion",
        "SolidWorks"
      ],
      "details": [
        "Multibody dynamics",
        "actuator kinematics",
        "contact-force analysis",
        "mechanical efficiency evaluation"
      ]
    },
    {
      "name": "Gear & Actuator Engineering",
      "tools": [
        "KISSsoft",
        "SolidWorks",
        "ISO 1328-2"
      ],
      "details": [
        "Gear geometry design",
        "gear-train optimization",
        "gear stress analysis",
        "centre-distance calculations",
        "backlash and tolerance evaluation"
      ]
    },
    {
      "name": "Product Development & Engineering Processes",
      "tools": [
        "DFMEA",
        "DVP&R",
        "DFSS",
        "8D",
        "BOM",
        "Agile"
      ],
      "details": [
        "Concept-to-production development",
        "risk assessment",
        "design validation",
        "engineering change management",
        "root-cause analysis"
      ]
    },
    {
      "name": "Prototype Development & Validation",
      "tools": [
        "Laboratory test benches",
        "simulation and measurement tools"
      ],
      "details": [
        "Prototype development",
        "mechanical validation",
        "thermal resistance testing",
        "durability evaluation",
        "thermal cycling and pressure-drop testing"
      ]
    },
    {
      "name": "Product Data Management (PDM) & Collaboration",
      "tools": [
        "PTC Windchill",
        "TDP documentation",
        "SharePoint",
        "OneDrive"
      ],
      "details": [
        "Engineering documentation",
        "product data management",
        "revision control",
        "technical coordination and multidisciplinary collaboration"
      ]
    },
    {
      "name": "High Performance Computing & Simulation Infrastructure",
      "tools": [
        "Multicore CPU workstations",
        "HPC (high performance computing server)"
      ],
      "details": [
        "Simulation hardware performance evaluation",
        "solver benchmarking",
        "computational resource optimization"
      ]
    }
  ],
  "careerSummary": [
    "Product Development & Engineering: Extensive experience in end-to-end mechanical and electromechanical product development, from concept generation, design, and simulation to prototyping, validation, and production release.",
    "Multiphysics Simulation & Analysis: Advanced expertise in structural FEA, CFD, thermal analysis, multibody dynamics, and system-level modelling to evaluate and optimize complex engineering systems.",
    "Thermal & Fluid Systems: Developed and optimized EV/HEV thermal management systems, power electronics cooling, electric pumps, valves, and motor assemblies through simulation-driven design and thermal performance evaluation.",
    "Mechanical Design & Optimization: Improved product performance, efficiency, reliability, and packaging through gear-train optimization, actuator development, material selection, tolerance analysis, and mechanical design refinement.",
    "Testing & Validation: Developed analytical models, experimental test benches, and validation methodologies to correlate simulation results with physical testing, evaluate durability, and ensure product reliability.",
    "Engineering Innovation & Automation: Established standardized simulation workflows, engineering calculation tools, and automation methodologies to improve computational efficiency, model accuracy, design consistency, and development productivity.",
    "Technical Leadership & Collaboration: Demonstrated technical ownership, innovative problem-solving, and cross-functional collaboration across mechanical, electrical, controls, manufacturing, and testing teams, contributing to product innovation and patented technologies."
  ]
};
