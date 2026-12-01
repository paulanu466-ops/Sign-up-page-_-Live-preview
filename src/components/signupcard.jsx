import { useState } from 'react';

export default function SignUpPage() {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: '',
    });

    const [activeField, setActiveField] = useState(null);

    const fieldConfig = {
        fullName: { label: 'Full Name', type: 'text', placeholder: 'Enter your full name' },
        email: { label: 'Email Address', type: 'email', placeholder: 'Enter your email address' },
        password: { label: 'Password', type: 'password', placeholder: 'Enter your password' },
    };

    const handleInputClick = (fieldName) => {
        setActiveField(fieldName);
    };

    const handleCloseModal = () => {
        setActiveField(null);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    return (
        <div className="min-vh-100 bg-black d-flex align-items-center justify-content-center p-3 position-relative">

            {/* Main Container Card */}
            <div
                className="card shadow-lg border-0 rounded-4 overflow-hidden w-100 position-relative"
                style={{
                    maxWidth: '850px',
                    backgroundColor: '#D4AF37',
                    filter: activeField ? 'blur(2px)' : 'none',
                    transition: 'filter 0.2s ease',
                }}
            >
                <div className="row g-0">

                    {/* Left Hero / Branding Panel */}
                    <div className="col-md-5 text-dark p-5 d-flex flex-column justify-content-between">
                        <div>
                            <h2 className="fw-bold mb-3">Join Us</h2>
                            <p className="fs-6 opacity-75">
                                Create your account to get started with your workspace and track your progress.
                            </p>
                        </div>
                        <div>
                            <p className="small mb-1 opacity-75">Already have an account?</p>
                            <a href="#login" className="text-dark fw-bold text-decoration-underline">
                                Log in here
                            </a>
                        </div>
                    </div>

                    {/* Right Form Panel */}
                    <div className="col-md-7 p-4 p-md-5">
                        <h3 className="fw-bold text-dark mb-1">Create Account</h3>
                        <p className="text-dark opacity-75 small mb-4">Please fill in your details below.</p>

                        <form onSubmit={(e) => e.preventDefault()}>
                            <div className="row g-3">

                                {/* Full Name Input */}
                                <div className="col-12">
                                    <label className="form-label fw-semibold text-dark small">Full Name</label>
                                    <input
                                        type="text"
                                        className="form-control form-control-lg bg-white border-0 fs-6 shadow-sm"
                                        placeholder="Ebuka Daniels"
                                        value={formData.fullName}
                                        onClick={() => handleInputClick('fullName')}
                                        readOnly
                                        style={{ cursor: 'pointer' }}
                                    />
                                </div>

                                {/* Email Address Input */}
                                <div className="col-12">
                                    <label className="form-label fw-semibold text-dark small">Email Address</label>
                                    <input
                                        type="email"
                                        className="form-control form-control-lg bg-white border-0 fs-6 shadow-sm"
                                        placeholder="name@example.com"
                                        value={formData.email}
                                        onClick={() => handleInputClick('email')}
                                        readOnly
                                        style={{ cursor: 'pointer' }}
                                    />
                                </div>

                                {/* Password Input */}
                                <div className="col-12">
                                    <label className="form-label fw-semibold text-dark small">Password</label>
                                    <input
                                        type="password"
                                        className="form-control form-control-lg bg-white border-0 fs-6 shadow-sm"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onClick={() => handleInputClick('password')}
                                        readOnly
                                        style={{ cursor: 'pointer' }}
                                    />
                                </div>

                                {/* Submit Button */}
                                <div className="col-12 mt-4">
                                    <button type="submit" className="btn btn-dark btn-lg w-100 fw-bold shadow-sm">
                                        Sign Up
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* Pop-Up Modal (Aligned to Left Side over Left Panel) */}
            {activeField && (
                <div
                    className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-start p-3 p-md-5"
                    style={{ zIndex: 1050, backgroundColor: 'rgba(0, 0, 0, 0.3)' }}
                    onClick={handleCloseModal}
                >
                    <div
                        className="card border-0 rounded-4 shadow-lg p-4 w-100"
                        style={{
                            maxWidth: '360px',
                            backgroundColor: '#ffffff',
                            marginLeft: 'calc(50vw - 425px + 20px)',
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h5 className="fw-bold text-dark m-0 fs-6">
                                Type {fieldConfig[activeField].label}
                            </h5>
                            <button
                                type="button"
                                className="btn-close"
                                onClick={handleCloseModal}
                                aria-label="Close"
                            ></button>
                        </div>

                        <div className="mb-3">
                            <input
                                type={fieldConfig[activeField].type}
                                name={activeField}
                                className="form-control bg-light border-1 fs-6 shadow-sm"
                                placeholder={fieldConfig[activeField].placeholder}
                                value={formData[activeField]}
                                onChange={handleChange}
                                autoFocus
                            />
                        </div>

                        <button
                            type="button"
                            className="btn btn-dark w-100 fw-bold btn-sm py-2"
                            onClick={handleCloseModal}
                        >
                            Done
                        </button>
                    </div>
                </div>
            )}

        </div>
    );
}