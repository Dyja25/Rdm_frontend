import * as types from "./LeavesActionType";
import axios from "axios";
import { base_url } from "../../Config/Auth";
import { getLeavesByUserId } from "../Auth/AuthAction";
import { message } from "antd";
export const handleLeavesModal = (modalProps) => (dispatch) => {
    dispatch({
        type: types.HANDLE_LEAVES_MODAL,
        payload: modalProps,
    });
};

export const addLeaves = (data, cb) => (dispatch, getState) => {
    const { userId } = getState("auth").auth.userDetails;
    dispatch({ type: types.ADD_LEAVES_REQUEST });

    return axios
        .post(`${base_url}/employee/leave`, data, {
            headers: {
                Authorization: "Bearer " + sessionStorage.getItem("token") || "",
            },
        })
        .then((res) => {
            console.log(res);
            dispatch(getLeavesByUserId(userId));
            dispatch(getLeaveListRangeByUserId(userId));
            // dispatch(getLeavesDetails(userId));
            dispatch({
                type: types.ADD_LEAVES_SUCCESS,
                payload: res.data,
            });
            cb && cb("Success");
        }) 
        .catch((err) => {
            console.log(err);
            const errorMessage = typeof err.response?.data === "string" && err.response.data.trim()
                ? err.response.data.trim()
                : err.response?.data?.message || "Verlofaanvraag kon niet worden opgeslagen.";
            message.error(errorMessage);
            dispatch({
                type: types.ADD_LEAVES_FAILURE,
            });
            cb && cb("Failure");
        });
};



export const getLeaveListRangeByUserId = (employeeId, startDate, endDate) => (
    dispatch
) => {
    let api_url = "";
    if (startDate === undefined || endDate === undefined) {
        api_url = `/employee/leaves/${employeeId}`;
    } else {
        api_url = `/employee/leaves/${employeeId}?startDate=${startDate}&endDate=${endDate}`;
    }
    dispatch({
        type: types.GET_LEAVE_LIST_RANGE_BY_USER_ID_REQUEST,
    });
    axios
        .get(`${base_url}${api_url}`, {
            headers: {
                Authorization: "Bearer " + sessionStorage.getItem("token") || "",
            },
        })
        .then((res) => {
            console.log(res);
            dispatch({
                type: types.GET_LEAVE_LIST_RANGE_BY_USER_ID_SUCCESS,
                payload: res.data,
            });
        })
        .catch((err) => {
            console.log(err);
            dispatch({
                type: types.GET_LEAVE_LIST_RANGE_BY_USER_ID_FAILURE,
                payload: err,
            });
        });
};

export const getleaveLeftSideDetails = (employeeId) => (dispatch) => {
    dispatch({
        type: types.GET_LEAVE_LEFT_SIDE_DETAILS_REQUEST,
    });

    axios
        .get(`${base_url}/employee/leave/leave-balance/${employeeId}`, {
            headers: {
                Authorization: "Bearer " + sessionStorage.getItem("token") || "",
            },
        })
        .then((res) => {
            console.log(res);
            dispatch({
                type: types.GET_LEAVE_LEFT_SIDE_DETAILS_SUCCESS,
                payload: res.data,
            });
        })
        .catch((err) => {
            console.log(err);
            dispatch({
                type: types.GET_LEAVE_LEFT_SIDE_DETAILS_FAILURE,
                payload: err,
            });
        });
};

export const handleUpdateLeaveModal = (modalProps) => (dispatch) => {
    dispatch({
      type: types.HANDLE_UPDATE_LEAVE_MODAL,
      payload: modalProps,
    });
  };
  
  export const setEditLeave = (name) => (dispatch) => {
    dispatch({
      type: types.SET_LEAVE_EDIT,
      payload: name,
    });
  };
  
  export const updateLeaves = (data, cb) => (dispatch) => {
    dispatch({ type: types.UPDATE_LEAVE_REQUEST });
    return axios
      .put(`${base_url}/employee/leave`,data, {
        headers: {
          Authorization: "Bearer " + sessionStorage.getItem("token") || "",
        },
      })
      .then((res) => {
        console.log(res);
        dispatch({
          type: types.UPDATE_LEAVE_SUCCESS,
          payload: res.data,
        });
        if (typeof cb === 'function') cb('Success');
      })
      .catch((err) => {
        console.log(err);
        dispatch({
          type: types.UPDATE_LEAVE_FAILURE,
          payload: err,
        });
        if (typeof cb === 'function') cb('error');
      });
  };
