import { Table, Empty, Alert } from "antd";
import PropTypes from 'prop-types';
import styled from "styled-components";

const MyTable = () => (
  <Table
    locale={{
      emptyText: <Empty description={"We couldn't find relevant data"} />,
    }}
  />
);

function TableWithLoadError({ loadError, ...props }) {
  return <>
    {loadError && <Alert type="error" showIcon message="Gegevens konden niet worden geladen" description="Vernieuw de pagina om het opnieuw te proberen. Je kunt dit onderdeel nu niet betrouwbaar controleren." style={{ marginBottom: 16 }} />}
    <Table {...props} />
  </>;
}
TableWithLoadError.propTypes = { loadError: PropTypes.bool };

// Shared table for inherited modules, aligned with the dashboard tables:
// readable type size, roomy cells, light header and a card surface.
const StyledTable = styled(TableWithLoadError)`
  margin: 0;

  .ant-table {
    color: #101828;
    background: #fff;
    border: 1px solid #e4e7ec;
    border-radius: 16px;
    overflow: hidden;
  }

  .ant-table-thead > tr > th {
    padding: 12px 14px;
    background: #f8fafc;
    color: #475467;
    font-size: 12.5px;
    font-weight: 600;
    line-height: 1.35;
    word-break: keep-all;
    overflow-wrap: normal;
    border-bottom: 1px solid #e4e7ec;
  }

  .ant-table-thead > tr > th::before {
    display: none;
  }

  .ant-table-tbody > tr > td {
    padding: 12px 14px;
    font-size: 13.5px;
    line-height: 1.45;
    vertical-align: middle;
    border-bottom: 1px solid #eef2f7;
    overflow-wrap: anywhere;
  }

  .ant-table-tbody > tr.ant-table-measure-row > td {
    padding: 0 !important;
    border: 0 !important;
    height: 0;
  }

  .ant-table-tbody > tr:last-child > td {
    border-bottom: 0;
  }

  .ant-table-tbody > tr:hover:not(.ant-table-expanded-row) > td {
    background-color: #f8fafc;
  }

  .ant-table-filter-trigger {
    margin: -4px -6px -4px 4px;
    padding: 0 6px;
    color: #98a2b3;
    border-radius: 6px;
  }

  .ant-table-filter-trigger:hover,
  .ant-table-filter-trigger.active {
    color: #3C56A6;
    background: #eff6ff;
  }

  .ant-pagination {
    margin: 14px 0 0;
  }
`;
export default StyledTable;







