import { Link } from "react-router-dom";

export function UserLoginError() {
    return (
        <div className="container mt-5 text-center">

            <h2 className="text-danger mb-3">
                User Doesn't Exist
            </h2>

            <p>Please check your User ID or create a new account.</p>

            <div className="mt-3">
                <Link to="/user-login" className="btn btn-primary mx-2">
                    Try Again
                </Link>

                <Link to="/user-register" className="btn btn-success">
                    Register
                </Link>
            </div>

        </div>
    );
}