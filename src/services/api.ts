import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
    baseUrl: import.meta.env.VITE_BASE_URL,
    prepareHeaders: (headers) => {
        headers.set("Content-Type", "application/json");
        return headers;
    },
    credentials: "include",
});

let isLoggingIn = false;

const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
    let result = await baseQuery(args, api, extraOptions);
    
    if (result.error?.status === 401 && 
        window.location.pathname !== "/login" && 
        !isLoggingIn &&
        typeof args === 'object' && args.url !== '/auth/load-user') {
        localStorage.clear();
        window.location.href = "/login";
    }
    
    return result;
};

export const api = createApi({
    reducerPath: "api",
    baseQuery: baseQueryWithReauth,
    tagTypes: ['User', 'Admin', 'Receptionist', 'Employee', 'Buyer', 'Supplier', 'Product', 'Batch', 'Sales', 'Visits'],
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (credentials) => ({
                url: "/auth/login",
                method: "POST",
                body: credentials,
            }),
            invalidatesTags: ['User'],
            async onQueryStarted(arg, { queryFulfilled }) {
                isLoggingIn = true;
                try {
                    await queryFulfilled;
                    setTimeout(() => {
                        isLoggingIn = false;
                    }, 2000);
                } catch {
                    isLoggingIn = false;
                }
            },
        }),
        logout: builder.mutation({
            query: () => ({
                url: "/auth/logout",
                method: "POST",
            }),
            invalidatesTags: ['User', 'Buyer', 'Supplier', 'Product', 'Batch'], // Clear all cache on logout
        }),
        loadUser: builder.query({
            query: () => '/auth/load-user',
            providesTags: ['User'], // Provide user cache tag
        }),
        getBuyers: builder.query({
            query: ({
                page = 1,
                limit = 10,
                searchQuery = "",
                sortField = "createdAt",
                sortOrder = "desc"
            }) => ({
                url: "/buyer/all",
                method: "GET",
                params: {
                    page,
                    limit,
                    searchQuery,
                    sortField,
                    sortOrder,
                },
            }),
            providesTags: ['Buyer'],
        }),
        getCompanies: builder.query({
            query: ({ page, limit, search, status }) => ({
                url: "/company",
                method: "GET",
                params: {
                    page,
                    limit,
                    search,
                    status
                },
            }),
            providesTags: ['Admin'],
        }),
        toggleCompanyStatus: builder.mutation({
            query: ({ id }) => ({
                url: `/company/toggle-status`,
                method: "PATCH",
                params: { id }
            }),
            invalidatesTags: ['Admin', 'Employee', 'Receptionist'], // Invalidate relevant caches
        }),
        deleteCompany: builder.mutation({
            query: (id) => ({
                url: `/company/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ['Admin', 'Employee', 'Receptionist'], // Invalidate relevant caches
        }),
        createCompany: builder.mutation({
            query: (companyData) => ({
                url: "/company",
                method: "POST",
                body: companyData,
            }),
            invalidatesTags: ['Admin'],
        }),
        getUsers: builder.query({
            query: ({ role, page, limit, search, companyId, isActive }) => ({
                url: "/user/all",
                method: "GET",
                params: {
                    role,
                    page,
                    limit,
                    search,
                    companyId,
                    isActive
                },
            }),
        }),
        approveUser: builder.mutation({
            query: ({ userId }) => ({
                url: `/validation/approve`,
                method: "PATCH",
                params: { userId }
            }),
            invalidatesTags: ['User', 'Employee', 'Receptionist'], // Invalidate relevant caches
        }),
        rejectUser: builder.mutation({
            query: ({ userId, reason }) => ({
                url: `/validation/reject`,
                method: "DELETE",
                body: { reason },
                params: { userId }
            }),
            invalidatesTags: ['User', 'Employee', 'Receptionist'], // Invalidate relevant caches
        }),
        getPendingUsers: builder.query({
            query: () => ({
                url: "/validation/pending-users",
                method: "GET",
            }),
            providesTags: ['User'],
        }),
        bulkApproveUsers: builder.mutation({
            query: ({ userIds }) => ({
                url: `/validation/bulk-approve`,
                method: "PATCH",
                body: { userIds }
            }),
            invalidatesTags: ['User', 'Employee', 'Receptionist'], // Invalidate relevant caches
        }),
        registerEmployee: builder.mutation({
            query: (employeeData) => ({
                url: "/register/employee",
                method: "POST",
                body: employeeData,
            }),
            invalidatesTags: ['User', 'Employee'], // Invalidate relevant caches
        }),
        registerReceptionist: builder.mutation({
            query: (receptionistData) => ({
                url: "/register/receptionist",
                method: "POST",
                body: receptionistData,
            }),
            invalidatesTags: ['User', 'Receptionist'], // Invalidate relevant caches
        }),
        getActiveCompanies: builder.query({
            query: () => ({
                url: "/register/companies",
                method: "GET",
            }),
        }),
        getVisitQueue: builder.query({
            query: ({ companyId, employeeId }: any) => ({
                url: "/visit/queue",
                method: "GET",
                params: { companyId, employeeId }
            }),
            providesTags: ['Receptionist'],
        }),
        getReceptionistStats: builder.query({
            query: ({ companyId }: any) => ({
                url: "/dashboard/receptionist-stats",
                method: "GET",
                params: { companyId }
            }),
            providesTags: ['Receptionist'],
        }),
        checkInVisitor: builder.mutation({
            query: ({ visitId, escortedBy }) => ({
                url: "/visit/checkin",
                method: "PATCH",
                body: { escortedBy },
                params: { visitId }
            }),
            invalidatesTags: ['Receptionist', 'Employee'], // Invalidate relevant caches
        }),
        checkOutVisitor: builder.mutation({
            query: ({ visitId, notes }) => ({
                url: `/visit/checkout`,
                method: "PATCH",
                body: { notes },
                params: { visitId }
            }),
            invalidatesTags: ['Receptionist', 'Employee'], // Invalidate relevant caches
        }),
        getCompanyEmployees: builder.query({
            query: ({ companyId, searchQuery }) => ({
                url: "/user/company-employees",
                method: "GET",
                params: { companyId, searchQuery }
            }),
            providesTags: ['Employee'],
        }),
        walkInRegistration: builder.mutation({
            query: (visitData) => ({
                url: "/visit/walk-in",
                method: "POST",
                body: visitData,
            }),
            invalidatesTags: ['Receptionist', 'Employee'],
        }),
        getVisitNotifications: builder.query({
            query: ({ limit, unreadOnly }) => ({
                url: "/notifications/visits",
                method: "GET",
                params: { limit, unreadOnly }
            }),
            providesTags: ['Employee', 'Receptionist'],
        }),
        getEmployeeStats: builder.query({
            query: ({ period }) => ({
                url: "/dashboard/employee-stats",
                method: "GET",
                params: { period }
            }),
            providesTags: ['Employee'],
        }),
        getAdminDashboard: builder.query({
            query: () => ({
                url: "/dashboard/",
                method: "GET",
            }),
            providesTags: ['Admin'],
        }),
        getRecentActivities: builder.query({
            query: () => ({
                url: "/dashboard/recent-activities",
                method: "GET",
            }),
            providesTags: ['User'],
        }),
        getQuickStats: builder.query({
            query: () => ({
                url: "/dashboard/quick-stats",
                method: "GET",
            }),
            providesTags: ['User'],
        }),
        getSystemHealth: builder.query({
            query: () => ({
                url: "/dashboard/system-health",
                method: "GET",
            }),
            providesTags: ['Admin'],
        }),
        getCompanyByCode: builder.query({
            query: (code) => ({
                url: `/company/by-code/${code}`,
                method: "GET",
            }),
            providesTags: ['User'],
        }),
        registerVisitor: builder.mutation({
            query: (visitData) => ({
                url: "/visit/register",
                method: "POST",
                body: visitData,
            }),
            invalidatesTags: ['Receptionist', 'Employee'],
        }),
        visitNextInQueue: builder.query({

            query: ({ companyId }: any) => ({
                url: "/visit/next-in-queue",
                method: "GET",
                params: { companyId }
            }),
            providesTags: ['Receptionist'],
        }),
        assignVisitorToEmployee: builder.mutation({
            query: ({
                visitId,
                employeeId,
                purpose,
                visitType,
                priority,
                estimatedDuration,
                notes
            }) => ({
                url: `/visit/assign-to-employee`,
                method: "PATCH",
                params: { visitId, employeeId, purpose, visitType, priority, estimatedDuration, notes }
            }),
            invalidatesTags: ['Receptionist', 'Employee'], // Invalidate relevant caches
        }),
        getEmployeePendingVisits: builder.query({
            query: ({ }) => ({
                url: "/visit/employee-visits",
                method: "GET"
            }),
            providesTags: ['Employee'],
        }),
        acceptVisit: builder.mutation({
            query: ({ visitId }) => ({
                url: `/visit/accept`,
                method: 'PATCH',
                params: { visitId }
            }),
            invalidatesTags: ['Visits', 'Employee']
        }),
        rejectVisit: builder.mutation({
            query: ({ visitId }) => ({
                url: `/visits/${visitId}/reject`,
                method: 'PATCH'
            }),
            invalidatesTags: ['Visits', 'Employee']
        }),
        rescheduleVisit: builder.mutation({
            query: ({ visitId, timeSlot, estimatedDuration }) => ({
                url: `/visits/${visitId}/reschedule`,
                method: 'PATCH',
                body: { timeSlot, estimatedDuration }
            }),
            invalidatesTags: ['Visits', 'Employee']
        }),
    }),
});

export const {
    useLoginMutation,
    useLoadUserQuery,
    useGetBuyersQuery,
    useLogoutMutation,
    useGetCompaniesQuery,
    useToggleCompanyStatusMutation,
    useDeleteCompanyMutation,
    useCreateCompanyMutation,
    useGetUsersQuery,
    useApproveUserMutation,
    useRejectUserMutation,
    useGetPendingUsersQuery,
    useBulkApproveUsersMutation,
    useRegisterEmployeeMutation,
    useRegisterReceptionistMutation,
    useGetActiveCompaniesQuery,
    useGetVisitQueueQuery,
    useGetReceptionistStatsQuery,
    useCheckInVisitorMutation,
    useCheckOutVisitorMutation,
    useGetCompanyEmployeesQuery,
    useWalkInRegistrationMutation,
    useGetVisitNotificationsQuery,
    useGetEmployeeStatsQuery,
    useGetAdminDashboardQuery,
    useGetRecentActivitiesQuery,
    useGetQuickStatsQuery,
    useGetSystemHealthQuery,
    useGetCompanyByCodeQuery,
    useRegisterVisitorMutation,
    useVisitNextInQueueQuery,
    useAssignVisitorToEmployeeMutation,
    useGetEmployeePendingVisitsQuery,
    useAcceptVisitMutation,
    useRejectVisitMutation,
    useRescheduleVisitMutation
} = api;