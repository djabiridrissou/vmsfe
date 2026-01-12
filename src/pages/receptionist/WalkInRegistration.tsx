import { Form, Modal } from "antd";
import React, { useState } from 'react';
import {
    Input,
    Button,
    Card,
    Row,
    Col,
    Select,
    Typography,
    Steps
} from 'antd';
import { useGetCompanyEmployeesQuery, useLogoutMutation, useWalkInRegistrationMutation } from "../../services/api";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import CameraViewer from "../../components/camera/CameraViewer";

const { Title, Text } = Typography;
const { Option } = Select;
const { Step } = Steps;

const WalkInRegistration: React.FC = () => {
    const [form] = Form.useForm();
    const { data: employeesData } = useGetCompanyEmployeesQuery({});
    const [registerWalkIn, { isLoading }] = useWalkInRegistrationMutation();
    const [logout] = useLogoutMutation();
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState<any>(null);
    const [capturedPhoto, setCapturedPhoto] = useState("");
    const [showCamera, setShowCamera] = useState(false);
    const [sessionId, setSessionId] = useState("");

    const employees = employeesData?.data || [];
    const companyId = localStorage.getItem('companyId');

    if (!companyId || companyId === 'undefined' || companyId === '') {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Company ID not found. Please log in again.'
        }).then(async () => {
            await logout({});
            navigate('/login', { replace: true });
        });
    }

    const handleFormSubmit = (values: any) => {
        setFormData(values);
        setShowCamera(true);
    };

    const handlePhotoCapture = (photoData: string) => {
        setCapturedPhoto(photoData);
    };

    const handleFinalSubmit = async () => {
        try {
            const visitorData = {
                firstName: formData.firstName,
                lastName: formData.lastName,
                email: formData.email,
                phone: formData.phone,
                company: formData.company,
                photo: capturedPhoto
            };

            await registerWalkIn({
                companyId,
                employeeId: formData.employeeId,
                visitorData,
                purpose: formData.visitPurpose,
                priority: formData.priority || 'MEDIUM',
                description: formData.description,
                estimatedDuration: formData.estimatedDuration || 30
            }).unwrap();

            Swal.fire({
                icon: 'success',
                title: 'Success',
                text: 'Walk-in visitor registered successfully.'
            });
            
            form.resetFields();
            setCapturedPhoto("");
            setFormData(null);
            setShowCamera(false);

        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Failed to register walk-in visitor. Please try again.'
            });
        }
    };

    return (
        <div className="p-6">
            <Title level={4}>Register Walk-in Visitor</Title>

            <Card>
                <Form form={form} layout="vertical" onFinish={handleFormSubmit}>
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="firstName" label="First Name" rules={[{ required: true }]}>
                                <Input />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="lastName" label="Last Name" rules={[{ required: true }]}>
                                <Input />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="email" label="Email" rules={[{ type: 'email' }]}>
                                <Input />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="phone" label="Phone" rules={[{ required: true }]}>
                                <Input />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item name="company" label="Visitor Company">
                        <Input />
                    </Form.Item>

                    <Form.Item name="employeeId" label="Employee to Visit" rules={[{ required: true }]}>
                        <Select placeholder="Select employee">
                            {employees.map((emp: any) => (
                                <Option key={emp._id} value={emp._id}>
                                    {emp.firstName} {emp.lastName} - {emp.department}
                                </Option>
                            ))}
                        </Select>
                    </Form.Item>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item name="visitPurpose" label="Visit Purpose" rules={[{ required: true }]}>
                                <Select>
                                    <Option value="MEETING">Meeting</Option>
                                    <Option value="INTERVIEW">Interview</Option>
                                    <Option value="DELIVERY">Delivery</Option>
                                    <Option value="CONSULTATION">Consultation</Option>
                                    <Option value="OTHER">Other</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item name="priority" label="Priority">
                                <Select defaultValue="MEDIUM">
                                    <Option value="LOW">Low</Option>
                                    <Option value="MEDIUM">Medium</Option>
                                    <Option value="HIGH">High</Option>
                                    <Option value="URGENT">Urgent</Option>
                                </Select>
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item 
                        noStyle
                        shouldUpdate={(prevValues, currentValues) => prevValues.visitPurpose !== currentValues.visitPurpose}
                    >
                        {({ getFieldValue }) => {
                            const visitPurpose = getFieldValue('visitPurpose');
                            return (
                                <Form.Item 
                                    name="description" 
                                    label="Description"
                                    rules={visitPurpose === 'OTHER' ? [{ required: true, message: 'Description is required when purpose is Other' }] : []}
                                >
                                    <Input.TextArea rows={3} placeholder={visitPurpose === 'OTHER' ? 'Please describe the purpose of visit' : 'Optional additional details'} />
                                </Form.Item>
                            );
                        }}
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit">
                            Next: Capture Photo
                        </Button>
                    </Form.Item>
                </Form>
            </Card>

            <Modal
                title="Capture Visitor Photo depuis Kiosk"
                open={showCamera}
                onCancel={() => {
                    setShowCamera(false);
                    setCapturedPhoto("");
                    setSessionId("");
                }}
                footer={null}
                width={900}
            >
                <div className="space-y-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                        <Text strong>Instructions:</Text>
                        <ol className="list-decimal list-inside mt-2 space-y-1">
                            <li>Demandez au visiteur d'ouvrir le kiosk sur sa tablette/téléphone</li>
                            <li>Le visiteur vous communique le <strong>Session ID</strong></li>
                            <li>Entrez le Session ID ci-dessous</li>
                            <li>Cliquez sur "Connecter" pour voir le stream en temps réel</li>
                            <li>Guidez le visiteur pour ajuster sa position</li>
                            <li>Cliquez sur "Capturer Photo" quand prêt</li>
                        </ol>
                    </div>

                    <Form.Item label="Session ID du Kiosk">
                        <Input 
                            placeholder="Ex: session-abc123"
                            value={sessionId}
                            onChange={(e) => setSessionId(e.target.value)}
                            size="large"
                        />
                    </Form.Item>

                    {sessionId && (
                        <CameraViewer
                            sessionId={sessionId}
                            onImageCaptured={async (imageData) => {
                                setCapturedPhoto(imageData);
                                await handleFinalSubmit();
                                setShowCamera(false);
                                setSessionId("");
                            }}
                            autoConnect={true}
                        />
                    )}
                </div>
            </Modal>
        </div>
    );
};

export default WalkInRegistration;