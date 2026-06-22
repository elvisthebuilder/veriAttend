## VeriAttend – Smart Attendance Management System

Introduction: In many tertiary institutions, including Ghana Communication Technology
University (GCTU), student attendance is still recorded manually on paper by class
representatives. This method is inefficient, error-prone, and difficult to manage over time.

VeriAttend is a smart digital attendance management system designed to replace the
traditional paper-based method with a secure, reliable, and automated platform for
managing both student and lecturer attendance.

### Home Board Image Dark and Light Mode

![darkMode](<public/veriAttend-images/Screenshot 2026-06-17 at 10.04.33 PM.png>)
![lightMode](<public/veriAttend-images/Screenshot 2026-06-17 at 9.59.56 PM.png>)

### Users categories and their roles: Member, Main Rep, Assistant Rep

![darkMode](<public/veriAttend-images/Screenshot 2026-06-17 at 10.00.05 PM.png>)

### Users answers on the onboarding questions base their roles: Student, Lecturer, Administrator

![darkMode](<public/veriAttend-images/Screenshot 2026-06-17 at 9.59.23 PM.png>)
![darkMode](<public/veriAttend-images/Screenshot 2026-06-17 at 9.58.53 PM.png>)
![darkMode](<public/veriAttend-images/Screenshot 2026-06-17 at 9.58.06 PM.png>)

### Success Page after completing the onboarding questions

![darkMode](<public/veriAttend-images/Screenshot 2026-06-17 at 9.58.19 PM.png>)

## Problem Statement

• Loss or damage of attendance sheets
• Possibility of falsified or inaccurate records
• Time-consuming calculation of attendance percentages
• Lack of real-time access to attendance data
• Poor long-term storage and retrieval of records

## Project Objectives

1. Provide a secure and efficient digital attendance system
2. Eliminate paper-based attendance recording
3. Ensure accurate tracking and automatic computation of attendance percentages
4. Improve transparency and accountability in academic participation
5. Enforce institutional attendance policies through system automation
6. Integrate attendance data with existing academic systems

## Core Features

### User Roles and Permissions

- **Class Representatives**: Can mark attendance for their classes,manages class sessions view attendance records.
- **Sytem Administrators**: Manage user accounts, oversee system operations, and ensure data integrity.
- **Lecturers**: View attendance records for their courses, monitor student attendance patterns, and generate reports.
- **Students**: View their own attendance records and receive notifications about their attendance status.

## Benefits of VeriAttend

- **Efficiency**: Streamlines the attendance recording process, saving time for both students and staff
- **Accuracy**: Reduces errors associated with manual record-keeping and ensures reliable attendance data
- **Accessibility**: Provides real-time access to attendance records for all users, enhancing transparency
- **Data Management**: Facilitates long-term storage and easy retrieval of attendance records for institutional use
- **Policy Enforcement**: Automates attendance policies, ensuring consistent application across the institution
- **Integration**: Seamlessly integrates with existing academic systems for comprehensive data management and reporting
- **Sustainability**: Reduces paper waste and promotes environmentally friendly practices within the institution
- **Scalability**: Designed to accommodate the growing needs of the institution as it expands its student body and course offerings
- **User-Friendly Interface**: Provides an intuitive and easy-to-use interface for all users, enhancing user experience and adoption rates
- **Security**: Implements robust security measures to protect sensitive attendance data and ensure user privacy
- **Cost-Effective**: Reduces administrative costs associated with manual attendance management and minimizes the need for physical storage of records
- **Real-Time Notifications**: Sends timely notifications to students and lecturers regarding attendance status, ensuring proactive communication and engagement.
- **Data Analytics**: Offers insights into attendance patterns and trends, enabling informed decision-making for academic planning and interventions.
- **Customizable Reporting**: Allows users to generate customized reports based on specific criteria, facilitating targeted analysis and reporting for academic and administrative purposes.
- **Mobile Accessibility**: Provides a mobile-friendly interface, allowing users to access attendance records and manage attendance on-the-go, enhancing convenience and accessibility for all users.
- **Multi-Language Support**: Offers support for multiple languages, catering to the diverse linguistic needs of the institution's user base and promoting inclusivity.
- **Integration with Biometric Systems**: Supports integration with biometric attendance systems, enhancing security and accuracy in attendance recording by utilizing fingerprint or facial recognition technology.
- **Cloud-Based Storage**: Utilizes cloud-based storage solutions to ensure secure and scalable storage of attendance data, allowing for easy access and retrieval from any location with internet connectivity.
- **Automatic Backup and Recovery**: Implements automatic backup and recovery mechanisms to safeguard attendance data against loss or corruption, ensuring data integrity and continuity of operations.
- **Role-Based Access Control**: Implements role-based access control to ensure that users only have access to the features and data relevant to their roles, enhancing security and preventing unauthorized access to sensitive information.
- **Audit Trail**: Maintains a comprehensive audit trail of all attendance-related activities, providing transparency and accountability in the attendance management process.
- **Customizable Attendance Policies**: Allows institutions to define and customize attendance policies based on their specific requirements, ensuring that the system can adapt to different institutional contexts and policies.
- **Integration with Learning Management Systems (LMS)**: Supports integration with popular learning management systems, enabling seamless synchronization of attendance data with course management and grading systems, enhancing the overall academic experience for students and staff.
- **Real-Time Attendance Monitoring**: Provides real-time monitoring of attendance during class sessions, allowing lecturers and administrators to track attendance in real-time and take immediate action if necessary, such as sending notifications to absent students or adjusting classroom arrangements.
- **Student Engagement Features**: Includes features to promote student engagement and participation, such as gamification elements, attendance rewards, and interactive attendance tracking, fostering a positive and engaging learning environment.
- **Data Export and Integration**: Allows users to export attendance data in various formats (e.g., CSV, Excel) for further analysis or integration with other systems, facilitating data-driven decision-making and reporting for academic and administrative purposes.
- **Customizable User Interface**: Provides a customizable user interface that allows users to personalize their experience and tailor the system to their preferences, enhancing user satisfaction and adoption rates.
- **Multi-Factor Authentication**: Implements multi-factor authentication to enhance security and protect user accounts from unauthorized access, ensuring that only authorized users can access the system and its features.
- **Compliance with Data Protection Regulations**: Ensures compliance with relevant data protection regulations (e.g., GDPR) to safeguard user privacy and protect sensitive attendance data, demonstrating a commitment to responsible data management practices and building trust with users.

## Tools and Technologies

- **Frontend**: Next.js 15, React 19, Tailwind CSS, TypeScript, Shadcn UI
- **Backend**: Next.js API Routes, Prisma ORM, PostgreSQL
- **Authentication**: Auth.js (NextAuth)
- **Deployment**: Vercel, Railway
- **Version Control**: Git, GitHub
- **Code Quality**: ESLint, Prettier
- **CI/CD**: GitHub Actions

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL database (local or cloud)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd veriAttend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file based on `.env.example`:

```bash
cp .env.example .env.local
```

4. Update the `.env.local` file with your database credentials:

```env
AUTH_SECRET=your-secret-here-generate-with-openssl-rand-base64-32
DATABASE_URL=postgresql://user:password@localhost:5432/veriattend?schema=public
```

5. Run database migrations:

```bash
npx prisma db push
```

6. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Code Quality & Formatting

- **Linting**: `npm run lint` or `npm run lint:fix`
- **Formatting**: `npm run format` or `npm run format:check`

## CI/CD

This project uses GitHub Actions for continuous integration. The CI pipeline runs:

- ESLint for code quality checks
- Prettier for code formatting
- Next.js production build

## Future Integrations and Enhancements

- **Integration with Biometric Systems**: Support for biometric attendance systems to enhance security and accuracy
- **Email and SMS Notifications**: Automated notifications for attendance status and reminders
- **Mobile Application**: Development of a mobile app for on-the-go access to attendance records
- **Google Maps/ Geo-Location Integration**: To verify student location during attendance marking
- **AI-Powered Attendance Analysis**: Utilizing AI to analyze attendance patterns and predict potential issues
- **Integration with Learning Management Systems (LMS)**: Seamless synchronization of attendance data with popular LMS platforms for comprehensive academic management
- **Customizable Attendance Policies**: Allowing institutions to define and customize attendance policies based on their specific requirements, ensuring that the system can adapt to different institutional contexts and policies.

## Project Folder Structure

```veri-attend/
├── README.md
├── package.json
├── tsconfig.json
├── next.config.mjs
├── .env.example
├── .env.local
├── .gitignore
├── .github/workflows/ci.yml
├── public/
│   ├── favicon.ico
│   ├── logo.png
│   └── ...
├── src/
│   ├── app/
│   │   ├── api/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   └── ...
│   ├── components/
│   ├── lib/
│   ├── features/
│   ├── types/
│   └── ...
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── sql/
└── ...
```

## Conclusion

VeriAttend is a comprehensive smart attendance management system designed to address the inefficiencies and challenges of traditional paper-based attendance recording in tertiary institutions. By leveraging modern technologies and best practices, VeriAttend aims to provide a secure, efficient, and user-friendly platform for managing student and lecturer attendance, ultimately enhancing the overall academic experience and promoting accountability within the institution. With its robust features, scalability, and future integration capabilities, VeriAttend is poised to revolutionize attendance management in educational institutions and set a new standard for digital attendance systems.

## Developer

- **Name**: [Patricia Shiloh Kanneh]
- **Email**: [patriciahshilohkanneh12@gmail.com]
- **GitHub**: [https://github.com/shekinahwebdev]
- **LinkedIn**: [https://www.linkedin.com/in/patricia-shiloh-kanneh/]

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details
