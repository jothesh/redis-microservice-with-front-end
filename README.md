# redis-microservice-with-front-end

A small NestJS Redis microservice example.

## Requirements

- Node.js 16+
- npm
- A Redis instance accessible from the application

## Configuration

Set `REDIS_URL` and `REDIS_PASSWORD` in your shell or hosting platform before starting NestJS. The `.env.example` file documents the required names; this project does not automatically load a `.env` file.

Linux/macOS example:

```bash
export REDIS_URL=redis://localhost:6379
export REDIS_PASSWORD=your-local-redis-password
```

PowerShell example:

```powershell
$env:REDIS_URL = "redis://localhost:6379"
$env:REDIS_PASSWORD = "your-local-redis-password"
```

Never commit real credentials. In deployment, configure both values using your hosting platform's secret/environment settings.

## Install and run

```bash
npm install
npm run start:dev
```

## Security notes

- Rotate any Redis credential that was previously committed to this repository.
- Removing a credential from the current source does not remove it from Git history. Follow GitHub's sensitive-data removal guidance after rotating it.
- Restrict Redis network access and use TLS where supported.
