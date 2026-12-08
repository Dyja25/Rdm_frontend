import { useEffect } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import "@ant-design/icons";
import 'antd';
import { FormattedMessage } from "react-intl";
import { StyledTable } from "../../../../../Components/UI/Antd";
import { getCommissionTable } from "../../../SettingsAction";
// import CommissionUpdateModal from "./CommissionUpdateModal";
import "dayjs";

 function CommissionTable (props) {
    useEffect(()=> {
        props.getCommissionTable(props.orgId,"sales");
    },[]);
    
          const columns = [
            {
                title: "",
                width: "5%",
            },
            {
                // title: "Names",
                title:<FormattedMessage id="app.name" defaultMessage="Names" />,        
                dataIndex: "comPersion",
                // width: "13%",
            },
            {
                // title: "Amount",
               title:<FormattedMessage id="app.amount" defaultMessage="Amount" />, 
                dataIndex: "commissionPrice",
                // width: "13%",
                render: (name, item, i) => {        
                    return (
                      <>
                        {item.commissionPrice} {item.currency} 
                        {/* <span>
                        <CurrencySymbol currencyType={item.currency} />
                        {item.proposalAmount}
                      </span> */}
                      </>
                    );
                  },
            },
            // {
            //     title: "Currency",
            //     dataIndex: "currency",
            //     // width: "13%",
            // },
            {
                // title: "Calculated",
                title:<FormattedMessage id="app.calculated" defaultMessage="Calculated" />, 
                dataIndex: "calculatedOn",
                // width: "13%",
            },
            
            ];

        // if (this.props.fetchingOrderError) {
        //   return <APIFailed />
        // }

        return (
            <>
                
                    <StyledTable
                        rowKey=""
                         columns={columns}
                        dataSource={props.tableCommission}
                     loading={props.fetchingCommissionTable||props.fetchingCommissionTableError}
                        // scroll={{ y: 320 }}
                        // pagination={false}
                    // defaultPageSize: 30,
                    // showSizeChanger: true,
                    // pageSizeOptions: ["30", "40", "50"],
                    />
               
                {/* <CommissionUpdateModal
                    commissionUpdateModal={commissionUpdateModal}
                    handleCommission={handleCommission}
                /> */}
            </>
        );
    
}

const mapStateToProps = ({ settings,auth }) => ({
    tableCommission:settings.tableCommission,
    fetchingCommissionTable:settings.fetchingCommissionTable,
    fetchingCommissionTableError:settings.fetchingCommissionTableError,
    orgId:auth.userDetails.organizationId,
    fetchingCommission:settings.fetchingCommission,
    fetchingCommissionError:settings.fetchingCommissionError,
    // updateCommissionModal:settings.updateCommissionModal,
});

const mapDispatchToProps = (dispatch) =>
    bindActionCreators(
        {
            getCommissionTable,

        },
         dispatch

    );

export default connect(
    mapStateToProps,
    mapDispatchToProps
)(CommissionTable);
