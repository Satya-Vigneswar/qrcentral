import { useState } from "react"
import Profile from "./Profile"

export default function Contact() {
    const [form, setForm] = useState({ subject: "", reason: "", query: "", notify: "" });
    const [image, setImage] = useState();

    function handleChange(e) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }


    return (
        <div className="p-3">
            <Profile />
            <h3>Contact</h3>

            <div className="card p-4 shadow-sm mt-4">
                <div className="row g-3 align-items-center">


                    <div className="col-12 col-md-6">
                        <h5 className="mb-3">Write us your query</h5>
                        <p className="text-secondary">
                            Send your questions, comments, or suggestions through this form and we’ll respond as soon as possible.
                        </p>
                    </div>


                    <div className="col-12 col-md-6">
                        <form className="row g-3">
                            <div className="col-12">
                                <input
                                    type="text"
                                    className="form-control"
                                    name="subject"
                                    value={form.subject}
                                    onChange={handleChange}
                                    placeholder="Subject"
                                />
                            </div>
                            <div className="col-12">
                                <input
                                    type="text"
                                    className="form-control"
                                    name="reason"
                                    value={form.reason}
                                    onChange={handleChange}
                                    placeholder="Reason"
                                />
                            </div>
                            <div className="col-12">
                                <input
                                    type="text"
                                    className="form-control"
                                    name="query"
                                    value={form.query}
                                    onChange={handleChange}
                                    placeholder="Your Query"
                                />
                            </div>
                            <div className="col-12">
                                <input
                                    type="file"
                                    className="form-control"
                                    name="image"
                                    value={image}
                                    onChange={handleChange}
                                    placeholder="Image URL"
                                />
                            </div>
                            <div className="col-12">
                                <input
                                    type="email"
                                    className="form-control"
                                    name="notify"
                                    value={form.notify}
                                    onChange={handleChange}
                                    placeholder="Notification Email"
                                />
                            </div>
                            <div className="col-12 text-end">
                                <button type="submit" className="btn btn-primary px-4 rounded-3">
                                    Send
                                </button>
                            </div>
                        </form>
                    </div>

                </div>
            </div>

        </div>
    )
}