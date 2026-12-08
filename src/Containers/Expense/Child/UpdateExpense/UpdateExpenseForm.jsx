import { buildVoucherUpdate } from '../../../../Helpers/voucherValidation';
import { Button, DatePicker,  message, Select } from "antd";
import { useState, useEffect } from "react";
// import { FormattedMessage } from "react-intl";
import Spacer from "../../../../Components/UI/Elements/Spacer.jsx";
import TextInput from "../../../../Components/UI/Elements/TextInput.jsx";
import dayjs from "dayjs";
import { bindActionCreators } from "redux";
import { connect } from "react-redux";
import { getExpenses } from "../../../Settings/Expense/ExpenseAction";
// import { getCurrency } from "../../Auth/AuthAction";
import { updateExpense  } from "../../ExpenseAction";
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { FormattedMessage } from "react-intl";
import { tNow } from "../../../../Language/useT";
const { Option } = Select;

function UpdateExpenseForm(props) {
  const [row, setRows] = useState([
    {
      expenseDate: props.setEditingExpense.expenseDate || "",
      clientName:props.setEditingExpense.clientName || "",
      particular:props.setEditingExpense.particular || "",
      expenseType:props.setEditingExpense.expenseType || "",
      amount:props.setEditingExpense.amount || "",
      currency: props.setEditingExpense.currency || props.user.currency,
      userId: props.userId,
      expenseTypeId: props.setEditingExpense.expenseTypeId || "",
      id: 1,
    },
  ]);
  const [id, setId] = useState(1);
  function onChangeDatePicker(date, dateString, id) {
    setRows((value) => {
      console.log(value);
      return value.map((data) => {
        if (`${data.id}date` === id) {
          console.log(dateString);
          return { ...data, expenseDate: date && dayjs(date).isValid() ? dayjs(date).toISOString() : '' };
        } else {
          return data;
        }
      });
    });
  }
  function handleChange(id, billType) {
    setRows((value) => {
      console.log(value);
      return value.map((data) => {
        if (`${data.id}select` === id) {
          return { ...data, billType: billType };
        } else {
          return data;
        }
      });
    });
  }
  function handleChangeattribute(e) {
    e.persist();
    setRows((v) => {
      console.log(v);
      return v.map((d) => {
        console.log(`${d.id}attribute`);
        console.log(e.target.name);

        if (`${d.id}attribute` === e.target.name) {
          return { ...d, clientName: e.target.value };
        } else {
          return d;
        }
      });
    });
  }
  useEffect(() => {
    props.getExpenses();
  }, []);
  function handleCurrencyChange(currency, id) {
    console.log(currency);
    setRows((value) => {
      console.log(value);
      return value.map((data) => {
        if (`${data.id}curr` === id) {
          return { ...data, currency: currency };
        } else {
          return data;
        }
      });
    });
  }
  function handleExpenseChange(expenseType, id) {
    console.log(expenseType);
    setRows((value) => {
      console.log(value);
      return value.map((data) => {
        if (`${data.id}expenseType` === id) {
          return { ...data, expenseType, expenseTypeId: props.expenses.find(option => option.expenseType === expenseType)?.expenseTypeId || "" };
        } else {
          return data;
        }
      });
    });
  }
  function handleChangeBillType(e) {
    e.persist();
    setRows((v) => {
      console.log(v);
      return v.map((d) => {
        console.log(`${d.id}billType`);
        console.log(e.target.name);

        if (`${d.id}billType` === e.target.name) {
          return { ...d, billType: e.target.value };
        } else {
          return d;
        }
      });
    });
  }
  function handleChangeParticular(e) {
    e.persist();
    setRows((v) => {
      console.log(v);
      return v.map((d) => {
        console.log(`${d.id}particular`);
        console.log(e.target.name);

        if (`${d.id}particular` === e.target.name) {
          return { ...d, particular: e.target.value };
        } else {
          return d;
        }
      });
    });
  }
  function handleChangeAmount(e) {
    e.persist();
    setRows((v) => {
      console.log(v);
      return v.map((d) => {
        console.log(`${d.id}amount`);
        console.log(e.target.name);

        if (`${d.id}amount` === e.target.name) {
          return { ...d, amount: e.target.value };
        } else {
          return d;
        }
      });
    });
  }
  function handleAddRowClick() {
    setId((v) => v + 1);
    setRows((v) => [
      ...v,
      {
        expenseDate: "",
        clientName: "",
        particular: "",
        expenseType: "",
        amount: "",
        id: id + 1,
      },
    ]);
  }
  function handleDelete(row) {
    setRows((v) => v.filter((d) => d.id !== row.id));
  }

  function handleCallBack(status) {
    if (status === "Success") {
      message.success('Declaratieregel bijgewerkt.');
    } else {
      message.error(tNow("Er is een fout opgetreden."));
    }
  }
  function handleSubmit() {
    if (props.updatingExpense) return;
    try {
      const payload = buildVoucherUpdate(props.setEditingExpense, row, 'expense');
      props.updateExpense(payload, handleCallBack);
    } catch (error) { message.error(error.message); }
  }

  const { addingExpense,updateExpense } = props;
  return (
    <div>
      <div className="rdm-voucher-scroll" role="region" aria-label={tNow("Declaratieregels")} tabIndex={0}><table className="rdm-voucher-table" role="table"><thead><tr>
        <th>
          {/* Date */}
          <FormattedMessage id="app.date" defaultMessage="Date"/>
          </th>
        <th>
          {/* Assigned To */}
          <FormattedMessage id="app.assignedto" defaultMessage="Assigned To "/>
          </th>

        <th>
          {/* Expense Type */}
       <FormattedMessage id="app.expenseType" defaultMessage="Expense Type"/>
          </th>
        <th>
          {/* More Information */}
       <FormattedMessage id="app.moreInformation" defaultMessage="More Information"/>
        </th>
        <th>
          {/* Amount */}
        <FormattedMessage id="app.amount" defaultMessage="Amount"/>
          </th>
        <th>
          {/* Currency */}
           <FormattedMessage id="app.currency" defaultMessage="Currency"/>
          </th>
        </tr></thead><tbody>{row.map((item) => {
          return (
            <tr key={item.id}>
              <td data-label={tNow("Datum")} style={{ width: "18%" }}>
                <DatePicker aria-label={`Datum regel ${item.id}`} value={item.expenseDate ? dayjs(item.expenseDate) : null}
                  style={{ width: "96%" }}
                  onChange={(date, dateString) =>
                    onChangeDatePicker(date, dateString, `${item.id}date`)
                  }
                  isRequired
                />
              </td>
              <td data-label={tNow("Medewerker")} style={{ width: "24%" }}>
                <TextInput aria-label={`Medewerker regel ${item.id}`}
                  style={{ width: "95%" }}
                  name={`${item.id}attribute`}
                  value={`${item.clientName}`}
                  onChange={handleChangeattribute}
                />
              </td>

              <td data-label={tNow("Declaratietype")} style={{ width: "19%" }}>
                <Select aria-label={`Declaratietype regel ${item.id}`}
                  isRequired
                  style={{ width: "96%" }}
                  onSelect={(value) =>
                    handleExpenseChange(value, `${item.id}expenseType`)
                  }

                >
                  {/* <Option value="Cellphone">{tNow("Mobiele telefoon")}</Option>
                  <Option value="Fuel Bill">{tNow("Brandstof")}</Option>
                  <Option value="Internet">{tNow("Internet")}</Option>
                  <Option value="Hardware">{tNow("Hardware")}</Option>
                  <Option value="Stationary">{tNow("Kantoorartikelen")}</Option>
                  <Option value="Team Welfare">{tNow("Teamwelzijn")}</Option>
                  <Option value="Team outing">{tNow("Teamuitje")}</Option>
                  <Option value="Others">{tNow("Overig")}</Option> */}
                   {props.expenses.map((item) => {
                    return (
                      <Option key={item.expenseType} value={item.expenseType} >
                        {item.expenseType}
                      </Option>
                    );
                  })}
                </Select>
              </td>

              <td data-label={tNow("Toelichting")} style={{ width: "19%" }}>
                <TextInput aria-label={`Toelichting regel ${item.id}`}
                  style={{ width: "96%" }}
                  name={`${item.id}particular`}
                  value={`${item.particular}`}
                  onChange={handleChangeParticular}
                />
              </td>
              <td data-label={tNow("Bedrag")} style={{ width: "10%" }}>
                <TextInput aria-label={`Bedrag regel ${item.id}`} inputMode="decimal"
                  name={`${item.id}amount`}
                  value={`${item.amount}`}
                  onChange={handleChangeAmount}
                  style={{ width: "90%" }}
                  isRequired
                />
              </td>
              <td data-label={tNow("Valuta")}>
                <Select aria-label={`Valuta regel ${item.id}`}
                  style={{ width: 70 }}
                  onSelect={(value) =>
                    handleCurrencyChange(value, `${item.id}curr`)
                  }
                  disabled
                  defaultValue={props.user.currency}
                >
                  {props.currencies.map((item) => {
                    return (
                      <Option key={item.currencyName} value={item.currencyName} defaultValue={props.user.address[0].country}>
                        {item.currencyName}
                      </Option>
                    );
                  })}
                </Select>
              </td>
              <td>
                {/* <Select
                 style={{ width: 120 }}
                ></Select> */}
              </td>
              <td>{row.length > 1 && (
                <DeleteOutlineIcon
                  style={{
                    color: "red",
                    fontSize: "1.125em",
                    marginLeft: "0.3125em",
                  }}
                  type="delete"
                  onClick={() => handleDelete(item)}
                />
              )}</td>
            </tr>
          );
        })}
      </tbody></table></div>
      <Spacer />
      <Button
        style={{ float: "right", marginTop:"-1%" }}
        type="primary"
        onClick={handleSubmit}
        loading={props.updatingExpense} disabled={props.updatingExpense}
      >
        {/* Submit */}
         <FormattedMessage id="app.submit" defaultMessage="Submit"/>
      </Button>
      {/* &nbsp; &nbsp; &nbsp;
      <Button
        style={{ float: "right", marginRight: "1%" }}
        type="primary"
        onClick={handleAddRowClick}
        loading={props.updatingExpense} disabled={props.updatingExpense}
      >
        {tNow("Regel toevoegen")}
      </Button> */}
    </div>
  );
}

const mapStateToProps = ({ expense, auth,expenses }) => ({
  // addingExpense: expense.addingExpense,
  updatingExpense:expense.updateExpense,
  updateExpenseError:expense.updateExpenseError,
  currencies: auth.currencies,
  userId: auth.userDetails.userId,
  user: auth.userDetails,
  setEditingExpense:expense.setEditingExpense,
  expenses: expenses.expenses,
});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
       updateExpense,
    //   getExpenseById,
      getExpenses,
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(UpdateExpenseForm);
