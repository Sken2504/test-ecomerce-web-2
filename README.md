# E-commerce Backend

This is the backend for an e-commerce website built with TypeScript and Express. The application provides RESTful APIs for managing products, users, and orders.

## Features

- User authentication and authorization
- Product management (CRUD operations)
- Order management (create and retrieve orders)
- Middleware for error handling and authentication
- Integration with Prisma for database management

## Project Structure

```
ecommerce-backend
├── src
│   ├── server.ts               # Entry point of the application
│   ├── app.ts                  # Express application setup
│   ├── config                   # Configuration settings
│   ├── controllers              # Controllers for handling requests
│   ├── routes                   # Route definitions
│   ├── services                 # Business logic
│   ├── repositories             # Data access layer
│   ├── models                   # Data models
│   ├── middleware               # Middleware functions
│   └── utils                    # Utility functions
├── tests                        # Test files
├── prisma                       # Prisma schema
├── .env.example                 # Example environment variables
├── Dockerfile                   # Docker configuration
├── package.json                 # NPM dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── jest.config.js               # Jest configuration
├── .eslintrc.json               # ESLint configuration
└── README.md                    # Project documentation
```

## Getting Started

1. Clone the repository:
   ```
   git clone <repository-url>
   cd ecommerce-backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env` and fill in the required values.

4. Run the application:
   ```
   npm run start
   ```

5. Run tests:
   ```
   npm run test
   ```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.