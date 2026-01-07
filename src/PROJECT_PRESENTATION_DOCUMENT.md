# Connect People for Trips: Project Overview

This document provides a high-level overview of the "Connect People for Trips" project, designed to facilitate connections between individuals for shared travel experiences. The project comprises a robust API backend and a user-friendly mobile application frontend.

## 1. Project Goal

The primary goal of "Connect People for Trips" is to create a platform where users can:
*   Discover and join trip requests.
*   Create their own trip requests.
*   Communicate with other users through a real-time chat system.
*   Manage user profiles and interactions.

## 2. Architecture Overview

The project follows a client-server architecture:
*   **API Backend:** Handles all business logic, data storage, user authentication, and real-time communication.
*   **Mobile App Frontend:** Provides the user interface for interacting with the API and accessing the platform's features.

## 3. API Backend (`connect-people-for-trips---API`)

The API serves as the central hub for all data and logic.

### 3.1. Key Technologies

*   **Framework:** NestJS (a progressive Node.js framework for building efficient, reliable, and scalable server-side applications).
*   **Language:** TypeScript (for strong typing and improved code quality).
*   **Database:** Prisma (an open-source next-generation ORM) with SQLite (for development, easily swappable for production databases like PostgreSQL, MySQL, etc.).
*   **Real-time Communication:** Socket.IO (enables real-time, bidirectional, event-based communication, crucial for chat functionality).
*   **Authentication:** `bcrypt` for secure password hashing.
*   **Validation:** `class-transformer` and `class-validator` for robust data validation.
*   **API Documentation:** Swagger (provides interactive API documentation for easy understanding and testing of endpoints).
*   **Testing:** Jest for unit and integration testing.
*   **Code Quality:** ESLint and Prettier for code linting and formatting.

### 3.2. Core Features Implemented

*   **User Management:** Handles user registration, authentication, and profile management.
*   **Trip Request Management:** Allows users to create, view, update, and delete trip requests.
*   **Messaging/Chat System:** Provides real-time chat capabilities between users.
*   **Data Persistence:** Manages data storage and retrieval through the database.

### 3.3. Project Structure Highlights

*   `src/users`: Contains logic for user-related operations.
*   `src/trip-requests`: Manages all operations related to trip requests.
*   `src/chat`: Implements the real-time chat gateway and logic.
*   `src/messages`: Handles message persistence and retrieval.
*   `src/prisma`: Integrates Prisma ORM services.
*   `prisma/schema.prisma`: Defines the database schema.

## 4. Mobile Application Frontend (`connect-people-for-trips---APP`)

The mobile application provides an intuitive interface for users to access the platform on their mobile devices.

### 4.1. Key Technologies

*   **Framework:** React Native (for building native mobile apps using JavaScript/TypeScript).
*   **Development Environment:** Expo (a framework and platform for universal React applications, simplifying development and deployment).
*   **Language:** TypeScript (for strong typing and improved code quality).
*   **Navigation:** React Navigation (a comprehensive navigation solution for React Native apps, enabling stack, tab, and drawer navigators).
*   **State Management:** Zustand (a fast, small, and scalable bear-bones state-management solution for React).
*   **UI Components:** Custom components (`Button`, `Input`, `GlassView`) for a consistent design language. Utilizes `lucide-react-native` for vector icons. `expo-linear-gradient` and `expo-blur` for modern UI effects.
*   **Networking:** Axios (a promise-based HTTP client for making API requests).
*   **Real-time Communication:** Socket.IO Client (connects to the backend Socket.IO server for real-time chat).
*   **Forms:** `react-hook-form` (for efficient and flexible form management).
*   **Secure Storage:** `expo-secure-store` (for securely storing sensitive user data on the device).

### 4.2. Core Features Implemented

*   **User Authentication:** Login and signup screens.
*   **Profile Management:** View and potentially edit user profiles.
*   **Trip Request Browsing:** Displaying and interacting with trip requests.
*   **Real-time Chat:** Dedicated chat screen for communication between users.
*   **Intuitive User Interface:** Designed with custom components and modern styling.

### 4.3. Project Structure Highlights

*   `src/screens`: Contains the main user interface screens (Login, Signup, Home, Chat, Profile, Trip Requests).
*   `src/navigation`: Defines the application's navigation flow.
*   `src/components`: Houses reusable UI components.
*   `src/api`: Manages API client interactions.
*   `src/store/authStore.ts`: Handles authentication state management.
*   `src/theme/colors.ts`: Defines the application's color palette.

## 5. Summary

"Connect People for Trips" is a full-stack application designed to connect travelers. The API, built with NestJS and TypeScript, provides a scalable and robust backend with real-time capabilities via Socket.IO. The mobile application, developed with React Native and Expo, offers a rich and interactive user experience. Together, they form a complete platform for users to find travel companions and share memorable journeys.
