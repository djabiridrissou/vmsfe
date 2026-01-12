import { Tag, Table, Typography } from "antd";
import { useGetCompanyEmployeesQuery } from "../../services/api";
const { Title, Text } = Typography;

const CompanyDirectory: React.FC = () => {
    const { data: employeesData } = useGetCompanyEmployeesQuery({});
    const employees = employeesData?.data || [];

    const columns = [
        {
            title: 'Name',
            render: (_: any, record: any) => `${record.firstName} ${record.lastName}`
        },
        {
            title: 'Department',
            dataIndex: 'department'
        },
        {
            title: 'Position',
            dataIndex: 'position'
        },
        {
            title: 'Email',
            render: (_: any, record: any) => record.userId?.email
        },
        {
            title: 'Status',
            render: (_: any, record: any) => (
                <Tag color={record.isActive ? 'green' : 'red'}>
                    {record.isActive ? 'Active' : 'Inactive'}
                </Tag>
            )
        }
    ];

    return (
        <div className="p-6">
            <Title level={4}>Company Directory</Title>
            <Table 
                columns={columns}
                dataSource={employees}
                rowKey="_id"
                size="small"
            />
        </div>
    );
};

export default CompanyDirectory;