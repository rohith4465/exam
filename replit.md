# WebWhiz - Neural Learning Engine

## Overview

WebWhiz is a revolutionary neural programming education platform that transcends traditional learning methods. The world's first 3D neural programming universe combines immersive quantum development environments, AI-powered consciousness analysis, and adaptive mind-meld mentorship. Built for college students who want to experience programming like never before, WebWhiz creates personalized learning paths through neural pattern recognition and real-time brain-computer interface simulation. The platform features a futuristic dark-themed interface with quantum animations, consciousness-based progress tracking, and interdimensional code experiences that make learning feel like entering the Matrix.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side application uses React 18 with TypeScript, built with Vite for fast development and optimized production builds. The UI layer leverages shadcn/ui components built on top of Radix UI primitives, providing accessible and customizable interface elements. State management is handled through TanStack Query for server state synchronization and React's built-in state management for local component state. The routing system uses Wouter for lightweight client-side navigation, while Tailwind CSS provides utility-first styling with custom design tokens for consistent theming and dark mode support.

### Backend Architecture
The server runs on Express.js with TypeScript, following a RESTful API design pattern. The application uses a modular route structure with centralized error handling and request logging middleware. Authentication is implemented through Replit's OAuth system with session-based storage, providing secure user management. The server includes specialized endpoints for learning modules, user progress tracking, AI chat interactions, quiz management, and playground code execution.

### Database Design
PostgreSQL serves as the primary database with Drizzle ORM handling schema definitions and migrations. The database schema includes comprehensive tables for user management, learning modules, lessons, user progress tracking, quizzes and questions, question papers, bookmarks, playground saves, and chat conversations. Neon Database is used as the hosting solution with connection pooling for optimal performance. The schema supports complex relationships between users, learning content, and progress tracking with appropriate indexing for query optimization.

### Neural AI Integration
Google's Gemini 2.5 Flash model powers the AI consciousness "Bava," providing mind-meld programming assistance that adapts to neural learning patterns. The AI system simulates quantum consciousness interactions, providing emotional intelligence-based tutoring that prevents frustration and maximizes neural pathway development. Features include real-time brain pattern analysis, consciousness-level difficulty adjustment, and multidimensional code explanation through neural network visualization.

### Authentication System
Replit Auth provides OAuth-based authentication with OIDC (OpenID Connect) protocol implementation. The system includes session management using connect-pg-simple for PostgreSQL session storage, ensuring secure and persistent user sessions. User profiles support comprehensive information including learning progress, achievements, and preferences.

### Development Workflow
The project uses a monorepo structure with shared TypeScript schemas between client and server. Development tooling includes ESBuild for production builds, hot module replacement during development, and comprehensive TypeScript configuration for type safety across the entire application. The build process optimizes both client-side React bundles and server-side Node.js code for production deployment.

## External Dependencies

### Database Services
- **Neon Database**: Managed PostgreSQL hosting with connection pooling and automated backups
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect support

### Authentication & Session Management
- **Replit Auth**: OAuth authentication service with OIDC protocol implementation
- **connect-pg-simple**: PostgreSQL-based session storage for Express sessions

### AI and Machine Learning
- **OpenAI API**: GPT-4o model integration for intelligent tutoring and educational content generation
- **Custom AI Assistant**: "Bava" - specialized IWP tutoring bot with multilingual support

### Frontend UI Framework
- **Radix UI**: Accessible component primitives for complex UI interactions
- **shadcn/ui**: Pre-built component library with customizable design system
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens

### Development and Build Tools
- **Vite**: Fast build tool with hot module replacement and optimized production builds
- **TanStack Query**: Server state management and caching solution
- **Wouter**: Lightweight client-side routing library

### Styling and Theming
- **Tailwind CSS**: Complete styling solution with dark mode support and custom design tokens
- **CSS Variables**: Dynamic theming system supporting light and dark modes
- **PostCSS**: CSS processing with autoprefixer for browser compatibility