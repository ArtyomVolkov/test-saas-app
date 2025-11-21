"use client";
import React, { useMemo } from "react";

import Switch from "../../switch";
import Pill from "../../pill";

import "./style.css";

type TenantProps = {
  title: string;
  infoPill?: React.ReactNode | string;
  actions?: React.ReactNode;
  data: Array<any>;
  embedded?: boolean;
};

const Tenant: React.FC<TenantProps> = ({
  title,
  embedded,
  data,
  infoPill,
  actions,
}) => {
  const columns = useMemo(() => {
    if (embedded) {
      return [
        {
          title: "Pipeline Id",
          key: "pipelineId",
        },
        {
          title: "Pipeline Name",
          key: "pipelineName",
        },
        {
          title: "Active",
          key: "isActive",
        },
      ];
    }
    return [
      {
        title: "Tenant Id",
        key: "tenantId",
      },
      {
        title: "Pipeline Id",
        key: "pipelineId",
      },
      {
        title: "Pipeline Name",
        key: "pipelineName",
      },
      {
        title: "Status",
        key: "isActive",
      },
    ];
  }, [data, embedded]);

  const gridTemplateColumns = useMemo(() => {
    return columns
      .map((_, index) =>
        index === columns.length - 1 ? "85px" : "minmax(85px, 1fr)"
      )
      .join(" ");
  }, [columns]);

  const renderCell = (row: any, columnKey: string) => {
    switch (columnKey) {
      case "tenantId": {
        return (
          <div className="cell" key={columnKey}>
            <Pill label={row.tenantId} statusIcon={true} />
          </div>
        );
      }
      case "isActive": {
        return (
          <div className="cell" key={columnKey}>
            <Switch checked={row[columnKey]} />
          </div>
        );
      }
      default: {
        return (
          <div className="cell" key={columnKey}>
            {row[columnKey]}
          </div>
        );
      }
    }
  };

  return (
    <div className="tenant-table">
      <div className="header">
        <div className="flex align-center gap-2">
          {title}
          {infoPill}
        </div>
        {actions && (
          <div className="actions flex align-center gap-2">{actions}</div>
        )}
      </div>
      <div className="table-data">
        <div className="headline">
          <div
            className="row"
            style={{
              gridTemplateColumns,
            }}
          >
            {columns.map((col) => (
              <div className="cell" key={col.key}>
                {col.title}
              </div>
            ))}
          </div>
        </div>
        <div className="content">
          {data.map((item) => (
            <div
              className="row"
              key={item.pipelineId}
              style={{
                gridTemplateColumns,
              }}
            >
              {columns.map((col) => renderCell(item, col.key))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tenant;
