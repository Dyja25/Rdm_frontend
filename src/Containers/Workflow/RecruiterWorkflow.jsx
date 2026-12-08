import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Alert,
  Button,
  Card,
  Col,
  Divider,
  Empty,
  Input,
  InputNumber,
  List,
  message,
  Radio,
  Row,
  Select,
  Space,
  Tag,
  Typography,
} from "antd";
import "./RecruiterWorkflow.css";

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

const STORAGE_KEY = "rdm-vacature-opportunity-one-screen-draft";

function today() {
  return new Date().toISOString().slice(0, 10);
}

function addMonths(dateString, months) {
  const date = new Date(dateString || today());
  date.setMonth(date.getMonth() + months);
  return date.toISOString().slice(0, 10);
}

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

const pipelineTemplates = [
  {
    id: "white-standard",
    category: "White",
    workflow: "RecruitPro Professional",
    recruitPro: "Professional",
    name: "White collar standaard",
    description: "Voor kantoor-, IT-, finance- en specialistische profielen.",
    stages: ["Longlist", "Submitted", "Interview", "Selected", "Onboarding", "Started"],
  },
  {
    id: "blue-operational",
    category: "Blue",
    workflow: "RecruitPro Operational",
    recruitPro: "Operational",
    name: "Blue collar operationeel",
    description: "Voor operationele profielen met snelle beschikbaarheid en praktische onboarding.",
    stages: ["Intake", "Submitted", "Client Check", "Selected", "Onboarding", "Started"],
  },
  {
    id: "contract-fast",
    category: "Contractor",
    workflow: "RecruitPro Fast Track",
    recruitPro: "Fast Track",
    name: "Contract fast track",
    description: "Kortere pipeline voor contractors, tijdelijke rollen en spoedaanvragen.",
    stages: ["Shortlist", "Submitted", "Interview", "Approved", "Onboarding", "Started"],
  },
];

const starterOpportunities = [
  {
    id: "opp-existing-1",
    opportunityName: "Chris Bouma",
    startDate: today(),
    endDate: today(),
    proposalAmount: "",
    currency: "EUR",
    description: "Bestaande opportunity uit voorbeeldflow.",
    assignedTo: "Selection Team",
    customer: "Chris Bouma",
    contact: "Christest Bouma",
  },
];

const emptyOpportunity = {
  opportunityName: "",
  startDate: today(),
  endDate: today(),
  proposalAmount: "",
  currency: "EUR",
  description: "",
  assignedTo: "",
  customer: "",
  contact: "",
};

const emptyVacancy = {
  requirementName: "",
  jobOrder: "",
  role: "",
  department: "",
  positions: 1,
  workPreference: "Hybrid",
  type: "Contractor",
  location: "",
  closeByDate: addMonths(today(), 1),
  availableDate: today(),
  billing: "",
  skills: "",
  description: "",
  pipelineId: "white-standard",
};

const emptyTalent = {
  name: "",
  email: "",
  phone: "",
  skills: "",
  cvName: "",
};

function getPipeline(pipelineId) {
  return pipelineTemplates.find((pipeline) => pipeline.id === pipelineId) || pipelineTemplates[0];
}

function getFirstStage(pipelineId) {
  return getPipeline(pipelineId).stages[0];
}

function getNextStage(pipelineId, currentStage) {
  const stages = getPipeline(pipelineId).stages;
  const index = stages.indexOf(currentStage);
  return stages[Math.min(index + 1, stages.length - 1)] || stages[0];
}

function getPreviousStage(pipelineId, currentStage) {
  const stages = getPipeline(pipelineId).stages;
  const index = stages.indexOf(currentStage);
  return stages[Math.max(index - 1, 0)] || stages[0];
}

function FieldLabel({ children, required }) {
  return (
    <label className="rdm-flow-label">
      {children}
      {required && <span>*</span>}
    </label>
  );
}

function MetricCard({ value, label }) {
  return (
    <div className="rdm-flow-metric-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function getOpportunityLabel(opportunity) {
  if (!opportunity) return "Onbekende opportunity";
  const customer = opportunity.customer ? ` · ${opportunity.customer}` : "";
  return `${opportunity.opportunityName || "Naamloos"}${customer}`;
}

function OpportunityFields({ opportunity, setOpportunity }) {
  const update = (key, value) => setOpportunity((current) => ({ ...current, [key]: value }));

  return (
    <div className="rdm-flow-form-grid">
      <div>
        <FieldLabel required>Name</FieldLabel>
        <Input
          placeholder="Bijv. IT uitbreiding klant X"
          value={opportunity.opportunityName}
          onChange={(event) => update("opportunityName", event.target.value)}
        />
      </div>
      <div>
        <FieldLabel>Assigned To</FieldLabel>
        <Input
          placeholder="Bijv. recruiter / sales"
          value={opportunity.assignedTo}
          onChange={(event) => update("assignedTo", event.target.value)}
        />
      </div>
      <div>
        <FieldLabel>Start Date</FieldLabel>
        <Input
          type="date"
          value={opportunity.startDate}
          onChange={(event) => update("startDate", event.target.value)}
        />
      </div>
      <div>
        <FieldLabel>End Date</FieldLabel>
        <Input
          type="date"
          value={opportunity.endDate}
          onChange={(event) => update("endDate", event.target.value)}
        />
      </div>
      <div>
        <FieldLabel>Proposal Amount</FieldLabel>
        <Input
          placeholder="Bijv. 25000"
          value={opportunity.proposalAmount}
          onChange={(event) => update("proposalAmount", event.target.value)}
        />
      </div>
      <div>
        <FieldLabel>Currency</FieldLabel>
        <Select
          value={opportunity.currency}
          onChange={(value) => update("currency", value)}
          options={["EUR", "USD", "GBP"].map((value) => ({ value, label: value }))}
        />
      </div>
      <div>
        <FieldLabel required>Customer</FieldLabel>
        <Input
          placeholder="Bijv. Chris Bouma"
          value={opportunity.customer}
          onChange={(event) => update("customer", event.target.value)}
        />
      </div>
      <div>
        <FieldLabel required>Contact</FieldLabel>
        <Input
          placeholder="Bijv. Christest Bouma"
          value={opportunity.contact}
          onChange={(event) => update("contact", event.target.value)}
        />
      </div>
      <div className="rdm-flow-grid-full">
        <FieldLabel>Description</FieldLabel>
        <TextArea
          rows={3}
          placeholder="Context, intake, afspraken of toelichting vanuit de klant."
          value={opportunity.description}
          onChange={(event) => update("description", event.target.value)}
        />
      </div>
    </div>
  );
}

function VacancyFields({ vacancy, setVacancy }) {
  const update = (key, value) => setVacancy((current) => ({ ...current, [key]: value }));
  const pipeline = getPipeline(vacancy.pipelineId);

  return (
    <div className="rdm-flow-form-grid">
      <div>
        <FieldLabel required>Vacaturenaam</FieldLabel>
        <Input
          placeholder="Bijv. Java Developer"
          value={vacancy.requirementName}
          onChange={(event) => update("requirementName", event.target.value)}
        />
      </div>
      <div>
        <FieldLabel>Job ID</FieldLabel>
        <Input
          placeholder="Bijv. JOB-2026-001"
          value={vacancy.jobOrder}
          onChange={(event) => update("jobOrder", event.target.value)}
        />
      </div>
      <div>
        <FieldLabel required>Rol</FieldLabel>
        <Input
          placeholder="Bijv. Backend Developer"
          value={vacancy.role}
          onChange={(event) => update("role", event.target.value)}
        />
      </div>
      <div>
        <FieldLabel>Afdeling</FieldLabel>
        <Input
          placeholder="Bijv. IT / Finance / Operations"
          value={vacancy.department}
          onChange={(event) => update("department", event.target.value)}
        />
      </div>
      <div>
        <FieldLabel>Aantal posities</FieldLabel>
        <InputNumber
          min={1}
          max={99}
          value={vacancy.positions}
          onChange={(value) => update("positions", value || 1)}
          style={{ width: "100%" }}
        />
      </div>
      <div>
        <FieldLabel>Werkvoorkeur</FieldLabel>
        <Select
          value={vacancy.workPreference}
          onChange={(value) => update("workPreference", value)}
          options={["Remote", "Hybrid", "Office"].map((value) => ({ value, label: value }))}
        />
      </div>
      <div>
        <FieldLabel>Type</FieldLabel>
        <Select
          value={vacancy.type}
          onChange={(value) => update("type", value)}
          options={["Contractor", "Permanent", "Temporary"].map((value) => ({ value, label: value }))}
        />
      </div>
      <div>
        <FieldLabel>Locatie</FieldLabel>
        <Input
          placeholder="Bijv. Utrecht"
          value={vacancy.location}
          onChange={(event) => update("location", event.target.value)}
        />
      </div>
      <div>
        <FieldLabel>Close By Date</FieldLabel>
        <Input
          type="date"
          value={vacancy.closeByDate}
          onChange={(event) => update("closeByDate", event.target.value)}
        />
      </div>
      <div>
        <FieldLabel>Available Date</FieldLabel>
        <Input
          type="date"
          value={vacancy.availableDate}
          onChange={(event) => update("availableDate", event.target.value)}
        />
      </div>
      <div>
        <FieldLabel>Billing / tarief</FieldLabel>
        <Input
          placeholder="Bijv. 85 p/u of salarisrange"
          value={vacancy.billing}
          onChange={(event) => update("billing", event.target.value)}
        />
      </div>
      <div>
        <FieldLabel>Pipeline</FieldLabel>
        <Select
          value={vacancy.pipelineId}
          onChange={(value) => update("pipelineId", value)}
          options={pipelineTemplates.map((template) => ({
            value: template.id,
            label: `${template.name} — ${template.workflow}`,
          }))}
        />
      </div>
      <div className="rdm-flow-grid-full">
        <div className="rdm-flow-pipeline-preview">
          <div>
            <Text strong>{pipeline.workflow}</Text>
            <p>{pipeline.description}</p>
          </div>
          <Space wrap>
            <Tag color="purple">Category: {pipeline.category}</Tag>
            <Tag color="blue">RecruitPro: {pipeline.recruitPro}</Tag>
            {pipeline.stages.map((stage) => <Tag key={stage}>{stage}</Tag>)}
          </Space>
        </div>
      </div>
      <div className="rdm-flow-grid-full">
        <FieldLabel>Skills</FieldLabel>
        <Input
          placeholder="Bijv. Java, Spring, SQL"
          value={vacancy.skills}
          onChange={(event) => update("skills", event.target.value)}
        />
      </div>
      <div className="rdm-flow-grid-full">
        <FieldLabel>Vacatureomschrijving</FieldLabel>
        <TextArea
          rows={3}
          placeholder="Korte omschrijving van de vacature, rol en gewenste kandidaat."
          value={vacancy.description}
          onChange={(event) => update("description", event.target.value)}
        />
      </div>
    </div>
  );
}

function VacancyCreatePanel({
  opportunityMode,
  setOpportunityMode,
  opportunities,
  selectedOpportunityId,
  setSelectedOpportunityId,
  newOpportunity,
  setNewOpportunity,
  vacancyDraft,
  setVacancyDraft,
  addVacancy,
}) {
  return (
    <Card className="rdm-flow-card" bordered={false}>
      <div className="rdm-flow-screen-header">
        <div>
          <Text className="rdm-flow-eyebrow">Één scherm</Text>
          <Title level={3}>Nieuwe vacature aanmaken</Title>
          <Paragraph>
            De recruiter kan direct een vacature aanmaken en daarbij kiezen: koppel aan een bestaande Opportunity of maak
            op hetzelfde scherm een nieuwe Opportunity aan. Dit is dezelfde gedachte als klant + contact in één flow.
          </Paragraph>
        </div>
        <Tag color="green">Opportunity + Requirement</Tag>
      </div>

      <Alert
        className="rdm-flow-alert"
        type="info"
        showIcon
        message="Nieuwe werking"
        description="Je maakt niet eerst apart een Opportunity en daarna apart een Requirement. Bij het opslaan van de vacature kiest de gebruiker bovenaan of er een nieuwe Opportunity moet worden aangemaakt of dat een bestaande Opportunity gebruikt wordt."
      />

      <div className="rdm-flow-choice-bar">
        <Text strong>Opportunity voor deze vacature</Text>
        <Radio.Group value={opportunityMode} onChange={(event) => setOpportunityMode(event.target.value)}>
          <Radio.Button value="existing">Bestaande Opportunity kiezen</Radio.Button>
          <Radio.Button value="new">Nieuwe Opportunity maken</Radio.Button>
        </Radio.Group>
      </div>

      {opportunityMode === "existing" ? (
        <div className="rdm-flow-form-panel rdm-flow-section-gap">
          <Title level={5}>Bestaande Opportunity</Title>
          <FieldLabel required>Opportunity</FieldLabel>
          <Select
            value={selectedOpportunityId}
            onChange={setSelectedOpportunityId}
            placeholder="Selecteer bestaande Opportunity"
            options={opportunities.map((opportunity) => ({
              value: opportunity.id,
              label: getOpportunityLabel(opportunity),
            }))}
          />
          {opportunities.length === 0 && (
            <Alert
              type="warning"
              showIcon
              message="Nog geen bestaande opportunities beschikbaar."
              description="Kies Nieuwe Opportunity maken om de vacature direct onder een nieuwe Opportunity op te slaan."
            />
          )}
        </div>
      ) : (
        <div className="rdm-flow-form-panel rdm-flow-section-gap">
          <Title level={5}>Nieuwe Opportunity</Title>
          <OpportunityFields opportunity={newOpportunity} setOpportunity={setNewOpportunity} />
        </div>
      )}

      <div className="rdm-flow-form-panel rdm-flow-section-gap">
        <Title level={5}>Vacature / Requirement</Title>
        <VacancyFields vacancy={vacancyDraft} setVacancy={setVacancyDraft} />
      </div>

      <div className="rdm-flow-submit-row">
        <Space wrap>
          <Button type="primary" size="large" onClick={addVacancy}>
            Vacature opslaan
          </Button>
          <Text type="secondary">
            Conceptlaag: maakt lokaal een Opportunity + Requirement-relatie aan zonder bestaande RDM-schermen te wijzigen.
          </Text>
        </Space>
      </div>
    </Card>
  );
}

function OverviewPanel({ opportunities, vacancies, removeVacancy }) {
  const totalPositions = vacancies.reduce((total, vacancy) => total + Number(vacancy.positions || 0), 0);

  return (
    <Card className="rdm-flow-card" bordered={false}>
      <div className="rdm-flow-screen-header">
        <div>
          <Text className="rdm-flow-eyebrow">Overzicht</Text>
          <Title level={3}>Opportunities met vacatures</Title>
          <Paragraph>
            Hier zie je direct welke vacatures onder welke Opportunity vallen. Eén Opportunity kan dus meerdere vacatures hebben.
          </Paragraph>
        </div>
        <Space wrap>
          <Tag>{opportunities.length} opportunities</Tag>
          <Tag>{vacancies.length} vacatures</Tag>
          <Tag>{totalPositions} posities</Tag>
        </Space>
      </div>

      <div className="rdm-flow-summary-grid rdm-flow-summary-grid-wide">
        <MetricCard value={opportunities.length} label="Opportunities" />
        <MetricCard value={vacancies.length} label="Vacatures" />
        <MetricCard value={totalPositions} label="Open posities" />
        <MetricCard value="1" label="Scherm voor aanmaak" />
      </div>

      <Divider />
      {opportunities.length === 0 ? (
        <Empty description="Nog geen Opportunity beschikbaar" />
      ) : (
        opportunities.map((opportunity) => {
          const opportunityVacancies = vacancies.filter((vacancy) => vacancy.opportunityId === opportunity.id);
          return (
            <div className="rdm-flow-opportunity-card" key={opportunity.id}>
              <div className="rdm-flow-opportunity-header">
                <div>
                  <strong>{opportunity.opportunityName || "Naamloze Opportunity"}</strong>
                  <span>{opportunity.customer || "Geen klant"} · {opportunity.contact || "Geen contact"}</span>
                </div>
                <Tag color="blue">{opportunityVacancies.length} vacature(s)</Tag>
              </div>

              {opportunityVacancies.length === 0 ? (
                <div className="rdm-kanban-empty">Nog geen vacatures gekoppeld.</div>
              ) : (
                <List
                  dataSource={opportunityVacancies}
                  renderItem={(vacancy) => {
                    const pipeline = getPipeline(vacancy.pipelineId);
                    return (
                      <List.Item
                        actions={[
                          <Button key="remove" danger type="link" onClick={() => removeVacancy(vacancy.id)}>
                            Verwijderen
                          </Button>,
                        ]}
                      >
                        <List.Item.Meta
                          title={<span>{vacancy.requirementName} <Tag>{vacancy.positions} posities</Tag></span>}
                          description={`${vacancy.role || "Geen rol"} · ${vacancy.location || "Geen locatie"} · ${pipeline.workflow}`}
                        />
                      </List.Item>
                    );
                  }}
                />
              )}
            </div>
          );
        })
      )}
    </Card>
  );
}

function TalentPanel({ vacancies, talents, setTalents, messageApi }) {
  const [selectedVacancyId, setSelectedVacancyId] = useState(vacancies[0]?.id || "");
  const [draft, setDraft] = useState(emptyTalent);

  const activeVacancy = vacancies.find((vacancy) => vacancy.id === selectedVacancyId) || vacancies[0];
  const vacancyTalents = talents.filter((talent) => talent.vacancyId === activeVacancy?.id);

  const updateDraft = (key, value) => setDraft((current) => ({ ...current, [key]: value }));

  const addTalent = () => {
    if (!activeVacancy) {
      messageApi.warning("Maak eerst een vacature aan voordat je talent kunt voorstellen.");
      return;
    }

    if (!draft.name) {
      messageApi.warning("Vul minimaal de naam van het talent in.");
      return;
    }

    setTalents((current) => [
      ...current,
      {
        ...draft,
        id: createId("talent"),
        vacancyId: activeVacancy.id,
        stage: getFirstStage(activeVacancy.pipelineId),
      },
    ]);
    setDraft(emptyTalent);
    messageApi.success("Talent toegevoegd aan de vacature.");
  };

  const removeTalent = (talentId) => {
    setTalents((current) => current.filter((talent) => talent.id !== talentId));
    messageApi.success("Talent verwijderd uit de vacature.");
  };

  return (
    <Card className="rdm-flow-card" bordered={false}>
      <div className="rdm-flow-screen-header">
        <div>
          <Text className="rdm-flow-eyebrow">Talent toevoegen</Text>
          <Title level={3}>Talent toevoegen vanuit vacature</Title>
          <Paragraph>
            De recruiter hoeft niet via een los koppelscherm te werken. Selecteer de vacature en voeg direct talent toe.
          </Paragraph>
        </div>
        <Tag color="purple">Recruiter-first</Tag>
      </div>

      {vacancies.length === 0 ? (
        <Alert type="warning" showIcon message="Maak eerst een vacature aan." />
      ) : (
        <Row gutter={[16, 16]}>
          <Col xs={24} lg={10}>
            <div className="rdm-flow-form-panel">
              <FieldLabel required>Kies vacature</FieldLabel>
              <Select
                value={activeVacancy?.id}
                onChange={setSelectedVacancyId}
                options={vacancies.map((vacancy) => ({ value: vacancy.id, label: vacancy.requirementName }))}
              />

              <Divider />
              <Title level={5}>Talent snel toevoegen</Title>
              <FieldLabel required>Naam</FieldLabel>
              <Input
                placeholder="Bijv. Nora Bakker"
                value={draft.name}
                onChange={(event) => updateDraft("name", event.target.value)}
              />
              <FieldLabel>E-mail</FieldLabel>
              <Input
                placeholder="nora@email.nl"
                value={draft.email}
                onChange={(event) => updateDraft("email", event.target.value)}
              />
              <FieldLabel>Telefoon</FieldLabel>
              <Input
                placeholder="+31 6 12345678"
                value={draft.phone}
                onChange={(event) => updateDraft("phone", event.target.value)}
              />
              <FieldLabel>Skills</FieldLabel>
              <Input
                placeholder="Java, Spring, SQL"
                value={draft.skills}
                onChange={(event) => updateDraft("skills", event.target.value)}
              />
              <FieldLabel>CV bestandsnaam</FieldLabel>
              <Input
                placeholder="nora-bakker-cv.pdf"
                value={draft.cvName}
                onChange={(event) => updateDraft("cvName", event.target.value)}
              />
              <Button type="primary" block onClick={addTalent}>
                + Talent voorstellen op vacature
              </Button>
            </div>
          </Col>

          <Col xs={24} lg={14}>
            <div className="rdm-flow-list-panel">
              <Title level={5}>{activeVacancy?.requirementName}</Title>
              <Text type="secondary">{vacancyTalents.length} talent(en) gekoppeld aan deze vacature.</Text>
              <Divider />
              {vacancyTalents.length === 0 ? (
                <Empty description="Nog geen talent gekoppeld" />
              ) : (
                <List
                  dataSource={vacancyTalents}
                  renderItem={(talent) => (
                    <List.Item
                      actions={[
                        <Button key="remove" type="link" danger onClick={() => removeTalent(talent.id)}>
                          Verwijderen
                        </Button>,
                      ]}
                    >
                      <List.Item.Meta
                        title={<span>{talent.name} <Tag>{talent.stage}</Tag></span>}
                        description={`${talent.skills || "Geen skills"} · ${talent.email || "Geen e-mail"} · ${talent.cvName || "Geen CV"}`}
                      />
                    </List.Item>
                  )}
                />
              )}
            </div>
          </Col>
        </Row>
      )}
    </Card>
  );
}

function KanbanPanel({ vacancies, talents, setTalents }) {
  const [selectedVacancyId, setSelectedVacancyId] = useState(vacancies[0]?.id || "");
  const activeVacancy = vacancies.find((vacancy) => vacancy.id === selectedVacancyId) || vacancies[0];
  const pipeline = getPipeline(activeVacancy?.pipelineId);
  const vacancyTalents = talents.filter((talent) => talent.vacancyId === activeVacancy?.id);

  const moveTalent = (talentId, nextStage) => {
    setTalents((current) => current.map((talent) => (talent.id === talentId ? { ...talent, stage: nextStage } : talent)));
  };

  return (
    <Card className="rdm-flow-card" bordered={false}>
      <div className="rdm-flow-screen-header">
        <div>
          <Text className="rdm-flow-eyebrow">Pipeline</Text>
          <Title level={3}>Kanban op basis van RecruitPro / workflow</Title>
          <Paragraph>
            Category, Workflow en RecruitPro bepalen samen welke pipeline de recruiter ziet.
          </Paragraph>
        </div>
        <Tag color="blue">Bestaande pipeline zichtbaar maken</Tag>
      </div>

      {vacancies.length === 0 ? (
        <Alert type="warning" showIcon message="Maak eerst een vacature en voeg eventueel talent toe." />
      ) : (
        <>
          <div className="rdm-kanban-toolbar">
            <div>
              <FieldLabel>Kies vacature</FieldLabel>
              <Select
                value={activeVacancy?.id}
                onChange={setSelectedVacancyId}
                options={vacancies.map((vacancy) => ({ value: vacancy.id, label: vacancy.requirementName }))}
                style={{ minWidth: 260 }}
              />
            </div>
            <div className="rdm-kanban-pipeline-info">
              <Tag color="purple">{pipeline.category}</Tag>
              <strong>{pipeline.workflow}</strong>
            </div>
          </div>

          <div className="rdm-kanban-board">
            {pipeline.stages.map((stage) => {
              const stageTalents = vacancyTalents.filter((talent) => talent.stage === stage);
              return (
                <div className="rdm-kanban-column" key={stage}>
                  <div className="rdm-kanban-column-header">
                    <strong>{stage}</strong>
                    <Tag>{stageTalents.length}</Tag>
                  </div>
                  {stageTalents.length === 0 ? (
                    <div className="rdm-kanban-empty">Geen talent</div>
                  ) : (
                    stageTalents.map((talent) => (
                      <div className="rdm-kanban-card" key={talent.id}>
                        <strong>{talent.name}</strong>
                        <span>{talent.skills || "Geen skills ingevuld"}</span>
                        <div className="rdm-kanban-card-actions">
                          <Button
                            size="small"
                            disabled={pipeline.stages.indexOf(stage) === 0}
                            onClick={() => moveTalent(talent.id, getPreviousStage(activeVacancy.pipelineId, stage))}
                          >
                            Terug
                          </Button>
                          <Button
                            size="small"
                            type="primary"
                            disabled={pipeline.stages.indexOf(stage) === pipeline.stages.length - 1}
                            onClick={() => moveTalent(talent.id, getNextStage(activeVacancy.pipelineId, stage))}
                          >
                            Volgende
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </Card>
  );
}

function ImplementationNotes() {
  return (
    <Card className="rdm-flow-card" bordered={false}>
      <Title level={4}>Wat is hier bewust aangepast?</Title>
      <div className="rdm-flow-notes-grid">
        <div>
          <span>1</span>
          <strong>Vacature als startpunt</strong>
          <p>De recruiter start bij Nieuwe vacature, niet bij een los Opportunity-scherm.</p>
        </div>
        <div>
          <span>2</span>
          <strong>Opportunitykeuze in hetzelfde scherm</strong>
          <p>Bij vacature-aanmaak kies je een bestaande Opportunity of maak je direct een nieuwe aan.</p>
        </div>
        <div>
          <span>3</span>
          <strong>Meerdere vacatures mogelijk</strong>
          <p>Eén Opportunity kan meerdere vacatures bevatten, zonder extra losse schermflow.</p>
        </div>
        <div>
          <span>4</span>
          <strong>Pipeline zichtbaar</strong>
          <p>Category, Workflow en RecruitPro worden als pipeline gepresenteerd.</p>
        </div>
      </div>
    </Card>
  );
}

function RecruiterWorkflow() {
  const [messageApi, contextHolder] = message.useMessage();
  const [opportunityMode, setOpportunityMode] = useState("existing");
  const [opportunities, setOpportunities] = useState(starterOpportunities);
  const [selectedOpportunityId, setSelectedOpportunityId] = useState(starterOpportunities[0]?.id || "");
  const [newOpportunity, setNewOpportunity] = useState(emptyOpportunity);
  const [vacancyDraft, setVacancyDraft] = useState(emptyVacancy);
  const [vacancies, setVacancies] = useState([]);
  const [talents, setTalents] = useState([]);

  const totalPositions = useMemo(
    () => vacancies.reduce((total, vacancy) => total + Number(vacancy.positions || 0), 0),
    [vacancies]
  );

  const validateOpportunity = () => {
    if (opportunityMode === "existing") {
      if (!selectedOpportunityId) {
        messageApi.warning("Kies eerst een bestaande Opportunity of maak een nieuwe Opportunity aan.");
        return false;
      }
      return true;
    }

    if (!newOpportunity.opportunityName || !newOpportunity.customer || !newOpportunity.contact) {
      messageApi.warning("Vul bij de nieuwe Opportunity minimaal Name, Customer en Contact in.");
      return false;
    }

    return true;
  };

  const addVacancy = () => {
    if (!validateOpportunity()) return;

    if (!vacancyDraft.requirementName || !vacancyDraft.role) {
      messageApi.warning("Vul minimaal vacaturenaam en rol in.");
      return;
    }

    let opportunityId = selectedOpportunityId;
    let opportunityLabel = "";

    if (opportunityMode === "new") {
      opportunityId = createId("opp");
      const createdOpportunity = { ...newOpportunity, id: opportunityId };
      setOpportunities((current) => [...current, createdOpportunity]);
      setSelectedOpportunityId(opportunityId);
      opportunityLabel = createdOpportunity.opportunityName;
      setNewOpportunity(emptyOpportunity);
      setOpportunityMode("existing");
    } else {
      const existingOpportunity = opportunities.find((opportunity) => opportunity.id === selectedOpportunityId);
      opportunityLabel = existingOpportunity?.opportunityName || "bestaande Opportunity";
    }

    setVacancies((current) => [
      ...current,
      {
        ...vacancyDraft,
        id: createId("vacancy"),
        opportunityId,
        positions: Number(vacancyDraft.positions || 1),
      },
    ]);
    setVacancyDraft(emptyVacancy);
    messageApi.success(`Vacature gekoppeld aan ${opportunityLabel}.`);
  };

  const removeVacancy = (vacancyId) => {
    setVacancies((current) => current.filter((vacancy) => vacancy.id !== vacancyId));
    setTalents((current) => current.filter((talent) => talent.vacancyId !== vacancyId));
    messageApi.success("Vacature verwijderd uit het concept.");
  };

  const saveDraft = () => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ opportunities, selectedOpportunityId, vacancies, talents })
    );
    messageApi.success("Concept lokaal opgeslagen.");
  };

  const loadDraft = () => {
    const savedDraft = localStorage.getItem(STORAGE_KEY);
    if (!savedDraft) {
      messageApi.info("Er is nog geen lokaal concept opgeslagen.");
      return;
    }

    try {
      const parsedDraft = JSON.parse(savedDraft);
      setOpportunities(parsedDraft.opportunities || starterOpportunities);
      setSelectedOpportunityId(parsedDraft.selectedOpportunityId || parsedDraft.opportunities?.[0]?.id || "");
      setVacancies(parsedDraft.vacancies || []);
      setTalents(parsedDraft.talents || []);
      messageApi.success("Concept geladen.");
    } catch (error) {
      messageApi.error("Concept kon niet worden geladen.");
    }
  };

  const resetDraft = () => {
    setOpportunityMode("existing");
    setOpportunities(starterOpportunities);
    setSelectedOpportunityId(starterOpportunities[0]?.id || "");
    setNewOpportunity(emptyOpportunity);
    setVacancyDraft(emptyVacancy);
    setVacancies([]);
    setTalents([]);
    localStorage.removeItem(STORAGE_KEY);
    messageApi.success("Concept gereset.");
  };

  return (
    <div className="rdm-flow-page">
      {contextHolder}
      <div className="rdm-flow-hero">
        <div>
          <Text className="rdm-flow-eyebrow">RDM workflow voorstel</Text>
          <Title level={1}>Vacature aanmaken met Opportunity-keuze</Title>
          <Paragraph>
            Eén scherm waarin de recruiter een vacature aanmaakt en direct bepaalt of deze onder een bestaande Opportunity
            valt of dat er meteen een nieuwe Opportunity moet worden aangemaakt.
          </Paragraph>
          <Space wrap>
            <Tag color="blue">/workflow</Tag>
            <Tag color="green">1 scherm</Tag>
            <Tag color="purple">Opportunity + Requirement</Tag>
            <Tag color="orange">Pipeline = Category + Workflow + RecruitPro</Tag>
          </Space>
        </div>
        <div className="rdm-flow-hero-actions">
          <Button onClick={loadDraft}>Laad concept</Button>
          <Button onClick={saveDraft} type="primary">Sla concept op</Button>
          <Button onClick={resetDraft} danger>Reset</Button>
        </div>
      </div>

      <div className="rdm-flow-kpi-row">
        <MetricCard value={opportunities.length} label="Opportunities" />
        <MetricCard value={vacancies.length} label="Vacatures" />
        <MetricCard value={totalPositions} label="Open posities" />
        <MetricCard value={talents.length} label="Talenten voorgesteld" />
      </div>

      <VacancyCreatePanel
        opportunityMode={opportunityMode}
        setOpportunityMode={setOpportunityMode}
        opportunities={opportunities}
        selectedOpportunityId={selectedOpportunityId}
        setSelectedOpportunityId={setSelectedOpportunityId}
        newOpportunity={newOpportunity}
        setNewOpportunity={setNewOpportunity}
        vacancyDraft={vacancyDraft}
        setVacancyDraft={setVacancyDraft}
        addVacancy={addVacancy}
      />

      <OverviewPanel opportunities={opportunities} vacancies={vacancies} removeVacancy={removeVacancy} />
      <TalentPanel vacancies={vacancies} talents={talents} setTalents={setTalents} messageApi={messageApi} />
      <KanbanPanel vacancies={vacancies} talents={talents} setTalents={setTalents} />

      <Divider />
      <ImplementationNotes />

      <Card className="rdm-flow-card" bordered={false}>
        <Text type="secondary">
          Bestaande RDM-schermen blijven bereikbaar: <Link to="/opportunity">Opportunity</Link>,{" "}
          <Link to="/requirement">Requirement</Link>, <Link to="/candidate">Talent</Link>.
        </Text>
      </Card>
    </div>
  );
}

export default RecruiterWorkflow;
