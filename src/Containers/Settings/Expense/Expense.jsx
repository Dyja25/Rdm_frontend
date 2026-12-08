import { Component } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { FormattedMessage } from "react-intl";
import { Button, message } from "antd";
import { MainWrapper, FlexContainer } from "../../../Components/UI/Layout";
import TextInput from "../../../Components/UI/Elements/TextInput.jsx";
import "../../../Components/UI/Elements/Title.jsx";
import SingleExpenses from "./SingleExpenses";
// import * as Yup from "yup";
import {
  getExpenses,
  addExpenses,
   //   removeSectors,
  updateExpenses,
} from "./ExpenseAction";
import "axios";
import "../../../Config/Auth";

import { tNow } from "../../../Language/useT";
// const SectorsSchema = Yup.object().shape({
//   sectorName: Yup.string().required("Input needed !"),
// });

class Expense extends Component {
  constructor(props) {
    super(props);
    this.state = {
      linkedExpenses: [],
      isTextInputOpen: false,
      addingExpense: false,
      expenseType: "",
      type: "",
      singleExpense: "",
      editInd:true
    };
  }
  toggleInput = () =>
    this.setState((prevState) => ({
      isTextInputOpen: !prevState.isTextInputOpen,
    }));
  handleChange = ({ target: { name, value } }) =>
    this.setState({ [name]: value });
  handleAddExpenses = () => {
    const { addExpenses, expenses } = this.props;
    const { expenseType, addingExpenses, isTextInputOpen,editInd } = this.state;
    let expense = { expenseType,editInd };

    let exist =
    expenses &&
    expenses.some((element) => element.expenseType == expenseType);

    if (exist) {
      message.error(
        "Can't create as another expense type exists with same name!"
      );
    } else {
      addExpenses(expense, () => console.log("add expense callback"));
    }

    this.setState({
      expenseType: "",
      singleExpense: "",
      isTextInputOpen: false,
      editInd:true
    });
  };
  // handleDeleteSector = (id) => {
  //   this.props.removeSectors(id);
  //   this.setState({ sectorName: "", singleSector: "" });
  // };
  handleUpdateExpense = (expenseType, expenseTypeId,editInd, cb) => {
    this.props.updateExpenses(expenseType, expenseTypeId,editInd, cb);
    this.setState({ expenseType: "", singleExpense: "",editInd:true });
  };
  // getLinkedDocuments = () => {
  //   axios
  //     .get(`${base_url}/opportunity/source/linkedSources`, {
  //       headers: {
  //         Authorization: "Bearer " + sessionStorage.getItem("token") || "",
  //       },
  //     })
  //     .then((res) => {
  //       console.log(res);
  //       this.setState({ linkedSources: res.data });
  //     })
  //     .catch((err) => {
  //       console.log(err);
  //     });
  // };
  componentDidMount() {
    const {
      getExpenses
     } = this.props;
    console.log();
    getExpenses();
    // this.getLinkedSources();
  }
  render() {
    const {
      fetchingExpenses,
      fetchingExpensesError,
      expenses,
      addingExpenses,
      updatingExpenses,
    } = this.props;
    const {
      isTextInputOpen,
      type,
      expenseType,
      singleExpense,
      linkedExpenses,
    } = this.state;
    if (fetchingExpenses) return <p>{tNow("Laden…")}</p>;
    if (fetchingExpensesError) return <p>{tNow("De gegevens konden niet worden geladen.")}</p>;
    return (
      <>
        <FlexContainer flexWrap="nowrap">
          <MainWrapper
            style={{
              flexBasis: "100%",
              // height: "30.625em",
              overflow: "auto",
              color: "#FFFAFA",
            }}
          >
            <FlexContainer flexDirection="column">
              <MainWrapper style={{ height: "38em", marginTop: "0.625em" }}>
                {expenses.length &&
                  expenses.map((expense, i) => (
                    <SingleExpenses
                      key={i}
                      value={singleExpense}
                      name="singleExpense"
                      expense={expense}
                      linkedExpenses={linkedExpenses}
                      updatingExpenses={updatingExpenses}
                      handleChange={this.handleChange}
                      handleUpdateExpense={this.handleUpdateExpense}
                      //   handleDeleteSector={this.handleDeleteSector}
                    />
                  ))}
              </MainWrapper>
            </FlexContainer>
            {isTextInputOpen ? (
              <FlexContainer
                alignItems="center"
                style={{ marginLeft: "0.3125em", marginTop: "0.3125em" }}
              >
                <br />
                <br />
                <TextInput
                  placeholder={tNow("Type toevoegen")}
                  name="expenseType"
                 value={expenseType}
                  onChange={this.handleChange}
                  width="55%"
                  style={{ marginRight: "0.125em" }}
                />
                &nbsp;
                <Button
                  type="primary"
                  htmlType="submit"
                  disabled={!expenseType}
                  Loading={addingExpenses}
                  onClick={this.handleAddExpenses}
                  style={{ marginRight: "0.125em" }}
                >
                  {/* Save */}
                  <FormattedMessage id="app.save" defaultMessage="Save" />
                </Button>
                &nbsp;
                <Button type="primary" ghost onClick={this.toggleInput}>
                  {/* Cancel */}
                  <FormattedMessage id="app.cancel" defaultMessage="Cancel" />
                </Button>
              </FlexContainer>
            ) : (
              <>
                <br />
                <FlexContainer justifyContent="flex-end">
                  <Button
                    type="primary"
                    ghost
                    htmlType="button"
                   Loading={addingExpenses}
                    onClick={this.toggleInput}
                  >
                    {/* Add Type */}
                    <FormattedMessage
                      id="app.addmore"
                      defaultMessage="Add More"
                    />
                  </Button>
                </FlexContainer>
              </>
            )}
          </MainWrapper>
          {/* <MainWrapper>
            <div className="rdm-help-card">
              <p className="rdm-help-note">
                Beheer hier de waarden van deze lijst. Ze verschijnen als keuzes in formulieren
                binnen de organisatie. Een waarde die al in gebruik is, kan mogelijk niet worden verwijderd.
              </p>
            </div>
          </MainWrapper> */}
        </FlexContainer>
      </>
    );
  }
}

const mapStateToProps = ({ expenses}) => ({
  addingExpenses: expenses.addingExpenses,
  addingExpensesError: expenses.addingExpensesError,
     expenses: expenses.expenses,

//   removingEducations: expense.removingEducations,
//   removingEducationsError: expense.removingEducationsError,
  fetchingExpenses: expenses.fetchingExpenses,
  fetchingExpensesError: expenses.fetchingExpensesError,

  updatingExpenses: expenses.updatingExpenses,
  updatingExpensesError: expenses.updatingExpensesError,
});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getExpenses,
     addExpenses,
      //   removeSectors,
     updateExpenses,
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(Expense);
