ABLS Simulator: Adaptive Brake Light System Prototype
Project Description
This project is a web-based interactive simulator that demonstrates the concept of an Adaptive Brake Light System (ABLS). The system dynamically changes the behavior of a vehicle's brake lights based on the intensity of the deceleration (measured in G-force) and environmental context. The core idea is to provide clear, immediate, and unambiguous signals to following drivers, improving road safety.

This prototype is a proof-of-concept aimed at showcasing the technology in a simple, intuitive, and educational format.

Key Features
Adaptive Braking Simulation: Adjust the G-force slider or press the "BRAKE" button to simulate different levels of braking. The system visually responds by changing the brake lights.

Normal Braking: Solid brake lights.

Intense Braking: Rapidly flashing brake lights.

Emergency Braking: Strobe-like flashing brake lights.

Contextual Settings: Select different road conditions (City, Highway, Dry, Wet) to see how the system's G-force thresholds adapt to each scenario.

Braking Logbook: A real-time log that records the intensity and mode of each braking event, providing a history for analysis.

Safe Driving Gamification: Activate the "Simulate keeping a safe distance" toggle. The system awards points for every instance of "Normal Braking," encouraging a safe driving style.

Technologies Used
HTML5: For the basic structure of the application.

CSS (Tailwind CSS): For responsive and modern styling.

JavaScript (ES6+): For handling all the logic, including user interaction, animations, and feature implementation.

How to Run
Clone this repository or download the index.html file.

Open the index.html file in any modern web browser (e.g., Chrome, Firefox, Safari).

Alternatively, use a live server extension in your code editor to run the file.

Future Improvements
Data Persistence: Implement Firestore to save and track a user's driving score and braking history over multiple sessions.

User Interface: Enhance the UI with more detailed visualizations, such as a speedometer or a distance meter to reinforce the safe driving concept.

Advanced Gamification: Add more complex challenges and achievements for users to unlock, like "No Emergency Brakes for 5 minutes" or "Top Score of the Day."

Backend Integration: Integrate with an actual backend system to process more complex data or use a machine learning model to predict driver behavior.