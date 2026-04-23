import axios from "axios";
import { useFormik } from "formik";
import { useCookies } from "react-cookie";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";

export function UserLogin(){

    const [cookies, setCookie] = useCookies(['userid']);
    const navigate = useNavigate();

    // 🔐 prevent access if already logged in
    useEffect(() => {
        if (cookies.userid) {
            navigate('/user-dashboard');
        }
    }, [cookies.userid]);

    const formik = useFormik({
        initialValues: {
            user_id: '',
            password: ''
        },

        onSubmit: (user: any) => {

            if (!user.user_id || !user.password) {
                alert("Enter user id and password");
                return;
            }

            axios.post(`http://localhost:5050/user-login`, user)
            .then(response => {

                setCookie('userid', response.data.user_id, {
                    path: '/',
                    maxAge: 3600
                });

                navigate('/user-dashboard');
            })
            .catch(err => {
                console.error(err);

                if (err.response?.status === 404) {
                    alert("User not found");
                } else if (err.response?.status === 401) {
                    alert("Invalid password");
                } else {
                    alert("Login failed");
                }
            });
        }
    });

    return(
        <div className="container mt-3">
            <h2>User Login</h2>

            <form onSubmit={formik.handleSubmit}>
                <dl>

                    <dt>User Id</dt>
                    <dd>
                        <input
                            type="text"
                            name="user_id"
                            value={formik.values.user_id}
                            onChange={formik.handleChange}
                            className="form-control"
                        />
                    </dd>

                    <dt>Password</dt>
                    <dd>
                        <input
                            type="password"
                            name="password"
                            value={formik.values.password}
                            onChange={formik.handleChange}
                            className="form-control"
                        />
                    </dd>

                </dl>

                <button type="submit" className="btn btn-warning">
                    Login
                </button>
            </form>

            <div className="mt-3">
                <Link to="/user-register">Create New Account</Link>
            </div>
        </div>
    );
}