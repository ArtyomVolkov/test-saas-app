import Layout from "../components/layout";

export const metadata = {
  title: "Analytics",
  description: "Vendor SaaS application analytics page",
};

const AnalyticsPage = () => {
  return (
    <Layout>
      <>
        <h1 className="text-4xl font-bold">Analytics</h1>
        <p className="mt-4 text-lg">
          This is the analytics page of the vendor SaaS application.
        </p>
      </>
    </Layout>
  );
};

export default AnalyticsPage;
