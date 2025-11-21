import Layout from "../components/layout";

export const metadata = {
  title: "Billing",
  description: "Vendor SaaS application billing page",
};

const BillingPage = () => {
  return (
    <Layout>
      <>
        <h1 className="text-4xl font-bold">Billing</h1>
        <p className="mt-4 text-lg">
          This is the billing page of the vendor SaaS application.
        </p>
      </>
    </Layout>
  );
};

export default BillingPage;
