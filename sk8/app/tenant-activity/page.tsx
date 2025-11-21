import Layout from "../components/layout";

export const metadata = {
  title: "Sk8 Dashboard | Tenant Activity",
  description: "Sk8 SaaS application tenant activity page",
}

const TenantActivityPage = () => {
  return (
    <Layout>
      <>
        <h1 className="text-4xl font-bold">Tenant Activity</h1>
        <p className="mt-4 text-lg">
          Overview of your activity and statistics.
        </p>
      </>
    </Layout>
  );
};
export default TenantActivityPage;
