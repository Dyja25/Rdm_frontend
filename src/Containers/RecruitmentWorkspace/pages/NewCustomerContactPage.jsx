import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Form, Input, Select, Spin, message } from "antd";
import { SaveOutlined } from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { getEntityId, rdmRecruitmentApi } from "../services/rdmRecruitmentApi";
import { departmentOptions, roleOptions } from "../services/workspaceUi";

import useT from "../../../Language/useT";
export default function NewCustomerContactPage() {
  const t = useT();
  const navigate = useNavigate();
  const { data, loading, error, context, refresh } = useRecruitmentWorkspaceData();
  const [submitting, setSubmitting] = useState(false);
  const options = useMemo(() => ({ departments: departmentOptions(data.departments), roles: roleOptions(data.roles) }), [data]);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      const customerPayload = {
        name: values.companyName,
        customerName: values.companyName,
        website: values.website,
        email: values.companyEmail,
        phoneNo: values.companyPhone,
        phoneNumber: values.companyPhone,
        sectorId: values.sectorId,
        vatNo: values.vatNo,
        userId: context.userId,
        organizationId: context.organizationId,
        address: [{ address1: values.address || "", city: values.city || "", country: values.country || context.countryName || "" }],
      };
      const createdCustomer = await rdmRecruitmentApi.createCustomer(customerPayload);
      const customerId = getEntityId(createdCustomer, ["customerId", "id"]) || (typeof createdCustomer === "string" ? createdCustomer : null);
      if (!customerId) throw new Error("Customer is aangemaakt, maar er kwam geen customerId terug uit de backend response.");

      const contactPayload = {
        firstName: values.firstName,
        middleName: values.middleName || "",
        lastName: values.lastName,
        emailId: values.contactEmail,
        mobileNo: values.contactPhone,
        phoneNumber: values.contactPhone,
        linkedin_public_url: values.linkedIn,
        designation: values.designation,
        departmentId: values.departmentId,
        customerId,
        userId: context.userId,
        organizationId: context.organizationId,
      };
      try {
        await rdmRecruitmentApi.createCustomerContact(contactPayload, context);
        message.success(t("Klant en contactpersoon zijn opgeslagen."));
      } catch {
        message.warning(t("De klant is opgeslagen, maar de contactpersoon kon niet worden gekoppeld. Open de klant om dit opnieuw te proberen."));
        await refresh();
        navigate(`/recruitment-workspace/customers/${customerId}`);
        return;
      }
      await refresh();
      navigate("/recruitment-workspace/vacatures/new");
    } catch (err) {
      const errorMessage = err?.response?.data?.message || err?.response?.data || err?.message || t("Klant/contact opslaan mislukt.");
      message.error(typeof errorMessage === "string" ? errorMessage : t("Klant opslaan mislukt. Controleer de ingevulde gegevens en probeer opnieuw."));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <WorkspaceLayout title={t("Nieuwe klant + contact")} subtitle={t("Maak een klant aan en koppel de primaire contactpersoon.")}>
      {loading ? <Spin /> : error ? <div className="rw-error-state">{String(error)}</div> : (
        <section className="rw-panel">
          <Form className="rdm-customer-create-form" layout="vertical" onFinish={handleSubmit}>
            <div className="rw-two-column-form">
              <div>
                <h2>{t("Bedrijfsgegevens")}</h2>
                <Form.Item label={t("Bedrijfsnaam")} name="companyName" rules={[{ required: true, whitespace: true, message: "Vul de bedrijfsnaam in." }]}><Input /></Form.Item>
                <Form.Item label={t("Website")} name="website"><Input /></Form.Item>
                <div className="rw-form-grid two">
                  <Form.Item label={t("E-mail")} name="companyEmail" rules={[{ type: "email", message: "Vul een geldig e-mailadres in." }]}><Input /></Form.Item>
                  <Form.Item label={t("Telefoon")} name="companyPhone"><Input /></Form.Item>
                </div>
                <Form.Item label={t("Btw-nummer")} name="vatNo"><Input /></Form.Item>
                <Form.Item label={t("Adres")} name="address"><Input /></Form.Item>
                <Form.Item label={t("Plaats")} name="city"><Input /></Form.Item>
              </div>
              <div>
                <h2>{t("Eerste contactpersoon")}</h2>
                <div className="rw-form-grid two">
                  <Form.Item label={t("Voornaam")} name="firstName" rules={[{ required: true }]}><Input /></Form.Item>
                  <Form.Item label={t("Achternaam")} name="lastName" rules={[{ required: true }]}><Input /></Form.Item>
                </div>
                <Form.Item label={t("E-mail")} name="contactEmail" rules={[{ type: "email" }]}><Input /></Form.Item>
                <Form.Item label={t("Telefoon / mobiel")} name="contactPhone"><Input /></Form.Item>
                <Form.Item label={t("Afdeling")} name="departmentId"><Select showSearch optionFilterProp="label" options={options.departments} /></Form.Item>
                <Form.Item label={t("Functie")} name="designation"><Select showSearch optionFilterProp="label" options={options.roles} /></Form.Item>
                <Form.Item label={t("LinkedIn")} name="linkedIn"><Input /></Form.Item>
              </div>
            </div>
            <div className="rw-sticky-actions inline">
              <Button onClick={() => navigate("/recruitment-workspace/dashboard")}>{t("Annuleren")}</Button>
              <Button type="primary" htmlType="submit" icon={<SaveOutlined />} loading={submitting}>{t("Opslaan")}</Button>
            </div>
          </Form>
        </section>
      )}
    </WorkspaceLayout>
  );
}
