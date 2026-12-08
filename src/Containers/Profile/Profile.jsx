import { Component, lazy, Suspense } from "react";
import { connect } from "react-redux";
import { bindActionCreators } from "redux";
import "../../Components/Placeholder";
import { FlexContainer } from "../../Components/UI/Layout";
import '../../Components/UI/Patterns/DossierTabs.css';

const ProfileDetailLeft = lazy(() => import("./Child/ProfileDetailLeft"));
const ProfileDetailRight = lazy(() => import("./Child/ProfileDetailRight"));

class Profile extends Component {
  componentDidMount() {
    const {
      user: { userId },
    } = this.props;
  }
  render() {
    return (
      <>
        {<FlexContainer className="rdm-profile-page">
              <Suspense fallback={"Loading..."}>
                
                <div className="rdm-dossier-shell">
                  <div>
                    <ProfileDetailLeft />
                  </div>
                  <div>
                    <ProfileDetailRight />
                  </div>
                </div>
              </Suspense>
            </FlexContainer>}
      </>
    );
  }
}

const mapStateToProps = ({ auth }) => ({
  user: auth.userDetails,
});
const mapDispatchToProps = (dispatch) => bindActionCreators({}, dispatch);

export default connect(mapStateToProps, mapDispatchToProps)(Profile);
