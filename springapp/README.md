# Bidzone Spring Boot Application

A Spring Boot application for the Bidzone platform with RESTful API endpoints for user management.

## Features

- Spring Boot 3.2.0
- Spring Data JPA
- H2 In-Memory Database
- RESTful API
- Input Validation
- MVC Architecture

## Project Structure

```
springapp/
├── src/
│   ├── main/
│   │   ├── java/com/example/springapp/
│   │   │   ├── Controller/     # REST Controllers
│   │   │   ├── Model/          # Entity Models
│   │   │   ├── Repository/     # Data Access Layer
│   │   │   ├── Service/        # Business Logic Layer
│   │   │   └── SpringappApplication.java
│   │   └── resources/
│   │       ├── static/         # Static web resources
│   │       ├── templates/      # Template files
│   │       └── application.properties
│   └── test/                   # Test files
├── .mvn/                       # Maven wrapper
├── .vscode/                    # VS Code configuration
├── target/                     # Build output
├── pom.xml                     # Maven configuration
└── README.md
```

## Getting Started

### Prerequisites

- Java 17 or higher
- Maven 3.6 or higher

### Running the Application

1. Navigate to the project directory:
   ```bash
   cd BIDZONE/springapp
   ```

2. Run the application:
   ```bash
   mvn spring-boot:run
   ```

3. The application will start on `http://localhost:8080`

### API Endpoints

#### User Management

- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `GET /api/users/username/{username}` - Get user by username
- `POST /api/users` - Create a new user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Database

The application uses H2 in-memory database for development. You can access the H2 console at:
`http://localhost:8080/h2-console`

- JDBC URL: `jdbc:h2:mem:testdb`
- Username: `sa`
- Password: `password`

## Development

### Adding New Features

1. Create Model classes in the `Model` package
2. Create Repository interfaces in the `Repository` package
3. Implement business logic in the `Service` package
4. Create REST endpoints in the `Controller` package

### Testing

Run tests with:
```bash
mvn test
```
