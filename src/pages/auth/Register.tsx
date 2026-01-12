import React, { useState } from 'react';
import {
    Card,
    Tabs,
    Button,
    Form,
    Typography,
    Space,
    Alert
} from 'antd';
import {
    TeamOutlined,
    UserAddOutlined,
    PhoneOutlined
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import {
    useRegisterEmployeeMutation,
    useRegisterReceptionistMutation,
    useGetActiveCompaniesQuery
} from '../../services/api';
import { ReceptionistRegistrationForm } from './sections/ReceptionistRegistration';
import { EmployeeRegistrationForm } from './sections/EmployeeRegistration';
import Swal from 'sweetalert2';

const { Title, Text } = Typography;

const Register: React.FC = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('employee');
    const [employeeForm] = Form.useForm();
    const [receptionistForm] = Form.useForm();

    // API hooks
    const { data: companiesResponse, isLoading: loadingCompanies } = useGetActiveCompaniesQuery({});
    const [registerEmployee, { isLoading: registeringEmployee }] = useRegisterEmployeeMutation();
    const [registerReceptionist, { isLoading: registeringReceptionist }] = useRegisterReceptionistMutation();

    const companies = companiesResponse?.data || [];

    const handleEmployeeRegistration = async (values: any) => {
        console.log('Employee registration values:', values);
        try {
            const { confirmPassword, ...registrationData } = values;

            const result = await registerEmployee(registrationData);

            if ('error' in result) {
                const error = result.error as any;

                await Swal.fire({
                    icon: 'error',
                    title: 'Registration Failed',
                    text: error?.data?.message || 'Registration failed. Please try again.',
                    confirmButtonColor: '#d33'
                });
                return;
            }

            await Swal.fire({
                icon: 'success',
                title: 'Registration Successful!',
                text: 'Please wait for admin approval. Redirecting to login...',
                timer: 3000,
                timerProgressBar: true,
                showConfirmButton: false
            });

            employeeForm.resetFields();
            navigate('/login');

        } catch (error) {
            console.error('Employee registration error:', error);

            await Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Something went wrong. Please try again.',
                confirmButtonColor: '#d33'
            });
        }
    };

    const handleReceptionistRegistration = async (values: any) => {
        console.log('Receptionist registration values:', values);
        try {
            const { confirmPassword, ...registrationData } = values;

            const result = await registerReceptionist(registrationData);

            if ('error' in result) {
                const error = result.error as any;

                Swal.fire({
                    icon: 'error',
                    title: 'Registration Failed',
                    text: error?.data?.message || 'Registration failed. Please try again.',
                    confirmButtonColor: '#d33'
                });
                return;
            }

            await Swal.fire({
                icon: 'success',
                title: 'Success!',
                text: 'Account created successfully. Redirecting to login...',
                timer: 2000,
                timerProgressBar: true,
                showConfirmButton: false
            });

            receptionistForm.resetFields();
            navigate('/login');

        } catch (error) {
            console.error('Registration error:', error);

            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Something went wrong. Please try again.',
                confirmButtonColor: '#d33'
            });
        }
    };

    const tabItems = [
        {
            key: 'employee',
            label: (
                <Space size="small">
                    <UserAddOutlined />
                    <span>Employee</span>
                </Space>
            ),
            children: (
                <div className="space-y-4">
                    <Alert
                        message="Employee Registration"
                        description="Register as an employee to manage your visits and appointments. Admin approval required."
                        type="info"
                        showIcon
                        className='mb-2'
                    />

                    <EmployeeRegistrationForm
                        form={employeeForm}
                        companies={companies}
                        loading={loadingCompanies}
                        onFinish={handleEmployeeRegistration}
                    />

                    <div className="flex justify-end gap-2 pt-3">
                        <Button onClick={() => navigate('/login')}>
                            Already have an account?
                        </Button>
                        <Button
                            type="primary"
                            size="small"
                            loading={registeringEmployee}
                            htmlType="submit"
                            onClick={() => employeeForm.submit()}
                        >
                            Register as Employee
                        </Button>
                    </div>
                </div>
            )
        },
        {
            key: 'receptionist',
            label: (
                <Space size="small">
                    <PhoneOutlined />
                    <span>Receptionist</span>
                </Space>
            ),
            children: (
                <div className="space-y-3">
                    <Alert
                        message="Receptionist Registration"
                        description="Register as a receptionist to manage visitors and front desk operations. Admin approval required."
                        type="success"
                        showIcon
                    />

                    <ReceptionistRegistrationForm
                        form={receptionistForm}
                        companies={companies}
                        loading={loadingCompanies}
                        onFinish={handleReceptionistRegistration}
                    />

                    <div className="flex justify-end gap-2 pt-3">
                        <Button onClick={() => navigate('/login')}>
                            Already have an account?
                        </Button>
                        <Button
                            type="primary"
                            size="small"
                            loading={registeringReceptionist}
                            htmlType="submit"
                            onClick={() => receptionistForm.submit()}
                        >
                            Register as Receptionist
                        </Button>
                    </div>
                </div>
            )
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="w-full max-w-xl">
                {/* Header */}
                <div className="text-center mb-4">
                    <div className="flex justify-center items-center mb-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg">
                            <img src="/images/vms.png" className='w-10 h-10' alt="" />
                        </div>
                    </div>
                    <Title level={4} className="!mb-1 text-lg">Join VMS</Title>
                    <Text type="secondary" className="text-xs">
                        Create your account to get started
                    </Text>
                </div>

                {/* Registration Card */}
                <Card className="shadow-xl border-0 rounded-xl overflow-hidden backdrop-blur-sm bg-white/95">
                    <Tabs
                        activeKey={activeTab}
                        onChange={setActiveTab}
                        items={tabItems}
                        size="small"
                        centered
                    />
                </Card>

                {/* Footer */}
                <div className="text-center mt-4 text-xs text-gray-500">
                    <p>RevGen - Visitor Management System © {new Date().getFullYear()}</p>
                </div>
            </div>
        </div>
    );
};

export default Register;