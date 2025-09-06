# Residential Energy Monitoring System

A simple website that enables users to search for households, appliances, locations and energies, replicating actual energy monitoring systems for residential areas.

## Features

- Search for households, appliances, locations and energies
- Switch between Neo4j and PostgreSQL

## Screenshots

### Home Page

![Home Page](public/homepage_v2.jpeg)

### Search Page

![Search Page](public/searchpage_v2.jpeg)

## Tech Stack

- **Website:** [Astro](https://astro.build/), [Pico CSS](https://picocss.com/), [Alpine.js](https://alpinejs.dev/)
- **Databases:** Neo4j, PostgreSQL

## Run Locally

1. Clone the project:

```bash
  git clone https://github.com/ezzylan/residential-energy-monitoring-system
```

2. Go to the project directory:

```bash
  cd residential-energy-monitoring-system
```

3. Install dependencies:

```bash
  pnpm install
```

4. Copy the example environment variables file:

```bash
  cp .env.example .env
```

5. Add your environment variables to `.env`

6. Start the server:

```bash
  pnpm dev # without Docker
  pnpm start # with Docker
```

> 💡 Make sure to have both databases running first before starting the server

## Environment Variables

To run this project, you will need to add the following environment variables to your `.env` file:

### Neo4j

- `NEO4J_URI`
- `NEO4J_USERNAME`
- `NEO4J_PASSWORD`

> 💡 Refer [here](https://neo4j.com/docs/aura/) to setup Neo4j

### PostgreSQL

- `POSTGRES_URL`

### PostgreSQL (Docker only)

- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `POSTGRES_DB`

## Database Setup

Use the CSV files in the `data` folder to fill the databases with the appropriate data.

## Contributing

Contributions are always welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE.txt) file for details.
