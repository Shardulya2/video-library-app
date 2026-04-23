import axios from "axios";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { CategoryContract } from "../contracts/CategoryContract";
import { useCookies } from "react-cookie";

export function AddVideo() {

    const [cookies, , removeCookie] = useCookies(['admin_id']);
    const [categories, setCategories] = useState<CategoryContract[]>([]);

    const navigate = useNavigate();

    // 🛡️ Protect route
    useEffect(() => {
        if (!cookies.admin_id) {
            navigate('/');
            return;
        }

        LoadCategories();
    }, [cookies.admin_id]);

    // 🔐 Load categories
    function LoadCategories() {
        axios.get(`http://localhost:5050/get-categories`, {
            headers: {
                admin_id: cookies.admin_id
            }
        })
        .then(response => {
            const data = [
                { category_id: -1, category_name: 'Select Category' },
                ...response.data
            ];
            setCategories(data);
        })
        .catch(err => {
            console.error(err);

            if (err.response?.status === 401) {
                handleSignout();
            }
        });
    }

    // 🚪 Logout helper
    function handleSignout() {
        removeCookie('admin_id', { path: '/' });
        navigate('/');
    }

    // 🧠 Formik
    const formik = useFormik({
        initialValues: {
            video_id: 0,
            title: '',
            description: '',
            comments: '',
            likes: 0,
            views: 0,
            url: '',
            category_id: -1
        },

        onSubmit: (video) => {

            if (video.category_id === -1) {
                alert("Please select a category");
                return;
            }

            axios.post(`http://localhost:5050/add-video`, video, {
                headers: {
                    admin_id: cookies.admin_id
                }
            })
            .then(() => {
                alert('Video Added Successfully');
                navigate('/admin-dashboard');
            })
            .catch(err => {
                console.error(err);
                alert('Failed to add video');
            });
        }
    });

    return (
        <div className="container mt-3">
            <h2>Add Video</h2>

            <form onSubmit={formik.handleSubmit}>
                <dl className="row">

                    <dt className="col-2">Video Id</dt>
                    <dd className="col-10">
                        <input
                            type="number"
                            name="video_id"
                            value={formik.values.video_id}
                            onChange={formik.handleChange}
                            className="form-control"
                        />
                    </dd>

                    <dt className="col-2">Title</dt>
                    <dd className="col-10">
                        <input
                            type="text"
                            name="title"
                            value={formik.values.title}
                            onChange={formik.handleChange}
                            className="form-control"
                        />
                    </dd>

                    <dt className="col-2">Description</dt>
                    <dd className="col-10">
                        <input
                            type="text"
                            name="description"
                            value={formik.values.description}
                            onChange={formik.handleChange}
                            className="form-control"
                        />
                    </dd>

                    <dt className="col-2">Comments</dt>
                    <dd className="col-10">
                        <input
                            type="text"
                            name="comments"
                            value={formik.values.comments}
                            onChange={formik.handleChange}
                            className="form-control"
                        />
                    </dd>

                    <dt className="col-2">URL</dt>
                    <dd className="col-10">
                        <input
                            type="text"
                            name="url"
                            value={formik.values.url}
                            onChange={formik.handleChange}
                            className="form-control"
                        />
                    </dd>

                    <dt className="col-2">Likes</dt>
                    <dd className="col-10">
                        <input
                            type="number"
                            name="likes"
                            value={formik.values.likes}
                            onChange={formik.handleChange}
                            className="form-control"
                        />
                    </dd>

                    <dt className="col-2">Views</dt>
                    <dd className="col-10">
                        <input
                            type="number"
                            name="views"
                            value={formik.values.views}
                            onChange={formik.handleChange}
                            className="form-control"
                        />
                    </dd>

                    <dt className="col-2">Category</dt>
                    <dd className="col-10">
                        <select
                            name="category_id"
                            value={formik.values.category_id}
                            onChange={formik.handleChange}
                            className="form-select"
                        >
                            {
                                categories.map(category => (
                                    <option
                                        key={category.category_id}
                                        value={category.category_id}
                                    >
                                        {category.category_name}
                                    </option>
                                ))
                            }
                        </select>
                    </dd>

                </dl>

                <button className="btn btn-primary mx-2" type="submit">
                    Add Video
                </button>

                <Link to="/admin-dashboard" className="btn btn-warning">
                    Cancel
                </Link>
            </form>
        </div>
    );
}