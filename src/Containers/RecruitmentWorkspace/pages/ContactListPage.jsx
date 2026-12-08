import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Empty, Input, Spin, Table, Tag } from "antd";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { getEntityId } from "../services/rdmRecruitmentApi";

import useT from "../../../Language/useT";
const resolveCustomer = (contact, customers) => {
  const customerId = contact.customerId || contact.accountId || contact.orgId;
  return customers.find((customer) => String(getEntityId(customer, ["customerId", "id"])) === String(customerId));
};

export default function ContactListPage() {
  const t = useT();
  const { data, loading, error } = useRecruitmentWorkspaceData();
  const [query, setQuery] = useState("");

  const contacts = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return data.contacts.filter((contact) => {
      const customer = resolveCustomer(contact, data.customers);
      const haystack = `${contact.fullName || ""} ${contact.email || contact.emailId || ""} ${contact.phone || contact.phoneNumber || ""} ${contact.designation || ""} ${contact.department || ""} ${customer?.name || ""}`.toLowerCase();
      return haystack.includes(needle);
    });
  }, [data.contacts, data.customers, query]);

  const columns = [
    {
      title: t("Contactpersoon"),
      render: (_, record) => {
        const contactId = getEntityId(record, ["contactId", "id"]);
        return <Link to={`/recruitment-workspace/contacts/${contactId}`}>{record.fullName || record.name || record.email || t("Contactpersoon")}</Link>;
      },
    },
    {
      title: t("Klant"),
      render: (_, record) => {
        const customer = resolveCustomer(record, data.customers);
        const customerId = getEntityId(customer, ["customerId", "id"]);
        return customerId ? <Link to={`/recruitment-workspace/customers/${customerId}`}>{customer?.name || t("Klant")}</Link> : record.customerName || "-";
      },
    },
    { title: t("E-mail"), render: (_, record) => record.email || record.emailId || "-" },
    { title: t("Telefoon"), render: (_, record) => record.phone || record.phoneNumber || record.mobileNumber || "-" },
    { title: t("Functie"), render: (_, record) => record.designation || record.designationType || record.roleType || "-" },
    { title: t("Afdeling"), render: (_, record) => record.department || record.departmentName || "-" },
    { title: t("Status"), render: (_, record) => <Tag>{record.status || t(record.liveInd === false ? "Inactief" : "Actief")}</Tag> },
  ];

  return (
    <WorkspaceLayout
      title={t("Contactpersonen")}
      subtitle={t("Beheer je contactpersonen en hun klantkoppelingen.")}
      actions={<Link to="/recruitment-workspace/customers/new"><Button type="primary" icon={<PlusOutlined />}>{t("Klant + contact")}</Button></Link>}
    >
      <section className="rw-panel">
        <Input className="rw-search-input" prefix={<SearchOutlined />} placeholder={t("Zoek contactpersoon, klant, e-mail of functie")} value={query} onChange={(event) => setQuery(event.target.value)} />
        {loading ? <Spin /> : error ? <div className="rw-error-state">{String(error)}</div> : contacts.length ? (
          <Table rowKey={(record) => getEntityId(record, ["contactId", "id"])} columns={columns} dataSource={contacts} pagination={{ pageSize: 10 }} />
        ) : <Empty description={t("Geen contactpersonen gevonden")} />}
      </section>
    </WorkspaceLayout>
  );
}
