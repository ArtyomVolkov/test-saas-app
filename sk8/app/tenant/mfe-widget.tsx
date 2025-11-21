'use client';
import React, { useEffect } from "react";
import Tenant from "../components/tabels/tenant";
import Pill from "../components/pill";

import './style.css';

type MFETenantWidgetProps = {
    data: Array<any>,
    thirdPartyAppUrl?: string;
};

const MFETenantWidget: React.FC<MFETenantWidgetProps> = ({ data, thirdPartyAppUrl }) => {
  useEffect(() => {
    window.top?.postMessage('sk8-mfe-widget-loaded', thirdPartyAppUrl || 'same-origin');

    window.addEventListener('message', onReceveMessage, false);

    return () => {
      window.removeEventListener('message', onReceveMessage, false);
    };
  }, []);

  const onReceveMessage = (event: MessageEvent) => {
    if (event.origin !== thirdPartyAppUrl) {
      return;
    }
    console.log('SK8 App message received:', event.data);
  };

  return (
    <div className="mfe-widget">
      <Tenant
        title="Tenant Pipelines"
        data={data || []}
        embedded={true}
        infoPill={<Pill label="Autonomous data infra" />}
      />
    </div>
  )
};

export default MFETenantWidget;