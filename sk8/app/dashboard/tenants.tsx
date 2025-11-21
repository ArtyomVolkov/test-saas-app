import Pill from "../components/pill";
import Tenant from "../components/tabels/tenant";

import { getTenants } from "../api/tenants";

const Tenants = async () => {
  const res = await getTenants();

  return (
    <Tenant
      title="Tenant Pipelines"
      data={res.data || []}
      infoPill={<Pill label="Autonomous data infra" />}
    />
  );
};

export default Tenants;
