import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button, Empty, Input, Spin, Table } from "antd";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import WorkspaceLayout from "../components/WorkspaceLayout";
import useRecruitmentWorkspaceData from "../services/useRecruitmentWorkspaceData";
import { getEntityId } from "../services/rdmRecruitmentApi";

import useT from "../../../Language/useT";
export default function CustomerListPage() {
  const t = useT();
  const { data, loading, error } = useRecruitmentWorkspaceData();
  const [query, setQuery] = useState("");
  const customers = useMemo(() => {
    const needle = query.toLowerCase();
    return data.customers.filter((customer) => `${customer.name || ""} ${customer.email || ""} ${customer.phone || ""}`.toLowerCase().includes(needle));
  }, [data.customers, query]);

  const columns = [
    { title: t("Klant"), dataIndex: "name", render: (text, record) => <Link to={`/recruitment-workspace/customers/${getEntityId(record, ["customerId", "id"])}`}>{text || t("Klant")}</Link> },
    { title: t("E-mail"), dataIndex: "email", render: (value) => value || "-" },
    { title: t("Telefoon"), dataIndex: "phone", render: (value) => value || "-" },
    { title: t("Sector"), dataIndex: "sector", render: (value) => value || "-" },
  ];

  return (
    <WorkspaceLayout title={t("Klanten")} subtitle={t("Je klanten en hun gegevens op één plek.")} actions={<Link to="/recruitment-workspace/customers/new"><Button type="primary" icon={<PlusOutlined />}>{t("Klant + contact")}</Button></Link>}>
      <section className="rw-panel">
        <Input className="rw-search-input" prefix={<SearchOutlined />} placeholder={t("Zoek klant")} value={query} onChange={(event) => setQuery(event.target.value)} />
        {loading ? <Spin /> : error ? <div className="rw-error-state">{String(error)}</div> : customers.length ? <Table rowKey={(record) => getEntityId(record, ["customerId", "id"])} columns={columns} dataSource={customers} pagination={{ pageSize: 10 }} /> : <Empty description={t("Geen klanten gevonden")} />}
      </section>
    </WorkspaceLayout>
  );
}
