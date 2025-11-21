import { Suspense } from 'react'
import Layout from "../components/layout";
import Tenants from "./tenants";

export const metadata = {
  title: "Sk8 Dashboard | All Tenant Pipelines",
  description: "Sk8 SaaS application dashboard",
};

const DashboardPage = () => {
  return (
    <Layout>
      <Suspense fallback={<div>Loading...</div>}>
        <Tenants />
      </Suspense>
    </Layout>
  );
};
export default DashboardPage;
