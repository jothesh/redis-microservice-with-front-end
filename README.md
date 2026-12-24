# redis-microservice-with-front-end

A small NestJS Redis microservice example.

## Requirements

- Node.js 16+
- npm
- A Redis instance accessible from the application

## Configuration

Copy the example environment file and set credentials for your own Redis instance:

```bash
cp .env.example .env
```

Set `REDIS_URL` and `REDIS_PASSWORD` in `.env`. Never commit the real `.env` file or share Redis credentials in source code.

For local development, load environment variables using your preferred environment loader (for example, `dotenv`) before starting NestJS. In deployment, configure the variables in your hosting platform's secret/environment settings.

## Install and run

```bash
npm install
npm run start:dev
```

## Security notes

- Rotate any Redis credential that was previously committed to this repository.
- Removing a credential from the current source does not remove it from Git history. Follow GitHub's sensitive-data removal guidance after rotating it.
- Restrict Redis network access and use TLS where supported.
