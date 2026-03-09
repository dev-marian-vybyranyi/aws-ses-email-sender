# AWS SES Email Sender API

This project contains an AWS Serverless application built with the **Serverless Framework**. It provides a RESTful API endpoint using AWS Lambda and Amazon API Gateway to send emails via **Amazon Simple Email Service (SES)**.

## Overview

The backend service defines a single HTTP POST endpoint (`/contact-us`). When triggered, the Lambda function validates the incoming JSON body and sends an email using the `@aws-sdk/client-ses` library.

> **Note:** This repository also contains a simple frontend application in the `front-end` directory that connects to this API, but this README focuses specifically on the AWS (backend) deployment and usage.

## Architecture

- **AWS Lambda**: Executes the Node.js function (`nodejs18.x` runtime).
- **Amazon API Gateway**: Provides the HTTP POST endpoint and handles CORS.
- **Amazon SES**: Handles the actual process of sending the email.
- **Serverless Framework**: Manages the infrastructure as code (`serverless.yml`) and deployment.

## Prerequisites

1. **Node.js** (v18.x or later).
2. **Serverless Framework** installed globally (`npm install -g serverless`).
3. **AWS CLI** installed and configured with appropriate IAM credentials (`aws configure`).
4. **AWS SES Identities**: The "From" email address (and the "To" address if your AWS account is in the SES Sandbox limit) must be verified in the AWS SES console.

## Setup & Deployment

1. Install backend dependencies (AWS SDK should be available in the Lambda environment, but for local types/linting you might need to run `npm init` and `npm install @aws-sdk/client-ses` if not present):

   ```bash
   npm install
   ```

2. Deploy using the Serverless Framework:
   ```bash
   serverless deploy
   ```

Upon successful deployment, the console will output the API Gateway URL.
Example URL: `https://<api-id>.execute-api.<region>.amazonaws.com/dev/contact-us`

## API Reference

### `POST /contact-us`

Sends an email using the provided `to`, `from`, `subject`, and `message` properties. Cross-Origin Resource Sharing (CORS) is enabled.

#### Request Headers

- `Content-Type: application/json`

#### Request Body (JSON)

| Field     | Type     | Required | Description                                                      |
| :-------- | :------- | :------: | :--------------------------------------------------------------- |
| `from`    | `string` | **Yes**  | The sender's email address (must be a verified identity in SES). |
| `to`      | `string` | **Yes**  | The recipient's email address.                                   |
| `subject` | `string` | **Yes**  | The subject line of the email.                                   |
| `message` | `string` | **Yes**  | The plain text content of the email.                             |

**Example request payload:**

```json
{
  "from": "verified-sender@example.com",
  "to": "recipient@example.com",
  "subject": "Hello from AWS Lambda",
  "message": "This is a test message sent via Amazon SES!"
}
```

#### Example Response (Success)

**Status Code:** `200 OK`

```json
{
  "message": "email sent successfully!",
  "success": true
}
```

#### Example Response (Error - Missing Fields)

**Status Code:** `400 Bad Request`

```json
{
  "message": " to or from... are not set properly!"
}
```

#### Example Response (Error - SES Failure)

**Status Code:** `400 Bad Request`

```json
{
  "message": "The email failed to send",
  "error": "Error message details returning from SES",
  "success": false
}
```

## IAM Permissions

The `serverless.yml` file configures the Lambda execution role to allow `ses:*` on all resources. This grants the function permissions to send emails via SES. For production environments, consider limiting this to specific resources or just the `ses:SendEmail` action in IAM.
