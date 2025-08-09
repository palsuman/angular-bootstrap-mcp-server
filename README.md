# MCP Server

This project is a Microservices Communication Protocol (MCP) server application built with TypeScript and Node.js. It acts as the backend for handling API requests, managing data models, and facilitating communication between microservices.

## Features

- TypeScript-based backend for type safety and maintainability
- Organized project structure with controllers, routes, and models
- Easily extensible for new endpoints and data models
- Simple configuration and startup process

## Project Structure

```
mcp-server
├── src
│   ├── server.ts          # Entry point of the application
│   ├── controllers        # Request handling logic
│   │   └── index.ts       # Exports controllers
│   ├── routes             # Application routes
│   │   └── index.ts       # Route definitions
│   └── models             # Data models
│       └── index.ts       # Model exports
├── package.json           # npm configuration
├── tsconfig.json          # TypeScript configuration
└── README.md              # Project documentation
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [npm](https://www.npmjs.com/)

## Installation

Install dependencies:

```
npm install
```

## Running the Server

To start the server in production mode:

```
npm start
```

To start the server in development mode with auto-reload (if using nodemon):

```
npm run dev
```

## Scripts

- `npm start` — Compiles TypeScript and starts the server
- `npm run dev` — Starts the server with hot-reloading (requires nodemon)
- `npm run build` — Compiles TypeScript to JavaScript

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License.