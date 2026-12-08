import * as types from "./LibraryActionTypes";


const initialState = {

    fetchingLibrarys: false,
    fetchingLibrarysError: false,
    librarys: [],

    addingLibrarys: false,
    addingLibrarysError: false,

    fetchingSkillRecords: false,
    fetchingSkillRecordsError: false,
    skillsRecordData:{},

    // removingLibrarys: false,
    // removingLibrarysError: false,
    updatingLibrarys: false,
    updatingLibrarysError: false,

    fetchingLibrarySearchData:false,
    fetchingLibrarySearchDataError:false,
   
};

export const librarysReducer = (state = initialState, action) => {
    switch (action.type) {

          /**
     * get the list of all Designation
     */
    case types.GET_LIBRARYS_REQUEST:
        return { ...state, fetchingLibrarys: true, fetchingLibrarysError: false };
      case types.GET_LIBRARYS_SUCCESS:
        return { ...state, fetchingLibrarys: false, fetchingLibrarysError: false, librarys: Array.isArray(action.payload) ? action.payload : [] };
      case types.GET_LIBRARYS_FAILURE:
        return { ...state, fetchingLibrarys: false, fetchingLibrarysError: true };


         /**
     * add a new document 
     */
    case types.ADD_LIBRARYS_REQUEST:
        return { ...state, addingLibrarys: true, addingLibrarysError: false };
      case types.ADD_LIBRARYS_SUCCESS:
        return {
          ...state,
          addingLibrarys: false,
        };
      case types.ADD_LIBRARYS_FAILURE:
        return { ...state, addingLibrarys: false, addingLibrarysError: true };


         /**
     * remove an existing LIBRARYS
     */
    case types.REMOVE_LIBRARYS_REQUEST:
        return { ...state, removingLibrarys: true };
      case types.REMOVE_LIBRARYS_SUCCESS:
        return {
          ...state,
          removingLibrarys: false,
          librarys: state.librarys.filter(
            (library) => library.libraryTypeId !== action.payload
          ),
        };
      case types.REMOVE_LIBRARYS_FAILURE:
        return { ...state, removingLibrarys: false, removingLibrarysError: true };



         /**
     * update an existing LIBRARYS
     */
    case types.UPDATE_LIBRARYS_REQUEST:
        return { ...state, updatingLibrarys: true, updatingLibrarysError: false };
      case types.UPDATE_LIBRARYS_SUCCESS:
        // return { ...state, updatingLibrarys: false, Librarys: [...state.Librarys, action.payload] };
        return {
          ...state,
          updatingLibrarys: false,
          librarys: state.librarys.map((library) =>
          library.definationId === action.payload.definationId
              ? action.payload
              : library
          ),
        };
      case types.UPDATE_LIBRARYS_FAILURE:
        return { ...state, updatingLibrarys: false, updatingLibrarysError: true };

        case types.GET_LIBRARY_SEARCH_REQUEST:
          return { ...state, fetchingLibrarySearchData: true, fetchingLibrarySearchDataError: false };
        case types.GET_LIBRARY_SEARCH_SUCCESS:
          return {
            ...state,
            fetchingLibrarySearchData: false,
            librarys: Array.isArray(action.payload) ? action.payload : [],
          };
        case types.GET_LIBRARY_SEARCH_FAILURE:
          return { ...state, fetchingLibrarySearchData: false, fetchingLibrarySearchDataError: true };



          case types.GET_SKILLS_RECORDS_REQUEST:
            return { ...state, fetchingSkillRecords: true };
          case types.GET_SKILLS_RECORDS_SUCCESS:
            return {
              ...state,
              fetchingSkillRecords: false,
              skillsRecordData: action.payload,
            };
          case types.GET_SKILLS_RECORDS_FAILURE:
            return {
              ...state,
              fetchingSkillRecords: false,
              fetchingSkillRecordsError: true,
            };


        default:
            return state;
        }
      };
