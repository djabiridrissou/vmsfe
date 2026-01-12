import React from 'react';
import { Modal, Form, Input, Row, Col, message } from 'antd';
import { useCreateCompanyMutation } from '../../../services/api';
import { NewCompanyProps, CompanyFormData } from '../../../utils/typeDef';

const NewCompany: React.FC<NewCompanyProps> = ({ isVisible, onClose, onSuccess }) => {
    const [form] = Form.useForm();
    const [createCompany, { isLoading }] = useCreateCompanyMutation();

    const handleCreateCompany = async (values: CompanyFormData) => {
        try {
            const result = await createCompany(values);
            if ('error' in result) {
                const error = result.error as any;
                const errorMessage = error?.data?.message || 'Error creating company';
                message.error(errorMessage);
                return;
            }
            message.success('Company created successfully');
            form.resetFields();
            onClose();
            onSuccess();
        } catch (error) {
            message.error('Error creating company');
        }
    };

    const handleCancel = () => {
        form.resetFields();
        onClose();
    };

    return (
        <Modal
            title="Create a new company"
            open={isVisible}
            onCancel={handleCancel}
            onOk={() => form.submit()}
            width={600}
            confirmLoading={isLoading}
            okText="Create Company"
            cancelText="Cancel"
            okButtonProps={{
                style: { backgroundColor: '#000000', borderColor: '#000000' }
            }}
        >
            <Form
                form={form}
                layout="vertical"
                onFinish={handleCreateCompany}
            >
                <Row gutter={16}>
                    <Col span={24}>
                        <Form.Item
                            label="Company Name"
                            name="name"
                            rules={[
                                { required: true, message: 'Company name is required' },
                                { min: 2, message: 'Name must be at least 2 characters' }
                            ]}
                        >
                            <Input 
                                placeholder="Ex: TechCorp Solutions" 
                                maxLength={100}
                            />
                        </Form.Item>
                    </Col>
                    <Col span={24}>
                        <Form.Item
                            label="Address"
                            name="address"
                            rules={[
                                { required: true, message: 'Address is required' },
                                { min: 10, message: 'Please provide a complete address' }
                            ]}
                        >
                            <Input.TextArea 
                                rows={3} 
                                placeholder="Full company address"
                                maxLength={500}
                            />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[
                                { type: 'email', message: 'Please enter a valid email' }
                            ]}
                        >
                            <Input 
                                placeholder="contact@company.com"
                                maxLength={100}
                            />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            label="Phone"
                            name="phone"
                            rules={[
                                { 
                                    pattern: /^[\+]?[\d\s\-\(\)]{10,}$/, 
                                    message: 'Please enter a valid phone number' 
                                }
                            ]}
                        >
                            <Input 
                                placeholder="+233 XX XXX XXXX"
                                maxLength={20}
                            />
                        </Form.Item>
                    </Col>
                </Row>
            </Form>
        </Modal>
    );
};

export default NewCompany;