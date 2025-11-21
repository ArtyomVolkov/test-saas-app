import Layout from "../components/layout";

export const metadata = {
  title: "Sk8 Dashboard | Sync History",
  description: "Sk8 SaaS application sync history page",
};

const SyncHistoryPage = () => {
  return (
    <Layout>
      <>
        <h1 className="text-4xl font-bold">Sync History</h1>
        <p className="mt-4 text-lg">
          Overview of your sync history and changes.
        </p>
      </>
    </Layout>
  );
};
export default SyncHistoryPage;
