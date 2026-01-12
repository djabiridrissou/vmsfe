import React, { useState } from 'react';
import { Button, Spin } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import VisitorCard from '../../../components/VisitorCard';
import AssignmentForm from './AssignmentForm';
import { AssignmentFormData, VisitPurpose, VisitPriority, VisitType } from '../../../utils/typeDef';
import EmptyQueue from '../../../components/EmptyQueue';
import { useAssignVisitorToEmployeeMutation } from '../../../services/api';
import toast from 'react-hot-toast';
interface QueueTabProps {
    nextVisitorData: any;
    isLoading: boolean;
    isAssigning: boolean;
    onRefresh: () => void;
    onAssign: (data: AssignmentFormData) => void;
}

const QueueTab: React.FC<QueueTabProps> = ({
    nextVisitorData,
    isLoading,
    isAssigning,
    onRefresh,
    onAssign
}) => {
    const [formData, setFormData] = useState<AssignmentFormData>({
        employeeId: '',
        visitId: '',
        visitPurpose: VisitPurpose.MEETING,
        priority: VisitPriority.MEDIUM,
        visitType: VisitType.WALK_IN,
        notes: ''
    });

    const [assignVisitorToEmployee, { isLoading: isAssigningMutation }] = useAssignVisitorToEmployeeMutation();

    const handleFieldChange = (field: keyof AssignmentFormData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async () => {
        const visitor = nextVisitorData?.data?.visit;
        if (!visitor || !formData.employeeId) return;
    
        try {
            const result = await assignVisitorToEmployee({
                visitId: visitor._id,
                employeeId: formData.employeeId,
                purpose: formData.visitPurpose,
                visitType: formData.visitType,
                priority: formData.priority,
                estimatedDuration: formData.estimatedDuration,
                notes: formData.notes
            }).unwrap();
            
            toast.success(result.message || 'Visitor assigned successfully');
            
            // Réinitialiser
            setFormData({
                employeeId: '',
                visitId: '',
                visitPurpose: VisitPurpose.MEETING,
                priority: VisitPriority.MEDIUM,
                visitType: VisitType.WALK_IN,
                estimatedDuration: 30,
                notes: ''
            });
    
            onRefresh();
        } catch (error: any) {
            toast.error(error?.data?.message || 'Failed to assign visitor');
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-96">
                <Spin size="large" />
            </div>
        );
    }

    const visitor = nextVisitorData?.data?.visit;
    const queueInfo = nextVisitorData?.data;

    if (nextVisitorData?.queueEmpty || !visitor) {
        return <EmptyQueue onRefresh={onRefresh} />;
    }

    return (
        <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-xl font-bold text-gray-800">Next Visitor</h2>
                    <p className="text-sm text-gray-500">
                        {queueInfo?.remainingInQueue} more waiting
                    </p>
                </div>
                <Button 
                    icon={<ReloadOutlined />} 
                    onClick={onRefresh}
                >
                    Refresh
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                <div className="md:col-span-2">
                    <VisitorCard visitor={visitor} />
                </div>
                <div className="md:col-span-3">
                    <AssignmentForm
                        formData={formData}
                        onChange={handleFieldChange}
                        onSubmit={handleSubmit}
                        isLoading={isAssigning}
                    />
                </div>
            </div>
        </div>
    );
};

export default QueueTab;