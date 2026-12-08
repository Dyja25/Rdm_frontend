import React, { lazy } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { getMileageByVoucherId,handleUpdateMileageModal,
  setEditMileage,updateMileage} from "../MileageAction";
import { StyledTable } from "../../../Components/UI/Antd";
import { Button, Tooltip } from "antd";
import BorderColorIcon from '@mui/icons-material/BorderColor';
import "../MileageReducer";
import { FormattedMessage } from "react-intl";
import dayjs from "dayjs";
import { CurrencySymbol } from "../../../Components/Common";
import { tNow } from "../../../Language/useT";
const UpdateMileageModal=lazy(()=>import("./UpdateMileageModal"));

class MileageTable2 extends React.Component {
  componentDidMount() {
    const { voucherId } = this.props;
    this.props.getMileageByVoucherId(voucherId);
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    const { voucherId } = this.props;
    if (this.props.voucherId !== prevProps.voucherId) {
      this.props.getMileageByVoucherId(voucherId);
    }
  }

  render() {
    const {handleUpdateMileageModal,updateMileageModal,currentMileageId}=this.props;
    const columns = [
      {
        title: "",
        width: "2%",
      },
      {
        // title: tNow("Kilometernummer"),
          title: <FormattedMessage id="app.mileage#" defaultMessage="Mileage #" />,
        dataIndex: "mileageId",
      },
      {
        // title: tNow("Toegerekend aan"),
         title: <FormattedMessage id="app.attributedto" defaultMessage="Attributed To" />,
        dataIndex: "clientName",
        key: "attribute",
      },
      {
        // title: tNow("Datum"),
         title: <FormattedMessage id="app.date" defaultMessage="Date" />,
        render: (name, item, i) => {
          return <span>{dayjs(item.mileageDate).format("ll")}</span>;
        },
      },
      {
        // title: tNow("Van"),
        title: <FormattedMessage id="app.from" defaultMessage="From" />,
        dataIndex: "fromLocation",
      },
      {
        // title: tNow("Naar"),
        title:<FormattedMessage id="app.to" defaultMessage="To" />,
        dataIndex: "toLocation",
      },

      {
        // title: tNow("Afstand (km)"),
         title:<FormattedMessage id="app.distance" defaultMessage="Distance/Km" />,
        dataIndex: "distances",
      },
      {
        // title: tNow("Opmerkingen"),
        title:<FormattedMessage id="app.remarks" defaultMessage="Remarks" />,
        dataIndex: "remark",
      },
      {
        // title: tNow("Kilometertarief"),
        title: <FormattedMessage id="app.mileagerate" defaultMessage="Mileage Rate" />,
        dataIndex: "mileageRate",
        render: (name, item, i) => {
          return (
            <span>
              {item.mileageRate ? (
                <>
                  <CurrencySymbol currencyType={item.currency} />{" "}
                  {` ${item.mileageRate || ""}`}
                </>
              ) : (
                ""
              )}
            </span>
          );
        },
      },

      {
        title: "",
        render: (name, item, i) => {
          return <div>{/* <EyeOutlined /> */}</div>;
        },
      },

      {
        title: "",
        dataIndex: "documentId",
        width:"2%",
        render: (name, item, i) => {
          return (
            <Tooltip title={tNow("Wijzigen")}>
              <Button type="text" size="small" aria-label={tNow("Kilometerregel bewerken")}
                icon={<BorderColorIcon fontSize="small" />}
                onClick={() => {
                 this.props.setEditMileage(item);
                  handleUpdateMileageModal(true);
                  
                }}
              />
            </Tooltip>
          );
        },
        
      },

    ];

    return (
      <>
        <StyledTable
          columns={columns}
          // expandedRowRender={record => <p style={{ margin: 0 }}></p>}
          dataSource={this.props.mileageVoucherId}
          scroll={{ y: 460 }}
          pagination={false}
        />
        <UpdateMileageModal
        mileageId={currentMileageId}
        updateMileageModal={updateMileageModal}
        handleUpdateMileageModal={handleUpdateMileageModal}
        />
      </>
    );
  }
}
const mapStateToProps = ({ mileage }) => ({
  fetchingMileageByVoucherId: mileage.fetchingMileageByVoucherId,
  fetchingMileageByVoucherIdError: mileage.fetchingMileageByVoucherIdError,
  mileageVoucherId: mileage.mileageVoucherId,
  updateMileageModal:mileage.updateMileageModal,
});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getMileageByVoucherId,
      handleUpdateMileageModal,
      setEditMileage,
      updateMileage,
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(MileageTable2);
