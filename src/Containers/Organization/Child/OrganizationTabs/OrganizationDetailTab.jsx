import { useState } from "react";
import { Button, Tabs } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { handleEmailModal, handleWebsiteModal } from "../../../Settings/SettingsAction";
import AddEmailModal from "../Email/AddEmailModal";
import AddWebsiteModal from "../Website/AddWebsiteModal";
import EmailTable from "../Email/EmailTable";
import WebsiteTable from "../Website/WebsiteTable";
import useT from "../../../../Language/useT";

export default function OrganizationDetailTab() {
  const t = useT();
  const dispatch = useDispatch();
  const { addEmailModal, addWebsiteModal } = useSelector(state => state.settings);
  const [activeTab, setActiveTab] = useState("email");
  const openEmail = open => dispatch(handleEmailModal(open));
  const openWebsite = open => dispatch(handleWebsiteModal(open));
  const isEmail = activeTab === "email";

  return (
    <section className="rdm-org-channels">
      <h2>{t("Communicatiekanalen")}</h2>
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        items={[
          { key: "email", label: t("E-mail"), children: <EmailTable /> },
          { key: "website", label: t("Website"), children: <WebsiteTable /> },
        ]}
        tabBarExtraContent={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => isEmail ? openEmail(true) : openWebsite(true)}>
            {t(isEmail ? "E-mail toevoegen" : "Website toevoegen")}
          </Button>
        }
      />
      <AddEmailModal addEmailModal={addEmailModal} handleEmailModal={openEmail} />
      <AddWebsiteModal addWebsiteModal={addWebsiteModal} handleWebsiteModal={openWebsite} />
    </section>
  );
}
