import { buildVoucherUpdate } from '../../../Helpers/voucherValidation';
import { Button, DatePicker, message } from "antd";
import { useState, useEffect } from "react";
import { FormattedMessage } from "react-intl";
import Spacer from "../../../Components/UI/Elements/Spacer.jsx";
import TextInput from "../../../Components/UI/Elements/TextInput.jsx";
import { bindActionCreators } from "redux";
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import { connect } from "react-redux";
import "../../../Components/Forms/Formik/SearchSelect";
import "formik";
import { updateMileage,
    // getMileageByUserId
} from "../MileageAction";
import { getCurrency } from "../../Auth/AuthAction";
import dayjs from "dayjs";
import * as Yup from "yup";
import { Select } from "antd";

import { tNow } from "../../../Language/useT";
const { Option } = Select;

const MileageSchema = Yup.object().shape({
  dateString: Yup.string().required("Input Required"),
  // emailId: Yup.string().email("Enter a valid Email"),
  // firstName: Yup.string().required("Input needed!"),
  // phoneNo: Yup.string().matches(phoneRegExp, "Enter a valid Phone No"),
  // mobileNo: Yup.string()
  //   // .required("Input needed!")
  //   .matches(phoneRegExp, "Enter a valid Mobile No"),
});
function UpdateMileageForm(props) {
  const [row, setRows] = useState([
    {
      mileageDate: props.setEditingMileage.mileageDate || "",
      clientName: props.setEditingMileage.clientName || "",
      fromLocation:props.setEditingMileage. fromLocation || "",
      toLocation:props.setEditingMileage.toLocation || "",
      distances: props.setEditingMileage.distances || "",
      remark:props.setEditingMileage.remark || "",
      mileageRate: props.setEditingMileage.mileageRate || "",
      currency: props.setEditingMileage.currency || props.user.currency,
      id: 1,
      userId:props.userId,
    },
  ]);

  useEffect(() => {
    // props.getCurrency();
  }, []);
  console.log("currenctjudfljd;regf", props.currencies);
  const [id, setId] = useState(1);
  function onChangeDatePicker(date, dateString, id) {
    setRows((value) => {
      console.log(value);
      return value.map((data) => {
        if (`${data.id}date` === id) {
          console.log(dateString);
          return { ...data, mileageDate: date && dayjs(date).isValid() ? dayjs(date).toISOString() : '' };
        } else {
          return data;
        }
      });
    });
  }
  function handleCurrencyChange(currency, id) {
    console.log(id);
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
  function handleChangefromLocation(e) {
    e.persist();
    setRows((v) => {
      console.log(v);
      return v.map((d) => {
        console.log(`${d.id}fromLocation`);
        console.log(e.target.name);

        if (`${d.id}fromLocation` === e.target.name) {
          return { ...d, fromLocation: e.target.value };
        } else {
          return d;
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
  function handleChangetoLocation(e) {
    e.persist();
    setRows((v) => {
      console.log(v);
      return v.map((d) => {
        console.log(`${d.id}toLocation`);
        console.log(e.target.name);

        if (`${d.id}toLocation` === e.target.name) {
          return { ...d, toLocation: e.target.value };
        } else {
          return d;
        }
      });
    });
  }

  function handleChangedistances(e) {
    e.persist();
    setRows((v) => {
      console.log(v);
      return v.map((d) => {
        console.log(`${d.id}distances`);
        console.log(e.target.name);

        if (`${d.id}distances` === e.target.name) {
          return { ...d, distances: e.target.value };
        } else {
          return d;
        }
      });
    });
  }
  function handleChangeremark(e) {
    e.persist();
    setRows((v) => {
      console.log(v);
      return v.map((d) => {
        console.log(`${d.id}remark`);
        console.log(e.target.name);

        if (`${d.id}remark` === e.target.name) {
          return { ...d, remark: e.target.value };
        } else {
          return d;
        }
      });
    });
  }

  function handleChangemileageRate(e) {
    e.persist();
    setRows((v) => {
      console.log(v);
      return v.map((d) => {
        console.log(`${d.id}mileageRate`);
        console.log(e.target.name);

        if (`${d.id}mileageRate` === e.target.name) {
          return { ...d, mileageRate: e.target.value };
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
        date: "",
        clientName: "",
        fromLocation: "",
        toLocation: "",
        distances: "",
        remark: "",
        mileageRate: "",
        currency: "",
        // userId: props.userId,
        id: id + 1,
      },
    ]);
  }
  function handleDelete(row) {
    setRows((v) => v.filter((d) => d.id !== row.id));
  }

  function handleCallBack(status) {
    if (status === "Success") {
      message.success('Kilometerregel bijgewerkt.');
    } else {
      message.error(tNow("Er is een fout opgetreden."));
    }
  }
  function handleSubmit() {
    if (props.updatingMileage) return;
    try {
      const payload = buildVoucherUpdate(props.setEditingMileage, row, 'mileage');
      props.updateMileage(payload, handleCallBack);
    } catch (error) { message.error(error.message); }
  }
  const { updatingMileage } = props;
  return (
    <div>
      <div className="rdm-voucher-scroll" role="region" aria-label={tNow("Declaratieregels")} tabIndex={0}><table className="rdm-voucher-table" role="table"><thead><tr>
       <th>
                 {/* Date */}
                 <FormattedMessage id="app.date" defaultMessage="Date" />
               </th>
               <th>
                 {/* Assigned To */}
                <FormattedMessage id="app.assignedto" defaultMessage="Assigned To" />
               </th>
               <th>
                 {/* From */}
                  <FormattedMessage id="app.from" defaultMessage="From" />
               </th>
               <th>
                 {/* To */}
                  <FormattedMessage id="app.to" defaultMessage="To" />
               </th>
               <th>
                 {/* Distance */}
                  <FormattedMessage id="app.distance" defaultMessage="Distance" />
               </th>
               <th>
                 {/* Unit */}
                  <FormattedMessage id="app.unit" defaultMessage="Unit" />
               </th>
               <th>
                 {/* Remarks */}
                  <FormattedMessage id="app.remarks" defaultMessage="Remarks" />
               </th>

        {/* <th>{tNow("Tarief")}</th>
        <th>{tNow("Valuta")}</th> */}
        </tr></thead><tbody>{row.map((item) => {
          return (
            <tr key={item.id}>
              <td data-label={tNow("Datum")} style={{ width: "14%" }}>
                <DatePicker aria-label={`Datum regel ${item.id}`} value={item.mileageDate ? dayjs(item.mileageDate) : null}
                  style={{ width: "93%" }}
                  onChange={(date, dateString) =>
                    onChangeDatePicker(date, dateString, `${item.id}date`)
                  }
                />
              </td>
              <td data-label={tNow("Medewerker")} style={{ width: "16%" }}>
                <TextInput aria-label={`Medewerker regel ${item.id}`}
                  style={{ width: "95%" }}
                  name={`${item.id}attribute`}
                  value={`${item.clientName}`}
                  onChange={handleChangeattribute}
                />
              </td>

              <td data-label={tNow("Vertrek")} style={{ width: "16%" }}>
                <TextInput aria-label={`Vertrek regel ${item.id}`}
                  name={`${item.id}fromLocation`}
                  value={`${item.fromLocation}`}
                  onChange={handleChangefromLocation}
                  style={{ width: "96%" }}
                />
              </td>

              <td data-label={tNow("Bestemming")} style={{ width: "17%" }}>
                <TextInput aria-label={`Bestemming regel ${item.id}`}
                  name={`${item.id}toLocation`}
                  value={`${item.toLocation}`}
                  onChange={handleChangetoLocation}
                  style={{ width: "96%" }}
                />
              </td>

              <td data-label={tNow("Afstand")} style={{ width: "12%" }}>
                <TextInput aria-label={`Afstand regel ${item.id}`} inputMode="decimal"
                  name={`${item.id}distances`}
                  value={`${item.distances}`}
                  onChange={handleChangedistances}
                  style={{ width: "90%" }}
                  isRequired
                />
              </td>
              <td data-label={tNow("Eenheid")} style={{ width: "11%" }}>
                <Select aria-label={`Eenheid regel ${item.id}`}
                  style={{ width: "90%" }}
                  // onChange={(value) => handleChange(`${item.id}select`, value)}
                  isRequired
                   disabled
                   value="km"

                >

                  {/* <Option value="Km" disabled>{tNow("Km")}</Option> */}
                  {/* <Option value="Mile">{tNow("Mijl")}</Option> */}
                </Select>
              </td>
              <td data-label={tNow("Opmerking")}>
                <TextInput aria-label={`Opmerking regel ${item.id}`}
                  style={{ width: "100%" }}
                  name={`${item.id}remark`}
                  value={`${item.remark}`}
                  onChange={handleChangeremark}
                />
              </td>
              {/* <td>
                <TextInput
                  name={`${item.id}mileageRate`}
                  value={`${item.mileageRate}`}
                  onChange={handleChangemileageRate}
                  style={{ width: "50%" }}
                />
              </td> */}
              {/* <td>
                <Select
                  style={{ width: 120 }}
                  onSelect={(value) =>
                    handleCurrencyChange(value, `${item.id}curr`)
                  }
                >
                  {props.currencies.map((item) => {
                    return (
                      <Option value={item.currencyName}>
                        {item.currencyName}
                      </Option>
                    );
                  })}
                </Select>
              </td> */}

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
        style={{ float: "right" }}
        type="primary"
        onClick={handleSubmit}
        loading={props.updatingMileage} disabled={props.updatingMileage}
      >
        {/* Submit */}
           <FormattedMessage id="app.submit" defaultMessage="Submit" />
      </Button>
      {/* &nbsp; &nbsp; &nbsp;
      <Button
        style={{ float: "right", marginRight: "1%" }}
        type="primary"
        onClick={handleAddRowClick}
        loading={props.updatingMileage} disabled={props.updatingMileage}
      >
        {tNow("Regel toevoegen")}
      </Button> */}
    </div>
  );
}

const mapStateToProps = ({ mileage, auth }) => ({
//   addingMileage: mileage.addingMileage,
  userId: auth.userDetails.userId,
  currencies: auth.currencies,
  user: auth.userDetails,
  setEditingMileage:mileage.setEditingMileage,
  updatingMileage:mileage.updatingMileage,
  updatingMileageError:mileage.updatingMileageError,

});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
    //   addMileage,
    //   getMileageByUserId,
      getCurrency,
      updateMileage,
    },
    dispatch
  );
export default connect(mapStateToProps, mapDispatchToProps)(UpdateMileageForm);
