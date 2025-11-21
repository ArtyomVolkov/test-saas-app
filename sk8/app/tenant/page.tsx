import { getTenant } from "../api/tenants";
import TenantMfeWidget from "./mfe-widget";

import "./style.css";

type TenantPageProps = {
  searchParams: { [key: string]: string | string[] | undefined };
};

const Tenant = async ({ searchParams }: TenantPageProps) => {
  const { tenantId, accesskey } = await searchParams;
  const thirdPartyAppUrl = process.env.THIRD_PARTY_APP_URL || "";

  if (!accesskey || accesskey !== process.env.SK8_ACCESS_KEY) {
    return <div className="page-layout error">Error: Invalid access key</div>;
  }
  const res = await getTenant(tenantId as string);

  if (res.hasError) {
    return <div className="page-layout error">Error: {res.message}</div>;
  }

  if (!res.data?.length) {
    return <div className="page-layout no-data">No tenant data found.</div>;
  }

  return (
    <TenantMfeWidget
      data={res.data}
      thirdPartyAppUrl={thirdPartyAppUrl}
    />
  );
};

export default Tenant;
