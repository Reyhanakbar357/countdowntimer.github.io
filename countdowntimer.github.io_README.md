# ⏱️ Countdown Timer

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=323330)](https://developer.mozilla.org/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/Deployed-GitHub%20Pages-222?logo=github)](https://reyhanakbar357.github.io/countdowntimer.github.io/)

A simple, responsive countdown timer built with plain HTML, CSS, and JavaScript. It lets users enter a duration in hours, minutes, and seconds, display the remaining time, and control the countdown with Start, Pause, Resume, and Reset actions.

## 🌐 Live Demo

**[Open the Countdown Timer](https://reyhanakbar357.github.io/countdowntimer.github.io/)**

The live demo is published through GitHub Pages on the repository's `main` branch.

## ✨ Features

- Set a countdown using hours, minutes, and seconds
- Display remaining time in separate day, hour, minute, and second fields
- Automatically convert the entered duration into a combined countdown
- Start a new countdown with the **Mulai** button
- Pause and resume the running countdown
- Reset the timer to `00` for every time field
- Show a temporary warning or completion notification
- Play a short audio beep when the countdown reaches zero
- Use a responsive glass-style interface with an image background

## 🛠️ Technologies Used

- **HTML5** - Page structure and timer controls
- **CSS3** - Responsive layout, glass-style card, background image, hover effects, and notifications
- **Vanilla JavaScript** - Countdown calculation, interval updates, pause/reset behavior, notifications, and Web Audio API beep
- **GitHub Pages** - Static website hosting

## 📁 Project Structure

```text
countdowntimer.github.io/
├── index.html               # Main page structure and timer markup
├── script.js                # Countdown logic and interactive controls
├── style.css                # Layout, visual styling, and responsive design
├── image/
│   └── latarbelakang.png    # Full-page sunset mountain background
└── README.md                # Project documentation
```

## 🚀 Getting Started

### Prerequisites

A modern web browser is sufficient. No package manager or build step is required.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Reyhanakbar357/countdowntimer.github.io.git
   ```

2. Enter the project folder:

   ```bash
   cd countdowntimer.github.io
   ```

3. Open `index.html` directly in a browser, or serve the project locally:

   ```bash
   python3 -m http.server 8000
   ```

4. Visit `http://localhost:8000`.

## 🎮 Usage

1. Enter the desired duration in the **Jam**, **Menit**, and **Detik** fields.
2. Select **Mulai** to start the countdown.
3. Select **Pause** to stop the countdown temporarily.
4. Select **Lanjut** to resume from the remaining time.
5. Select **Reset** to clear the interval and return all displayed values to `00`.

When no duration is entered, the application displays a temporary warning. When the countdown reaches zero, it shows a completion notification and plays a short beep.

## ⚙️ How It Works

The JavaScript reads the three numeric inputs, converts hours and minutes into seconds, and stores the total as `waktuSisa`.

The timer updates once per second with `setInterval()`:

- Days are calculated from `waktuSisa / 86400`.
- Hours are calculated from the remaining seconds after removing complete days.
- Minutes are calculated from the remaining seconds after removing complete hours.
- Seconds are calculated from the remaining value modulo 60.
- Each value is formatted with a minimum of two digits using `padStart(2, '0')`.

Pause clears the active interval without resetting `waktuSisa`. Resume restarts the interval from the stored remaining time. Reset clears the interval, resets `waktuSisa`, and restores the displayed values and button labels.

## 👤 Author

**Reyhan Akbar**

- GitHub: [@Reyhanakbar357](https://github.com/Reyhanakbar357)

## 📄 License

No license file is currently included in this repository. License terms have not been specified.
