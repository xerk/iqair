# Air Quality API

A REST API for getting air quality data using the IQAir API. Built with NestJS, MongoDB, and includes automated data collection for Paris.

## Features

- Get air quality data for any location using lat/lon coordinates
- Automated data collection for Paris every minute
- Find the most polluted time in Paris based on historical data
- Docker support for easy deployment

## Prerequisites

- Node.js 18+
- MongoDB

## Local Development

1. Install dependencies:
```bash
pnpm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env and add your IQAir API key
```

3. Start MongoDB locally and run the app:
```bash
pnpm run start:dev
```

The API will be available at http://localhost:3000

## Docker Setup

1. Create a `.env` file with your API key:
```bash
IQAIR_API_KEY=your_actual_api_key_here
```

2. Start with Docker Compose:
```bash
docker-compose up -d
```

## API Endpoints

### Get Air Quality
```bash
GET /air-quality?latitude=48.856613&longitude=2.352222
```

Returns air quality data for the specified coordinates.

Example response:
```json
{
  "Result": {
    "Pollution": {
      "ts": "2024-01-15T10:30:00.000Z",
      "aqius": 55,
      "mainus": "p2",
      "aqicn": 20,
      "maincn": "p2"
    }
  }
}
```

### Get Most Polluted Paris Time
```bash
GET /air-quality/paris/most-polluted
```

Returns the datetime when Paris was most polluted based on stored data.

Example response:
```json
{
  "datetime": "2024-01-15T14:22:33.127Z",
  "aqius": 87,
  "mainus": "p2"
}
```

## Testing with curl

```bash
# Get air quality for Paris
curl "http://localhost:3000/air-quality?latitude=48.856613&longitude=2.352222"

# Get most polluted Paris time
curl "http://localhost:3000/air-quality/paris/most-polluted"
```

## Using Postman

Import the included `Air Quality API.postman_collection.json` file to test all endpoints. The collection includes:
- Pre-configured requests for both endpoints
- Environment variables for easy URL management
- Sample responses

## Background Jobs

The app automatically checks Paris air quality every minute and stores the data in MongoDB. This enables the most-polluted endpoint to work with historical data.