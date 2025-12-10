# Participant Database Vue Application

This project is a Vue.js application designed to display participant data from a CSV file. It includes functionalities for searching, sorting, and exporting participant data as a PDF while ensuring sensitive information like email and phone numbers are excluded from the output.

## Features

- **Display Participant Data**: The application reads participant data from a CSV file and displays it in a user-friendly table format.
- **Search Functionality**: Users can filter participants based on their names or other attributes using a search bar.
- **Sorting**: Participants can be sorted by their progress from 100% to 0%.
- **PDF Export**: Users can download the participant data as a PDF, excluding sensitive information such as email addresses and phone numbers.

## Project Structure

```
participant-database-vue
├── public
│   └── index.html          # Main HTML file for the application
├── src
│   ├── assets
│   │   └── styles.css      # CSS styles for the application
│   ├── components
│   │   ├── Header.vue      # Header component
│   │   ├── SearchBar.vue   # Search bar component
│   │   └── ParticipantTable.vue # Table component for displaying participants
│   ├── data
│   │   ├── participants.csv # Raw participant data in CSV format
│   │   └── participants.json # Processed participant data in JSON format
│   ├── plugins
│   │   └── pdfExporter.js   # Logic for exporting data as PDF
│   ├── services
│   │   └── participantsService.js # Functions for fetching and processing participant data
│   ├── utils
│   │   └── sortProgress.js   # Utility functions for sorting participant data
│   ├── App.vue               # Root Vue component
│   └── main.js               # Entry point for the Vue application
├── .gitignore                # Git ignore file
├── package.json              # Project metadata and dependencies
├── vite.config.js            # Vite configuration file
└── README.md                 # Project documentation
```

## Setup Instructions

1. **Clone the Repository**: 
   ```
   git clone <repository-url>
   cd participant-database-vue
   ```

2. **Install Dependencies**: 
   ```
   npm install
   ```

3. **Run the Application**: 
   ```
   npm run dev
   ```

4. **Open in Browser**: Navigate to `http://localhost:3000` (or the specified port) to view the application.

## Usage

- Use the search bar to filter participants by name or other attributes.
- Click on the "Export as PDF" button to download the participant data without sensitive information.
- The participant table can be sorted by progress, allowing users to view participants from highest to lowest progress.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.