from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor

# Initialize presentation
prs = Presentation()
prs.slide_width = Inches(10)
prs.slide_height = Inches(5.625) # 16:9 widescreen ratio

blank_slide_layout = prs.slide_layouts[6]

def add_slide_content(slide, title_text, bullets):
    # Title
    title_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.5), Inches(8.4), Inches(0.8))
    tf_title = title_box.text_frame
    tf_title.word_wrap = True
    p_title = tf_title.paragraphs[0]
    p_title.text = title_text
    p_title.font.size = Pt(24)
    p_title.font.bold = True
    p_title.font.color.rgb = RGBColor(20, 35, 60)

    # Content Box
    content_box = slide.shapes.add_textbox(Inches(0.8), Inches(1.4), Inches(8.4), Inches(3.8))
    tf_content = content_box.text_frame
    tf_content.word_wrap = True
    
    for i, bullet in enumerate(bullets):
        p = tf_content.add_paragraph() if i > 0 else tf_content.paragraphs[0]
        p.text = bullet
        p.font.size = Pt(15)
        p.font.color.rgb = RGBColor(50, 50, 50)
        p.space_after = Pt(8)
        p.level = 0

# Slide data dictionary mapping titles to their respective bullet points
slides_data = [
    (
        "Slide 1 – Title",
        [
            "B.TECH CSE – MAJOR PROJECT PRESENTATION",
            "Project: BusBuddy – Real-Time College Bus Tracking with Live ETA",
            "Presented by – Batch 3:",
            "  • Srinidhi Pawar – 23B1A0591",
            "  • Mamindla Niharika – 236B1A0577",
            "  • Shapuram Pravalika – 236B1A05A3",
            "  • Vonnaji Meghana – 236B1A05B8",
            "Kakatiya Institute of Technology & Science for Women, Nizamabad"
        ]
    ),
    (
        "Slide 2 – Abstract",
        [
            "• BusBuddy is a web-based app helping college students track buses in real time and check ETAs.",
            "• Solves the problem of students waiting blindly at bus stops without location insight.",
            "• System Workflow: Driver smartphone GPS -> Firebase synchronization -> Student web map interface.",
            "• Research Basis: The IEEE base paper explores an LSTM-ANN approach for advanced arrival prediction.",
            "• Core Goal: Make college transportation more convenient, reliable, and predictable."
        ]
    ),
    (
        "Slide 3 – Introduction and Problem Statement",
        [
            "Introduction:",
            "  • Public transport is vital for daily academic commutes; students depend heavily on college buses.",
            "  • Traditional schedules fail to capture actual traffic or road delays.",
            "Problem Statement:",
            "  • Exact live positions of buses are completely hidden from students.",
            "  • Unpredictable traffic leads to prolonged, unnecessary waiting at stops.",
            "  • Need: A centralized system delivering live locations and reliable arrival updates."
        ]
    ),
    (
        "Slide 4 – Existing System and Limitations",
        [
            "Existing Approaches & IEEE Techniques:",
            "  • Fixed timetables, driver phone calls, manual transport staff coordination, student groups.",
            "  • IEEE Paper Prediction Models: SVM, Kalman Filtering (KF), Particle Filtering (PF), Neural Networks.",
            "Limitations:",
            "  • Static schedules cannot respond to sudden road incidents or unexpected traffic.",
            "  • Pure GPS-only methods ignore historical travel trends; history-only models react too slowly."
        ]
    ),
    (
        "Slide 5 – Proposed System and Objectives",
        [
            "Proposed System: BusBuddy records driver GPS via Firebase, rendering live updates and ETAs on a web map.",
            "Core Objectives:",
            "  1. Accurately track live college bus locations.",
            "  2. Render live bus positions dynamically on a web map interface.",
            "  3. Calculate and display precise arrival times for selected stops.",
            "  4. Empower admins to manage routes, buses, and stops seamlessly.",
            "Basic Flow: Driver GPS -> Firebase -> React Web App -> Map & ETA Display"
        ]
    ),
    (
        "Slide 6 – System Modules",
        [
            "1. Student Module:",
            "  • Select bus routes and designated stops, view live locations, check calculated ETAs.",
            "2. Driver Module:",
            "  • Start/end trips, grant GPS permissions, continuously broadcast live coordinates.",
            "3. Admin Module:",
            "  • Add/update bus details, manage routes and checkpoints, assign drivers."
        ]
    ),
    (
        "Slide 7 – System Architecture",
        [
            "Architecture Components:",
            "  • Driver Smartphone: Captures and pushes native GPS coordinates.",
            "  • Firebase Realtime Database: Backend synchronization engine.",
            "  • React Web Application: Fetches and renders live data state changes.",
            "  • Digital Map + ETA: Visualizes coordinates via markers and computes arrival times.",
            "Working Process: Driver starts trip -> Firebase syncs data -> React app pulls state -> Map marker refreshes."
        ]
    ),
    (
        "Slide 8 – Algorithm Used",
        [
            "A. LSTM-A Algorithm (IEEE Base Paper Research Model):",
            "  • Combines LSTM (long-term travel sequences) and ANN (spatial-temporal mapping).",
            "  • Uses PCA to normalize feature vectors of historical arrival times and average speeds.",
            "B. Haversine Algorithm (Current BusBuddy Application Approach):",
            "  • Formula: ETA = (Distance / Average Speed) * 60",
            "  • Example: 6 km distance at 30 km/h = (6 / 30) * 60 = 12 minutes.",
            "  • Note: LSTM-A is the base research model; Haversine powers the current prototype."
        ]
    ),
    (
        "Slide 9 – Technology Used",
        [
            "• React.js: Front-end web application interface framework",
            "• HTML / CSS / JavaScript: Core web structure, styling, and logic",
            "• Firebase Realtime Database: Live location storage and synchronization",
            "• Geolocation API & Leaflet / OpenStreetMap: GPS collection and interactive maps",
            "• VS Code: Primary development environment",
            "• TensorFlow: Research paper analytical modeling framework"
        ]
    ),
    (
        "Slide 10 – Requirements and Implementation Plan",
        [
            "Hardware & Software Requirements:",
            "  • Laptop/PC, GPS smartphone, stable internet connection, Windows/Linux, VS Code, Firebase, Leaflet.",
            "Implementation Plan:",
            "  1. Design user interfaces for students, drivers, and admins.",
            "  2. Create map layout and sample location mockups.",
            "  3. Connect driver mobile GPS tracking hooks to Firebase.",
            "  4. Pipe live updates directly to the student web interface.",
            "  5. Implement distance-based ETA computation rules and test cross-device."
        ]
    ),
    (
        "Slide 11 – Expected Results, Benefits and Limitations",
        [
            "Expected Results:",
            "  • Real-time map rendering of bus coordinates, live tracking, and approximate stop ETAs.",
            "Benefits:",
            "  • Significantly reduces student waiting anxiety, saves time, utilizes commodity hardware.",
            "Limitations:",
            "  • Requires stable internet connection; GPS precision varies based on structural blockages.",
            "  • Background tracking restrictions may apply on certain mobile devices."
        ]
    ),
    (
        "Slide 12 – Future Scope and Conclusion",
        [
            "Future Scope:",
            "  • Integrate full LSTM-A predictive framework using accumulated historical logs.",
            "  • Incorporate traffic-aware ETA calculations and stop proximity push notifications.",
            "  • Develop a dedicated standalone mobile app.",
            "Conclusion:",
            "  • BusBuddy modernizes campus transport by pairing real-time GPS tracking with dynamic web mapping.",
            "  • Know the location. Plan the wait."
        ]
    ),
    (
        "Slide 13 – References",
        [
            "1. Liu et al., 'Bus Arrival Time Prediction Based on LSTM and Spatial-Temporal Feature Vector,' IEEE Access, 2020.",
            "2. React Documentation – https://react.dev/",
            "3. Firebase Realtime Database Docs – https://firebase.google.com/docs/database",
            "4. MDN Geolocation API – https://developer.mozilla.org/",
            "5. Leaflet Documentation – https://leafletjs.com/",
            "6. OpenStreetMap – https://www.openstreetmap.org/"
        ]
    ),
    (
        "Slide 14 – Thank You",
        [
            "THANK YOU!",
            "BusBuddy – Real-Time College Bus Tracking with Live ETA",
            "Any Questions?",
            "Batch 3 | B.Tech CSE Major Project"
        ]
    )
]

# Generate slides programmatically
for title, bullets in slides_data:
    slide = prs.slides.add_slide(blank_slide_layout)
    add_slide_content(slide, title, bullets)

# Save presentation to file
prs.save("BusBuddy_Major_Project_Presentation.pptx")
print("Presentation generated successfully as 'BusBuddy_Major_Project_Presentation.pptx'!")