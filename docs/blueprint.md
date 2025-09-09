# **App Name**: TrackVision

## Core Features:

- Interactive Heatmap: Display a map with a heatmap overlay indicating railway track anomaly risk levels derived from sensor data stored in MongoDB.
- Live Feed Integration: Integrate live video streams from trains and apply a CNN-based anomaly detection model to identify track issues, with the ability to swap models.  The system supports continuous streaming and periodic refresh.
- Sensor Alert Panel: Present real-time alerts based on sensor thresholds, tagged with sensor type, value, and severity.  Supports the addition of new sensors and alert types.
- GPS Coordinates Display: Display GPS coordinates for each track point on the detail page.
- Sensor Data Graph: Render dynamic graphs showing sensor data over time for selected sensors. The graph adjusts automatically to accommodate new sensor data without requiring UI redesign.
- Latest Photo Display: Display the most recent photo associated with each track point.
- Anomaly Detection Tool: Utilize a tool using AI to identify track anomalies based on data streams.  This includes identifying potential track hazards in both static photos, streaming video, and in static sensor values by correlating multiple sources of data.

## Style Guidelines:

- Primary color: Deep blue (#3F51B5) to convey trust, stability, and intelligence, reflecting the critical nature of railway monitoring.
- Background color: Light gray (#F0F2F5) to provide a clean, neutral backdrop that ensures data and alerts stand out.
- Accent color: Vibrant orange (#FF9800) for alerts and key interactive elements, drawing user attention to critical information.
- Font pairing: 'Space Grotesk' (sans-serif) for headlines, 'Inter' (sans-serif) for body text. Space Grotesk will lend a techy, computerized feel, while Inter keeps body text easy to read.
- Code font: 'Source Code Pro' for displaying code snippets or configuration details.
- Use clear, minimalist icons to represent sensor types, alert severity, and navigation elements. Ensure icons are easily recognizable and consistent across the platform.
- Implement subtle animations for loading data, transitioning between views, and updating alerts to provide a smooth and engaging user experience. Avoid excessive animations that could distract from critical data.