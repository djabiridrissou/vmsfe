import React from 'react';
import { Card, Select, Button, Input } from 'antd';
import { AssignmentFormData, VisitPurpose, VisitPriority, VisitType } from '../../../utils/typeDef';
import { useGetCompanyEmployeesQuery } from '../../../services/api';

const { TextArea } = Input;

interface AssignmentFormProps {
    formData: AssignmentFormData;
    onChange: (field: keyof AssignmentFormData, value: any) => void;
    onSubmit: () => void;
    isLoading: boolean;
}

const AssignmentForm: React.FC<AssignmentFormProps> = ({
    formData,
    onChange,
    onSubmit,
    isLoading
}) => {
    const durationOptions = [15, 20, 25, 30, 35, 40, 45, 50, 55, 60];
    const companyId = localStorage.getItem('companyId') || '';
    const [searchQuery, setSearchQuery] = React.useState('');
    
    const { data: employeesData, isLoading: employeesLoading } = useGetCompanyEmployeesQuery({ 
        companyId,
        searchQuery 
    });

    const employees = employeesData?.data || [];

    return (
        <Card title="Visit Details" className="h-full">
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Employee Name *
                    </label>
                    <Select
                        showSearch
                        placeholder="Select or search employee"
                        value={formData.employeeId} // Changé de employeeName à employeeId
                        onChange={(value, option: any) => {
                            onChange('employeeId', value);
                            const selectedEmployee = employees.find((emp: any) => emp._id === value);
                            if (selectedEmployee) {
                                onChange('employeeId', `${selectedEmployee._id}`);
                            }
                        }}
                        onSearch={(value) => setSearchQuery(value)}
                        filterOption={false}
                        loading={employeesLoading}
                        size="large"
                        className="w-full"
                    >
                        {employees.map((employee: any) => (
                            <Select.Option 
                                key={employee._id} 
                                value={employee._id} // Valeur = ID de l'employé
                            >
                                <div className="flex justify-between items-center">
                                    <span>{employee.firstName} {employee.lastName}</span>
                                    <span className="text-xs text-gray-500">
                                        {employee.department} - {employee.position}
                                    </span>
                                </div>
                            </Select.Option>
                        ))}
                    </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Visit Purpose *
                        </label>
                        <Select
                            value={formData.visitPurpose}
                            onChange={(value) => onChange('visitPurpose', value)}
                            size="large"
                            className="w-full"
                        >
                            {Object.values(VisitPurpose).map(purpose => (
                                <Select.Option key={purpose} value={purpose}>
                                    {purpose}
                                </Select.Option>
                            ))}
                        </Select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Visit Type
                        </label>
                        <Select
                            value={formData.visitType}
                            onChange={(value) => onChange('visitType', value)}
                            size="large"
                            className="w-full"
                        >
                            {Object.values(VisitType).map(type => (
                                <Select.Option key={type} value={type}>
                                    {type}
                                </Select.Option>
                            ))}
                        </Select>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Priority
                        </label>
                        <Select
                            value={formData.priority}
                            onChange={(value) => onChange('priority', value)}
                            size="large"
                            className="w-full"
                        >
                            {Object.values(VisitPriority).map(priority => (
                                <Select.Option key={priority} value={priority}>
                                    {priority}
                                </Select.Option>
                            ))}
                        </Select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Estimated Duration (min)
                        </label>
                        <Select
                            value={formData.estimatedDuration}
                            onChange={(value) => onChange('estimatedDuration', value)}
                            size="large"
                            className="w-full"
                            placeholder="Select duration"
                        >
                            {durationOptions.map(duration => (
                                <Select.Option key={duration} value={duration}>
                                    {duration} min
                                </Select.Option>
                            ))}
                        </Select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Notes (Optional)
                    </label>
                    <TextArea
                        rows={3}
                        placeholder="Additional information..."
                        value={formData.notes}
                        onChange={(e) => onChange('notes', e.target.value)}
                    />
                </div>

                <Button
                    type="primary"
                    size="large"
                    block
                    onClick={onSubmit}
                    loading={isLoading}
                    disabled={!formData.employeeId} // Changé de employeeName à employeeId
                >
                    Assign Visitor
                </Button>
            </div>
        </Card>
    );
};

export default AssignmentForm;