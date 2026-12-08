import { Component } from "react";
import { Tooltip } from "antd";
import { Field } from "formik";
import { EnvironmentOutlined } from '@ant-design/icons';
import { FlexContainer } from "../../UI/Layout";
import FormikPlacesAutoComplete from "./FormikPlacesAutoComplete";
import { InputComponent } from "../Formik/InputComponent";
import { FormattedMessage } from "react-intl";
class AddressFieldArray extends Component {
  render() {
    console.log(this.props);
    const { arrayHelpers, values, singleAddress } = this.props;
    console.log(singleAddress);
    return (
      <div className="rdm-address-block">
        {values &&
          values.address.map((address, index) => (
            <div key={index}>
              <div className="rdm-address-search-row">
                <EnvironmentOutlined
                  // type="environment"
                  style={{
                    //marginTop: "0.68em",
                    fontSize: "1.12em",
                    marginRight: "0.68em",
                  }}
                />
                <Field
                  name={`address[${index}]`}
                  // label="Location"
                  component={FormikPlacesAutoComplete}
                  isColumn
                  options={{}}                
                 
                />
                {/* <FormikPlacesAutoComplete /> */}
              </div>
              <div className="rdm-address-details">
                {/* <Field
                                name={`address[${index}].addressType`}
                                label='Type'
                                component={SelectComponent}
                                options={['Office', 'Communication', 'Headquarters', 'Registered']}
                                inlineLabel
                                style={{ flexBasis: '80%' }}
                            /> */}                
                <p
                  style={{
                    fontWeight: "bold",                   
                    fontStyle: "italic",
                    color: "#1890ff",                   
                  }}
                >
                  {/* Address input is only allowed using Location feature */}
                  <FormattedMessage id="app.addressinputisonlyallowedusingLocationfeature" defaultMessage="Search for a location or enter the address manually." />
                </p>
                <Field
                  name={`address.${index}.houseNo`}
                  // label="Extra Input"
                  label={<FormattedMessage id="app.extraInput" defaultMessage="Extra Input" />}
                  isColumn
                  component={InputComponent}
                  width={"100%"}
                  inlineLabel
                />  
                  <Field
                   label={<FormattedMessage id="app.houseNo" defaultMessage="House No" />}
                  name={`address.${index}.address1`}
                  // placeholder="House No"
                  component={InputComponent}
                  width={"100%"}
                  isColumn
                  inlineLabel
                />
                 <FlexContainer justifyContent="space-between">  
                 <div style={{ width: "47%" }}>                        
                <Field
                  name={`address.${index}.street`}
                  // label="Street"
                  label={<FormattedMessage id="app.street" defaultMessage="Street" />}
                  component={InputComponent}
                  width={"100%"}
                  isColumn
                  inlineLabel                 
                /> 
                </div> 
                 <div style={{ width: "47%" }}>
                    <Tooltip title="Use Location feature for easy search ">
                      <Field
                        name={`address.${index}.city`}
                        // label="City"
                        label={<FormattedMessage id="app.city" defaultMessage="City" />}
                        component={InputComponent}
                        disabled
                        width={"100%"}
                        isColumn
                        inlineLabel                       
                      />
                    </Tooltip>
                  </div> 
                  </FlexContainer>             
                <FlexContainer justifyContent="space-between">
                  <div style={{ width: "47%" }}>
                    <Tooltip title="Use Location feature for easy search ">
                      <Field
                        name={`address.${index}.state`}
                        // label="State/Province"
                         label={<FormattedMessage id="app.stateProvince" defaultMessage="State Province" />}
                        component={InputComponent}
                        disabled
                        width={"100%"}
                        isColumn
                        inlineLabel                       
                      />
                    </Tooltip>
                  </div>
                  <div style={{ width: "47%" }}>
                    <Tooltip title="Use Location feature for easy search ">
                      <Field
                        name={`address.${index}.postalCode`}
                        // label="Pin code"
                         label={<FormattedMessage id="app.pinCode" defaultMessage="Pin code" />}
                        //disabled
                        component={InputComponent}
                        isColumn
                        width={"100%"}
                        inlineLabel                       
                      />
                    </Tooltip>
                  </div>
                </FlexContainer>                
                <FlexContainer justifyContent="space-between">
                  {/* <div style={{ width: "47%" }}>
                    <Tooltip title="Use Location feature for easy search ">
                      <Field
                        name={`address.${index}.country`}
                        label="Country"
                        disabled
                        component={InputComponent}
                        isColumn
                        width={"100%"}
                        inlineLabel                       
                      />
                    </Tooltip>
                  </div> */}

                </FlexContainer>
              </div>
            </div>
          ))}
      </div>
    );
  }
}

export default AddressFieldArray;
