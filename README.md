# Advanced React To-Do Application

A feature-rich, beautifully designed To-Do application built with React.js featuring advanced functionality and smooth animations.

## Features

### Core Functionality
- ✅ Add, edit, and delete tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Persistent storage using localStorage
- ✅ Real-time statistics dashboard

### Advanced Features
- 🎯 **Priority Levels**: Set tasks as High, Medium, or Low priority
- 📁 **Categories**: Organize tasks (Personal, Work, Shopping, Health, Other)
- 📅 **Due Dates**: Set deadlines with overdue indicators
- 🔍 **Search**: Search tasks by text or category
- 🎛️ **Filters**: View All, Active, or Completed tasks
- 📊 **Sorting**: Sort by Date, Priority, Due Date, or Alphabetically
- 🌓 **Dark Mode**: Toggle between light and dark themes
- 📈 **Statistics**: Track total, active, completed tasks and completion rate
- ⚠️ **Overdue Alerts**: Visual indicators for overdue tasks
- 💾 **Auto-save**: All changes automatically saved to localStorage

### Design Features
- 🎨 Modern gradient design with smooth animations
- 📱 Fully responsive (mobile, tablet, desktop)
- ✨ Smooth transitions and hover effects
- 🎭 Beautiful color-coded priority system
- 🌈 Gradient accents and modern UI elements

## Technologies Used

- React 18.2.0
- Vite 5 (Fast build tool)
- CSS3 with custom properties (CSS Variables)
- LocalStorage API

## Project Structure

```
react-to-do/
├── src/
│   ├── components/
│   │   ├── FilterBar.js
│   │   ├── SearchBar.js
│   │   ├── Statistics.js
│   │   ├── TodoForm.js
│   │   ├── TodoItem.js
│   │   └── TodoList.js
│   ├── App.js
│   ├── App.css
│   └── index.js
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## How to Run the Project

### Prerequisites
- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation & Setup

1. **Navigate to the project directory:**
   ```bash
   cd "c:\Users\R-_-K\Desktop\react to do"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   The application will automatically open in your default browser at `http://localhost:3000`

### Build for Production

To create an optimized production build:

```bash
npm run build
```

The build files will be generated in the `dist/` folder.

## Usage Guide

### Adding a Task
1. Type your task in the input field
2. Click the "+" button to show advanced options (optional)
3. Set priority, category, and due date if desired
4. Click "Add Task" button

### Managing Tasks
- **Complete**: Click the checkbox to mark as complete
- **Edit**: Click the pencil icon to edit task details
- **Delete**: Click the trash icon to remove the task

### Filtering & Searching
- Use the filter buttons (All/Active/Completed) to view different task sets
- Use the search bar to find tasks by text or category
- Sort tasks using the dropdown (by Date, Priority, Due Date, or A-Z)

### Dark Mode
- Click the moon/sun icon in the header to toggle dark mode
- Your preference is saved automatically

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License

## Author

Created with ❤️ using React.js
