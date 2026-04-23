import axios from "axios";
import { useFormik } from "formik";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function UserRegister() {

    const [userMsg, setUserMsg] = useState('');
    const [userColor, setUserColor] = useState('');

    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            user_id: '',
            user_name: '',
            password: '',
            email: '',
            mobile: ''
        },

        onSubmit: (user) => {

            if (!user.user_id || !user.password) {
                alert("User ID and Password are required");
                return;
            }

            axios.post(`http://localhost:5050/register-user`, user)
            .then(() => {
                alert('Registered Successfully');
                navigate('/user-login');
            })
            .catch(err => {
                console.error(err);
                alert('Registration failed');
            });
        }
    });

    // 🔍 Check user availability
    function VerifyUser(e: any) {

        const value = e.target.value;

        if (!value) return;

        axios.get(`http://localhost:5050/get-users`)
        .then(response => {

            const exists = response.data.some(
                (user: any) => user.user_id === value
            );

            if (exists) {
                setUserMsg('User ID already taken');
                setUserColor('text-danger');
            } else {
                setUserMsg('User ID available');
                setUserColor('text-success');
            }
        });
    }

    return (
        <div className="container mt-3">

            <h2>Register User</h2>

            <form onSubmit={formik.handleSubmit}>

                <dl>

                    <dt>User Id</dt>
                    <dd>
                        <input
                            type="text"
                            name="user_id"
                            value={formik.values.user_id}
                            onChange={formik.handleChange}
                            onBlur={VerifyUser}
                            className="form-control"
                        />
                    </dd>
                    <dd className={userColor}>{userMsg}</dd>

                    <dt>User Name</dt>
                    <dd>
                        <input
                            type="text"
                            name="user_name"
                            value={formik.values.user_name}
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

                    <dt>Email</dt>
                    <dd>
                        <input
                            type="email"
                            name="email"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            className="form-control"
                        />
                    </dd>

                    <dt>Mobile</dt>
                    <dd>
                        <input
                            type="text"
                            name="mobile"
                            value={formik.values.mobile}
                            onChange={formik.handleChange}
                            className="form-control"
                        />
                    </dd>

                </dl>

                <button type="submit" className="btn btn-primary">
                    Register
                </button>

                <div className="mt-3">
                    <Link to="/user-login">Existing User?</Link>
                </div>

            </form>
        </div>
    );
}