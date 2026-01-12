import { useState, useEffect } from "react";
import { Form, Spin, Input } from "antd";
import { Mail, Lock, ArrowRight, CheckCircle } from "lucide-react";
import { useLoginMutation, useLoadUserQuery } from "../../services/api";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Login = () => {
    const { t } = useTranslation();
    const [login, { isLoading }] = useLoginMutation();
    const { data: userResponse, isLoading: isCheckingAuth } = useLoadUserQuery({});
    const navigate = useNavigate();
    const [rememberMe, setRememberMe] = useState(false);

    const getDashboardRoute = (role: string) => {
        switch (role) {
            case 'SYSTEM_ADMIN':
                return '/admin/home';
            case 'EMPLOYEE':
                return '/employee/home';
            case 'RECEPTIONIST':
                return '/receptionist/dashboard';
            default:
                return '/login';
        }
    };

    useEffect(() => {
        if (!isCheckingAuth && userResponse?.data?.user) {
            const userRole = userResponse.data.user.role?.name || userResponse.data.user.role;
            const redirectRoute = getDashboardRoute(userRole);
            navigate(redirectRoute, { replace: true });
        }
    }, [userResponse, isCheckingAuth, navigate]);

    useEffect(() => {
        if (!isCheckingAuth && !userResponse?.data?.user) {
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userId');
            localStorage.removeItem('userRole');
        }
    }, [userResponse, isCheckingAuth]);

    const handleLogin = async (values: { email: string; password: string; companyId?: string }) => {
        const credentials = {
            email: values.email,
            password: values.password,
            ...(values.companyId && { companyId: values.companyId })
        };

        try {
            const result: any = await login(credentials);

            if ('error' in result) {
                const error: any = result.error;
                const status = error?.status || error?.data?.statusCode;

                switch (status) {
                    case 404:
                        Swal.fire({
                            icon: 'error',
                            title: t('errors.userNotFound'),
                            text: error.data?.message || t('auth.invalidCredentials'),
                        });
                        break;
                    case 401:
                        Swal.fire({
                            icon: 'error',
                            title: t('common.error'),
                            text: error.data?.message || t('auth.invalidCredentials'),
                        });
                        break;
                    case 403:
                        Swal.fire({
                            icon: 'warning',
                            title: t('auth.accountPending'),
                            text: error.data?.message || t('auth.invalidCredentials'),
                        });
                        break;
                    default:
                        Swal.fire({
                            icon: 'error',
                            title: t('errors.connectionError'),
                            text: error.data?.message || t('auth.invalidCredentials'),
                        });
                        break;
                }
                return;
            }

            const response = result.data;

            console.log('Login response:', response);

            if (response.success) {
                const userData = response.data.user;
                const userRole = userData.role?.name;

                console.log('Going to step')

                localStorage.setItem('userEmail', userData.email);
                localStorage.setItem('userId', userData._id || userData.id);
                localStorage.setItem('userRole', userRole);
                localStorage.setItem('companyId', userData.companyId || '');
                console.log('Remember Me:', rememberMe);

                Swal.fire({
                    icon: 'success',
                    title: t('auth.loginSuccess'),
                    text: t('auth.welcomeMessage'),
                    timer: 1500,
                    showConfirmButton: false,
                });

                const dashboardRoute = getDashboardRoute(userRole);
                setTimeout(() => {
                    window.location.href = dashboardRoute;
                }, 1500);
            }
        } catch (error: any) {
            console.error('Login error:', error);
            Swal.fire({
                icon: 'error',
                title: t('errors.serverError'),
                text: t('errors.internalError'),
            });
        }
    };

    if (isCheckingAuth) {
        return (
            <div className="w-full flex items-center justify-center min-h-screen bg-white">
                <div className="text-center">
                    <Spin size="large" />
                    <div className="mt-4 text-gray-600">{t('common.loading')}</div>
                </div>
            </div>
        );
    }

    if (userResponse?.data?.user) {
        return null;
    }

    return (
        <div className="min-h-screen flex">
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
                <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: 'url(/images/loginbg.jpg)' }}
                ></div>
                
                <div className="absolute inset-0 backdrop-blur-sm bg-black/40"></div>

                <div className="relative flex flex-col justify-between p-12 text-white z-10 w-full">
                    <div className="flex items-center gap-3 backdrop-blur-md bg-white/10 rounded-2xl p-4 border border-white/20 shadow-xl w-fit">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-2">
                            <img src="/images/vmsbg.png" alt="VMS Logo" className="w-full h-full object-contain" />
                        </div>
                        <span className="text-2xl font-bold">VMS</span>
                    </div>

                    <div className="space-y-8 backdrop-blur-md bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl">
                        <div>
                            <h2 className="text-5xl font-bold mb-4 leading-tight">
                                Welcome back to<br />
                                the future of<br />
                                visitor management
                            </h2>
                            <p className="text-gray-200 text-lg">
                                Secure, streamlined, and intelligent access control
                            </p>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-400" />
                                <span className="text-white">Enterprise-grade security</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-400" />
                                <span className="text-white">Real-time visitor tracking</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-green-400" />
                                <span className="text-white">Instant host notifications</span>
                            </div>
                        </div>
                    </div>

                    <div className="text-gray-300 text-sm backdrop-blur-md bg-white/10 rounded-lg p-3 border border-white/20 w-fit">
                        © {new Date().getFullYear()} VMS. All rights reserved.
                    </div>
                </div>
            </div>

            <div className="flex-1 flex items-center justify-center p-8 bg-white">
                <div className="w-full max-w-md space-y-8">
                    <div className="lg:hidden flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center p-2">
                            <img src="/images/vmsbg.png" alt="VMS Logo" className="w-full h-full object-contain" />
                        </div>
                        <span className="text-xl font-bold text-black">VMS</span>
                    </div>

                    <div>
                        <h1 className="text-4xl font-bold text-black mb-2">Sign in</h1>
                        <p className="text-gray-600">
                            Don't have an account?{' '}
                            <button
                                onClick={() => navigate('/register')}
                                className="text-black font-semibold hover:underline"
                            >
                                Create one
                            </button>
                        </p>
                    </div>

                    <Form
                        name="vms_login_form"
                        initialValues={{ remember: true }}
                        onFinish={handleLogin}
                        layout="vertical"
                        className="space-y-6"
                    >
                        <Form.Item
                            name="email"
                            rules={[
                                { required: true, message: 'Please enter your email' },
                                { type: 'email', message: 'Please enter a valid email' }
                            ]}
                        >
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-900">Email address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10 pointer-events-none" />
                                    <Input
                                        type="email"
                                        placeholder="name@company.com"
                                        className="w-full !pl-8 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all text-black"
                                    />
                                </div>
                            </div>
                        </Form.Item>

                        <Form.Item
                            name="password"
                            rules={[{ required: true, message: 'Please enter your password' }]}
                        >
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <label className="text-sm font-medium text-gray-900">Password</label>
                                    <button
                                        type="button"
                                        className="text-sm text-gray-600 hover:text-black"
                                        onClick={(e) => {
                                            e.preventDefault();
                                            Swal.fire({
                                                title: 'Forgot Password?',
                                                input: 'email',
                                                inputLabel: 'Enter your email address',
                                                inputPlaceholder: 'name@company.com',
                                                showCancelButton: true,
                                                confirmButtonText: 'Send Reset Link',
                                                showLoaderOnConfirm: true,
                                                preConfirm: async (email) => {
                                                    try {
                                                        const response = await fetch(`${import.meta.env.VITE_BASE_URL}/auth/forgot-password`, {
                                                            method: 'POST',
                                                            headers: { 'Content-Type': 'application/json' },
                                                            body: JSON.stringify({ email }),
                                                        });
                                                        if (!response.ok) throw new Error('Failed to send reset email');
                                                        return response.json();
                                                    } catch (error) {
                                                        Swal.showValidationMessage('Failed to send reset email');
                                                    }
                                                },
                                            }).then((result) => {
                                                if (result.isConfirmed) {
                                                    Swal.fire('Email Sent!', 'Check your inbox for the password reset link.', 'success');
                                                }
                                            });
                                        }}
                                    >
                                        Forgot password?
                                    </button>
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10 pointer-events-none" />
                                    <Input.Password
                                        placeholder="••••••••"
                                        className="w-full !pl-8 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all text-black "
                                    />
                                </div>
                            </div>
                        </Form.Item>

                        <div className="flex items-center">
                            <input
                                id="remember"
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="w-4 h-4 border-gray-300 rounded text-black focus:ring-black"
                            />
                            <label htmlFor="remember" className="ml-2 text-sm text-gray-600">
                                Remember me for 30 days
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-900 transition-colors duration-200 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Signing in...' : 'Sign in'}
                            {!isLoading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                        </button>
                    </Form>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-white text-gray-500">Or continue with</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button className="flex items-center justify-center gap-2 py-3 px-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                            </svg>
                            <span className="text-sm font-medium text-gray-700">Google</span>
                        </button>
                        <button className="flex items-center justify-center gap-2 py-3 px-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                            </svg>
                            <span className="text-sm font-medium text-gray-700">GitHub</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;