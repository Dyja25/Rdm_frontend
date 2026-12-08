import PageHeader from "../../Components/UI/Patterns/PageHeader";
import { Alert, Button } from "antd";
import { Component, lazy, Suspense } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import { BundleLoader } from "../../Components/Placeholder";
import { MainWrapper, FlexContainer } from "../../Components/UI/Layout";
import { getOrganizationDetails } from "../Auth/AuthAction";

import { tNow } from "../../Language/useT";
const OrganizationDetailLeft = lazy(() =>
  import("./Child/OrganizationDetailLeft.jsx")
);
const OrganizationDetailRight = lazy(() =>
  import("./Child/OrganizationDetailRight.jsx")
);

class Organization extends Component {
  componentDidMount() {
    const { getOrganizationDetails } = this.props;
    getOrganizationDetails();
  }
  render() {
    const { fetchingOrganizationDetails, fetchingOrganizationDetailsError, getOrganizationDetails } = this.props;

    return (
    
      <section className="rdm-admin-page rdm-org-page">
        <PageHeader title={tNow("Organisatie")} subtitle={tNow("Beheer bedrijfsgegevens, locatie en communicatiekanalen.")} />
        {/* <AccountDetailHeader /> */}
        {fetchingOrganizationDetails ? (
          <MainWrapper>
            <BundleLoader />
          </MainWrapper>
        ) : fetchingOrganizationDetailsError ? (
          <Alert type="error" showIcon message={tNow("Organisatie kon niet worden geladen.")}
            action={<Button onClick={getOrganizationDetails}>{tNow("Opnieuw proberen")}</Button>} />
        ) : (
            <FlexContainer className="rdm-organization-layout">
              <Suspense fallback={"Loading..."}>
                <FlexContainer className="rdm-organization-grid" flexWrap="no-wrap" style={{ width: "100%" }}>
                  <div className="rdm-organization-aside">
                    <OrganizationDetailLeft />
                  </div>
                  <div className="rdm-organization-content">
                    <OrganizationDetailRight />
                  </div>
                </FlexContainer>
              </Suspense>
            </FlexContainer>
          )}
      </section>
    );
  }
}

const mapStateToProps = ({ auth }) => ({
  fetchingOrganizationDetails: auth.fetchingOrganizationDetails,
  fetchingOrganizationDetailsError: auth.fetchingOrganizationDetailsError,
  organizationDetails:auth.organizationDetails
});
const mapDispatchToProps = (dispatch) =>
  bindActionCreators(
    {
      getOrganizationDetails,
    },
    dispatch
  );

export default connect(mapStateToProps, mapDispatchToProps)(Organization);
