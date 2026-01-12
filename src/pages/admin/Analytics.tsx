import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Select, DatePicker, Spin, Statistic, Tag } from 'antd';
import {
  UserOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  RiseOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import axios from 'axios';
import dayjs, { Dayjs } from 'dayjs';
import { useTranslation } from 'react-i18next';
import LineChartComponent from '../../components/charts/LineChartComponent';
import BarChartComponent from '../../components/charts/BarChartComponent';
import PieChartComponent from '../../components/charts/PieChartComponent';
import DoughnutChartComponent from '../../components/charts/DoughnutChartComponent';

const { RangePicker } = DatePicker;
const { Option } = Select;

interface AnalyticsData {
  stats: {
    total: number;
    pending: number;
    approved: number;
    rejected: number;
    completed: number;
    inProgress: number;
  };
  visitsByPeriod: Array<{ date: string; count: number }>;
  visitsByPurpose: Array<{ purpose: string; count: number; percentage: number }>;
  visitsByType: Array<{ type: string; count: number; percentage: number }>;
  topEmployees: Array<{ employeeId: string; name: string; visitsCount: number }>;
  avgDuration: number;
  peakHours: Array<{ hour: string; count: number }>;
}

const Analytics: React.FC = () => {
  const { t } = useTranslation();
  const [period, setPeriod] = useState<string>('month');
  const [customDates, setCustomDates] = useState<[Dayjs, Dayjs] | null>(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [companyId, setCompanyId] = useState<string | null>(null);

  useEffect(() => {
    const storedCompanyId = localStorage.getItem('companyId');
    if (storedCompanyId) {
      setCompanyId(storedCompanyId);
    }
  }, []);

  useEffect(() => {
    if (companyId) {
      fetchAnalytics();
    }
  }, [companyId, period, customDates]);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const params: any = {
        companyId,
        period,
      };

      if (period === 'custom' && customDates) {
        params.startDate = customDates[0].toISOString();
        params.endDate = customDates[1].toISOString();
      }

      const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/analytics/complete`, {
        params,
        withCredentials: true,
      });

      if (response.data.success) {
        setData(response.data.data);
      }
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const chartColors = {
    primary: '#3b82f6',
    success: '#10b981',
    warning: '#f59e0b',
    danger: '#ef4444',
    info: '#06b6d4',
    purple: '#8b5cf6',
  };

  const purposeColors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

  const getVisitsByPeriodChartData = () => {
    if (!data) return { labels: [], datasets: [] };

    return {
      labels: data.visitsByPeriod.map((v) => dayjs(v.date).format('MMM DD')),
      datasets: [
        {
          label: t('nav.visits'),
          data: data.visitsByPeriod.map((v) => v.count),
          borderColor: chartColors.primary,
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          fill: true,
        },
      ],
    };
  };

  const getVisitsByPurposeChartData = () => {
    if (!data) return { labels: [], datasets: [] };

    return {
      labels: data.visitsByPurpose.map((v) => v.purpose),
      datasets: [
        {
          data: data.visitsByPurpose.map((v) => v.count),
          backgroundColor: purposeColors,
          borderColor: purposeColors.map((c) => c),
          borderWidth: 2,
        },
      ],
    };
  };

  const getVisitsByTypeChartData = () => {
    if (!data) return { labels: [], datasets: [] };

    return {
      labels: data.visitsByType.map((v) => v.type),
      datasets: [
        {
          data: data.visitsByType.map((v) => v.count),
          backgroundColor: [chartColors.primary, chartColors.success, chartColors.warning],
          borderColor: [chartColors.primary, chartColors.success, chartColors.warning],
          borderWidth: 2,
        },
      ],
    };
  };

  const getTopEmployeesChartData = () => {
    if (!data) return { labels: [], datasets: [] };

    return {
      labels: data.topEmployees.map((e) => e.name),
      datasets: [
        {
          label: t('nav.visits'),
          data: data.topEmployees.map((e) => e.visitsCount),
          backgroundColor: chartColors.info,
          borderColor: chartColors.info,
          borderWidth: 1,
        },
      ],
    };
  };

  const getPeakHoursChartData = () => {
    if (!data) return { labels: [], datasets: [] };

    return {
      labels: data.peakHours.map((p) => p.hour),
      datasets: [
        {
          label: t('nav.visits'),
          data: data.peakHours.map((p) => p.count),
          backgroundColor: chartColors.purple,
          borderColor: chartColors.purple,
          borderWidth: 1,
        },
      ],
    };
  };

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>{t('analytics.title')}</h1>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Select value={period} onChange={setPeriod} style={{ width: 150 }}>
            <Option value="today">{t('analytics.today')}</Option>
            <Option value="week">{t('analytics.week')}</Option>
            <Option value="month">{t('analytics.month')}</Option>
            <Option value="year">{t('analytics.year')}</Option>
            <Option value="custom">{t('analytics.custom')}</Option>
          </Select>
          {period === 'custom' && (
            <RangePicker
              value={customDates}
              onChange={(dates) => setCustomDates(dates as [Dayjs, Dayjs])}
            />
          )}
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '100px 0' }}>
          <Spin size="large" />
        </div>
      ) : data ? (
        <>
          <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
            <Col xs={24} sm={12} md={8} lg={4}>
              <Card>
                <Statistic
                  title={t('analytics.totalVisits')}
                  value={data.stats.total}
                  prefix={<UserOutlined />}
                  valueStyle={{ color: chartColors.primary }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8} lg={4}>
              <Card>
                <Statistic
                  title={t('analytics.pending')}
                  value={data.stats.pending}
                  prefix={<ClockCircleOutlined />}
                  valueStyle={{ color: chartColors.warning }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8} lg={4}>
              <Card>
                <Statistic
                  title={t('analytics.approved')}
                  value={data.stats.approved}
                  prefix={<CheckCircleOutlined />}
                  valueStyle={{ color: chartColors.success }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8} lg={4}>
              <Card>
                <Statistic
                  title={t('analytics.rejected')}
                  value={data.stats.rejected}
                  prefix={<CloseCircleOutlined />}
                  valueStyle={{ color: chartColors.danger }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8} lg={4}>
              <Card>
                <Statistic
                  title={t('analytics.completed')}
                  value={data.stats.completed}
                  prefix={<CheckCircleOutlined />}
                  valueStyle={{ color: chartColors.success }}
                />
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8} lg={4}>
              <Card>
                <Statistic
                  title={t('analytics.avgDuration')}
                  value={data.avgDuration}
                  suffix={t('analytics.minutes')}
                  prefix={<ClockCircleOutlined />}
                  valueStyle={{ color: chartColors.info }}
                />
              </Card>
            </Col>
          </Row>

          <Row gutter={[16, 16]}>
            <Col xs={24} lg={16}>
              <Card title={t('analytics.visitTrend')}>
                <LineChartComponent data={getVisitsByPeriodChartData()} height={350} />
              </Card>
            </Col>
            <Col xs={24} lg={8}>
              <Card title={t('analytics.visitsByType')}>
                <DoughnutChartComponent data={getVisitsByTypeChartData()} height={350} />
              </Card>
            </Col>
          </Row>

          <Row gutter={[16, 16]} style={{ marginTop: '16px' }}>
            <Col xs={24} lg={12}>
              <Card title={t('analytics.visitsByPurpose')}>
                <PieChartComponent data={getVisitsByPurposeChartData()} height={350} />
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card title={t('analytics.topEmployees')}>
                <BarChartComponent data={getTopEmployeesChartData()} height={350} horizontal />
              </Card>
            </Col>
          </Row>

          <Row gutter={[16, 16]} style={{ marginTop: '16px' }}>
            <Col xs={24}>
              <Card title={t('analytics.peakHours')}>
                <BarChartComponent data={getPeakHoursChartData()} height={300} />
              </Card>
            </Col>
          </Row>
        </>
      ) : (
        <div style={{ textAlign: 'center', padding: '100px 0' }}>
          <p>No data available</p>
        </div>
      )}
    </div>
  );
};

export default Analytics;
