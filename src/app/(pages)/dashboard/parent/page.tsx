import Announcements from "@/components/u-dashboard/Announcements";
import BigCalendarClient from "@/components/u-dashboard/BigCalendarClient";
import PageLayout from "@/components/u-dashboard/PageLayout";


const ParentPage = () => {
  return (
    <PageLayout title="Parent" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Parent" }] }>
      <div className="flex-1 p-4 flex gap-4 flex-col xl:flex-row">
      {/* LEFT */}
      <div className="w-full xl:w-2/3">
        <div className="h-full bg-white p-4 rounded-md">
          <h1 className="text-xl font-semibold">Schedule (John Doe)</h1>
          <BigCalendarClient />
        </div>
      </div>
      {/* RIGHT */}
      <div className="w-full xl:w-1/3 flex flex-col gap-8">
        <Announcements />
      </div>
      </div>
    </PageLayout>
  );
};

export default ParentPage;
