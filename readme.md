One-Click Media Downloader


Ever found a video or song you wanted to save for later? This simple web app lets you download media from hundreds of websites—including YouTube, X (Twitter), TikTok, and more—just by pasting a link.

You can select the exact quality you want, from crisp 1080p video to a space-saving audio-only file.

✨ How It Works
This project uses a simple but powerful setup:

Frontend: A clean and simple interface built with HTML and Tailwind CSS. No frameworks, just pure web tech.

Backend: A lightweight Node.js and Express server that does all the heavy lifting.

The Engine: The real magic comes from yt-dlp, the best tool for grabbing media from the web, and FFmpeg for merging video and audio files seamlessly.

🔧 Getting Started
Ready to run it yourself? You'll just need to get a few things set up first.

1. Prerequisites
Make sure you have these three tools installed on your computer. The backend server won't work without them!

Node.js: The environment for running the server. Download it here.

yt-dlp: The core downloader. Follow the official installation guide.

FFmpeg: The tool for combining video and audio. Download it here.

Important: After installing yt-dlp and FFmpeg, make sure they are added to your system's PATH so they can be run from any terminal.

2. Installation
Once the prerequisites are ready, getting the app running is easy.

Clone this repository (or download the files) to your local machine.

Open a terminal in the project folder.

Install the necessary Node.js packages by running:

npm install

3. Running the App
The app has two parts that you need to start:

Start the backend server: In your terminal, run the following command.

node server.js

You should see a message: 🚀 Server is live and listening on http://localhost:4000

Open the frontend: Find the index.html file in the project folder and double-click it. It will open in your default web browser.

And that's it! The app is now running on your computer.

💡 How to Use
Find a video you want to download.

Copy its URL and paste it into the input box on the webpage.

Click the "Fetch Qualities" button.

Choose your desired quality from the dropdown menu.

Click "Download" and your file will start downloading!

⚠️ A Quick Note
Please use this tool responsibly. Only download content that you have the right to, and always respect the copyright and terms of service of the original website. This project is for personal and educational purposes.

Happy downloading!