import "./Register.css";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../../services/authService";

type RegisterFormData = {
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
    acceptedTerms: boolean;
};

function RegisterPage() {
    const [submitError, setSubmitError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<RegisterFormData>();

    const password = watch("password");
    const navigate = useNavigate();

    const onSubmit = async (data: RegisterFormData) => {
        try {
            setSubmitError(null);

            await registerUser({
                fullName: data.fullName,
                email: data.email,
                password: data.password,
            });

            navigate("/login", { replace: true });


        } catch (err: unknown) {
            if (err instanceof Error) {
                setSubmitError(err.message);
            } else {
                setSubmitError("Something went wrong. Please try again.");
            }
        }
    };

    return (
        <main className="register-page fade-in-fast">

            <section className="back-container-register">
                <h1>Welcome to Coffee District</h1>
                <p>Create your account</p>

                <form className="auth-form-register" onSubmit={handleSubmit(onSubmit)}>
                    <div>
                        <h3>Full Name</h3>
                        <input
                            type="text"
                            placeholder="Enter your full name"
                            {...register("fullName", { required: true })}
                        />
                        {errors.fullName && <p className="auth-error">Required field</p>}

                        <h3>Email</h3>
                        <input
                            type="email"
                            placeholder="Enter your e-mail"
                            {...register("email", {
                                required: true,
                                pattern: /^\S+@\S+$/i,
                            })}
                        />
                        {errors.email?.type === "required" && (
                            <p className="auth-error">Required field</p>
                        )}
                        {errors.email?.type === "pattern" && (
                            <p className="auth-error">Invalid email</p>
                        )}

                        <h3>Password</h3>
                        <input
                            type="password"
                            placeholder="Choose your password"
                            {...register("password", {
                                required: true,
                                minLength: 6,
                            })}
                        />
                        {errors.password?.type === "required" && (
                            <p className="auth-error">Required field</p>
                        )}
                        {errors.password?.type === "minLength" && (
                            <p className="auth-error">Minimum 6 characters</p>
                        )}

                        <h3>Confirm Password</h3>
                        <input
                            type="password"
                            placeholder="Confirm password"
                            {...register("confirmPassword", {
                                required: true,
                                validate: (value) =>
                                    value === password || "Passwords don't match",
                            })}
                        />
                        {errors.confirmPassword && (
                            <p className="auth-error">{errors.confirmPassword.message}</p>
                        )}
                    </div>

                    <div className="terms-conditions">
                        <input
                            type="checkbox"
                            {...register("acceptedTerms", { required: true })}
                        />
                        <span>I accept the Terms & Conditions</span>
                    </div>
                    {errors.acceptedTerms && (
                        <p className="auth-error">You must accept the terms to continue</p>
                    )}

                    {submitError && <p className="auth-error">{submitError}</p>}

                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Creating account..." : "Sign up"}
                    </button>
                </form>

                <div className="account-bottom">
                    <p>
                        Already have an account?{" "}
                        <Link to="/login" className="register-link">
                            Sign in
                        </Link>
                    </p>
                </div>
            </section>
        </main>
    );
}

export default RegisterPage;