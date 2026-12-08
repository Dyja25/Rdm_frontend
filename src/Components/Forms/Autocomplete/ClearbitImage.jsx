// import React, { Component } from "react";
// import axios from "axios";
// import { get } from "lodash";
// import {   StyledAsync } from "../../UI/Elements";
// import { FlexContainer } from "../../UI/Layout";
// import { bindActionCreators } from "redux";
// import { connect } from "react-redux";
// import { setClearbitData } from "../../../Containers/Main/Account/AccountAction"

// class ClearbitImage extends Component {
//     loadOptions = (value) => {
//         if (!value) {
//             return Promise.resolve([]);
//         }
//         const url = `https://autocomplete.clearbit.com/v1/companies/suggest?query=${value}`;
//         return axios
//             .get(url, {})
//             .then((res) => {
//                 return res.data.map((opt) => ({
//                     label: opt.name,
//                     value: opt.name,
//                     website: opt.domain,
//                     url: opt.domain,
//                     logo: opt.logo,
//                 }));
//             })
//             .catch((err) => console.log(err));
//     };
//     // renderOptions = ({ data }) => (<div><p>----{data.website}</p></div>);
//     handleInputChange = (e) => e;

//     handleOnChange = (option) => {
//         this.props.form.setFieldValue("name", option.value);
//         this.props.form.setFieldValue("url", option.website);
//         this.props.form.setFieldValue("imageURL", option.logo);
//         this.props.setClearbitData(option);

//     };

//     handleBlur = (option) => {
//         this.props.form.setFieldValue("label", true);
//     };
//     render() {
//         const {
//             label,
//             placeholder,
//             isRequired,
//             inlineLabel,
//             isColumn,
//             isColumnWithoutNoCreate,
//             defaultValue,
//             form: { touched, errors, setFieldValue, setFieldTouched },
//             field,
//             ...rest
//         } = this.props;
//         if (isColumnWithoutNoCreate) {
//             return (
//                 <>
//                     <div class=" text-xs font-bold font-poppins" style={{ flexBasis: "20%", marginTop: "-55px", marginRight: "-66px" }}>{label}</div>
//                     <StyledAsync
//                         formatCreateLabel={() => undefined}
//                         isRequired={isRequired}
//                         classNamePrefix="sales"
//                         defaultValue={defaultValue}
//                         placeholder={placeholder}
//                         cacheOptions
//                         loadOptions={this.loadOptions}
//                         defaultOptions
//                         onInputChange={this.handleInputChange}
//                         onBlur={this.handleBlur}
//                         onChange={(option) => this.handleOnChange(option)}
//                         styles={{ width: 600 }}

//                     // components={this.renderOptions}
//                     />

//                     {get(touched, field.name) && get(errors, field.name) && (
//                         <div className=" flex text-[tomato] font-bold !text-lm px-1">{get(errors, field.name)}</div>
//                     )}
//                 </>
//             );
//         }
//         if (isColumn) {
//             return (
//                 <>
//                     <div class=" text-xs font-bold font-poppins">{label}</div>
//                     <StyledAsync
//                         isRequired={isRequired}
//                         classNamePrefix="sales"
//                         placeholder={placeholder}
//                         cacheOptions
//                         loadOptions={this.loadOptions}
//                         defaultValue={defaultValue}
//                         defaultOptions
//                         onInputChange={this.handleInputChange}
//                         onBlur={this.handleBlur}
//                         onChange={(option) => this.handleOnChange(option)}
//                         styles={{ width: 600 }}

//                     // components={this.renderOptions}
//                     />

//                     {get(touched, field.name) && get(errors, field.name) && (
//                         <div className=" flex text-[tomato] font-bold !text-lm px-1">{get(errors, field.name)}</div>
//                     )}
//                 </>
//             );
//         }
//         return (
//             <>
//            <div class=" flex flex-row flex-wrap items-start self-start justify-start grow shrink h-auto mr-auto ">
//                     <div className=" items-center" flexWrap={inlineLabel && "nowrap"}>
//                         <div class=" text-xs font-bold font-poppins">{label}</div>
//                         <StyledAsync
//                             isRequired={isRequired}
//                             classNamePrefix="sales"
//                             placeholder={placeholder}
//                             cacheOptions
//                             loadOptions={this.loadOptions}
//                             defaultValue={defaultValue}
//                             defaultOptions
//                             onInputChange={this.handleInputChange}
//                             onBlur={this.handleBlur}
//                             onChange={(option) => this.handleOnChange(option)}
//                             styles={{ width: 600 }}

//                         // components={this.renderOptions}
//                         />
//                     </div>
//                 </div>
//                 {get(touched, field.name) && get(errors, field.name) && (
//                     <div className=" flex text-[tomato] font-bold !text-lm px-1">{get(errors, field.name)}</div>
//                 )}
//             </>
//         );
//     }
// }

// const mapStateToProps = ({ auth, customer }) => ({
//     user: auth.userDetails,
// });

// const mapDispatchToProps = (dispatch) =>
//     bindActionCreators(
//         {
//             setClearbitData,
//         },
//         dispatch
//     );

// export default connect(mapStateToProps, mapDispatchToProps)(ClearbitImage);

import { Component } from "react";
import axios from "axios";
import "lodash";
import {   StyledAsync } from "../../UI/Elements";
import { bindActionCreators } from "redux";
import { connect } from "react-redux";
import { setClearbitData } from "../../../Containers/Main/Account/AccountAction";

class ClearbitImage extends Component {
  loadOptions = (value) => {
    if (!value) {
      return Promise.resolve([]);
    }
    const url = `https://autocomplete.clearbit.com/v1/companies/suggest?query=${value}`;
    return axios
      .get(url)
      .then((res) => {
        return res.data.map((opt) => ({
          label: opt.name,
          value: opt.name,
          website: opt.domain,
          url: opt.domain,
          logo: opt.logo,
        }));
      })
      .catch((err) => console.log(err));
  };

  handleInputChange = (e) => e;

  handleOnChange = (option) => {
    // If used inside Formik
    if (this.props.form?.setFieldValue) {
      this.props.form.setFieldValue("name", option.value);
      this.props.form.setFieldValue("url", option.website);
      this.props.form.setFieldValue("imageURL", option.logo);
    }
    // Always call redux action
    this.props.setClearbitData(option);
     if (this.props.onCompanySelect) {
    this.props.onCompanySelect(option);
  }
     if (this.props.addNewCustomer) {
    this.props.addNewCustomer({
      name: option.value,
      url: option.url
    });
  }

  // Close the node after selecting
  if (this.props.onClose) {
    this.props.onClose();
  }
  };

  handleBlur = () => {
    // If used inside Formik
    if (this.props.form?.setFieldValue) {
      this.props.form.setFieldValue("label", true);
    }
     if (this.props.onClose) {
    this.props.onClose();
  }
  };

  render() {
    const {
      label,
      placeholder,
      isRequired,
      inlineLabel,
      isColumn,
      isColumnWithoutNoCreate,
      defaultValue,
      form,
      field,
    } = this.props;

    // Safe access to Formik props
    const touched = form?.touched || {};
    const errors = form?.errors || {};
    const fieldName = field?.name;

    if (isColumnWithoutNoCreate) {
      return (
        <>
          <div
            className="text-xs font-bold font-poppins"
            style={{
              flexBasis: "20%",
              marginTop: "-55px",
              marginRight: "-66px",
            }}
          >
            {label}
          </div>
          <StyledAsync
            formatCreateLabel={() => undefined}
            isRequired={isRequired}
            classNamePrefix="sales"
            defaultValue={defaultValue}
            placeholder={placeholder}
            cacheOptions
            loadOptions={this.loadOptions}
            defaultOptions
            onInputChange={this.handleInputChange}
            onBlur={this.handleBlur}
            onChange={this.handleOnChange}
            styles={{ width: 600 }}
             autoFocus
          />
          {fieldName && touched[fieldName] && errors[fieldName] && (
            <div className="flex text-[tomato] font-bold !text-lm px-1">
              {errors[fieldName]}
            </div>
          )}
        </>
      );
    }

    if (isColumn) {
      return (
        <>
          <div className="text-xs font-bold font-poppins">{label}</div>
          <StyledAsync
            isRequired={isRequired}
            classNamePrefix="sales"
            placeholder={placeholder}
            cacheOptions
            loadOptions={this.loadOptions}
            defaultValue={defaultValue}
            defaultOptions
            onInputChange={this.handleInputChange}
            onBlur={this.handleBlur}
            onChange={this.handleOnChange}
            styles={{ width: 600 }}
             autoFocus
          />
          {fieldName && touched[fieldName] && errors[fieldName] && (
            <div className="flex text-[tomato] font-bold !text-lm px-1">
              {errors[fieldName]}
            </div>
          )}
        </>
      );
    }

    return (
      <>
        <div className="flex flex-row flex-wrap items-start self-start justify-start grow shrink h-auto mr-auto">
          <div className="items-center" style={{ flexWrap: inlineLabel ? "nowrap" : undefined }}>
            <div className="text-xs font-bold font-poppins">{label}</div>
            <StyledAsync
              isRequired={isRequired}
              classNamePrefix="sales"
              placeholder={placeholder}
              cacheOptions
              loadOptions={this.loadOptions}
              defaultValue={defaultValue}
              defaultOptions
              onInputChange={this.handleInputChange}
              onBlur={this.handleBlur}
              onChange={this.handleOnChange}
              styles={{ width: 600 }}
               autoFocus
            />
          </div>
        </div>
        {fieldName && touched[fieldName] && errors[fieldName] && (
          <div className="flex text-[tomato] font-bold !text-lm px-1">
            {errors[fieldName]}
          </div>
        )}
      </>
    );
  }
}

const mapStateToProps = ({ auth }) => ({
  user: auth.userDetails,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      setClearbitData,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(ClearbitImage);
