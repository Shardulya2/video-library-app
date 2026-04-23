import { Link } from "react-router-dom";

export function VideoLibraryHome() {
    return (
        <div
            className="d-flex justify-content-center align-items-center"
            style={{ height: "100vh" }}
        >
            <div className="text-center">

                {/* 🎬 Title */}
                <h1 className="mb-2">🎬 Video Library App</h1>

                {/* Subtitle */}
                <p className="text-secondary mb-4">
                    Watch, manage, and save your favorite videos
                </p>

                {/* Buttons */}
                <div className="mt-3">
                    <Link
                        to="/user-login"
                        className="btn btn-warning mx-2"
                    >
                        User Login
                    </Link>

                    <Link
                        to="/admin-login"
                        className="btn btn-dark mx-2"
                    >
                        Admin Login
                    </Link>
                </div>

                {/* Register */}
                <div className="mt-3">
                    <Link
                        to="/user-register"
                        className="text-decoration-none"
                    >
                        New User? Register here
                    </Link>
                </div>

            </div>
        </div>
    );
}