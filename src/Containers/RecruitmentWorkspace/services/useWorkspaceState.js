import useRecruitmentWorkspaceData from "./useRecruitmentWorkspaceData";

export default function useWorkspaceState() {
  const { data, refresh, loading, error, context } = useRecruitmentWorkspaceData();
  return [data, refresh, { loading, error, context }];
}
