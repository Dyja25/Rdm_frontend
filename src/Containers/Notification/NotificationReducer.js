import * as types from "./NotificationActionTypes";

const initialState = {
  isError: false,
  error: {},
  isFetching: false,

  fetchingPastNotifications: false,
  fetchingPastNotificationsError: false,
  pastNotifications: [],

  updatingNotification: false,
  updatingNotificationError: false,

  fetchingPresentNotifications: false,
  fetchingPresentNotificationsError: false,
  presentNotifications: [],

  fetchingFutureNotifications: false,
  fetchingFutureNotificationsError: false,
  futureNotifications: []
};
export const notificationReducer = (state = initialState, action) => {
  switch (action.type) {
    case types.FETCHING_NOTIFICATIONS:
      return { ...state, isFetching: true };
    case types.GET_PAST_NOTIFICATIONS_REQUEST:
      return { ...state, fetchingPastNotifications: true, fetchingPastNotificationsError: false };
    case types.GET_PAST_NOTIFICATIONS_SUCCESS:
      return {
        ...state,
        fetchingPastNotifications: false,
        pastNotifications: Array.isArray(action.payload) ? action.payload : []
      };
    case types.GET_PAST_NOTIFICATIONS_FAILURE:
      return {
        ...state,
        fetchingPastNotifications: false,
        fetchingPastNotificationsError: true
      };

    case types.GET_PRESENT_NOTIFICATIONS_REQUEST:
      return { ...state, fetchingPresentNotifications: true, fetchingPresentNotificationsError: false };
    case types.GET_PRESENT_NOTIFICATIONS_SUCCESS:
      return {
        ...state,
        fetchingPresentNotifications: false,
        presentNotifications: Array.isArray(action.payload) ? action.payload : []
      };
    case types.GET_PRESENT_NOTIFICATIONS_FAILURE:
      return {
        ...state,
        fetchingPresentNotifications: false,
        fetchingPresentNotificationsError: true
      };

    case types.GET_FUTURE_NOTIFICATIONS_REQUEST:
      return { ...state, fetchingFutureNotifications: true };
    case types.GET_FUTURE_NOTIFICATIONS_SUCCESS:
      return {
        ...state,
        fetchingFutureNotifications: false,
        futureNotifications: action.payload
      };
    case types.GET_FUTURE_NOTIFICATIONS_FAILURE:
      return {
        ...state,
        fetchingFutureNotifications: false,
        fetchingFutureNotificationsError: true
      };

    case types.UPDATE_NOTIFICATION_BY_ID_REQUEST:
      return { ...state, updatingNotification: true, updatingNotificationError: false };
    case types.UPDATE_NOTIFICATION_BY_ID_SUCCESS:
      return {
        ...state,
        updatingNotification: false,
        pastNotifications: state.pastNotifications.map(item => {
          //////debugger;
          if (item.notificationId === action.payload.notificationId) {
            return (item = action.payload);
          } else {
            return item;
          }
        }),
        presentNotifications: state.presentNotifications.map(item => {
          //////debugger;
          if (item.notificationId === action.payload.notificationId) {
            return (item = action.payload);
          } else {
            return item;
          }
        })
      };
    case types.UPDATE_NOTIFICATION_BY_ID_FAILURE:
      return {
        ...state,
        updatingNotification: false,
        updatingNotificationError: true
      };

    default:
      return state;
  }


};
