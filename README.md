# Angular Google Pay App

This project is an Angular application that integrates Google Pay functionality. It provides a simple home page with a Google Pay button that, when clicked, opens the Google Pay payment window.

## Project Structure

```
angular-google-pay-app
├── src
│   ├── app
│   │   ├── components
│   │   │   ├── home
│   │   │   │   ├── home.component.ts
│   │   │   │   ├── home.component.html
│   │   │   │   └── home.component.css
│   │   │   └── google-pay
│   │   │       ├── google-pay.component.ts
│   │   │       ├── google-pay.component.html
│   │   │       └── google-pay.component.css
│   │   ├── services
│   │   │   └── google-pay.service.ts
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   └── app.module.ts
│   ├── assets
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd angular-google-pay-app
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the application:**
   ```
   ng serve
   ```

4. **Open your browser and navigate to:**
   ```
   http://localhost:4200
   ```

## Usage

- The home page displays a Google Pay button.
- Clicking the button will initiate the Google Pay payment process.

## Notes

- Ensure that you have a valid Google Pay merchant account and the necessary credentials to integrate Google Pay.
- Modify the `google-pay.service.ts` file to include your Google Pay API credentials and configurations.

## License

This project is licensed under the MIT License.