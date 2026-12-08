import * as types from "./ReportActionType";
import dayjs from "dayjs";

const initialState = {
    fetchingOrganisationReport: false,
    fetchingOrganisationReportError: false,
    organisationReportData: [],

    fetchingMyViewReport: false,
    fetchingMyViewReportError: false,
    myViewReportData: [],

    fetchingSalesReports: false,
    fetchingSalesReportsError: false,
    reportsSales:[],

     reportViewType: "ME",
    dateRangeList: [
        // {
        //   id: 1,
        //   type: "year",
        //   value: "FY",
        //   starter: true,
        //   isSelected: true,
        //   startDate: dayjs()
        //     .startOf("year")
        //     .toISOString(),
        //   endDate: dayjs()
        //     .endOf("year")
        //     .toISOString(),
        // },
        {
            id: 1,
            type: "Today",
            value: "Today",
            starter: false,
            isSelected: true,
            startDate: dayjs()
                .startOf("day")
                .toISOString(),
            endDate: dayjs().endOf("day").toISOString(),
        },
        {
            id: 2,
            type: "Yesterday",
            value: "Yesterday",
            starter: false,
            isSelected: false,
            startDate: dayjs()
                .subtract(1, "days")
                .startOf("day")
                .toISOString(),
            endDate: dayjs().subtract(1, "day").endOf("day").toISOString(),
        },
        {
            id: 3,
            type: "Last7days",
            value: "Last 7 days",
            starter: false,
            isSelected: false,
            startDate: dayjs()
                .subtract(6, "days").startOf("day")

                .toISOString(),
            endDate: dayjs().endOf("day").toISOString(),
        },

        {
            id: 4,
            type: "Last30days",
            value: "Last 30 days",
            starter: false,
            isSelected: false,
            startDate: dayjs()
                .subtract(29, "days").startOf("day")

                .toISOString(),
            endDate: dayjs().endOf("day").toISOString(),
        },
        {
            id: 5,
            type: "Thismonth",
            value: "This month",
            starter: false,
            isSelected: false,
            startDate: dayjs().startOf("month").toISOString(),
            endDate: dayjs().endOf("day").toISOString(),
        },
        {
            id: 6,
            type: "Lastmonth",
            value: "Last month",
            starter: false,
            isSelected: false,
            startDate: dayjs().subtract(1, "month").startOf("month").toISOString(),
            endDate: dayjs().subtract(1, "month").endOf("month").toISOString(),
        },
    ],
    isCustomSelected: false,
    // startDate: dayjs()
    //     .startOf("year")
    //     .toISOString(),
    // endDate: dayjs()
    //     .endOf("year")
    //     .toISOString(),

    reportTypes: ["Requirements", "Selected"],
    reportType: ["Requirements"],
    selectedReportType: "Select Report",

    selectedSubReportType: "Select",
    // reportRequirementSubTypes: ["All-Recruiters","Recruiters"],

};

export const reportReducer = (state = initialState, action) => {
    switch (action.type) {

        case types.SET_REPORT_VIEW_TYPE:
            return {
                ...state,
                reportViewType: action.payload,
                selectedSubReportType: "Select",
                selectedReportType: "Choose report type",
            };

        case types.CHANGE_SELECTED_TIME_INTERVAL_REPORT:
            return {
                ...state,
                dateRangeList: newDateRange(state.dateRangeList, action.payload),
                isCustomSelected: false,
                startDate: action.payload.startDate,
                endDate: action.payload.endDate,
            };
        case types.SET_TIME_INTERVAL_REPORT:
            return {
                ...state,
                isCustomSelected: true,
                startDate: action.payload.startDate,
                endDate: action.payload.endDate,
            };
        case types.SET_FISCAL_TIME_INTERVAL_REPORT:
            return {
                ...state,
                dateRangeList: mergeFiscalAndQuarter(
                    state.dateRangeList,
                    action.payload
                ),
                startDate: action.payload.fiscalMapper.fiscalStartDate,
                endDate: action.payload.fiscalMapper.fiscalEndDate,
            };

        case types.GET_ORGANISATION_REPORT_REQUEST:
            return { ...state, fetchingOrganisationReport: true, fetchingOrganisationReportError: false, organisationReport: [], organisationRequest: action.meta?.requestId };
        case types.GET_ORGANISATION_REPORT_SUCCESS:
            if (action.meta?.requestId !== state.organisationRequest) return state;
            return { ...state, fetchingOrganisationReport: false, fetchingOrganisationReportError: false, organisationReport: action.payload };
        case types.GET_ORGANISATION_REPORT_FAILURE:
            if (action.meta?.requestId !== state.organisationRequest) return state;
            return { ...state, fetchingOrganisationReport: false, fetchingOrganisationReportError: true, organisationReport: [] };
        case types.GET_MY_VIEW_REPORT_REQUEST:
            return { ...state, fetchingMyViewReport: true, fetchingMyViewReportError: false, myViewReportData: [], personalRequest: action.meta?.requestId };
        case types.GET_MY_VIEW_REPORT_SUCCESS:
            if (action.meta?.requestId !== state.personalRequest) return state;
            return { ...state, fetchingMyViewReport: false, fetchingMyViewReportError: false, myViewReportData: action.payload };
        case types.GET_MY_VIEW_REPORT_FAILURE:
            if (action.meta?.requestId !== state.personalRequest) return state;
            return { ...state, fetchingMyViewReport: false, fetchingMyViewReportError: true, myViewReportData: [] };

        case types.SET_SELECTED_REPORT_TYPE:
            return {
                ...state, selectedReportType: action.payload,
                selectedSubReportType: "Select",
            };

        case types.SET_SUB_SELECTED_REPORT_TYPE:
            return {
                ...state,
                selectedSubReportType: action.payload,
            };

        case types.GET_SALES_REPORTS_REQUEST:
            return { ...state, fetchingSalesReports: true, fetchingSalesReportsError: false, reportsSales: [], salesRequest: action.meta?.requestId };
        case types.GET_SALES_REPORTS_SUCCESS:
            if (action.meta?.requestId !== state.salesRequest) return state;
            return { ...state, fetchingSalesReports: false, fetchingSalesReportsError: false, reportsSales: action.payload };
        case types.GET_SALES_REPORTS_FAILURE:
            if (action.meta?.requestId !== state.salesRequest) return state;
            return { ...state, fetchingSalesReports: false, fetchingSalesReportsError: true, reportsSales: [] };
        default:
         return state;
    }
};

const newDateRange = (dateRange, newDate) =>
    dateRange.map((range) => {
        if (range.id === newDate.id) {
            return { ...range, isSelected: true };
        } else {
            return { ...range, isSelected: false };
        }
    });

const mergeFiscalAndQuarter = (dateRange, newDate) =>
    dateRange.map((date) => {
        console.log(newDate);
        if (date.value === "FY") {
            return {
                ...date,
                startDate: newDate.fiscalMapper.fiscalStartDate,
                endDate: newDate.fiscalMapper.fiscalEndDate,
            };
        } else {
            return date;
        }
    });
