import Layout from "../components/layout";
import MFEWidget from "./mfe-widget";

export const metadata = {
  title: "Dashboard | My Pipelines",
  description: "Vendor SaaS application dashboard",
};

const DashboardPage = () => {
  const UserData = {
    userId: "user-123",
    sk8Url: process.env.SK8_VENDOR_URL || "default_sk8_url",
    accessKey: process.env.SK8_ACCESS_KEY || "default_access_key",
    tenantId: "xxx-ten-1",
  };
  
  return (
    <Layout>
      <MFEWidget userData={UserData} />
    </Layout>
  );
};
export default DashboardPage;
