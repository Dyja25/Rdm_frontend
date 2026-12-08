import PropTypes from 'prop-types';
import { Component } from 'react';
import StatusPage from '../../Components/UI/StatusPage';
import { tNow } from '../../Language/useT';
export default class AppErrorBoundary extends Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidUpdate(previous) {
    if (previous.resetKey !== this.props.resetKey && this.state.hasError) this.setState({ hasError: false });
  }
  render() {
    if (!this.state.hasError) return this.props.children;
    return <StatusPage code="!" tone="red" title={tNow("Dit scherm kon niet worden geladen")} text={tNow("Je kunt het scherm opnieuw laden. Nog niet opgeslagen invoer kan verloren gaan.")} actionLabel={tNow("Opnieuw laden")} onAction={() => window.location.reload()} />;
  }
}

AppErrorBoundary.propTypes = { children: PropTypes.node, resetKey: PropTypes.string };
