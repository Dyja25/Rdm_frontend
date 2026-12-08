import { Component } from "react";
import { Switch, Popconfirm } from "antd";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
// import { handleLeadsConvertModal } from "../../LeadsAction";

import { employeeStatus } from "../../EmployeeAction";

import { tNow } from "../../../../Language/useT";
class EmployeeType extends Component {
  constructor(props) {
      super(props);
      this.state = {
          toggle: false,
          empTyp:false,
      };
  }
  handleempTyp = (checked) => {
    this.setState({ empTyp: checked });
  };

  onChange = (checked) => {
      console.log(this.props.testShop)
      this.setState({ toggle: checked });
      this.props.employeeStatus({
        employeeType: this.state.empTyp ? "Internal" : "External",
        employeeId:this.props.employeeId
      },
       this.props.employeeId
       );
  };

  render() {
      return (
          <>
              <div>
                  <Popconfirm
                      title={tNow("Wil je dit wijzigen?")}
                      onConfirm={() => {
                          this.onChange();
                      }}
                      onCancel={null}
                      okText={tNow("OK")}
                      cancelText={tNow("Annuleren")}
                  >
                      <Switch
                          checked={this.state.empTyp}
                          onChange={this.handleempTyp}
                          //   disabled={this.props.collectInd}
                          checkedChildren="Internal"
                          unCheckedChildren="External"
                      />
                  </Popconfirm>
              </div>
          </>
      );
  }
}

const mapStateToProps = ({ auth, employee }) => ({
  EmployeeStatus:employee.EmployesStatus,
  userId: auth.userDetails.userId,
});

const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
    //     employeeType,
    //   getEmployeelist,
    employeeStatus
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(EmployeeType);
