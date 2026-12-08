import StatusPage from '../../Components/UI/StatusPage';
import useT from '../../Language/useT';

export default function NotFound() {
  const t = useT();
  return <StatusPage code="404" title={t("Pagina niet gevonden")} text={t("Deze pagina bestaat niet (meer). Controleer de link of ga terug naar het dashboard.")} />;
}
