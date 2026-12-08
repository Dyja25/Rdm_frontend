import { Component } from "react";
import { connect } from "react-redux";
import { FormattedMessage } from "react-intl";
import { bindActionCreators } from "redux";
// import { getEmailCredentials } from "../../../../../Settings/Email/EmailAction";
import {
  StyledTable,
  StyledModal,
  StyledPopconfirm,
} from "../../../../../../../Components/UI/Antd";
import "../../../../../../../Components/Placeholder";
import { Button } from "antd";
import {
  handleUpdatePersonalModal,
  setEditPersonal,
} from "../../../../../../Profile/ProfileAction";
import UpdatePersonalModal from "./UpdatePersonalModal";
// import { handlePersonalModal } from "../../../../ProfileAction";
// import AddPersonalModal from "./AddPersonalModal";
import {
  getPersonalDetails,
  setCurrentPersonal,
} from "../../../../../../Profile/ProfileAction";
// import EditEmailForm from "../../../../../Settings/Email/Child/EditEmailForm"
import { ActionIcon } from "../../../../../../../Components/Utils";
import { Field, Form, Formik } from "formik";
import "../../../../../../Profile/Child/ProfileCards/MapPopupMarker";
import { AddressComponent } from "../../../../../../../Components/Common";
import { FlexContainer } from "../../../../../../../Components/UI/Layout";
import FormikPlacesAutoComplete from "../../../../../../../Components/Forms/Formik/FormikPlacesAutoComplete";
import { InputComponent } from "../../../../../../../Components/Forms/Formik/InputComponent";
import { deleteEmergencyTable } from "../../../../../../Profile/ProfileAction";
import APIFailed from "../../../../../../../Helpers/ErrorBoundary/APIFailed";
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import { tNow } from "../../../../../../../Language/useT";
class PersonalTable2 extends Component {
  constructor(props) {
    super(props);
    this.state = {
      mapModalVisible: false,
      addAddressVisible: false,
    };
  }
  handleMapModalVisible = () =>
    this.setState({
      mapModalVisible: !this.state.mapModalVisible,
    });
  handleAddAddressVisible = () =>
    this.setState({ addAddressVisible: !this.state.addAddressVisible });

  componentDidMount() {
    const { getPersonalDetails, employeeId } = this.props;
    getPersonalDetails(employeeId);
  }
  // }
  render() {
    const {
      fetchingPersonalDetails,
      fetchingPersonalDetailsError,
      personal,
      handleUpdatePersonalModal,
      updatePersonalModal,
      setEditPersonal,
      setCurrentPersonalData,
      deleteEmergencyTable,
      setCurrentPersonalData: { address, contactFirstName, contactLastName },
    } = this.props;
    const markers = [];

    address &&
      address.forEach((l) => {
        if (l.latitude && l.longitude) {
          console.log("inside IFF", l);
          markers.push({
            lat: Number(l.latitude),
            lng: Number(l.longitude),
            name: contactFirstName,
            type: l.addressType,
            data: setCurrentPersonalData,
          });
        }
      });
    const centerPosition = [];
    address &&
      address.forEach((l) => {
        if (l.latitude && l.longitude) {
          if (l.addressType === "Headquarters") {
            centerPosition.push(Number(l.latitude));
            centerPosition.push(Number(l.longitude));
            return;
          } else {
            centerPosition.push(Number(l.latitude));
            centerPosition.push(Number(l.longitude));
            return;
          }
        }
      });
    const columns = [
      {
        //title: tNow("Naam"),
        title: <FormattedMessage
          id="app.name"
          defaultMessage="Name"
        />,
        render: (name, item, i) => {
          return (
            <span>{` ${item.contactSalutation}
                ${item.contactFirstName}
                ${item.contactMiddleName}
                ${item.contactLastName}`}</span>
          );
        },
      },

      {
        //title: tNow("Mobiel"),
        title: <FormattedMessage
          id="app.mobilenumber"
          defaultMessage="Mobile No"
        />,
        dataIndex: "mobileNo",
      },
      {
        //title: tNow("Telefoon"),
        title: <FormattedMessage
          id="app.phoneNumber"
          defaultMessage="Phone No"
        />,
        dataIndex: "phoneNo",
      },

      // {
      //   title: tNow("Adres"),
      //   dataIndex: "contactAddress",
      //   width: "35%",
      //   render: (name, item, i) => {
      //     //debugger
      //     return item.address.map((item) => {
      //       return (
      //         <span>
      //           {item.country}-{item.state}
      //         </span>
      //       );
      //     });
      //   },
      // },

      {
        title: "",
        dataIndex: "documentId",
        render: (name, item, i) => {
          //debugger
          return (
            <ActionIcon
              tooltipTitle="Address"
              iconType="environment"
              handleIconClick={() => {
                this.props.setCurrentPersonal(item);
                this.handleMapModalVisible();
              }}
              size="1em"
            />
          );
        },
      },
      {
        title: "",
        dataIndex: "documentId",
        render: (name, item, i) => {
          //debugger
          return (
            <BorderColorIcon
              //type="edit"
              style={{ cursor: "pointer" }}
              onClick={() => {
                //debugger
                setEditPersonal(item);
                handleUpdatePersonalModal(true);
              }}
            />
          );
        },
      },
      {
        title: "",
        dataIndex: "id",
        width: "4%",
        render: (name, item, i) => {
          return (
            <StyledPopconfirm
              title={tNow("Wil je dit verwijderen?")}
              onConfirm={() => deleteEmergencyTable(item.id)}
            >
              <DeleteIcon  style={{ cursor: "pointer", color: "red" }} />
              {/* <Button type="primary" className='edit_hover_class' icon="delete"  /> */}
            </StyledPopconfirm>
          );
        },
      },
    ];

    if (fetchingPersonalDetailsError) {
      return <APIFailed />;
    }
    const tab = document.querySelector(".ant-layout-sider-children");
    const tableHeight = tab && tab.offsetHeight * 0.75;
    return (
      <>
        {/* {emailCredential && ( */}
        <StyledTable
          // rowKey="opportunityId"
          columns={columns}
          dataSource={personal}
          Loading={fetchingPersonalDetails || fetchingPersonalDetailsError}
          onChange={console.log("task onChangeHere...")}
          scroll={{ y: tableHeight }}
          pagination={false}
        />

        <UpdatePersonalModal
          updatePersonalModal={updatePersonalModal}
          handleUpdatePersonalModal={handleUpdatePersonalModal}
        />
        <StyledModal
          title={`${contactFirstName || ""}
             ${contactLastName || ""}`}
          width="65%"
          visible={this.state.mapModalVisible}
          maskClosable={false}
          maskStyle={{ backgroundColor: "rgba(1, 30, 71,0.7)" }}
          onCancel={this.handleMapModalVisible}
          footer={null}
        >
          <>
            <FlexContainer>
              {!address ? (
                <>
                  {this.state.addAddressVisible && (
                    <AddressField
                      emergencyId={setCurrentPersonalData.id}
                      addAddress={this.addAddress}
                      handleAddAddressVisible={this.handleAddAddressVisible}
                    />
                  )}
                </>
              ) : null}
              <FlexContainer
                justifyContent="space-between"
                alignItems="flex-start"
                flexWrap="nowrap"
              >
                <div>
                  <div className="product3" style={{ width: "180" }}>
                    {address &&
                      address.map((components, i) => (
                        <AddressComponent
                          key={i}
                          editable
                          editAddressType="emergency"
                          emergencyId={setCurrentPersonalData.id}
                          components={components}
                        />
                      ))}
                  </div>
                </div>
                <div className="vl"></div>
                {/* <div style={{ alignSelf: "flex-end" }}>
                  {markers && (
                    <Leaflet
                      height={400}
                      width={500}
                      margin={5}
                      zoom={9}
                      MyPopupMarker={MapPopupMarker}
                      centerPosition={
                        centerPosition && centerPosition.length
                          ? centerPosition
                          : [
                            Number(51.92301029999999),
                            Number(4.470038700000032),
                          ]
                      }
                      markers={markers}
                    />
                  )}
                </div> */}
              </FlexContainer>
            </FlexContainer>
          </>
        </StyledModal>
      </>
    );
  }
}

const mapStateToProps = ({ profile, employee }) => ({
  personal: profile.personalDetails,
  fetchingPersonalDetails: profile.fetchingPersonalDetails,
  fetchingPersonalDetailsError: profile.fetchingPersonalDetailsError,
  updatePersonalModal: profile.updatePersonalModal,
  //   userId: auth.userDetails.userId,
  setCurrentPersonalData: profile.setCurrentPersonalData,
  employeeId: employee.singleEmployee.employeeId,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getPersonalDetails,
      handleUpdatePersonalModal,
      setEditPersonal,
      setCurrentPersonal,
      deleteEmergencyTable,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(PersonalTable2);

class AddressField extends Component {
  render() {
    const { userId, addAddress, handleAddAddressVisible } = this.props;
    return (
      <>
        <Formik
          enableReinitialize
          initialValues={{
            address: {
              address1: "",
              address2: "",
              street: "",
              town: "",
              city: "",
              state: "",
              country: "",
              postalCode: "",
              latitude: "",
              longitude: "",
            },
          }}
          onSubmit={(values) => {
            console.log(values);
            const newAddress = {
              ...values.address,

              userId: userId,
            };
            console.log(newAddress);
            addAddress(newAddress);
          }}
        >
          {({
            errors,
            touched,
            isSubmitting,
            setFieldValue,
            setFieldTouched,
            values,
            ...rest
          }) => (
              <Form className="form-background">
                <Field
                  name={`address`}
                  //label={tNow("Werkplek")}
                  label={<FormattedMessage
                    id="app.workplace"
                    defaultMessage="Work place"
                  />}
                  component={FormikPlacesAutoComplete}
                  options={{}}
                />
                <Field
                  //label={tNow("Adresregel 1")}
                  label={<FormattedMessage
                    id="app.Address1"
                    defaultMessage="address.address1"
                  />}
                  name="address.address1"
                  component={InputComponent}
                // defaultValue='low'
                />
                <Field
                  //label={tNow("Adresregel 2")}
                  label={<FormattedMessage
                    id="app.Address2"
                    defaultMessage="address.address2"
                  />}
                  name="address.address2"
                  component={InputComponent}
                // defaultValue='low'
                />
                <Field
                  //label={tNow("Straat")}
                  label={<FormattedMessage
                    id="app.address.street"
                    defaultMessage="street"
                  />}
                  name="address.street"
                  component={InputComponent}
                // defaultValue='low'
                />
                <Field
                  //label={tNow("Gemeente")}
                  label={<FormattedMessage
                    id="app.address.town"
                    defaultMessage="town"
                  />}
                  name="address.town"
                  component={InputComponent}
                // defaultValue='low'
                />
                <Field
                  //  label={tNow("Plaats")}
                  label={<FormattedMessage
                    id="app.address.city"
                    defaultMessage="city"
                  />}
                  name="address.city"
                  component={InputComponent}
                // defaultValue='low'
                />
                <Field
                  //label={tNow("Provincie")}
                  label={<FormattedMessage
                    id="app.address.state"
                    defaultMessage="state"
                  />}
                  name="address.state"
                  component={InputComponent}
                // defaultValue='low'
                />
                <Field
                  //label={tNow("Land")}
                  label={<FormattedMessage
                    id="app.address.country"
                    defaultMessage="country"
                  />}
                  name="address.country"
                  component={InputComponent}
                // defaultValue='low'
                />
                <Field
                  //label={tNow("Postcode")}
                  label={<FormattedMessage
                    id="app.address.postalCode"
                    defaultMessage="postalCode"
                  />}
                  name="address.postalCode"
                  component={InputComponent}
                // defaultValue='low'
                />

                <Button type="primary" htmlType="submit">
                  <FormattedMessage
                    id="app.save"
                    defaultMessage="Save"
                  />
              </Button>
                <Button type="default" onClick={handleAddAddressVisible}>
                  <FormattedMessage
                    id="app.cancel"
                    defaultMessage="Cancel"
                  />
              </Button>
              </Form>
            )}
        </Formik>
      </>
    );
  }
}
