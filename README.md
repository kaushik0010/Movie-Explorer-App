# 🎬 Movie Explorer

Movie Explorer is a modern, full-stack web application built with Next.js 14. It allows users to browse a vast library of movies, search for specific titles, and save their favorite films to a personalized list. The project leverages modern web technologies to deliver a fast, responsive, and feature-rich user experience.



## ✨ Features

* **Full Authentication**: Secure user registration and login system using NextAuth.js.
* **Protected Routes**: Middleware ensures that user-specific pages (like Favorites and Movie Details) are only accessible to logged-in users.
* **Dynamic Movie Browsing**: A server-rendered `/movies` page displays the latest popular movies from the TMDB API.
* **Real-time Search**: A debounced search bar allows users to find movies instantly.
* **Infinite Scroll**: Seamlessly load more movies by simply scrolling to the bottom of the list.
* **Detailed Movie Pages**: Statically optimized and protected pages for detailed movie information, including synopsis, rating, and runtime.
* **Favorite System**: Users can add or remove movies from a personal favorites list, which is saved locally in their browser using `localStorage`.
* **Modern UI & UX**: A sleek, responsive interface built with Tailwind CSS, featuring smooth animations with Framer Motion and loading skeletons for a better user experience.
* **Robust Form Handling**: Client-side form validation powered by React Hook Form and Zod.



---

## 🛠️ Tech Stack

* **Framework**: Next.js 14 (App Router)
* **Language**: TypeScript
* **Authentication**: NextAuth.js
* **Database**: MongoDB with Mongoose (for user accounts)
* **Styling**: Tailwind CSS
* **Form Management**: React Hook Form & Zod
* **Animations**: Framer Motion
* **API Client**: Axios

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

* Node.js (v18 or later)
* npm or yarn
* A MongoDB Atlas account (for user authentication)
* A TMDB API Key

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/kaushik0010/Movie-Explorer-App.git
    cd Movie-Explorer-App
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a file named `.env.local` in the root of the project and add the following variables.

    ```env
    # Get this from your MongoDB Atlas dashboard
    MONGODB_URI="your_mongodb_connection_string_here"

    # Get this from your TMDB account settings (API > API Read Access Token)
    TMDB_API_TOKEN="your_tmdb_api_read_access_token_here"

    # A random secret string for NextAuth.js to sign tokens
    NEXTAUTH_SECRET="your_super_secret_string_here"

    # The full URL of your local application
    NEXTAUTH_URL="http://localhost:3000"
    ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.
