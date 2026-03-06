# NASA Space Explorer

A web application that displays NASA data including the Astronomy Picture of the Day, Mars rover photos, and near-Earth object tracking.
(This is a bit older, so im not sure what works and what not)

## Features

### Picture of the Day (APOD)
- View daily astronomy images from NASA
- Browse past images by date
- See random images from the archive

### Mars Rovers
- View photos from Curiosity, Perseverance, Opportunity, and Spirit rovers
- Search by Mars sol (day)
- Browse random photos

### Near Earth Objects (NEO)
- View near-Earth asteroids and comets
- See tracking data and orbit information
- View statistics on potentially hazardous objects

## Setup

1. Download or clone the repository
2. Open `index.html` in a web browser
3. No installation required

## API Key

Get a free API key from [api.nasa.gov](https://api.nasa.gov) and replace the API_KEY in `script.js`:

```javascript
const API_KEY = 'YOUR_API_KEY_HERE';
```

## Troubleshooting

**"Failed to fetch data"**
- Check your internet connection
- Verify the API key is valid

**No images loading**
- Some Mars rover sols may not have photos
- Try a different sol number

## Credits

- NASA for providing open APIs