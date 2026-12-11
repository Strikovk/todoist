## Building Todoist from Scratch Using React (Custom Hooks, Context), Firebase & React Testing Library (http://bit.ly/CognitiveSurge)

This application (a Todoist clone) was built using create-react-app as a base, and the technologies used were React (Custom Hooks, Context), Firebase & React Testing Library. I'm hoping this gives people a better understanding of React, and I've also included SCSS in this tutorial, but the main focus is to build a real application using React! If you clone this application, click the Pizza icon on the top right, it enables dark mode!

Subscribe to my YouTube channel here: http://bit.ly/CognitiveSurge where I build projects like this! And don't forget, you can contribute to this project (highly encouraged!). One thing I didn't get time to do was incorporate accessibility into this application, so I'd love to see that added!

## Features

- **Task Management**: Create, view, and mark tasks as complete
- **Project Organization**: Organize tasks into custom projects
- **Task Counts**: View task counts next to each project and collated view (Inbox, Today, Next 7 Days)
- **Due Dates**: Set due dates for tasks with preset options (Today, Tomorrow, Next Week)
- **Dark Mode**: Toggle dark mode with the pizza icon in the header
- **Real-time Updates**: Tasks update in real-time using Firebase Firestore
- **Responsive Design**: Works on desktop and mobile devices

## Getting Started

### Prerequisites
- Node.js and npm (or yarn) installed on your machine

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Strikovk/todoist.git
   cd todoist
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   Or if you prefer yarn:
   ```bash
   yarn install
   ```

3. **Set up Firebase configuration:**
   - Copy `src/firebase.js.example` to `src/firebase.js`
   - Add your Firebase project credentials to the `firebaseConfig` object in `src/firebase.js`

### Running the App

- **Start the development server:**
  ```bash
  npm start
  ```
  The app will open at `http://localhost:3000`

- **Build for production:**
  ```bash
  npm run build
  ```

- **Run tests:**
  ```bash
  npm test
  ```

![Preview](todoist-preview.png?raw=true)
