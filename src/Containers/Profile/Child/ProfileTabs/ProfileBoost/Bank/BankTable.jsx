import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
// import { getEmailCredentials } from "../../../../../Settings/Email/EmailAction";
import { StyledTable, StyledPopconfirm } from "../../../../../../Components/UI/Antd";
import "../../../../../../Components/Placeholder";
import "../../../../ProfileAction";
import "./AddBankModal";
import UpdateBankModal from "./UpdateBankModal";
import { handleUpdateBankModal, setEditBank } from "../../../../ProfileAction";
import { getBankDetails } from "../../../../ProfileAction";
// import EditEmailForm from "../../../../../Settings/Email/Child/EditEmailForm"
import { deleteBankTable } from "../../../../ProfileAction";
// import APIFailed from "../../../../../../Helpers/ErrorBoundary/APIFailed";
import { FormattedMessage } from "react-intl";
import { tNow } from "../../../../../../Language/useT";
class BankTable extends Component {
  // constructor(props) {
  //     super(props);
  //     this.state = {

  //         educationModalVisible: false
  //         // data:this.props.processTask
  //     };
  // }
  // handleEducationModalVisible = () =>
  //     this.setState({ educationModalVisible: !this.state.educationModalVisible });
  componentDidMount() {
    const { getBankDetails, employeeId } = this.props;
    getBankDetails(employeeId);
  }
  render() {
    const {
      fetchingBankDetails,
      fetchingBankDetailsError,
      bank,
      handleUpdateBankModal,
      updateBankModal,
      setEditBank,
      deleteBankTable,
    } = this.props;
    const columns = [

      {
        //title: tNow("Banknaam"),
        title: (
          <FormattedMessage id="app.accountHolder" defaultMessage="Account Holder" />
        ),
        dataIndex: "accountHolder",
        // width: "35%"
      },
      {
        //title: tNow("Banknaam"),
        title: (
          <FormattedMessage id="app.bankname" defaultMessage="Bank Name" />
        ),
        dataIndex: "bankName",
        // width: "35%"
      },

      {
        //title: tNow("Vestiging"),
        title: (
          <FormattedMessage id="app.branchname" defaultMessage="Branch Name" />
        ),
        dataIndex: "branchName",
      },

      {
        //title: tNow("Rekeningnummer"),
        title: (
          <FormattedMessage id="app.accountNo" defaultMessage=" Account#" />
        ),
        dataIndex: "accountNo",
      },

      {
        //title: tNow("SWIFT-/IFSC-code"),
        title: (
          <FormattedMessage id="app.ifsccode" defaultMessage="SWIFT Code" />
        ),
        dataIndex: "ifscCode",
      },

      {
        title: "",
        dataIndex: "documentId",
        render: (name, item, i) => {
          //debugger
          return (
            <div
              type="edit"
              style={{ cursor: "pointer" }}
              onClick={() => {
                setEditBank(item);
                handleUpdateBankModal(true);
              }}
            />
          );
        },
      },
      {
        title: "",
        dataIndex: "id",
        width: "2%",
        render: (name, item, i) => {
          return (
            <StyledPopconfirm
              title={tNow("Wil je dit verwijderen?")}
              onConfirm={() => deleteBankTable(item.id)}
            >
              <div type="delete" style={{ cursor: "pointer", color: "red" }} />
              {/* <Button type="primary" className='edit_hover_class' icon="delete"  /> */}
            </StyledPopconfirm>
          );
        },
      },
    ];

    // if (fetchingBankDetailsError) {
    //   return <APIFailed />;
    // }
    return (
      <>
        {/* {emailCredential && ( */}
        <StyledTable
          columns={columns}
          dataSource={bank}
          loading={fetchingBankDetails}
          loadError={fetchingBankDetailsError}
          onChange={console.log("task onChangeHere...")}
        />

        <UpdateBankModal
          updateBankModal={updateBankModal}
          handleUpdateBankModal={handleUpdateBankModal}
        />

        {/* )} */}
        {/* <StyledModal
                    title={"Configure"}
                    width="36%"
                    // height="50%"
                    visible={this.state.emailModalVisible}
                    maskClosable={false}
                    maskStyle={{ backgroundColor: "rgba(1, 30, 71,0.7)" }}
                    style={{ top: 40 }}
                    onCancel={this.handleEmailModalVisible}
                    footer={null}
                >
                    <EditEmailForm handleEmailModalVisible={this.handleEmailModalVisible} />
                </StyledModal> */}
      </>
    );
  }
}

const mapStateToProps = ({ profile, employee }) => ({
  bank: profile.bankDetails,
  fetchingBankDetails: profile.fetchingBankDetails,
  fetchingBankDetailsError: profile.fetchingBankDetailsError,
  updateBankModal: profile.updateBankModal,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getBankDetails,
      handleUpdateBankModal,
      setEditBank,
      deleteBankTable,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(BankTable);
