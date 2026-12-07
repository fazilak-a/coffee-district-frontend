import "./Login.css";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../../services/authService";
import { useAuth } from "../../hooks/useAuth";



    type LoginFormData = {
        email: string;
        password: string;
    };



    function LoginPage() {
        const [loginError, setLoginError] = useState<string | null>(null);

        const {
            register,
            handleSubmit,
            formState: { errors, isSubmitting },
        } = useForm<LoginFormData>();

    const navigate = useNavigate();
    const { loadUser } = useAuth();

    const onSubmit = async (data: LoginFormData) => {
        try {
            setLoginError(null);

            await loginUser(data);
            await loadUser();

            navigate("/account", { replace: true });


        } catch {
            setLoginError("Incorrect email or password.");
        }
    };

    return (
        <section className="login-page fade-in-fast">



            <div className="back-container-login">
                <h1>Welcome Back</h1>
                <p>Sign in to continue</p>

                <form className="auth-form-login" onSubmit={handleSubmit(onSubmit)}>
                    <div>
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
                            placeholder="Enter your password"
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
                    </div>

                    {loginError && <p className="auth-error">{loginError}</p>}

                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? "Signing in..." : "Sign in"}
                    </button>
                </form>

                <div className="account-bottom">
                    <p>
                        Don't have an account?{" "}
                        <Link to="/register" className="register-link">
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>

        </section>
    );
}

export default LoginPage;
