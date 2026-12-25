# Assignment 4 – API Testing

## Overview

This assignment covers functional API testing using **Postman** and basic performance testing using **Apache JMeter**.

Testing was performed against the public JSONPlaceholder REST API:
[https://jsonplaceholder.typicode.com/](https://jsonplaceholder.typicode.com/)

## Tools Used

| Tool | Purpose |
|---|---|
| **Postman** | Sending API requests and performing functional testing |
| **Apache JMeter** | Basic performance and load testing |

## Postman Testing

The following HTTP methods were tested:

| Request | Method | Endpoint | Expected Status |
|---|---|---|---|
| Get All Posts | GET | `/posts` | 200 OK |
| Get Single Post | GET | `/posts/1` | 200 OK |
| Create Post | POST | `/posts` | 201 Created |
| Update Post | PUT | `/posts/1` | 200 OK |
| Partial Update | PATCH | `/posts/1` | 200 OK |
| Delete Post | DELETE | `/posts/1` | 200 OK |

The requests were executed successfully, and the Postman collection was exported as a JSON file.

## JMeter Performance Testing

Apache JMeter was used to perform basic load testing.

### Thread Group Configuration

| Setting | Value |
|---|---|
| Number of Users (Threads) | 10 |
| Ramp-up Period | 5 seconds |
| Loop Count | 5 |

### Listeners Used

- View Results Tree
- Summary Report

The JMeter test plan was saved as a `.jmx` file. Screenshots of the test results and performance summary are included in this repository.

## Files Included

| File | Description |
|---|---|
| Postman collection (`.json`) | Contains the API requests |
| JMeter test plan (`.jmx`) | Contains the load-testing configuration |
| View Results Tree screenshot | Shows individual request results |
| Summary Report screenshot | Shows performance statistics |
| `README.md` | Explains the assignment and how to run the tests |

## How to Run

### Postman

1. Open Postman.
2. Click **Import**.
3. Select the exported collection JSON file.
4. Open the imported collection.
5. Run the requests individually or use the **Collection Runner**.

### Apache JMeter

1. Open Apache JMeter.
2. Select **File → Open**.
3. Choose the `.jmx` test plan.
4. Review the Thread Group settings.
5. Click the **Start** button to run the test.
6. View the results using **View Results Tree** and **Summary Report**.

## Note

JSONPlaceholder is a fake online REST API used for testing and learning. POST, PUT, PATCH and DELETE operations simulate changes and do not permanently modify the server's stored data.

## Conclusion

This assignment provided practical experience with REST API testing, HTTP methods, Postman collections and basic performance testing using Apache JMeter.
