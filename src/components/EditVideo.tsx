import axios from "axios";
import { useFormik } from "formik";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import type { CategoryContract } from "../contracts/CategoryContract";
import type { VideoContract } from "../contracts/VideoContract";
import { useCookies } from "react-cookie";

export function EditVideo() {

    const [cookies, , removeCookie] = useCookies(['admin_id']);

    const [categories, setCategories] = useState<CategoryContract[]>([]);
    const [video, setVideo] = useState<VideoContract | null>(null);

    const navigate = useNavigate();
    const params = useParams();

    // 🚪 Logout helper
    function handleSignout() {
        removeCookie('admin_id', { path: '/' });
        navigate('/');
    }

    // 🔐 Load categories
    function LoadCategories() {
        axios.get(`http://localhost:5050/get-categories`, {
            headers: { admin_id: cookies.admin_id }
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
        });
    }

    // 🔐 Load video
    function LoadVideo(id: number) {
        axios.get(`http://localhost:5050/get-video/${id}`, {
            headers: { admin_id: cookies.admin_id }
        })
        .then(response => {
            if (response.data.length === 0) {
                alert("Video not found");
                navigate('/admin-dashboard');
                return;
            }
            setVideo(response.data[0]);
        })
        .catch(err => {
            console.error(err);

            if (err.response?.status === 401) {
                handleSignout();
            }
        });
    }

    // 🛡️ Protect route
    useEffect(() => {
        if (!cookies.admin_id) {
            navigate('/');
            return;
        }

        const id = Number(params.id);

        if (!id) {
            alert("Invalid video ID");
            navigate('/admin-dashboard');
            return;
        }

        LoadCategories();
        LoadVideo(id);

    }, [cookies.admin_id, params.id]);

    // 🧠 Formik
    const formik = useFormik({
        initialValues: video || {
            video_id: 0,
            title: '',
            description: '',
            comments: '',
            likes: 0,
            views: 0,
            url: '',
            category_id: -1
        },

        enableReinitialize: true,

        onSubmit: (updatedVideo) => {

            axios.put(`http://localhost:5050/edit-video/${params.id}`, updatedVideo, {
                headers: { admin_id: cookies.admin_id }
            })
            .then(() => {
                alert('Video Updated Successfully');
                navigate('/admin-dashboard');
            })
            .catch(err => {
                console.error(err);
                alert('Failed to update video');
            });
        }
    });

    return (
        <div className="container mt-3">
            <h2>Edit Video</h2>

            {
                video === null ? (
                    <p>Loading...</p>
                ) : (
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
                                            <option key={category.category_id} value={category.category_id}>
                                                {category.category_name}
                                            </option>
                                        ))
                                    }
                                </select>
                            </dd>

                        </dl>

                        <button type="submit" className="btn btn-success mx-2">
                            Save
                        </button>

                        <Link to='/admin-dashboard' className="btn btn-danger">
                            Cancel
                        </Link>
                    </form>
                )
            }
        </div>
    );
}