# SafeRoute AI – Intelligent Mobility Assistant

SafeRoute AI is a cutting-edge, AI-powered mobility assistant designed to redefine urban transportation. By leveraging real-time data, predictive analytics, and Google's Gemini AI, SafeRoute AI provides users with the safest, most efficient, and most sustainable routes possible.

![SafeRoute AI Dashboard](https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=1000)

## 📸 Screenshots

### Home Dashboard
*Overview of your mobility stats and recent activity.*
![Home Dashboard](screenshots/home_dashboard.png)
![Recent Activity](screenshots/recent_activity.png)

### Intelligent Route Planner
*AI-driven route analysis with safety scores and travel advisories.*
![Route Planner](screenshots/route_planner_1.png)
![Route Analysis](screenshots/route_planner_2.png)
![Safety Tips](screenshots/safety_tips.png)

### Traffic Intelligence
*Real-time congestion monitoring and AI signal optimization.*
![Predictive Congestion](screenshots/traffic_intelligence_1.png)
![Congestion Trends](screenshots/traffic_intelligence_2.png)
![Intersection Optimization](screenshots/intersection_optimization.png)

### Emergency Mode
*Critical response protocols and emergency service integration.*
![Emergency Command](screenshots/emergency_mode_1.png)
![Safety Protocols](screenshots/emergency_mode_2.png)

### Sustainability
*Track your environmental impact and earn rewards for eco-friendly travel.*
![Sustainability Dashboard](screenshots/sustainability_1.png)
![Eco-Friendly Routes](screenshots/sustainability_2.png)

## 📁 Project Assets

You can find the full collection of high-resolution screenshots, design assets, and project materials in the following Google Drive folder:
[SafeRoute AI Project Assets](https://drive.google.com/drive/folders/15FNRmHt0jioUZJ3mWAlaD6WX6NSt_drg)

## 🚀 Features

### 1. AI-Powered Route Optimization
*   **Intelligent Routing**: Goes beyond simple distance calculations to factor in real-time safety scores, traffic density, and environmental impact.
*   **Safety First**: Prioritizes well-lit, high-visibility routes and avoids known high-incident areas.
*   **Predictive Analysis**: Uses Gemini AI to forecast traffic patterns and suggest the best departure times.

### 2. Real-Time Traffic Intelligence (Gemini Vision)
*   **Live Intersection Monitoring**: Analyzes traffic feeds to detect congestion, accidents, or hazards.
*   **Adaptive Signal Control**: Simulates AI-driven traffic light optimization to reduce wait times and emissions.
*   **Incident Reporting**: Quick-action reporting for road hazards, ensuring the network stays updated for all users.

### 3. Emergency Vehicle Preemption
*   **Green Corridor Protocol**: Dedicated mode for emergency responders to clear intersections and ensure rapid response times.
*   **Safety Overlays**: Visual indicators for emergency vehicle paths to alert surrounding civilian traffic.

### 4. Sustainability & Rewards (Green Points)
*   **Eco-Friendly Routing**: Incentivizes low-emission travel choices (cycling, walking, public transit).
*   **Gamified Sustainability**: Earn "Green Points" for eco-friendly trips and redeem them for rewards.
*   **Impact Tracking**: Real-time visualization of CO2 savings and environmental contribution.

## 🛠️ Tech Stack

*   **Frontend**: React 19, TypeScript, Vite
*   **Styling**: Tailwind CSS 4.0 (Utility-first, modern design)
*   **Animations**: Framer Motion (`motion/react`)
*   **AI Engine**: Google Gemini API (`@google/genai`)
*   **Data Visualization**: Recharts
*   **Icons**: Lucide React

## 📦 Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/saferoute-ai.git
    cd saferoute-ai
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Set up Environment Variables**:
    Create a `.env` file in the root directory and add your Gemini API key:
    ```env
    GEMINI_API_KEY=your_api_key_here
    ```

4.  **Start the development server**:
    ```bash
    npm run dev
    ```

## 📖 Usage

1.  **Plan a Route**: Enter your starting point and destination in the "Route Planner" tab.
2.  **Analyze Traffic**: Switch to the "Traffic Intelligence" tab to view live intersection feeds and AI optimization stats.
3.  **Emergency Mode**: Use the "Emergency Mode" tab to simulate clearing a path for emergency vehicles.
4.  **Check Impact**: Visit the "Sustainability" tab to see your Green Points balance and environmental impact.

## 🛡️ Security & Privacy

SafeRoute AI is built with privacy in mind. Geolocation data is used only for real-time routing and is not stored permanently. All AI processing is handled securely via encrypted API calls.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

*Built with ❤️ for a safer, greener future.*
