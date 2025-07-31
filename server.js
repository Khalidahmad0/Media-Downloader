const express = require('express');
const cors = require('cors');
const { spawn } = require('child_process');

const app = express();
const PORT = 4000;

// Use CORS to allow requests from your frontend.
app.use(cors());

// --- GET INFO ENDPOINT ---
app.get('/get-info', (req, res) => {
    const videoUrl = req.query.url;
    if (!videoUrl) {
        return res.status(400).json({ error: 'URL parameter is missing.' });
    }

    const ytDlpProcess = spawn('yt-dlp', ['-j', videoUrl]);

    let jsonData = '';
    let errorData = '';

    ytDlpProcess.stdout.on('data', (data) => {
        jsonData += data.toString();
    });
    
    ytDlpProcess.stderr.on('data', (data) => {
        errorData += data.toString();
    });

    ytDlpProcess.on('close', (code) => {
        if (code !== 0) {
            console.error(`yt-dlp (get-info) stderr: ${errorData}`);
            return res.status(500).json({ error: 'Failed to fetch video information. The link might be invalid or private.' });
        }
        try {
            const parsedData = JSON.parse(jsonData);
            res.json({
                title: parsedData.title,
                formats: parsedData.formats
            });
        } catch (e) {
            console.error('Failed to parse yt-dlp JSON output.');
            res.status(500).json({ error: 'Failed to parse video information.' });
        }
    });
});


// --- DOWNLOAD ENDPOINT  ---
app.get('/download', (req, res) => {
    const videoUrl = req.query.url;
    const formatId = req.query.format;
    const title = req.query.title || 'download';

    if (!videoUrl || !formatId) {
        return res.status(400).json({ error: 'URL and format ID are required.' });
    }

    const safeFilename = title.replace(/[^a-zA-Z0-9_.-]/g, '_') + '.mp4';

    // into a standard MP4 container before streaming it. This is the most
    // reliable way to prevent file corruption.
    const ytDlpProcess = spawn('yt-dlp', [
        '-f', formatId,
        '--merge-output-format', 'mp4', // <-- The crucial fix
        '--output', '-',
        videoUrl
    ]);

    console.log(`Starting download for: ${videoUrl} with format ${formatId}`);
    
    res.setHeader('Content-Disposition', `attachment; filename="${safeFilename}"`);
    res.setHeader('Content-Type', 'video/mp4');

    ytDlpProcess.stdout.pipe(res);

    let errorOutput = '';
    ytDlpProcess.stderr.on('data', (data) => {
        errorOutput += data.toString();
    });

    req.on('close', () => {
        console.log('User cancelled the download. Terminating yt-dlp process.');
        ytDlpProcess.kill();
    });

    ytDlpProcess.on('close', (code) => {
        if (code === 0) {
            console.log(`Stream finished successfully for ${safeFilename}`);
        } else {
            console.error(`yt-dlp (download) process exited with code ${code}`);
            console.error('yt-dlp stderr:', errorOutput);
            res.end();
        }
    });

    ytDlpProcess.on('error', (err) => {
        console.error('Failed to start yt-dlp process:', err);
        if (!res.headersSent) {
            res.status(500).json({ error: 'Failed to start the download process.' });
        }
    });
});


app.listen(PORT, () => {
    console.log(`🚀 Server is live and listening on http://localhost:${PORT}`);
});
