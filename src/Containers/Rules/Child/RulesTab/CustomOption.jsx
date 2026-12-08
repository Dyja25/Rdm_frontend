import { Component } from "react";
import { EditorState, Modifier } from "draft-js";
import PropTypes from "prop-types";
import { FormattedMessage } from "react-intl";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import "../../../../Components/UI/Layout";
import { Button } from "antd";
import { Select } from "antd";
import { tNow } from "../../../../Language/useT";
const { Option } = Select;
const data = [
  { lable: "First_Name", value: "First_Name" },
  { lable: "Last_Name", value: "Last_Name" },

  { lable: "Organization_Signature", value: "Organization_Signature" },
];

const data1 = [
  { lable: "First_Name", value: "First_Name" },
  { lable: "Last_Name", value: "Last_Name" },
  { lable: "Opportunity_name", value: "Opportunity_name" },
  { lable: "Proposal_value", value: "Proposal_value" },
  { lable: "Currency", value: "Currency" },
  { lable: "Customer_Name", value: "Customer_Name" },
  { lable: "Task_Name", value: "Task_Name" },
  { lable: "Personal_Signature", value: "Personal_Signature" },
  { lable: "Organization_Signature", value: "Organization_Signature" },
];
const data2 = [
  { lable: "First_Name", value: "First_Name" },
  { lable: "Last_Name", value: "Last_Name" },
  { lable: "Opportunity_name", value: "Opportunity_name" },
  { lable: "Proposal_value", value: "Proposal_value" },
  { lable: "Currency", value: "Currency" },
  { lable: "Customer_Name", value: "Customer_Name" },
  { lable: "Task_Name", value: "Task_Name" },
  { lable: "Personal_Signature", value: "Personal_Signature" },
];
const data3 = [
  { lable: "First_Name", value: "First_Name" },
  { lable: "Last_Name", value: "Last_Name" },
  { lable: "Opportunity_name", value: "Opportunity_name" },
  { lable: "Proposal_value", value: "Proposal_value" },
  { lable: "Currency", value: "Currency" },
  { lable: "Customer_Name", value: "Customer_Name" },
  { lable: "Task_Name", value: "Task_Name" },

  { lable: "Organization_Signature", value: "Organization_Signature" },
];
class CustomOption extends Component {
  constructor(props) {
    super(props);
    this.state = {
      selectedData: "",
    };
  }
  static propTypes = {
    onChange: PropTypes.func,
    editorState: PropTypes.object,
  };

  handleChange = async (value) => {
    const { editorState, onChange } = this.props;
    console.log("inside function...............");

    await this.setState({ selectedData: value });
    console.log(this.state.selectedData ? this.state.selectedData : "");

    const contentState = Modifier.replaceText(
      editorState.getCurrentContent(),
      editorState.getSelection(),
      // ` {${value}} `,
      this.state.selectedData ? `{${this.state.selectedData}}` : "",
      editorState.getCurrentInlineStyle()
    );

    onChange(EditorState.push(editorState, contentState, "insert-characters"));
  };

  render() {
    // console.log(this.props.signatureInd);
    // const personal = this.props.signatureInd.personal_ind;
    // console.log(personal);
    // const admin = this.props.signatureInd.admin_ind;
    // console.log(admin);
    const {user}=this.props;
    return (
      <>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "0.3125em",
          }}
        >
          {/* <div style={{ margin: "0em 0em", fontWeight: "bold" }}>{tNow("Label")}</div> */}
          
          <Button
                  type="primary"
                  htmlType="submit"
                    onClick={()=>
                      this.props.handleFilterBy("Talent")
                    }
                  //loading={updateCandidateById}
                >
               Talent
                  {/* Update */}
                  {/* <FormattedMessage id="app.talent" defaultMessage="Talent" /> */}

                  {/* {data1.map((item) => {
              return <Option value={item.value}>{item.lable} </Option>;
            })} */}
             </Button>
             &nbsp;&nbsp; &nbsp;
          
             <Button
                  type="primary"
                  htmlType="submit"
                  onClick={()=>
                    this.props.handleFilterBy("Customer")
                  }
                 // onClick={updateCandidateById}
                  //loading={updateCandidateById}
                >
                  {/* Update */}
                  <FormattedMessage id="app.customer" defaultMessage="Customer" />
             </Button>
             &nbsp;&nbsp; &nbsp;
          
             <Button
                  type="primary"
                  htmlType="submit"
                  onClick={()=>
                    this.props.handleFilterBy("Contact")
                  }
                  //loading={updateCandidateById}
                >
                  {/* Update */}
                  <FormattedMessage id="app.contact" defaultMessage="Contact" />
             </Button>
             &nbsp;&nbsp;
          
             <Button
                  type="primary"
                  htmlType="submit"
                  //loading={updateCandidateById}
                >
                  {/* Update */}
                  <FormattedMessage id="app.vendorContact" defaultMessage="Vendor Contact" />
             </Button>
             &nbsp;&nbsp; &nbsp;
          
             <Button
                  type="primary"
                  htmlType="submit"
                  onClick={()=>
                    this.props.handleFilterBy("Opportunity")
                  }
                  //loading={updateCandidateById}
                >
                  {/* Update */}
                  <FormattedMessage id="app.opportunity" defaultMessage="Opportunity" />
             </Button>
             &nbsp;&nbsp; &nbsp;
          
             <Button
                  type="primary"
                  htmlType="submit"
                  onClick={()=>
                    this.props.handleFilterBy("Signature")
                  }
                  //loading={updateCandidateById}
                >
                  {/* Update */}
                  <FormattedMessage id="app.signature" defaultMessage="Signature" />
             </Button>
             &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            
          
          
         {this.props.selectType==="Talent"&&(
          <Select
            style={{ width: 200 }}
           placeholder={tNow("Kies een label")}
            onSelect={this.handleChange}
          >
             <Option value="salutaion">{tNow("Aanhef")}</Option>
               <Option value="first_Name">{tNow("Voornaam")}</Option>
               <Option value="last_Name">{tNow("Achternaam")}</Option>
               <Option value="email">{tNow("E-mail")}</Option>
               <Option value="mobile #">{tNow("Mobiel")}</Option>
               <Option value="billing / Salary">{tNow("Tarief of salaris")}</Option>
               <Option value="availability">{tNow("Beschikbaarheid")}</Option>
               <Option value="address">{tNow("Adres")}</Option>
               <Option value="dateOfBirth">{tNow("Geboortedatum")}</Option>
          
          </Select>
         )}
          {this.props.selectType==="Customer"&&(
          <Select
            style={{ width: 200 }}
           placeholder={tNow("Kies een label")}
            onSelect={this.handleChange}
          >
             <Option value="name">{tNow("Naam")}</Option>
             <Option value="address">{tNow("Adres")}</Option>
                       
          </Select>
         )}
          {this.props.selectType==="Contact"&&(
          <Select
            style={{ width: 200 }}
           placeholder={tNow("Kies een label")}
            onSelect={this.handleChange}
          >
             <Option value="salutation">{tNow("Aanhef")}</Option>
               <Option value="first_Name">{tNow("Voornaam")}</Option>
               <Option value="last_Name">{tNow("Achternaam")}</Option>
               <Option value="address">{tNow("Adres")}</Option>
                         
          </Select>
         )}

      {this.props.selectType===" Vendor Contact"&&(
          <Select
            style={{ width: 200 }}
           placeholder={tNow("Kies een label")}
            onSelect={this.handleChange}
          >
             <Option value="salutation">{tNow("Aanhef")}</Option>
               <Option value="first_Name">{tNow("Voornaam")}</Option>
               <Option value="last_Name">{tNow("Achternaam")}</Option>
               <Option value="address">{tNow("Adres")}</Option>
                         
          </Select>
         )}
           {this.props.selectType==="Opportunity"&&(
          <Select
            style={{ width: 200 }}
           placeholder={tNow("Kies een label")}
            onSelect={this.handleChange}
          >
             <Option value="name">{tNow("Naam")}</Option>
               <Option value="value">{tNow("Waarde")}</Option>
               <Option value="startDate">{tNow("Startdatum")}</Option>
          
          </Select>
         )}
          {/* &nbsp; &nbsp; */}
          {this.props.selectType==="Signature"&&(
          <Select
            style={{ width: 200 }}
            placeholder={tNow("Kies een label")}
            onSelect={this.handleChange}
          >
             <Option value="organization">{tNow("Organisatie")}</Option>
               <Option value="user">{tNow("Gebruiker")}</Option>
            {/* {data.map((item) => {
              return <Option value={item.value}>{item.lable} </Option>;
            })} */}
          
          </Select>
          )}
         
      
        

          {/* <div
            style={{
              border: "0.0625em solid #1890ff",
              fontSize: "0.6875em",
              borderRadius: "1.375em",
              display: "flex",
              boxRadius: "1.875em",
              justifyItems: "center",
              alignItems: "center",
              height: "1.5625em",
              padding: "0em 0.5em",
              margin: "0em 0em 0em 0.3125em ",
              cursor: "pointer",
            }}
            onClick={() => this.handleChange("First_Name")}
          >
            First_Name
          </div>
          <div
            style={{
              border: "0.0625em solid #1890ff",
              fontSize: "0.6875em",
              borderRadius: "1.375em",
              display: "flex",
              boxRadius: "1.875em",
              justifyItems: "center",
              alignItems: "center",
              height: "1.5625em",
              padding: "0em 0.5em",
              margin: "0em 0em 0em 0.3125em ",
              cursor: "pointer",
            }}
            onClick={() => this.handleChange("Last_Name")}
          >
            Last_Name
          </div>
          <div
            style={{
              border: "0.0625em solid #1890ff",
              fontSize: "0.6875em",
              borderRadius: "1.375em",
              display: "flex",
              boxRadius: "1.875em",
              justifyItems: "center",
              alignItems: "center",
              height: "1.5625em",
              padding: "0em 0.5em",
              margin: "0em 0em 0em 0.3125em ",
              cursor: "pointer",
            }}
            onClick={() => this.handleChange("Opportunity_name")}
          >
            Opportunity_name
          </div>
          <div
            style={{
              border: "0.0625em solid #1890ff",
              fontSize: "0.6875em",
              borderRadius: "1.375em",
              display: "flex",
              boxRadius: "1.875em",
              justifyItems: "center",
              alignItems: "center",
              height: "1.5625em",
              padding: "0em 0.5em",
              margin: "0em 0em 0em 0.3125em ",
              cursor: "pointer",
            }}
            onClick={() => this.handleChange("Proposal_value")}
          >
            Proposal_value
          </div>
          <div
            style={{
              border: "0.0625em solid #1890ff",
              fontSize: "0.6875em",
              borderRadius: "1.375em",
              display: "flex",
              boxRadius: "1.875em",
              justifyItems: "center",
              alignItems: "center",
              height: "1.5625em",
              padding: "0em 0.5em",
              margin: "0em 0em 0em 0.3125em ",
              cursor: "pointer",
            }}
            onClick={() => this.handleChange("Currency")}
          >
            Currency
          </div>
          <div
            style={{
              border: "0.0625em solid #1890ff",
              fontSize: "0.6875em",
              borderRadius: "1.375em",
              display: "flex",
              boxRadius: "1.875em",
              justifyItems: "center",
              alignItems: "center",
              height: "1.5625em",
              padding: "0em 0.5em",
              margin: "0em 0em 0em 0.3125em ",
              cursor: "pointer",
            }}
            onClick={() => this.handleChange("Customer_Name")}
          >
            Customer_Name
          </div>
          <div
            style={{
              border: "0.0625em solid #1890ff",
              fontSize: "0.6875em",
              borderRadius: "1.375em",
              display: "flex",
              boxRadius: "1.875em",
              justifyItems: "center",
              alignItems: "center",
              height: "1.5625em",
              padding: "0em 0.5em",
              margin: "0em 0em 0em 0.3125em ",
              cursor: "pointer",
            }}
            onClick={() => this.handleChange("Task_Name")}
          >
            Task_Name
          </div>
          <div
            style={{
              border: "0.0625em solid #1890ff",
              fontSize: "0.6875em",
              borderRadius: "1.375em",
              display: "flex",
              boxRadius: "1.875em",
              justifyItems: "center",
              alignItems: "center",
              height: "1.5625em",
              padding: "0em 0.5em",
              margin: "0em 0em 0em 0.3125em ",
              cursor: "pointer",
            }}
            onClick={() => this.handleChange("Task_Name")}
          >
            Personal_Signature
          </div>
          <div
            style={{
              border: "0.0625em solid #1890ff",
              fontSize: "0.6875em",
              borderRadius: "1.375em",
              display: "flex",
              boxRadius: "1.875em",
              justifyItems: "center",
              alignItems: "center",
              height: "1.5625em",
              padding: "0em 0.5em",
              margin: "0em 0em 0em 0.3125em ",
              cursor: "pointer",
            }}
            onClick={() => this.handleChange("Task_Name")}
          >
            Organization_Signature
          </div> */}
        </div>
      </>
    );
  }
}
const mapStateToProps = ({ auth}) => ({
  role: auth.userDetails.role,
  department: auth.userDetails.department,
  user: auth.userDetails,

});
const mapDispatchToProps = (dispatch) => bindActionCreators({
  // getOpportunityRecord
}, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(CustomOption);
