import axios from "axios";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import { useCookies } from "react-cookie";
import { useEffect } from "react";

export function AdminLogin() {

    const navigate = useNavigate();
    const [cookies, setCookie] = useCookies(['admin_id']);

    useEffect(() => {
        if (cookies.admin_id) {
            navigate('/admin-dashboard');
        }
    }, [cookies.admin_id]);

    const formik = useFormik({
        initialValues: {
            admin_id: '',
            password: ''
        },

        onSubmit: (admin: any) => {

            if (!admin.admin_id || !admin.password) {
                alert("Please enter Admin ID and Password");
                return;
            }

            axios.post(`http://localhost:5050/admin-login`, admin)
            .then(response => {

                setCookie('admin_id', response.data.admin_id, {
                    path: '/',
                    maxAge: 3600
                });

                navigate('/admin-dashboard');
            })
            .catch(err => {
                console.error(err);

                if (err.response?.status === 404) {
                    alert("Admin doesn't exist");
                } else if (err.response?.status === 401) {
                    alert("Invalid password");
                } else {
                    alert("Login failed");
                }
            });
        }
    });

    return (
        <div className="container mt-3">
            <h2>Admin Login</h2>

            <form onSubmit={formik.handleSubmit}>
                <dl>
                    <dt>Admin Id</dt>
                    <dd>
                        <input
                            type="text"
                            name="admin_id"
                            value={formik.values.admin_id}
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
        </div>
    );
}